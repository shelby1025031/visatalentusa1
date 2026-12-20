import type { Sponsor, YearData } from "./data";
import { formatNum, formatUSD, formatPct } from "./data";

/** National median comes from site stats (stats.json) — passed in by the caller, never hardcoded. */

/** Lottery entries per wage level under the 2026 wage-weighted selection rule. */
const LEVEL_ENTRIES: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4 };

/** Average lottery entries per filing for an employer, from its wage-level mix. */
export function avgLotteryEntries(mix: Record<string, number>): number | null {
  let total = 0;
  let weighted = 0;
  for (const [lvl, n] of Object.entries(mix)) {
    const e = LEVEL_ENTRIES[lvl];
    if (!e || !n) continue;
    total += n;
    weighted += e * n;
  }
  return total > 0 ? weighted / total : null;
}

/** Share of filings at Level III and above. */
export function seniorShare(mix: Record<string, number>): number | null {
  let total = 0;
  let senior = 0;
  for (const lvl of ["I", "II", "III", "IV"]) {
    const n = mix[lvl] ?? 0;
    if (!n) continue;
    total += n;
    if (lvl === "III" || lvl === "IV") senior += n;
  }
  return total > 0 ? senior / total : null;
}

export interface WageLevelShare {
  level: "I" | "II" | "III" | "IV";
  count: number;
  /** Share of filings with a reported wage level (0–1). */
  share: number;
}

/**
 * Wage-level distribution for one employer-year.
 * Denominator = filings with a reported prevailing-wage level (I–IV) only;
 * filings with no level reported in the DOL disclosure data are excluded
 * from every share. Returns the reported total alongside so callers can
 * label coverage (reported vs all filings) on the page.
 */
export function wageLevelShares(mix: Record<string, number>): {
  reported: number;
  shares: WageLevelShare[];
} {
  const levels = ["I", "II", "III", "IV"] as const;
  const reported = levels.reduce((a, l) => a + (mix[l] ?? 0), 0);
  return {
    reported,
    shares: levels.map((level) => ({
      level,
      count: mix[level] ?? 0,
      share: reported > 0 ? (mix[level] ?? 0) / reported : 0,
    })),
  };
}

function trendWord(yoy: number | null): string {
  if (yoy == null) return "";
  if (yoy > 0.005) return `up ${(yoy * 100).toFixed(1)}% from the same period last year`;
  if (yoy < -0.005) return `down ${(Math.abs(yoy) * 100).toFixed(1)}% from the same period last year`;
  return "roughly flat versus the same period last year";
}

/**
 * Compose the original analytical intro for an employer page.
 * Every paragraph is derived from that employer's own data — this is what
 * keeps the page from being a "thin" scraped table.
 */
export function composeIntro(
  s: Sponsor,
  y: YearData,
  rank: number,
  totalSponsors: number,
  nationalMedian: number | null
): string[] {
  const name = s.display_name;
  const paras: string[] = [];

  const tw = trendWord(y.yoy_change_pct);
  paras.push(
    `${name} filed ${formatNum(y.total_cases)} H-1B labor condition applications in fiscal year 2026, ` +
      `ranking #${rank} out of ${formatNum(totalSponsors)} sponsoring employers in our database` +
      (tw ? ` — ${tw}` : "") +
      `.`
  );

  const salaryBit =
    y.median_wage_annual != null
      ? `with a median offered salary of ${formatUSD(y.median_wage_annual)}` +
        (nationalMedian != null
          ? y.median_wage_annual >= nationalMedian
            ? `, ${formatPct(y.median_wage_annual / nationalMedian - 1, 0)} above the median across listed employers of ${formatUSD(nationalMedian)}`
            : `, below the median across listed employers of ${formatUSD(nationalMedian)}`
          : ``)
      : `with salary data reported on each filing`;
  paras.push(
    `Of those filings, ${formatPct(y.approval_rate, 2)} were certified by the Department of Labor, ` +
      salaryBit +
      `.`
  );

  const avgEntries = avgLotteryEntries(y.wage_level_mix);
  const senior = seniorShare(y.wage_level_mix);
  if (avgEntries != null && senior != null) {
    const { shares } = wageLevelShares(y.wage_level_mix);
    const levelI = shares[0];
    paras.push(
      `By wage level, ${formatPct(levelI.share, 1)} of ${name}'s FY2026 filings with a reported wage level were Level I (entry level), ` +
        `${formatPct(shares[1].share, 1)} Level II, ${formatPct(shares[2].share, 1)} Level III and ${formatPct(shares[3].share, 1)} Level IV. ` +
        `${formatPct(senior, 0)} were at prevailing-wage Level III or above. ` +
        `Under the 2026 wage-weighted lottery, that translates to an estimated average of ${avgEntries.toFixed(1)} lottery entries per candidate — ` +
        (avgEntries >= 2
          ? `meaning its candidates get meaningfully better odds than the typical Level I–II filing.`
          : `roughly in line with the broader market.`)
    );
  }

  const titles = Array.isArray(y.top_titles) ? y.top_titles.slice(0, 3) : [];
  const states = Array.isArray(y.top_states) ? y.top_states.slice(0, 3) : [];
  if (titles.length > 0) {
    const titleBit = titles
      .map((t) => `${t.title} (${formatNum(t.cases)} cases)`)
      .join(", ");
    const stateBit =
      states.length > 0
        ? ` Its heaviest H-1B hiring was in ${states.map((x) => `${x.state} (${formatNum(x.cases)})`).join(", ")}.`
        : "";
    paras.push(
      `${name}'s most-sponsored roles in FY2026 were ${titleBit}.${stateBit}`
    );
  }

  if (y.is_cap_exempt_candidate) {
    paras.push(
      `${name} appears to be a cap-exempt type employer (such as a university, nonprofit research organization, or hospital). ` +
        `Cap-exempt employers can sponsor H-1B workers at any time of year without going through the annual lottery — always confirm directly with the employer's immigration team.`
    );
  }

  return paras;
}

export interface Faq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

/** Data-driven FAQs — unique per employer. */
export function composeFaqs(s: Sponsor, y: YearData, rank: number): Faq[] {
  const name = s.display_name;
  const faqs: Faq[] = [
    {
      q: `Does ${name} sponsor H-1B visas?`,
      a:
        s.slug === "ibm"
          ? `Yes — on past filings. ${name} filed ${formatNum(y.total_cases)} H-1B labor condition applications in FY2026, ranking #${rank} nationally. But on November 10, 2026, IBM announced it will end visa and green card sponsorship for most roles in IBM Consulting, so these filings describe past sponsorship, not future sponsorship for consulting roles.`
          : `Yes. ${name} filed ${formatNum(y.total_cases)} H-1B labor condition applications in FY2026, ranking #${rank} nationally. A labor condition application (LCA) is the required first step before an H-1B petition, so this filing volume is a strong signal of active sponsorship.`,
    },
    {
      q: `What is ${name}'s H-1B certification rate?`,
      a: `${formatPct(y.approval_rate, 2)} of ${name}'s FY2026 H-1B filings were certified by the Department of Labor${y.denied_cases ? `, with ${formatNum(y.denied_cases)} denied` : ""}. Note that LCA certification is distinct from USCIS petition approval: a certified LCA means the Department of Labor accepted the filing, not that a petition will be approved.`,
    },
    {
      q: `How much does ${name} pay H-1B workers?`,
      a:
        y.median_wage_annual != null
          ? `${name}'s median offered salary for H-1B roles in FY2026 was ${formatUSD(y.median_wage_annual)}${y.avg_wage_annual != null ? ` (average ${formatUSD(y.avg_wage_annual)})` : ""}. Individual offers vary by role, level, and worksite — the tables above break it down by job title.`
          : `Salary figures are reported on each individual filing — see the job-title breakdown above for ${name}'s pay by role.`,
    },
  ];

  const top = Array.isArray(y.top_titles) ? y.top_titles[0] : undefined;
  if (top) {
    faqs.push({
      q: `Which jobs does ${name} sponsor most on H-1B?`,
      a: `${top.title} leads with ${formatNum(top.cases)} filings in FY2026${top.avg_wage ? ` at an average offered salary of ${formatUSD(top.avg_wage)}` : ""}. Other frequently sponsored roles are listed in the table above.`,
    });
  }

  const st = Array.isArray(y.top_states) ? y.top_states[0] : undefined;
  if (st) {
    const statesArr = Array.isArray(y.top_states) ? y.top_states : [];
    faqs.push({
      q: `Where does ${name} hire H-1B workers?`,
      a: `${st.state} is ${name}'s top H-1B worksite state with ${formatNum(st.cases)} filings in FY2026, followed by ${statesArr
        .slice(1, 3)
        .map((x) => `${x.state} (${formatNum(x.cases)})`)
        .join(" and ")}. Worksite reflects where the job is performed, which may differ from headquarters.`,
    });
  }

  const avgEntries = avgLotteryEntries(y.wage_level_mix);
  if (avgEntries != null) {
    const { reported, shares } = wageLevelShares(y.wage_level_mix);
    faqs.push({
      q: `What wage levels does ${name} file H-1B cases at?`,
      a: `Of ${name}'s FY2026 H-1B filings with a reported prevailing-wage level (${formatNum(reported)} of ${formatNum(y.total_cases)} filings), ${shares.map((x) => `${formatPct(x.share, 1)} were Level ${x.level}`).join(", ")}. Shares are calculated only among filings with a reported wage level; filings with no level in the DOL disclosure data are excluded. Wage level reflects where the offered wage sits in the local wage distribution for the occupation — Level I is entry level, Level IV fully competent.`,
      link: { href: "/tools/wage-level", label: "H-1B wage level checker" },
    });
    faqs.push({
      q: `What are the H-1B lottery odds at ${name}?`,
      a: `No employer can guarantee lottery selection, but wage levels matter: under the 2026 wage-weighted system, Level I filings get 1 entry while Level IV get 4. Based on ${name}'s FY2026 wage mix, its candidates averaged an estimated ${avgEntries.toFixed(1)} entries per filing (modeled estimate). Higher-wage offers at the same employer carry better modeled odds.`,
      link: { href: "/blog/h1b-lottery", label: "H-1B lottery guide" },
    });
  }

  faqs.push({
    q: `How much does it cost to sponsor an H-1B worker at ${name}?`,
    a: `The employer pays the H-1B petition filing fees — not the worker. The total depends on employer size and petition type; our H-1B visa cost guide breaks down the full employer and worker share, including premium processing.`,
    link: { href: "/blog/h1b-visa-cost", label: "H-1B visa cost guide" },
  });

  faqs.push({
    q: `Can ${name} sponsor a green card after H-1B?`,
    a: `H-1B sponsorship can lead to employer-sponsored permanent residence through PERM labor certification and Form I-140. Our H-1B to Green Card guide covers the full pathway, timelines, and fees.`,
    link: { href: "/blog/h1b-to-green-card", label: "H-1B to Green Card guide" },
  });

  return faqs;
}

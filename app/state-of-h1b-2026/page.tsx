import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "State of H-1B 2026: Filings Fell 5.7%, Pay Rose, and Consulting Pulled Back",
  description:
    "A data report on 539,670 full-year FY2026 H-1B Labor Condition Applications from real U.S. Department of Labor disclosure data: the consulting pullback, flat Big Tech, rising median pay, and what happened next.",
  alternates: { canonical: "https://visatalentusa.com/state-of-h1b-2026" },
  openGraph: {
    title: "State of H-1B 2026: Filings Fell 5.7%, Pay Rose, and Consulting Pulled Back",
    description:
      "A data report on 539,670 full-year FY2026 H-1B Labor Condition Applications from real U.S. Department of Labor disclosure data.",
    url: "https://visatalentusa.com/state-of-h1b-2026",
    type: "article",
    publishedTime: "2026-10-28",
    modifiedTime: "2026-12-15",
    siteName: "VisaTalentUSA",
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "State of H-1B 2026: Filings Fell 5.7%, Pay Rose, and Consulting Pulled Back",
  datePublished: "2026-10-28",
  dateModified: "2026-12-15",
  author: {
    "@type": "Person",
    name: "Muhammad Talha",
    url: "https://visatalentusa.com/author/muhammad-talha",
  },
  publisher: {
    "@type": "Organization",
    name: "VisaTalentUSA",
    url: "https://visatalentusa.com",
  },
  image: "https://visatalentusa.com/state-of-h1b-2026/opengraph-image",
  mainEntityOfPage: "https://visatalentusa.com/state-of-h1b-2026",
};

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="mt-1 text-sm leading-snug text-slate-600">{label}</div>
    </div>
  );
}

function ChartBars({
  rows,
  max,
  ariaLabel,
}: {
  rows: { label: string; value: number; display: string }[];
  max: number;
  ariaLabel: string;
}) {
  // Bar scale leaves room for the value label inside the viewBox, and the
  // height grows with the row count — previously a fixed 640x190 box clipped
  // the longest labels (e.g. "459,263", "−30.6%") and the 4th/5th rows.
  const height = 56 + (rows.length - 1) * 58;
  return (
    <svg
      viewBox={`0 0 720 ${height}`}
      role="img"
      aria-label={ariaLabel}
      className="w-full"
    >
      {rows.map((r, i) => {
        const y = 15 + i * 58;
        const w = Math.max(8, (r.value / max) * 340);
        return (
          <g key={r.label}>
            <text x="0" y={y + 16} fontSize="15" fill="#334155">
              {r.label}
            </text>
            <rect x="190" y={y} width={w} height="26" fill="#1e40af" rx="4" />
            <text x={200 + w} y={y + 18} fontSize="15" fontWeight="bold" fill="#0f172a">
              {r.display}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function StateOfH1B2026Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-sm font-semibold tracking-wide text-blue-700">
        DATA REPORT · FULL-YEAR FY2026
      </p>
      <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
        State of H-1B 2026: Filings Fell 5.7%, Pay Rose, and Consulting Pulled
        Back
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        By{" "}
        <Link
          href="/author/muhammad-talha"
          className="font-medium text-slate-700 underline underline-offset-2 hover:text-blue-700"
        >
          Muhammad Talha
        </Link>{" "}
        · Founder, HireSkys · October 2026, updated December 2026 with full-year data · Data: U.S. Department of
        Labor LCA disclosure, FY2024–FY2026
      </p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="mt-6 text-lg leading-relaxed text-slate-700">
        U.S. employers filed <strong>539,670 H-1B Labor Condition
        Applications (LCAs)</strong> in full-year FY2026 — down{" "}
        <strong>5.7%</strong> from FY2025. But the
        headline hides the real story. The decline is not spread evenly. It
        is a consulting story: the big IT services firms pulled back
        sharply, Big Tech stayed flat, median pay rose anyway, and the
        employers that kept filing look very different from the ones that
        stopped.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat value="539,670" label="Full-year FY2026 H-1B filings, down 5.7% from FY2025" />
        <Stat value="$126,447" label="Median offered wage, all H-1B filings, all statuses, up from $119,200 (+6.1%); headline full-time strict Certified median $128,877" />
        <Stat value="97.89%" label="LCA certification rate (denied just 0.47%)" />
        <Stat value="15.3%" label="Share of filings from the top 10 sponsors" />
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        Filings fell for the full year
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        FY2026 is now complete: the data covers decisions through
        September 30, 2026, the full fiscal year. Employers filed 539,670
        H-1B LCAs, down from 572,287 in FY2025 — a 5.7% full-year decline.
        (This report was first published in October 2026 on through-Q3 data
        showing a 7.0% same-period decline; the Q4 release softened the
        headline fall but not the story underneath it.)
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 p-5">
        <p className="mb-4 text-sm font-semibold text-slate-900">
          H-1B filings, full fiscal year
        </p>
        <ChartBars
          ariaLabel="Bar chart: 572,287 filings in FY2025 versus 539,670 in FY2026, down 5.7 percent"
          max={572287}
          rows={[
            { label: "FY2025", value: 572287, display: "572,287" },
            { label: "FY2026", value: 539670, display: "539,670 (−5.7%)" },
          ]}
        />
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        1. The pullback is a consulting story, not a tech story
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        Group the biggest filers and the split is stark. The consulting set
        — Cognizant, EY, Infosys, Deloitte, TCS, Wipro, Capgemini,
        Accenture, HCL, LTIMindtree and Tech Mahindra — filed 39,457 cases
        in FY2026, down <strong>30.6%</strong> from FY2025. Its drop
        of roughly 17,400 accounts for about <strong>53%</strong> of the
        whole market&apos;s decline. The Big Tech set — Amazon, Google,
        Apple, Meta, Microsoft, Tesla, Nvidia, Salesforce, ByteDance,
        Adobe, Netflix, OpenAI and Roblox — filed 65,889 cases, up just{" "}
        <strong>2.5%</strong>. Essentially flat.
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 p-5">
        <p className="mb-4 text-sm font-semibold text-slate-900">
          Full-year change, FY2026 vs FY2025
        </p>
        <ChartBars
          ariaLabel="Bar chart: consulting down 30.6 percent, all employers down 5.7 percent"
          max={30.6}
          rows={[
            { label: "Consulting", value: 30.6, display: "−30.6%" },
            { label: "All employers", value: 5.7, display: "−5.7%" },
          ]}
        />
      </div>
      <p className="mt-4 leading-relaxed text-slate-700">
        The pullback is not even uniform inside consulting. Wipro grew{" "}
        <strong>+10.5%</strong> for the full year, and Infosys fell only{" "}
        <strong>−5.6%</strong> (its through-Q3 same-period figure had looked
        positive). The damage is concentrated: LTIMindtree{" "}
        <strong>−54.3%</strong>, TCS <strong>−48.7%</strong>, Tech Mahindra{" "}
        <strong>−45.0%</strong>, HCL Technologies <strong>−38.0%</strong>,
        Cognizant <strong>−36.6%</strong>, EY <strong>−35.4%</strong> and
        Accenture <strong>−28.8%</strong>.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Consulting firm</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">FY2026 cases</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Full-year change</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Cognizant", "7,076", "−36.6%"],
              ["EY (Ernst & Young)", "6,661", "−35.4%"],
              ["Infosys", "5,515", "−5.6%"],
              ["Deloitte", "5,807", "−15.6%"],
              ["Tata Consultancy Services (TCS)", "4,041", "−48.7%"],
              ["Wipro", "2,276", "+10.5%"],
              ["Capgemini", "2,159", "−22.2%"],
              ["Accenture", "2,079", "−28.8%"],
              ["HCL Technologies", "1,871", "−38.0%"],
              ["LTIMindtree", "1,211", "−54.3%"],
              ["Tech Mahindra", "761", "−45.0%"],
            ].map(([name, cases, chg]) => (
              <tr key={name}>
                <td className="border border-slate-200 px-3 py-2">{name}</td>
                <td className="border border-slate-200 px-3 py-2">{cases}</td>
                <td className="border border-slate-200 px-3 py-2">{chg}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-sm text-slate-500">
          Consulting total 39,457. Grouping is the report&apos;s own analyst grouping, listed
          here so it can be checked.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        2. Sponsor trajectories: cliffs, and quiet climbers
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        Full-year comparisons — FY2026 against FY2025 — show who fell
        off a cliff and who climbed quietly. TCS fell 48.7% and Cognizant
        36.6%; EY fell 35.4% and Microsoft 34.0%. On the other side,
        Nvidia climbed 65.6% and Tesla 32.5%, Amazon rose 10.5% and Apple
        18.2%.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Sponsor (FY2026 rank)</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">FY2024</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">FY2025</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">FY2026*</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Median wage</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">LCA cert. rate</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">YoY change</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Amazon", "21,181", "22,809", "25,214", "$162,600", "99.94%", "+10.5%"],
              ["Google", "8,912", "8,787", "8,979", "$197,000", "99.08%", "+2.2%"],
              ["Cognizant", "11,485", "11,164", "7,076", "$113,630", "99.94%", "−36.6%"],
              ["Apple", "3,725", "6,230", "7,362", "$175,893", "99.70%", "+18.2%"],
              ["EY (Ernst & Young)", "9,953", "10,305", "6,661", "$160,121", "97.84%", "−35.4%"],
              ["Meta (Facebook)", "5,958", "6,420", "5,999", "$214,032", "99.98%", "−6.6%"],
              ["Microsoft", "9,344", "9,193", "6,067", "$177,350", "100.00%", "−34.0%"],
              ["Infosys", "5,961", "5,840", "5,515", "$92,581", "99.67%", "−5.6%"],
              ["Deloitte", "4,933", "6,878", "5,807", "$133,973", "99.52%", "−15.6%"],
              ["TCS", "9,700", "7,881", "4,041", "$93,538", "99.03%", "−48.7%"],
            ].map(([name, y24, y25, y26, med, rate, chg]) => (
              <tr key={name}>
                <td className="border border-slate-200 px-3 py-2">{name}</td>
                <td className="border border-slate-200 px-3 py-2">{y24}</td>
                <td className="border border-slate-200 px-3 py-2">{y25}</td>
                <td className="border border-slate-200 px-3 py-2">{y26}</td>
                <td className="border border-slate-200 px-3 py-2">{med}</td>
                <td className="border border-slate-200 px-3 py-2">{rate}</td>
                <td className="border border-slate-200 px-3 py-2">{chg}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-sm text-slate-500">
          * FY2026 is the full fiscal year (decisions through September 30,
          2026). The top 10 together hold 82,721 filings (15.3% of all);
          the top 100 hold 33.1%; the top 1,000 hold 55.8%.
        </p>
      </div>
      <p className="mt-4 leading-relaxed text-slate-700">
        One caution from the earlier through-Q3 edition of this report:
        Infosys looked like a grower (+16.8% same-period) before Q4 landed,
        because it files heavily late in the year. On the full year it fell
        5.6%. Seasonal filers are exactly why partial-year comparisons need
        care.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        3. Fewer filings, higher pay
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The median offered wage across all FY2026 H-1B filings, all statuses, is{" "}
        <strong>$126,447</strong>, up from $119,200 in FY2025
        (+6.1%) — while filings fell 5.7%. The full distribution
        moved up with it: the 25th percentile sits at $96,481, the 75th at
        $165,000, and the 90th at $210,000. Only one filing in ten offers
        below $77,000.
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 p-5">
        <p className="mb-4 text-sm font-semibold text-slate-900">
          Offered-wage distribution, FY2026 H-1B filings
        </p>
        <ChartBars
          ariaLabel="Bar chart of offered wage percentiles across all FY2026 H-1B filings, all statuses: 10th 77,000 dollars, 25th 96,481, median 126,447, 75th 165,000, 90th 210,000"
          max={210000}
          rows={[
            { label: "10th pct", value: 77000, display: "$77,000" },
            { label: "25th pct", value: 96481, display: "$96,481" },
            { label: "Median (all filings)", value: 126447, display: "$126,447" },
            { label: "75th pct", value: 165000, display: "$165,000" },
            { label: "90th pct", value: 210000, display: "$210,000" },
          ]}
        />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Note: this chart and the year-on-year comparison use all H-1B filings, all
        statuses, so FY2026 stays comparable with FY2025. The primary-cohort median —
        full-time, strictly Certified filings — is $128,877 (n = 482,938).
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Part of the rise is mix shift, not just raises. The wage-level mix
        moved up a rung: among filings that carry a prevailing-wage
        level, Level I (entry) shrank from 20.9% to 19.0%, while Level IV
        (fully competent / senior) grew from 16.5% to 20.8%. Employers
        filed fewer entry-level roles and more senior ones. That also
        fits what came next: the FY2027 lottery gives higher wage levels
        more entries, so senior-heavy filing is now worth more in the
        lottery itself.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Prevailing-wage level</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">FY2025</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">FY2026</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Level I (entry)", "20.9%", "19.0%"],
              ["Level II", "41.8%", "40.0%"],
              ["Level III", "20.7%", "20.2%"],
              ["Level IV (senior)", "16.5%", "20.8%"],
            ].map(([lvl, a, b]) => (
              <tr key={lvl}>
                <td className="border border-slate-200 px-3 py-2">{lvl}</td>
                <td className="border border-slate-200 px-3 py-2">{a}</td>
                <td className="border border-slate-200 px-3 py-2">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-sm text-slate-500">
          Shares are of filings that carry a wage level. Across all FY2026
          filings: Level II 35.8%, Level IV 18.6%, Level III 18.0%, Level I
          17.0%, no level reported 10.2%, N/A 0.4%.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        4. Titles: generic roles down, employer-specific titles up
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The generic titles fell hard: Software Engineer 54,252 → 50,632
        (−6.7%), Software Developer 23,143 → 19,630 (−15.2%), Software
        Development Engineer 8,974 → 7,158 (−20.2%), Architect 4,700 →
        2,507 (−46.7%), Accountants and Auditors 3,002 → 1,573
        (−47.6%). The gainers are employer-specific labels: Software Dev
        Engineer — Amazon&apos;s title — more than doubled, 3,536 →
        7,585 (+114.5%). Computer Programmer rose 73.1%, Occupational
        Therapist 42.3%, Technology Consultant 16.3%, Research Scientist
        15.0%, Data Scientist 6.7%. Title data is noisy — the
        same job wears different labels at different employers — so the
        robust read is the aggregate: software titles overall down,
        healthcare and research titles up.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        One popular claim does not survive the data. AI-titled hiring is
        tiny: the exact title “Machine Learning Engineer” went 2,109 →
        2,248, and all AI/ML-named titles combined are roughly 0.7%
        of filings, scattered across about 200 variant strings. AI hiring
        hides inside Software Engineer, Data Scientist and Research
        Scientist titles. The AI proxy in this data is employer growth —
        Nvidia, OpenAI, Apple — not job titles.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Top titles, FY2026 (normalized)</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Cases</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">Median wage</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-left">LCA cert. rate</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Software Engineer", "50,632", "$151,000", "98.38%"],
              ["Software Developer", "19,630", "$112,923", "97.94%"],
              ["Manager", "12,239", "$169,594", "98.55%"],
              ["Engineer", "9,225", "$136,248", "98.09%"],
              ["Data Engineer", "8,971", "$125,400", "98.08%"],
              ["Software Dev Engineer", "7,585", "$169,900", "99.99%"],
              ["Assistant Professor", "7,316", "$110,467", "97.65%"],
              ["Associate", "7,239", "$140,000", "98.65%"],
              ["Data Scientist", "7,175", "$137,904", "98.13%"],
              ["Software Development Engineer", "7,158", "$164,000", "99.29%"],
            ].map(([t, c, m, r]) => (
              <tr key={t}>
                <td className="border border-slate-200 px-3 py-2">{t}</td>
                <td className="border border-slate-200 px-3 py-2">{c}</td>
                <td className="border border-slate-200 px-3 py-2">{m}</td>
                <td className="border border-slate-200 px-3 py-2">{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-sm text-slate-500">
          Titles are normalized groups: the raw string “Software
          Engineer” alone is 27,015 filings; the normalized group is
          50,632.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        5. Geography is stable — no state migration story
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The map barely moved. California still takes 19.5% of filings
        (105,118), then Texas 14.9% (80,410), New York 8.4% (45,466) and
        Washington 6.5% (35,085). The largest share shift anywhere is
        California&apos;s +1.1 percentage points; New Jersey slipped
        0.5 points, Texas 0.4. Whatever changed in FY2026, it was about
        which employers file — not where the jobs sit.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        6. Denials are not a story; certification keeps rising
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        The FY2026 LCA certification rate is <strong>97.89%</strong>{" "}
        (492,941 strict Certified plus 35,324 certified then later withdrawn — 528,265 certified at some point).
        Denied: 2,549 (0.47%). Withdrawn: 8,856 (1.64%). The denial rate
        has fallen three years running — 0.74% → 0.61% → 0.47% — while
        certification rose 97.60% → 97.78% → 97.89%. The only denial
        outlier among large filers is Ford at 2.06% (19 of 924); every
        other employer above 500 cases sits at 0.71% or below. Denials
        by state simply follow volume (California 491, Texas 320, New
        York 273). The honest thesis: the bottleneck moved from the
        Department of Labor to USCIS. DOL certification got easier
        while USCIS-side demand collapsed — which is exactly what the
        next section shows.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        7. Churn, cap-exempt shelter, and the industry underneath
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        While giants shrank, new filers kept entering:{" "}
        <strong>28,941 employer groups</strong> in FY2026 were absent
        from FY2025, filing 54,119 cases —{" "}
        <strong>10.0%</strong> of all FY2026 filings. The largest is TT
        Commerce &amp; Global Services (1,483), followed by LTM (591).
        The market is churning, not just shrinking. (Caveat: “new” means
        absent from FY2025; some may have filed under a different
        group name.)
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        The cap-exempt corner is a different world. The flagged
        cap-exempt employers — 4,376 groups, 52,157 cases (9.7%) — are
        universities and hospitals: University of Michigan (809,
        $72,500), Stanford (546, $100,916), Johns Hopkins (528,
        $75,000), Mass General Brigham (520, $83,182), Mayo Clinic (488,
        $89,253). Their pay runs far below tech — and they are insulated
        from the cap lottery and were excluded from the proposed
        $103,265 fee. That shelter is structural, not cyclical. The
        cap-exempt flag here is heuristic (industry codes plus name
        words), not a confirmed legal determination.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        Underneath it all, one industry dominates. By NAICS code, Custom
        Computer Programming Services (541511) alone accounts for 117,495
        filings — 21.8% of everything. With Computer Systems Design
        (541512, 33,536), IT services codes are 151,031 filings,{" "}
        <strong>28.0%</strong> of the program. Colleges and universities
        (611310) follow at 31,641; general merchandise retail (455219,
        the Amazon/Walmart code) at 18,290; software publishers (513210)
        at 14,103. The program&apos;s center of gravity is IT services —
        exactly the segment pulling back.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        8. The wider picture confirms the direction
      </h2>
      <p className="mt-4 leading-relaxed text-slate-700">
        Running alongside the LCA window, the USCIS side pointed the
        same way — harder. USCIS received 343,981 eligible FY2026 cap
        registrations, down 26.9% from 470,342 in FY2025, and selected
        118,660 beneficiaries (35.3%, up from 29% and 24.8% the two years
        before — fewer entries, better odds). Notably, the number of
        unique employers rose to about 57,600 from 52,700: more
        employers, fewer registrations. The cap was reached July 18,
        2025, with no second lottery. USCIS attributes the drop partly
        to anti-fraud enforcement under the beneficiary-centric
        selection system.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        The $100,000 fee — which applies to certain new petitions for
        workers abroad, not to LCAs — hit consular petitions hardest:
        the National Foundation for American Policy calculates that
        initial consular H-1B petitions fell 91.2% (13,823 → 1,212) in
        the first eight months of the fee, with 13 of 30 companies down
        85% or more. As of February 2026 only about 85 petitioners had
        actually paid; the September 2026 extension proclamation cites
        just over 700 payments. The fee is currently blocked — vacated
        June 8, 2026 in Massachusetts, enjoined September 30, 2026 in
        California — and the proposed $103,265 fee is not in effect.
        Fee-subject petitions filed without payment are now being
        approved. Our{" "}
        <Link href="/blog/h1b-100k-fee-status" className="font-semibold text-blue-700 hover:underline">
          $100K fee status page
        </Link>{" "}
        tracks this as the single source of truth.
      </p>
      <p className="mt-4 leading-relaxed text-slate-700">
        After the window closed, the direction accelerated. A Congressional Research Service
        report (“H-1B Executive Actions in 2026,” October 14, 2026)
        shows FY2027 lottery registrations collapsing at the same
        firms: Cognizant <strong>zero</strong> (from 3,752), Infosys 759
        (from 8,886, −91%), TCS 284 (from 5,955, −95%). Proclamation 11069, published in the Federal
        Register on September 23, 2026, puts the largest
        staffing firms&apos; combined registrations down about 92%
        (24,946 → 2,055). And on October 8, 2026, the Department of
        Labor suspended PERM processing for TCS, Infosys, Wipro,
        HCLTech, Cognizant and Capgemini, and for Microsoft and Adobe
        due to multiple active federal investigations, according to
        Labor Secretary Sonderling&apos;s announcement.
      </p>
      <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-bold text-slate-900">
          Three different things — do not conflate them
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          (1) LCA filings: this report&apos;s data — employer
          attestations to the Department of Labor, full-year FY2026.
          (2) Cap lottery registrations: USCIS, each March. (3)
          Petitions: USCIS adjudication. The $100,000 fee applies to a
          subset of petitions, not to LCAs — so the fee alone does not
          explain the LCA drop. The honest framing is coincidence plus
          pressure: the LCA pullback arrived alongside fee uncertainty,
          enforcement, and the announced FY2027 wage-weighted
          selection, and the FY2027 registration collapse and PERM
          suspension show the direction continued after this
          report&apos;s window. The filings showed it first.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">
        Methodology
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-slate-700">
        <p>
          Source: U.S. Department of Labor, Office of Foreign Labor
          Certification (OFLC), Labor Condition Application disclosure
          data, FY2024–FY2026, cleaned and normalized. Analysis covers
          H-1B only: the FY2026 raw file contains 553,859 rows across
          programs, of which 539,670 are H-1B (E-3 Australian, H-1B1
          Chile and H-1B1 Singapore excluded). The H-1B count matches
          the employer aggregate exactly, which cross-validates the
          pipeline.
        </p>
        <p>
          FY2026 is the full fiscal year (decisions through September 30,
          2026). Year-on-year comparisons are full-year against full-year
          unless stated otherwise. This report was first published in
          October 2026 on through-Q3 data and updated in December 2026
          when the Q4 release completed the year. “Certified” counts both
          “Certified” and “Certified − Withdrawn” cases. Rates in this
          report are LCA certification rates — the share of LCAs the
          Department of Labor certified — not USCIS petition approval
          rates, which are a different measure.
        </p>
        <p>
          The all-filings median offered wage ($126,447) is the median
          across all 539,670 FY2026 H-1B filings, each filing counted
          once; the headline full-time, strictly Certified median is
          $128,877 (n = 482,938). Offered
          wage is the wage attested on the LCA, not verified paid
          salary. Employer medians are medians of offered wages within
          each employer&apos;s filings. Titles are normalized groups,
          not raw employer-supplied strings. States are worksite
          states. Wage levels are prevailing-wage levels; 10.2% of
          FY2026 filings carry no level. Consulting and Big Tech sets
          are this report&apos;s own analyst groupings, with members
          listed above so they can be checked. “New” employer groups
          are those absent from FY2025.
        </p>
        <p>
          Naming: on this site, “2026 lottery” means the wage-weighted
          lottery held in 2026 for the FY2027 cap; “FY2027 lottery” is
          the same event. “Lottery 2028” guides cover the FY2028 cap
          season, expected to open in March 2027.
        </p>
        <p>
          This report is an independent analysis. VisaTalentUSA is not
          affiliated with the Department of Labor, USCIS, or any
          employer listed. Nothing here is legal advice.
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Sources</h2>
      <ul className="mt-4 space-y-3 leading-relaxed text-slate-700">
        <li>
          U.S. Department of Labor, OFLC performance data (LCA
          disclosure files):{" "}
          <a href="https://www.dol.gov/agencies/eta/foreign-labor/performance" className="underline text-blue-600">
            dol.gov/agencies/eta/foreign-labor/performance
          </a>
        </li>
        <li>
          USCIS FY2026 cap season numbers, as summarized by Fragomen
          from the USCIS announcement:{" "}
          <a href="https://www.fragomen.com/insights/united-states-uscis-releases-selection-numbers-for-the-fy-2026-h-1b-cap.html" className="underline text-blue-600">
            Fragomen — USCIS Releases Selection Numbers for the FY 2026 H-1B Cap
          </a>
        </li>
        <li>
          Congressional Research Service, “H-1B Executive Actions in
          2026” (October 14, 2026), FY2027 registration figures as
          reported by The Economic Times:{" "}
          <a href="https://economictimes.indiatimes.com/nri/latest-updates/infosys-tcs-and-cognizant-cut-h-1b-lottery-registrations-as-trump-tightens-us-visa-rules/articleshow/135045136.cms" className="underline text-blue-600">
            Infosys, TCS and Cognizant cut H-1B lottery registrations
          </a>{" "}(full report text via EveryCRSReport:{" "}<a href="https://www.everycrsreport.com/reports/IN12747.html" className="underline text-blue-600">IN12747 — H-1B Executive Actions in 2026</a>)
        </li>
        <li>
          National Foundation for American Policy analysis of the
          $100,000 fee&apos;s effect, as reported by Financial Express:{" "}
          <a href="https://www.financialexpress.com/immigration/does-the-math-behind-the-proposed-103265-h-1b-fee-actually-add-up/4348930/" className="underline text-blue-600">
            Does the math behind the proposed $103,265 H-1B fee add up?
          </a>
        </li>
        <li>
          Presidential Proclamation 11069 (dated September 18, 2026,
          published in the Federal Register on September 23, 2026),
          combined H-1B registrations of the largest IT staffing and
          outsourcing firms:{" "}
          <a href="https://www.govinfo.gov/content/pkg/FR-2026-09-23/pdf/2026-19554.pdf" className="underline text-blue-600">
            Federal Register, Vol. 91, No. 183 (PDF)
          </a>
        </li>
      </ul>

      <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="font-bold text-slate-900">Explore the data yourself</p>
        <p className="mt-2 leading-relaxed text-slate-700">
          Every sponsor in this report has a full profile — filings by
          year, salaries, top titles and states — in the{" "}
          <Link href="/sponsors" className="font-semibold text-blue-700 hover:underline">
            sponsor database
          </Link>
          . Check any employer&apos;s wage-level mix with the{" "}
          <Link href="/tools/wage-level" className="font-semibold text-blue-700 hover:underline">
            wage-level tool
          </Link>
          , or find sponsors for your own title with{" "}
          <Link href="/tools/sponsor-match" className="font-semibold text-blue-700 hover:underline">
            sponsor match
          </Link>
          .
        </p>
      </div>
      <p className="mt-8 text-sm text-slate-500">
        Published October 2026; updated December 2026. Figures describe
        full-year FY2026 LCA decisions through September 30, 2026.
      </p>
    </div>
  );
}

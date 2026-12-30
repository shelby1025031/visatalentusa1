import type { Metadata } from "next";
import Link from "next/link";

// H-1B Statistics FY2026 hub. Every figure below is computed from the DOL
// FY2026 LCA disclosure file by scripts/generate-h1b-statistics-csv.py and
// matches public/data/h1b-statistics-fy2026.csv row for row. Definitions are
// labelled on-page; do not edit a number without regenerating the CSV.

export const metadata: Metadata = {
  title: "H-1B Statistics FY2026: Filings, Salaries, Wage Levels & Top Sponsors",
  description:
    "539,670 H-1B LCA filings in FY2026, a 97.9% LCA certification rate, and a $128,877 median offered wage on full-time certified filings — full-year statistics from official U.S. Department of Labor disclosure data, with methodology and a downloadable CSV.",
  alternates: { canonical: "https://visatalentusa.com/h1b-statistics" },
  openGraph: {
    title: "H-1B Statistics FY2026",
    description:
      "Full-year FY2026 H-1B statistics from DOL LCA disclosure data: filings, LCA certification rate, median pay, wage levels, top sponsors, states and titles.",
    url: "https://visatalentusa.com/h1b-statistics",
    type: "website",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://visatalentusa.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "H-1B Statistics FY2026",
        item: "https://visatalentusa.com/h1b-statistics",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "H-1B Statistics FY2026 (VisaTalentUSA)",
    description:
      "Aggregated FY2026 H-1B Labor Condition Application statistics derived from the U.S. Department of Labor LCA disclosure file: filing counts, LCA certification rate, offered-wage medians, wage-level distribution, top grouped employers, states and job titles.",
    url: "https://visatalentusa.com/h1b-statistics",
    creator: { "@type": "Organization", name: "VisaTalentUSA", url: "https://visatalentusa.com" },
    isBasedOn: "U.S. Department of Labor LCA disclosure data, FY2026 (full year)",
    temporalCoverage: "2025-10-01/2026-09-30",
    license: "https://creativecommons.org/licenses/by/4.0/",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: "https://visatalentusa.com/data/h1b-statistics-fy2026.csv",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How many H-1B filings were there in FY2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Employers filed 539,670 H-1B Labor Condition Applications (LCAs) in FY2026, according to the U.S. Department of Labor LCA disclosure file. Of those, 492,941 were strictly Certified and a further 35,324 were certified then later withdrawn — 528,265 certified at some point.",
        },
      },
      {
        "@type": "Question",
        name: "What is the H-1B LCA certification rate in FY2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "97.9% of FY2026 H-1B LCAs were certified at some point: 492,941 strictly Certified plus 35,324 certified then later withdrawn (528,265 of 539,670). This is the Department of Labor LCA stage only — it is not a USCIS petition approval rate, and an LCA is not a visa.",
        },
      },
      {
        "@type": "Question",
        name: "What is the median H-1B salary in FY2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The headline median is $128,877: the median annualised offered wage on full-time, strictly Certified FY2026 H-1B filings (n = 482,938 after outlier quarantine).",
        },
      },
      {
        "@type": "Question",
        name: "Which company filed the most H-1B LCAs in FY2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Amazon, with 25,214 FY2026 H-1B LCA filings across its grouped employer family and a median offered wage of $162,600 — more than Google (8,979) and Apple (7,362) combined.",
        },
      },
      {
        "@type": "Question",
        name: "What share of H-1B filings are wage Level I or II?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Among certified FY2026 filings that carry a wage level (472,223), 18.9% are Level I and 40.0% are Level II — 58.9% combined. Level III is 20.2% and Level IV is 20.9%.",
        },
      },
    ],
  },
];

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="mt-1 text-sm leading-snug text-slate-600">{label}</div>
    </div>
  );
}

const wageLevels = [
  { level: "Level I", filings: "89,233", share: 18.9, offered: "$86,154", prevailing: "$73,174", cushion: "~12%" },
  { level: "Level II", filings: "189,089", share: 40.0, offered: "$112,500", prevailing: "$101,837", cushion: "~2.4%" },
  { level: "Level III", filings: "95,433", share: 20.2, offered: "$135,465", prevailing: "$125,008", cushion: "~3.7%" },
  { level: "Level IV", filings: "98,468", share: 20.9, offered: "$169,100", prevailing: "$151,840", cushion: "~6.9%" },
];

const employers = [
  ["Amazon", "25,214", "$162,600"], ["Google", "8,979", "$197,000"], ["Apple", "7,362", "$175,892"],
  ["Cognizant", "7,076", "$113,630"], ["EY (Ernst & Young)", "6,661", "$160,121"],
  ["Microsoft", "6,067", "$177,350"], ["Meta (Facebook)", "5,999", "$214,032"],
  ["Deloitte", "5,807", "$133,973"], ["Infosys", "5,515", "$92,581"],
  ["Tata Consultancy Services (TCS)", "4,041", "$93,538"],
];

const states = [
  ["California", "103,214", "19.5%", "$167,369"], ["Texas", "78,769", "14.9%", "$115,752"],
  ["New York", "44,456", "8.4%", "$140,100"], ["Washington", "34,737", "6.6%", "$163,378"],
  ["New Jersey", "23,966", "4.5%", "$126,818"], ["Illinois", "21,718", "4.1%", "$108,675"],
  ["North Carolina", "20,470", "3.9%", "$116,908"],
];

const titles = [
  ["Software Engineer", "49,812", "$151,000"], ["Software Developer", "19,226", "$112,923"],
  ["Manager", "12,061", "$169,770"], ["Engineer", "9,049", "$136,282"],
  ["Data Engineer", "8,799", "$125,400"], ["Assistant Professor", "7,144", "$110,500"],
  ["Data Scientist", "7,041", "$138,000"],
];

function Table({ head, rows, caption }: { head: string[]; rows: string[][]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <caption className="pb-2 text-left text-sm text-slate-500">{caption}</caption>
        <thead>
          <tr>{head.map((h) => (
            <th key={h} className="border-b border-slate-300 px-3 py-2 text-left font-semibold text-slate-800">{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="odd:bg-slate-50">
              {r.map((c, i) => (
                <td key={i} className={`border-b border-slate-200 px-3 py-2 ${i === 0 ? "font-medium text-slate-900" : "text-slate-700"}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function H1BStatisticsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {jsonLd.map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">H-1B Statistics FY2026</h1>
      <p className="mt-4 leading-relaxed text-slate-700">
        Employers filed <strong>539,670 H-1B Labor Condition Applications (LCAs)</strong> in
        fiscal year 2026. <strong>492,941</strong> were strictly Certified, and a further{" "}
        <strong>35,324</strong> were certified then later withdrawn — 528,265 certified at
        some point, an <strong>LCA certification rate of 97.9%</strong> at the Department of
        Labor stage. The median annualised offered wage on full-time, strictly Certified
        filings was <strong>$128,877</strong> (n = 482,938). Amazon alone filed 25,214 LCAs at a $162,600 median.
        Every figure on this page comes from the official U.S. Department of Labor LCA disclosure
        file for full-year FY2026, with the denominator stated next to each number.
      </p>
      <p className="mt-3 text-sm text-slate-500">
        Last updated 20 December 2026 · Source: DOL LCA disclosure data, FY2026 full year ·{" "}
        <a href="/data/h1b-statistics-fy2026.csv" download className="font-medium text-blue-700 underline underline-offset-2">
          Download the CSV
        </a>{" "}
        (free to cite with credit to VisaTalentUSA)
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat value="539,670" label="H-1B LCA filings, FY2026 (all case statuses)" />
        <Stat value="97.9%" label="LCA certification rate — 492,941 strict Certified + 35,324 certified-withdrawn of 539,670 filings (DOL stage, not USCIS approval)" />
        <Stat value="$128,877" label="Median offered wage, full-time strict Certified filings, n = 482,938" />
        <Stat value="25,214" label="Amazon filings — largest grouped employer family, $162,600 median" />
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Pay distribution (Certified including Certified-Withdrawn)</h2>
      <p className="mt-3 leading-relaxed text-slate-700">
        Across the 528,265 filings certified at some point (492,941 strict Certified plus 35,324 certified then later withdrawn), the middle half of offered
        wages runs from $96,900 (25th percentile) to $165,131 (75th percentile). One in ten
        filings offers $77,189 or less; one in ten offers $210,000 or more. These are offered
        wages on the LCA, annualised — not total compensation, and not proof the job was filled.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Wage levels: 58.9% of filings are Level I or II</h2>
      <p className="mt-3 leading-relaxed text-slate-700">
        Among the 472,223 certified filings that carry a prevailing-wage level (89.4% of the
        certified-including-certified-withdrawn set), Level II is the modal filing at 40.0%. The median Level II filing offers
        only about 2.4% above its prevailing-wage floor — the thinnest cushion of any level,
        which is why the DOL prevailing-wage rule effective 9 February 2027 matters most there.
        Read the full analysis in{" "}
        <Link href="/blog/h1b-wage-level-salary-2027" className="font-medium text-blue-700 underline underline-offset-2">
          H-1B wage levels and salaries in 2027
        </Link>{" "}
        or check your own level with the{" "}
        <Link href="/tools/wage-level" className="font-medium text-blue-700 underline underline-offset-2">
          wage level checker
        </Link>.
      </p>
      <svg viewBox="0 0 720 232" role="img" aria-label="Share of certified FY2026 filings by wage level: Level I 18.9%, Level II 40.0%, Level III 20.2%, Level IV 20.9%" className="mt-6 w-full">
        {wageLevels.map((r, i) => {
          const y = 15 + i * 58;
          const w = Math.max(8, (r.share / 40) * 340);
          return (
            <g key={r.level}>
              <text x="0" y={y + 16} fontSize="15" fill="#334155">{r.level}</text>
              <rect x="110" y={y} width={w} height="26" fill="#1e40af" rx="4" />
              <text x={120 + w} y={y + 18} fontSize="15" fontWeight="bold" fill="#0f172a">{r.share.toFixed(1)}%</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-4">
        <Table
          caption="Certified set with a wage level (n = 472,223). Cushion = median filing-by-filing offered ÷ prevailing wage."
          head={["Wage level", "Filings", "Share", "Median offered", "Median prevailing", "Median cushion"]}
          rows={wageLevels.map((r) => [r.level, r.filings, `${r.share.toFixed(1)}%`, r.offered, r.prevailing, r.cushion])}
        />
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Top H-1B sponsors FY2026</h2>
      <p className="mt-3 leading-relaxed text-slate-700">
        Counts below group each employer&apos;s legal entities into one family (for example, all
        Amazon entities together), so they are larger than legal-entity counts elsewhere. Browse
        the <Link href="/sponsors" className="font-medium text-blue-700 underline underline-offset-2">Top 1,680 sponsor profiles</Link>{" "}
        for per-employer salaries and LCA certification rates, or use{" "}
        <Link href="/tools/sponsor-match" className="font-medium text-blue-700 underline underline-offset-2">Sponsor Match</Link>{" "}
        to find who sponsors your job title.
      </p>
      <div className="mt-4">
        <Table
          caption="All H-1B filings (n = 539,670), grouped employer families. Median = annualised offered wage."
          head={["Employer (grouped family)", "FY2026 filings", "Median offered wage"]}
          rows={employers}
        />
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Where the jobs are</h2>
      <p className="mt-3 leading-relaxed text-slate-700">
        California and Texas together account for about one in three certified filings
        (19.5% + 14.9% of the 528,265 certified-including-certified-withdrawn filings), but at very different pay: a $167,369 median in California
        against $115,752 in Texas.
      </p>
      <div className="mt-4">
        <Table
          caption="Certified including Certified-Withdrawn, by worksite state (n = 528,265 = 492,941 strict Certified + 35,324 certified-withdrawn)."
          head={["Worksite state", "Filings", "Share", "Median offered wage"]}
          rows={states}
        />
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Most-sponsored job titles</h2>
      <div className="mt-4">
        <Table
          caption="Certified including Certified-Withdrawn, by normalised job-title group (n = 528,265 = 492,941 strict Certified + 35,324 certified-withdrawn)."
          head={["Job title group", "Filings", "Median offered wage"]}
          rows={titles}
        />
      </div>
      <p className="mt-3 leading-relaxed text-slate-700">
        &ldquo;Software Engineer&rdquo; and &ldquo;Software Developer&rdquo; are separate title
        groups in the filings and pay very differently at the median ($151,000 vs $112,923) —
        title wording on the LCA is not cosmetic. See the{" "}
        <Link href="/blog/h1b-salary-database" className="font-medium text-blue-700 underline underline-offset-2">
          H-1B salary database guide
        </Link>.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Methodology and definitions</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
        <li><strong>Source.</strong> U.S. Department of Labor LCA disclosure file, FY2026 full year (553,859 rows across all programs; 539,670 H-1B). VisaTalentUSA coverage is FY2024–FY2026.</li>
        <li><strong>Strict Certified</strong> = case status Certified (492,941). <strong>Certified set (Certified including Certified-Withdrawn)</strong> = Certified or Certified - Withdrawn (528,265 = 492,941 + 35,324 certified then later withdrawn). Certified-withdrawn filings were certified first, so they count toward the LCA certification rate; excluding them would understate DOL certification. Headline counts use strict Certified first; tables built on that set say so and keep 528,265 as their denominator.</li>
        <li><strong>LCA certification rate</strong> = certified-including-certified-withdrawn set ÷ all H-1B filings. It measures only the DOL LCA step. It is not a USCIS petition approval rate, not a lottery selection rate, and an LCA does not guarantee sponsorship or a visa.</li>
        <li><strong>Salaries</strong> are annualised offered wages from the LCA (lower bound of the offered range). The $128,877 headline median covers full-time, strictly Certified filings only (n = 482,938 after quarantining 327 implausible unit-error values above $2,000,000; part-time filings are excluded, not annualised). Each table states its set; all-filings and certified-set medians are defined on the methodology page.</li>
        <li><strong>Wage-level shares</strong> use the 472,223 certified filings that carry a wage level (89.4% of the certified-including-certified-withdrawn set); filings without a level are excluded from those shares only.</li>
        <li><strong>Employers are grouped families</strong>, not single legal entities — the main reason our Amazon count (25,214) exceeds legal-entity counts on other sites. 59,190 grouped families have at least one certified-set filing.</li>
        <li><strong>Lottery odds elsewhere on this site are modelled estimates</strong> under the weighted-selection rule, not observed selection rates.</li>
        <li><strong>Download:</strong> <a href="/data/h1b-statistics-fy2026.csv" download className="font-medium text-blue-700 underline underline-offset-2">h1b-statistics-fy2026.csv</a> — every figure above plus top-25 employers and top-15 states/titles, each row with its denominator and definition. Cite as: VisaTalentUSA, H-1B Statistics FY2026, from DOL LCA disclosure data.</li>
      </ul>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Go deeper</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
        <li><Link href="/state-of-h1b-2026" className="font-medium text-blue-700 underline underline-offset-2">State of H-1B 2026 report</Link> — year-on-year story behind these numbers.</li>
        <li><a href="/h1b-wage-level-demotion-index" className="font-medium text-blue-700 underline underline-offset-2">H-1B Wage-Level Demotion Index</a> — modeled exposure of these filings to the February 9, 2027 wage floors.</li>
        <li><Link href="/tools/lottery-odds" className="font-medium text-blue-700 underline underline-offset-2">Lottery odds calculator</Link> — modelled selection odds by wage level.</li>
        <li><Link href="/tools/wage-level" className="font-medium text-blue-700 underline underline-offset-2">Wage level checker</Link> and <Link href="/blog/dol-prevailing-wage-rule-2026" className="font-medium text-blue-700 underline underline-offset-2">the 2027 prevailing-wage rule</Link>.</li>
        <li><Link href="/sponsors" className="font-medium text-blue-700 underline underline-offset-2">Top 1,680 H-1B sponsors</Link> · <Link href="/tools/cap-exempt-employers" className="font-medium text-blue-700 underline underline-offset-2">Cap-exempt employers</Link> · <Link href="/blog/h1b-lottery-2028" className="font-medium text-blue-700 underline underline-offset-2">FY2028 lottery guide</Link></li>
      </ul>
      <p className="mt-8 text-sm text-slate-500">
        Independent research from public DOL data; not affiliated with DOL or USCIS, and not legal advice.
      </p>
    </div>
  );
}

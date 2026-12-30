import type { Metadata } from "next";
import Link from "next/link";

// FY2028 Wage-Level Demotion Index. Every figure on this page comes from the
// Step 2 simulation of the FY2026 DOL LCA disclosure file (553,859 cases,
// 832,878 worksites) against modeled February 9, 2027 OEWS wage floors
// interpolated from BLS May 2025 OEWS percentiles. Floors are modeled, not
// official: DOL computes the 34th/88th percentiles from confidential BLS
// microdata. This page will be refreshed with the official DOL FLAG tables
// on February 9, 2027. Do not edit a number without re-running the model.

export const metadata: Metadata = {
  title: "H-1B Wage-Level Demotion Index: 79.5% of OEWS Filings Below the Feb 9, 2027 Floor (Modeled)",
  description:
    "Modeled on BLS May 2025 OEWS: 79.5% of OEWS-governed FY2026 H-1B filings (sensitivity range 74.5–83.3%), and 66.9% of all strict Certified full-time filings (a lower bound), sit below the February 9, 2027 wage floors. Employer, metro, lottery-tier and private-survey breakdowns with methodology and CSV.",
  alternates: { canonical: "https://visatalentusa.com/h1b-wage-level-demotion-index" },
  authors: [
    { name: "Muhammad Talha", url: "https://visatalentusa.com/author/muhammad-talha" },
  ],
  openGraph: {
    title: "H-1B Wage-Level Demotion Index",
    description:
      "Roughly four in five OEWS-governed FY2026 H-1B filings fall below the modeled February 9, 2027 wage floors. Full tables, methodology and downloadable CSV.",
    url: "https://visatalentusa.com/h1b-wage-level-demotion-index",
    type: "article",
    publishedTime: "2026-12-30",
    modifiedTime: "2026-12-30",
    authors: ["https://visatalentusa.com/author/muhammad-talha"],
    siteName: "VisaTalentUSA",
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://visatalentusa.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "H-1B Wage-Level Demotion Index",
        item: "https://visatalentusa.com/h1b-wage-level-demotion-index",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "H-1B Wage-Level Demotion Index (VisaTalentUSA)",
    description:
      "Modeled exposure of FY2026 H-1B Labor Condition Applications to the February 9, 2027 OEWS wage-level floors (91 FR 82032), derived from the U.S. Department of Labor FY2026 LCA disclosure and worksites files and BLS May 2025 OEWS percentiles.",
    url: "https://visatalentusa.com/h1b-wage-level-demotion-index",
    version: "1.0",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    creator: { "@type": "Organization", name: "VisaTalentUSA", url: "https://visatalentusa.com" },
    author: {
      "@type": "Person",
      name: "Muhammad Talha",
      url: "https://visatalentusa.com/author/muhammad-talha",
    },
    isBasedOn:
      "U.S. Department of Labor LCA disclosure data FY2026; BLS May 2025 OEWS; 91 FR 82032",
    temporalCoverage: "2025-10-01/2026-09-30",
    identifier: [
      "https://doi.org/10.5281/zenodo.25786791",
      "https://doi.org/10.5281/zenodo.25786790",
    ],
    sameAs: "https://zenodo.org/records/25786791",
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl:
          "https://visatalentusa.com/data/h1b-wage-level-demotion-index-fy2026.csv",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "H-1B Wage-Level Demotion Index: 79.5% of OEWS Filings Below the Feb 9, 2027 Floor (Modeled)",
    description:
      "Modeled exposure of FY2026 H-1B filings to the February 9, 2027 OEWS wage floors: 79.5% of OEWS-governed filings (range 74.5–83.3%) and 66.9% of all strict Certified full-time filings (a lower bound) sit below their new floor.",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    version: "1.0",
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
    image:
      "https://visatalentusa.com/h1b-wage-level-demotion-index/opengraph-image",
    mainEntityOfPage:
      "https://visatalentusa.com/h1b-wage-level-demotion-index",
    license: "https://creativecommons.org/licenses/by/4.0/",
  },
];

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="h-fit self-start rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-3xl font-bold tracking-tight text-blue-700">{value}</div>
      <div className="mt-1 text-sm leading-snug text-slate-600">{label}</div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-14 border-l-4 border-blue-700 pl-3 text-2xl font-bold tracking-tight text-slate-900">
      {children}
    </h2>
  );
}

function TableWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="w-full min-w-[640px] text-left text-sm [&>tbody>tr:nth-child(even)]:bg-slate-50 [&>tbody>tr]:transition-colors [&>tbody>tr:hover]:bg-blue-50">
        {children}
      </table>
    </div>
  );
}

const th = "px-4 py-3 font-semibold";
const td = "px-4 py-3";

// Petition basis: strict Certified full-time cohort, OEWS (A1) denominator.
const petition = [
  ["Continued employment only", "124,090", "162,004", "99,492", "77,365", "77.8%", "$22,594"],
  ["New employment only", "139,102", "222,885", "114,734", "89,351", "77.9%", "$23,242"],
  ["Change of employer (transfer) only", "86,731", "122,699", "77,833", "61,606", "79.2%", "$23,834"],
  ["Amended petition only", "84,577", "105,440", "76,018", "62,793", "82.6%", "$25,311"],
  ["Change of previous employment only", "39,491", "52,996", "31,159", "25,041", "80.4%", "$24,915"],
  ["New concurrent employment only", "559", "562", "424", "334", "78.8%", "$25,129"],
  ["Multi-basis (bulk LCAs)", "8,388", "280,820", "6,780", "6,575", "97.0%", "$23,241"],
];

// Top employers by cases. Three denominators kept separate: survey-exempt
// share of all filings, failure share of OEWS (A1) filings, failure share of
// all filings. Disposition rule: a case with any OEWS worksite is OEWS.
const employers = [
  ["Amazon.com Services LLC", "16,986", "24.7%", "65.6%", "49.3%"],
  ["Google LLC", "8,838", "35.7%", "63.9%", "41.0%"],
  ["Cognizant Technology Solutions US Corp", "7,031", "0.0%", "99.1%", "99.1%"],
  ["Apple Inc.", "6,417", "41.3%", "88.5%", "51.2%"],
  ["Ernst & Young U.S. LLP", "6,223", "1.5%", "37.3%", "36.7%"],
  ["Microsoft Corporation", "6,066", "4.8%", "68.0%", "64.7%"],
  ["Meta Platforms, Inc", "5,849", "15.4%", "47.8%", "40.4%"],
  ["Infosys Limited", "5,339", "0.0%", "99.91% (5,334 of 5,339)", "99.91%"],
  ["Deloitte Consulting LLP", "3,763", "12.4%", "70.2%", "61.5%"],
  ["JPMorgan Chase & Co.", "3,241", "31.8%", "63.7%", "43.5%"],
  ["Amazon Web Services, Inc.", "3,139", "17.0%", "55.8%", "46.4%"],
  ["Tesla, Inc.", "3,118", "6.2%", "47.6%", "44.6%"],
  ["NVIDIA Corporation", "2,962", "35.7%", "92.2%", "59.1%"],
  ["Amazon Development Center U.S., Inc.", "2,915", "19.4%", "73.0%", "58.8%"],
  ["Wal-Mart Associates, Inc.", "2,717", "31.5%", "30.6%", "20.9%"],
];

// Software Developers (15-1252), OEWS locations by metro.
const metros = [
  ["Chicago-Naperville-Elgin, IL-IN", "5,953", "88.3%", "$130,707", "$115,276", "1.024"],
  ["Dallas-Fort Worth-Arlington, TX", "26,193", "85.7%", "$126,090", "$115,607", "1.001"],
  ["Atlanta-Sandy Springs-Roswell, GA", "8,619", "82.4%", "$130,707", "$114,835", "1.007"],
  ["San Jose-Sunnyvale-Santa Clara, CA", "11,752", "81.5%", "$205,000", "$187,856", "1.043"],
  ["Seattle-Tacoma-Bellevue, WA", "19,644", "81.2%", "$180,150", "$145,213", "1.096"],
  ["Austin-Round Rock-San Marcos, TX", "8,032", "80.3%", "$140,000", "$114,843", "1.020"],
  ["San Francisco-Oakland-Fremont, CA", "12,988", "76.3%", "$210,000", "$171,830", "1.114"],
  ["New York-Newark-Jersey City, NY-NJ", "17,046", "73.5%", "$165,000", "$143,675", "1.060"],
];

// Weighted-lottery tier transition, cases. Rows: tier under current floors.
// Columns: tier under modeled Feb 9 floors. "Below Level I" means the offered
// wage sits below the modeled new Level I floor, so the filing would need a
// salary adjustment or a qualifying private wage survey at the next filing.
const lotteryRows: [string, string[]][] = [
  ["Below Level I", ["22,103", "0", "0", "0", "0"]],
  ["Level I", ["83,593", "29,730", "0", "0", "0"]],
  ["Level II", ["12,923", "106,859", "2,174", "79", "0"]],
  ["Level III", ["0", "15,638", "80,371", "3,222", "270"]],
  ["Level IV", ["0", "0", "18,984", "44,392", "33,588"]],
];

const publishers = [
  ["Aon / Radford (merged)", "23,377", "54.85%"],
  ["Willis Towers Watson (WTW)", "13,606", "31.92%"],
  ["Mercer", "3,142", "7.37%"],
  ["Pearl Meyer", "851", "2.00%"],
  ["ERI", "602", "1.41%"],
  ["All other publishers", "1,042", "2.44%"],
  ["Unknown (publisher blank)", "1", "0.00%"],
];

const waterfall = [
  ["OEWS-governed (A1)", "406,440", "84.16%"],
  ["Private survey only (A2)", "42,621", "8.83%"],
  ["Collective bargaining only (A2)", "5,898", "1.22%"],
  ["SCA only (A2)", "21", "0.00%"],
  ["DBA only (A2)", "17", "0.00%"],
  ["Mixed alternative sources (A2)", "14", "0.00%"],
  ["ACWIA higher-ed / research (A3)", "22,186", "4.59%"],
  ["Top-coded / unmapped (A4)", "5,544", "1.15%"],
  ["Quarantine (unit typos)", "197", "0.04%"],
  ["Total strict Certified full-time H-1B", "482,938", "100%"],
];

const related = [
  {
    href: "/blog/dol-prevailing-wage-rule-2026",
    title: "DOL Prevailing Wage Rule 2026: H-1B Pay Floors Published — Effective February 9, 2027",
    desc: "What the final rule changes, level by level, and when it bites.",
  },
  {
    href: "/blog/h1b-wage-level-salary-2027",
    title: "H-1B Wage Level Salary 2027: What Each Level Pays in Real FY2026 Filings",
    desc: "Offered wages at Levels I–IV in the same FY2026 filing data.",
  },
  {
    href: "/blog/h1b-salary-database",
    title: "H-1B Salary Database Guide 2026: How to Search, Read & Compare Real LCA Salaries",
    desc: "How to read the offered-wage figures behind this index.",
  },
];

export default function DemotionIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <p className="inline-block max-w-full rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold uppercase leading-relaxed tracking-wide text-blue-700">
        Data report · Modeled on BLS May 2025 OEWS · Refreshing to official DOL
        FLAG tables on February 9, 2027
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
        H-1B Wage-Level Demotion Index
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        By{" "}
        <Link
          href="/author/muhammad-talha"
          className="font-medium text-slate-700 underline underline-offset-2 hover:text-blue-700"
        >
          Muhammad Talha
        </Link>{" "}
        · Founder, HireSkys · Published December 30, 2026 · Version 1.0 ·
        Data: U.S. Department of Labor LCA disclosure, FY2026; BLS May 2025
        OEWS
      </p>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
      <p className="text-lg leading-relaxed text-slate-700">
        Roughly four in five OEWS-governed FY2026 H-1B filings sit below the
        wage floors that take effect on February 9, 2027. In our modeled
        central estimate, <strong>79.5% of OEWS-governed filings</strong>{" "}
        (406,440 cases; sensitivity range <strong>74.5–83.3%</strong>) fall
        below the new floor for their own certified wage level. Counted
        against <strong>all 482,938 strict Certified full-time H-1B
        filings</strong> — including the private-survey, collective-bargaining
        and ACWIA filings the OEWS floors do not govern — the share is{" "}
        <strong>66.9%</strong> (323,065 of 482,938). That 66.9% is a lower
        bound: ACWIA filings (22,186 cases) and top-coded or unmapped
        filings (5,544 cases) sit in the denominator but outside the
        numerator, because their February 9 exposure is unmodeled here. The
        median failing filing would need a{" "}
        <strong>$23,769</strong> annual raise to clear its new floor, and{" "}
        <strong>29.2%</strong> of OEWS-governed filings sit below even the
        modeled new Level I floor, requiring a salary adjustment or a
        qualifying private wage survey at the next filing.
      </p>
      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 leading-relaxed text-slate-700">
        These are modeled figures, not official ones. The February 9 floors
        are interpolated from public BLS May 2025 OEWS percentiles; the
        Department of Labor computes the exact 34th and 88th percentiles from
        confidential BLS microdata. We will replace every modeled figure on
        this page with the official DOL FLAG tables on February 9, 2027.
        Interpolation tilts the upper floors roughly 3% high in our
        back-test, so the true failure rate more likely sits in the lower
        half of the 74.5–83.3% range than above the 79.5% central estimate.
        Read the 79.5% as a compliance shortfall against a future floor,
        not as workers being demoted: no one&apos;s wage level changes
        until a new filing is made. The rule is prospective — it governs
        new filings on or after February 9, 2027, and it does not cancel
        or reopen an LCA that is already certified.
      </p>

        </div>
        <div className="grid grid-cols-1 items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-1">
          <Stat value="79.5%" label="OEWS-governed filings below their modeled Feb 9 floor (range 74.5–83.3%)" />
          <Stat value="66.9%" label="of all 482,938 strict Certified full-time filings — a lower bound (ACWIA and top-coded/unmapped cases unmodeled)" />
          <Stat value="$23,769" label="median annual raise needed among failing filings" />
          <Stat value="29.2%" label="below even the modeled new Level I floor" />
        </div>
      </div>

      {/* Headline range chart — labels staggered on three levels so the
          74.5 / 79.5 / 83.3 markers never collide. */}
      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <svg viewBox="0 0 720 205" className="h-auto w-full min-w-[640px]" role="img" aria-label="Sensitivity range: 74.5 percent at floors minus 3.89 percent, 79.5 percent central, 83.3 percent at floors plus 3.89 percent">
          <text x="0" y="18" fontSize="15" fontWeight="700" fill="#0f172a">
            Share of OEWS-governed filings below the modeled Feb 9 floor
          </text>
          {/* Central label above the bar */}
          <text x={60 + 600 * 0.795} y="48" fontSize="16" fontWeight="700" textAnchor="middle" fill="#1d4ed8">79.5% central</text>
          <line x1={60 + 600 * 0.795} y1="56" x2={60 + 600 * 0.795} y2="92" stroke="#1d4ed8" strokeWidth="2.5" />
          {/* Bar: full track, sensitivity band, central fill */}
          <rect x="60" y="66" width="600" height="28" rx="7" fill="#e2e8f0" />
          <rect x={60 + 600 * 0.745} y="66" width={600 * (0.833 - 0.745)} height="28" fill="#93c5fd" />
          <rect x="60" y="66" width={600 * 0.795} height="28" rx="7" fill="#1d4ed8" />
          {/* Endpoint ticks and labels below the bar, offset outward */}
          <line x1={60 + 600 * 0.745} y1="94" x2={60 + 600 * 0.745} y2="108" stroke="#334155" strokeWidth="2" />
          <line x1={60 + 600 * 0.833} y1="94" x2={60 + 600 * 0.833} y2="108" stroke="#334155" strokeWidth="2" />
          <text x={60 + 600 * 0.745 - 6} y="128" fontSize="14" fontWeight="600" textAnchor="end" fill="#334155">74.5%</text>
          <text x={60 + 600 * 0.833 + 6} y="128" fontSize="14" fontWeight="600" textAnchor="start" fill="#334155">83.3%</text>
          <text x="60" y="160" fontSize="12.5" fill="#64748b">
            Range = modeled floors shifted ±3.89%, the LCA-weighted back-test error.
          </text>
          <text x="60" y="182" fontSize="12.5" fill="#64748b">
            DOL&apos;s own estimate is about 80%.
          </text>
        </svg>
      </div>

      <SectionTitle>Transfers and extensions carry the shock</SectionTitle>
      <p className="mt-3 w-full text-[17px] leading-8 text-slate-700">
        The headline is not a lottery story. Change-of-employer filings fail
        at 79.2% and continued-employment filings at 77.8% under the modeled
        floors — workers already in the United States, whose next transfer,
        extension or amendment filing must clear the new floor for the same
        job. New-employment filings, which already survived the March 2026
        wage-weighted lottery, fail at 77.9%; that figure is a lower bound
        for the unselected FY2028 applicant pool.
      </p>
      <TableWrap>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className={th}>Petition basis</th>
            <th className={th}>Cases</th>
            <th className={th}>Positions</th>
            <th className={th}>OEWS cases</th>
            <th className={th}>Below floor</th>
            <th className={th}>Share of OEWS</th>
            <th className={th}>Median gap</th>
          </tr>
        </thead>
        <tbody>
          {petition.map((r) => (
            <tr key={r[0]} className="border-t border-slate-100">
              <td className={`${td} font-medium text-slate-900`}>{r[0]}</td>
              {r.slice(1).map((c, i) => (
                <td key={i} className={td}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <p className="mt-2 w-full text-sm leading-relaxed text-slate-500">
        Multi-basis filings are 1.7% of cases but hold a disproportionate share
        of requested positions; cases and positions are reported side by side
        throughout this report for that reason.
      </p>

      <SectionTitle>Employers: the private-survey shield, in three denominators</SectionTitle>
      <p className="mt-3 w-full text-[17px] leading-8 text-slate-700">
        Employers that price prevailing wages from a qualifying private survey
        are not governed by the OEWS floors, so their all-filings failure
        share is far below their OEWS-only share. Google&apos;s OEWS filings
        fail at 63.9%, but 35.7% of its filings are survey-priced, bringing
        its all-filings share to 41.0%. Cognizant and Infosys, with no survey
        shield in this cohort, sit at 99.1% and 99.91% (5,334 of 5,339 cases)
        respectively. Legal entity names are shown exactly as filed with DOL.
      </p>
      <TableWrap>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className={th}>Employer (as filed)</th>
            <th className={th}>Cases</th>
            <th className={th}>% survey-exempt</th>
            <th className={th}>% of OEWS filings below floor</th>
            <th className={th}>% of all filings below floor</th>
          </tr>
        </thead>
        <tbody>
          {employers.map((r) => (
            <tr key={r[0]} className="border-t border-slate-100">
              <td className={`${td} font-medium text-slate-900`}>{r[0]}</td>
              {r.slice(1).map((c, i) => (
                <td key={i} className={td}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <p className="mt-2 w-full text-sm leading-relaxed text-slate-500">
        Employer names are the exact DOL legal entity names as filed on the
        LCA. There is no parent-company rollup: related entities (for
        example, the separate Amazon entities above) are reported as the
        distinct legal entities that filed, so a parent group&apos;s total
        exposure is the sum of its entities&apos; rows, not any single row.
      </p>

      <SectionTitle>Metros: offers priced at the old floor fail first</SectionTitle>
      <p className="mt-3 w-full text-[17px] leading-8 text-slate-700">
        For Software Developers, the deepest exposure is not in the cheapest
        metros — it is where offers are priced closest to the old prevailing
        wage. Dallas–Fort Worth offers sit at a median 1.001× the prevailing
        wage and fail at 85.7%; San Jose offers sit at 1.043× and fail at
        81.5%, despite far higher salaries. New York, at 1.060×, fails least
        among the large metros shown.
      </p>
      <TableWrap>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className={th}>Metro (Software Developers, 15-1252)</th>
            <th className={th}>OEWS locations</th>
            <th className={th}>Below floor</th>
            <th className={th}>Median offered wage</th>
            <th className={th}>Median modeled new Level I</th>
            <th className={th}>Offer / prevailing wage</th>
          </tr>
        </thead>
        <tbody>
          {metros.map((r) => (
            <tr key={r[0]} className="border-t border-slate-100">
              <td className={`${td} font-medium text-slate-900`}>{r[0]}</td>
              {r.slice(1).map((c, i) => (
                <td key={i} className={td}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </TableWrap>

      <SectionTitle>Weighted lottery: most filings lose at least one tier</SectionTitle>
      <p className="mt-3 w-full text-[17px] leading-8 text-slate-700">
        Under the wage-weighted lottery, the offered wage sets the entry
        weight. Re-pricing FY2026 offers against the modeled February 9
        floors, 79.9% of filings lose at least one tier and the mean tier
        falls from 2.30 to 1.40. Among new-employment filings only, 77.9%
        lose a tier (mean 2.07 to 1.21) — a lower bound, because those
        filings already survived March 2026 weighted selection. A filing
        below the modeled new Level I floor would need a salary adjustment,
        or a qualifying private wage survey (which registers at Level I
        weight), before it could be filed.
      </p>
      <TableWrap>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className={th}>Tier under current floors ↓ / modeled Feb 9 floors →</th>
            <th className={th}>Below Level I</th>
            <th className={th}>Level I</th>
            <th className={th}>Level II</th>
            <th className={th}>Level III</th>
            <th className={th}>Level IV</th>
          </tr>
        </thead>
        <tbody>
          {lotteryRows.map(([label, cells]) => (
            <tr key={label} className="border-t border-slate-100">
              <td className={`${td} font-medium text-slate-900`}>{label}</td>
              {cells.map((c, i) => (
                <td key={i} className={td}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </TableWrap>

      <SectionTitle>The private-survey escape hatch has one dominant vendor</SectionTitle>
      <p className="mt-3 w-full text-[17px] leading-8 text-slate-700">
        Of the 42,621 survey-priced filings in the cohort, 54.85% name an
        Aon / Radford survey as the wage source — more than half the escape
        hatch runs through one vendor. The shield is not free of the new
        floors&apos; gravity: 51.1% of survey prevailing wages sit below the
        modeled new OEWS Level I floor, and 40.1% of the actual offered wages
        on those filings do too. Survey filings are reported separately
        throughout and are never counted as OEWS failures.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <svg viewBox="0 0 720 190" className="h-auto w-full min-w-[640px]" role="img" aria-label="Private survey publisher shares: Aon Radford 54.85 percent, WTW 31.92 percent, Mercer 7.37 percent">
          <text x="0" y="18" fontSize="14" fontWeight="700" fill="#0f172a">
            Share of 42,621 survey-priced filings, by publisher
          </text>
          {[
            ["Aon / Radford", 54.85, "#1d4ed8"],
            ["Willis Towers Watson", 31.92, "#60a5fa"],
            ["Mercer", 7.37, "#93c5fd"],
            ["All others", 5.86, "#cbd5e1"],
          ].map(([label, share, color], i) => (
            <g key={label as string}>
              <text x="0" y={52 + i * 34} fontSize="13" fill="#334155">{label}</text>
              <rect x="190" y={40 + i * 34} width={(share as number) * 8} height="18" rx="4" fill={color as string} />
              <text x={198 + (share as number) * 8} y={54 + i * 34} fontSize="13" fontWeight="700" fill="#0f172a">
                {(share as number).toFixed(2)}%
              </text>
            </g>
          ))}
        </svg>
      </div>
      <TableWrap>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className={th}>Survey publisher (merged)</th>
            <th className={th}>Cases</th>
            <th className={th}>Share of 42,621</th>
          </tr>
        </thead>
        <tbody>
          {publishers.map((r) => (
            <tr key={r[0]} className="border-t border-slate-100">
              <td className={`${td} font-medium text-slate-900`}>{r[0]}</td>
              <td className={td}>{r[1]}</td>
              <td className={td}>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </TableWrap>

      <SectionTitle>How this index is built</SectionTitle>
      <div className="mt-5 grid items-start gap-4 leading-relaxed text-slate-600 lg:grid-cols-2 [&>p]:h-fit [&>p]:rounded-xl [&>p]:border [&>p]:border-slate-200 [&>p]:bg-white [&>p]:p-5 [&>p]:shadow-sm">
        <p>
          <strong className="text-slate-900">Cohort.</strong> Strict Certified,
          full-time H-1B filings from the FY2026 DOL LCA disclosure file,
          joined to the FY2026 worksites file (553,859 cases, 832,878
          worksites, 100% case-level join). After wage-hygiene quarantine the
          cohort is 482,938 cases and 947,406 positions, with a headline
          median offered wage of $128,877. Compliance is evaluated per
          worksite, against that worksite&apos;s own offered wage and its own
          OEWS area — never by state, and never by applying one location&apos;s
          wage to another. Baseline genuine non-compliance in this cohort is
          zero, so every failure below the new floors is the rule&apos;s effect,
          not a pre-existing violation.
        </p>
        <p>
          <strong className="text-slate-900">Modeled floors.</strong> Level I
          is interpolated at the 34th percentile and Level IV at the 88th
          from BLS May 2025 OEWS percentile knots (10/25/50/75/90), with
          Levels II and III set by the statutory equal-thirds rule. The
          interpolation method was chosen by an LCA-weighted back-test
          (15,520 cells); its largest weighted median error, 3.89%, sets the
          sensitivity band on the headline. Old DOL levels were means of wage
          thirds, not percentiles, which is why the back-test runs on BLS
          knots rather than against the old published levels. 2.6% of OEWS
          locations had no matching BLS cell and use a flagged fallback;
          dropping them moves the headline from 79.5% to 80.0%.
        </p>
        <p>
          <strong className="text-slate-900">What is excluded, and why.</strong>{" "}
          Private-survey, collective-bargaining, SCA and DBA filings are not
          governed by the OEWS floors and are never counted as failures.
          ACWIA university and research filings (22,186 cases) use a separate
          wage universe; their February 9 shock is not modeled here and is
          disclosed as out of scope. Top-coded and unmapped cells (5,544
          cases) follow the regulatory fallback in 20 CFR 656.40(b)(2)(i)(D).
          Part-time filings are excluded from annual medians.
        </p>
        <p>
          <strong className="text-slate-900">Pay-range caveat.</strong> The
          legal floor of an LCA wage range is its bottom, and every figure
          here is computed on that bottom. In 16.4% of failing cases, the top
          of the wage range already stated on the LCA clears the modeled new
          floor — meaning there is headroom to meet the new floor at the next
          filing without raising the stated band.
        </p>
        <p>
          <strong className="text-slate-900">Against DOL&apos;s own
          estimates.</strong> DOL estimates 77.5% of certified positions
          (FY2020–FY2024) sit below the new levels; our closest comparable
          unit, single-worker OEWS filings in FY2026, is 78.9%. DOL&apos;s
          roughly $14,000 figure is its estimated annual wage transfer per
          worker across all workers; our comparable mean gap is $18,809 per
          position across the full cohort. The difference reflects the later
          data year, our per-case maximum-location gap, and the stricter
          cohort, and it is not fully explained — we disclose it rather than
          reconcile it away. DOL&apos;s separate roughly $19,000 figure is the
          pre-existing gap between U.S. worker wages and assigned prevailing
          wage levels, not a transfer estimate.
        </p>
        <p>
          <strong className="text-slate-900">Limits.</strong> An LCA is an
          employer attestation, not an approved petition or a lottery entry;
          filings can cover multiple positions or go unused. New-employment
          filings already survived March 2026 weighted selection, so their
          tier-loss rates are lower bounds. As of December 30, 2026, no court
          has enjoined the February 9, 2027 floors; litigation remains
          possible and this page will be updated if that changes. Full
          definitions are on our{" "}
          {/* Plain anchor: /methodology is ad-free; a full page load keeps
              any already-loaded Auto Ads script off it. */}
          <a href="/methodology" className="text-blue-700 underline underline-offset-2">
            methodology page
          </a>
          .
        </p>
        <p>
          <strong className="text-slate-900">Official sources.</strong>{" "}
          <a href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals" className="text-blue-700 underline underline-offset-2">
            DOL prevailing-wage final rule, 91 FR 82032
          </a>{" "}
          (December 11, 2026; effective February 9, 2027);{" "}
          <a href="https://www.federalregister.gov/documents/2025/12/29/2025-23853/weighted-selection-process-for-registrants-and-petitioners-seeking-to-file-cap-subject-h-1b" className="text-blue-700 underline underline-offset-2">
            DHS weighted-selection final rule, 90 FR 60864
          </a>{" "}
          (December 29, 2025);{" "}
          <a href="https://www.ecfr.gov/current/title-20/chapter-V/part-656/subpart-D/section-656.40" className="text-blue-700 underline underline-offset-2">
            20 CFR 656.40
          </a>{" "}
          (prevailing-wage determination);{" "}
          <a href="https://www.ecfr.gov/current/title-8/part-214/section-214.2" className="text-blue-700 underline underline-offset-2">
            8 CFR 214.2
          </a>{" "}
          (H-1B requirements, including weighted selection at paragraph
          (h)(8)(iii));{" "}
          <a href="https://www.dol.gov/agencies/eta/foreign-labor/performance" className="text-blue-700 underline underline-offset-2">
            DOL OFLC LCA disclosure data
          </a>
          ; and{" "}
          <a href="https://www.bls.gov/oes/tables.htm" className="text-blue-700 underline underline-offset-2">
            BLS Occupational Employment and Wage Statistics, May 2025
          </a>
          .
        </p>
      </div>

      <SectionTitle>Cohort disposition</SectionTitle>
      <TableWrap>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className={th}>Disposition</th>
            <th className={th}>Cases</th>
            <th className={th}>Share</th>
          </tr>
        </thead>
        <tbody>
          {waterfall.map((r) => (
            <tr key={r[0]} className="border-t border-slate-100">
              <td className={`${td} font-medium text-slate-900`}>{r[0]}</td>
              <td className={td}>{r[1]}</td>
              <td className={td}>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <p className="mt-2 w-full text-sm leading-relaxed text-slate-500">
        A case with any OEWS worksite is OEWS-governed, even if another
        worksite is survey-priced (1,763 such cases). One rule governs every
        table on this page.
      </p>

      <div className="mt-10 rounded-xl border border-blue-200 bg-blue-50 p-5">
        <h2 className="text-lg font-bold text-slate-900">Download the data</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          Every table on this page, in one CSV, under CC BY 4.0. Cite as:
          VisaTalentUSA, H-1B Wage-Level Demotion Index (modeled on BLS May
          2025 OEWS; refreshing to official DOL FLAG tables on February 9,
          2027). Dataset DOI: https://doi.org/10.5281/zenodo.25786791
        </p>
        <p className="mt-2 text-sm font-medium text-slate-700">
          This is modeled research, not legal advice.
        </p>
        <a
          href="/data/h1b-wage-level-demotion-index-fy2026.csv"
          className="mt-3 inline-block rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Download CSV
        </a>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-lg font-bold text-slate-900">How to cite</h2>
        <p className="mt-2 rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-700">
          Muhammad Talha, &ldquo;H-1B Wage-Level Demotion Index,&rdquo;
          VisaTalentUSA, Version 1.0, December 30, 2026.
          https://visatalentusa.com/h1b-wage-level-demotion-index (modeled
          on BLS May 2025 OEWS; refreshing to official DOL FLAG tables on
          February 9, 2027). Dataset DOI (Version 1.0.0):{" "}
          <a
            href="https://doi.org/10.5281/zenodo.25786791"
            className="font-medium text-blue-700 underline underline-offset-2"
          >
            https://doi.org/10.5281/zenodo.25786791
          </a>
          . Data licensed under CC BY 4.0.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Concept DOI (always resolves to the latest release, including
          the February 9, 2027 official FLAG refresh):{" "}
          <a
            href="https://doi.org/10.5281/zenodo.25786790"
            className="font-medium text-blue-700 underline underline-offset-2"
          >
            https://doi.org/10.5281/zenodo.25786790
          </a>
          .
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Press contact:{" "}
          <a
            href="mailto:contact@visatalentusa.com"
            className="font-medium text-blue-700 underline underline-offset-2"
          >
            contact@visatalentusa.com
          </a>
        </p>
      </div>

      <SectionTitle>Related reading</SectionTitle>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {related.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className="h-fit self-start rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50"
          >
            <p className="font-semibold leading-snug text-slate-900">{r.title}</p>
            <p className="mt-2 text-sm leading-snug text-slate-600">{r.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

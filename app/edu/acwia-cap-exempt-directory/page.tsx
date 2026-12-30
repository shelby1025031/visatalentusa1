import type { Metadata } from "next";
import DirectoryClient from "./DirectoryClient";

// FY2026 ACWIA Institutional Employer Explorer (Step 5). Ad-free route:
// listed in NO_ADS_PATHS (app/AdSenseScript.tsx, app/Header.tsx); inbound
// links from ad-bearing pages must be plain <a> anchors. Cohort: FY2026
// H-1B, strict Certified, full-time, ACWIA disposition A3 (n=22,186 of the
// 482,938 clean cohort), 2,307 exact DOL legal-entity employer names.
// Wording locks: "2,307 ACWIA-Matched" (never a complete-universe claim) and
// "LCA certification rate" (never "approval rate").

export const metadata: Metadata = {
  title: "2,307 ACWIA-Matched FY2026 Employers: Cap-Exempt H-1B Directory",
  description:
    "Filterable directory of the 2,307 ACWIA-matched FY2026 H-1B employers — universities, teaching hospitals and research institutions behind 22,186 strict Certified full-time filings. Filter by state, metro and SOC code; open CSV download. ACWIA matching does not by itself establish statutory cap-exemption.",
  alternates: {
    canonical: "https://visatalentusa.com/edu/acwia-cap-exempt-directory",
  },
  authors: [
    { name: "Muhammad Talha", url: "https://visatalentusa.com/author/muhammad-talha" },
  ],
  openGraph: {
    title: "2,307 ACWIA-Matched FY2026 Employers",
    description:
      "FY2026 cap-exempt-track H-1B filing data for university advisors and F-1/OPT graduates: 22,186 filings, filterable by state, metro and occupation, with CSV.",
    url: "https://visatalentusa.com/edu/acwia-cap-exempt-directory",
    type: "website",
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
      { "@type": "ListItem", position: 2, name: "University Advisor & ISSS Hub", item: "https://visatalentusa.com/edu" },
      {
        "@type": "ListItem",
        position: 3,
        name: "2,307 ACWIA-Matched FY2026 Employers",
        item: "https://visatalentusa.com/edu/acwia-cap-exempt-directory",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "2,307 ACWIA-Matched FY2026 Employers (VisaTalentUSA)",
    description:
      "Employer-level aggregation of 22,186 strict Certified full-time FY2026 H-1B Labor Condition Applications matched to the Department of Labor ACWIA wage tables, across 2,307 exact DOL legal-entity employer names, with worksite states, metro areas, SOC codes and median offered wages.",
    url: "https://visatalentusa.com/edu/acwia-cap-exempt-directory",
    version: "1.0",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    creator: { "@type": "Organization", name: "VisaTalentUSA", url: "https://visatalentusa.com" },
    author: {
      "@type": "Person",
      name: "Muhammad Talha",
      url: "https://visatalentusa.com/author/muhammad-talha",
    },
    isBasedOn: "U.S. Department of Labor LCA disclosure and worksites data FY2026; DOL ACWIA wage tables",
    temporalCoverage: "2025-10-01/2026-09-30",
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: "https://visatalentusa.com/data/acwia-fy2026-employers.csv",
      },
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: "https://visatalentusa.com/data/acwia-fy2026-employers.json",
      },
    ],
  },
];

// Top 15 by FY2026 filing volume, rendered statically so the page carries
// real content without JavaScript. Regenerate from the Step 5 export.
const TOP_EMPLOYERS = [
  {
    "n": "The Leland Stanford, Jr University",
    "c": "Stanford",
    "s": "CA",
    "cases": 333,
    "pos": 333,
    "loc": 397,
    "med": 88426,
    "top": [
      "19-1029 Molecular and Cellular Biologists",
      "19-1021 Biochemists and Biophysicists"
    ]
  },
  {
    "n": "Washington University",
    "c": "St. Louis",
    "s": "MO",
    "cases": 305,
    "pos": 305,
    "loc": 425,
    "med": 69139,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "25-1071 Health Specialties Teachers, Postsecondary"
    ]
  },
  {
    "n": "University of Michigan",
    "c": "Ann Arbor",
    "s": "MI",
    "cases": 282,
    "pos": 282,
    "loc": 417,
    "med": 70000,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1029 Molecular and Cellular Biologists"
    ]
  },
  {
    "n": "ST. JUDE CHILDREN'S RESEARCH HOSPITAL",
    "c": "MEMPHIS",
    "s": "TN",
    "cases": 266,
    "pos": 266,
    "loc": 323,
    "med": 78000,
    "top": [
      "19-1021 Biochemists and Biophysicists",
      "19-1029 Bioinformatics Scientists"
    ]
  },
  {
    "n": "TRUSTEES OF THE UNIVERSITY OF PENNSYLVANIA",
    "c": "PHILADELPHIA",
    "s": "PA",
    "cases": 259,
    "pos": 259,
    "loc": 387,
    "med": 79500,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1021 Biochemists and Biophysicists"
    ]
  },
  {
    "n": "Johns Hopkins University",
    "c": "Baltimore",
    "s": "MD",
    "cases": 237,
    "pos": 237,
    "loc": 332,
    "med": 73050,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1029 Molecular and Cellular Biologists"
    ]
  },
  {
    "n": "Mayo Clinic",
    "c": "Rochester",
    "s": "MN",
    "cases": 223,
    "pos": 223,
    "loc": 283,
    "med": 91204,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "29-2011 Medical and Clinical Laboratory Technologists"
    ]
  },
  {
    "n": "UT Southwestern Medical Center",
    "c": "Dallas",
    "s": "TX",
    "cases": 209,
    "pos": 209,
    "loc": 247,
    "med": 73000,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1029 Molecular and Cellular Biologists"
    ]
  },
  {
    "n": "Icahn School of Medicine at Mount Sinai",
    "c": "New York",
    "s": "NY",
    "cases": 207,
    "pos": 207,
    "loc": 289,
    "med": 94740,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1029 Bioinformatics Scientists"
    ]
  },
  {
    "n": "The University of Iowa",
    "c": "Iowa City",
    "s": "IA",
    "cases": 206,
    "pos": 206,
    "loc": 225,
    "med": 78900,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "29-9099 Healthcare Practitioners and Technical Workers, All Other"
    ]
  },
  {
    "n": "General Hospital Corporation",
    "c": "SOMERVILLE",
    "s": "MA",
    "cases": 205,
    "pos": 205,
    "loc": 274,
    "med": 75275,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1021 Biochemists and Biophysicists"
    ]
  },
  {
    "n": "Yale University",
    "c": "New Haven",
    "s": "CT",
    "cases": 205,
    "pos": 205,
    "loc": 489,
    "med": 78500,
    "top": [
      "19-1029 Molecular and Cellular Biologists",
      "19-1042 Medical Scientists, Except Epidemiologists"
    ]
  },
  {
    "n": "Brookhaven National Laboratory",
    "c": "Upton",
    "s": "NY",
    "cases": 198,
    "pos": 198,
    "loc": 198,
    "med": 100952,
    "top": [
      "19-2012 Physicists",
      "19-2032 Materials Scientists"
    ]
  },
  {
    "n": "Northwestern University",
    "c": "Evanston",
    "s": "IL",
    "cases": 198,
    "pos": 198,
    "loc": 219,
    "med": 70000,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1021 Biochemists and Biophysicists"
    ]
  },
  {
    "n": "University of Pittsburgh",
    "c": "Pittsburgh",
    "s": "PA",
    "cases": 183,
    "pos": 183,
    "loc": 244,
    "med": 67232,
    "top": [
      "19-1042 Medical Scientists, Except Epidemiologists",
      "19-1029 Molecular and Cellular Biologists"
    ]
  }
];

export default function AcwiaDirectoryPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="text-sm text-slate-500">
        <a href="/edu" className="font-medium text-blue-700 hover:underline">
          ← University Advisor &amp; ISSS Hub
        </a>
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
        2,307 ACWIA-Matched FY2026 Employers
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        By{" "}
        <a href="/author/muhammad-talha" className="font-medium text-blue-700 hover:underline">
          Muhammad Talha
        </a>{" "}
        · Updated December 30, 2026 · Ad-free, no login
      </p>
      <p className="mt-5 text-[17px] leading-relaxed text-slate-700">
        Universities, teaching hospitals and research institutions file
        H-1B petitions on the cap-exempt track when they qualify under INA
        § 214(g)(5) — outside the annual cap and the weighted lottery.
        This directory aggregates the FY2026 filings that matched the
        Department of Labor&apos;s ACWIA wage tables:{" "}
        <strong>22,186 strict Certified full-time cases</strong> covering{" "}
        <strong>23,257 positions</strong> at{" "}
        <strong>2,307 employers</strong> (exact DOL legal-entity names, no
        parent rollup), across 32,721 worksite locations. The median
        offered wage across these filings was <strong>$80,000</strong>.
        Filter by worksite state, metro area or occupation below, or
        download the open dataset.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="/data/acwia-fy2026-employers.csv"
          className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Download CSV (2,307 employers)
        </a>
        <a
          href="/data/acwia-fy2026-employers.json"
          className="rounded-lg border border-blue-700 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50"
        >
          Download JSON
        </a>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Data licensed under CC BY 4.0. Source: U.S. Department of Labor
        FY2026 LCA disclosure and worksites files.
      </p>

      <div className="mt-8 rounded-xl border border-amber-300 bg-amber-50 p-5">
        <h2 className="text-lg font-bold text-slate-900">Read this before advising</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>ACWIA-matched ≠ statutory cap-exempt.</strong> Appearing
            here means the filing&apos;s prevailing wage came from the DOL
            ACWIA wage tables. Cap-exemption itself is determined by USCIS
            on Form I-129 under INA § 214(g)(5) — confirm with employer HR
            or counsel. Some cap-exempt employers (for example unionized
            residencies and public schools under collective bargaining
            agreements) do not appear here at all, so this is a
            conservative empirical subset, not the full universe.
          </li>
          <li>
            <strong>No E-Verify status.</strong> LCA data does not record
            E-Verify enrollment, which the 24-month STEM OPT extension
            requires. Check the{" "}
            <a
              href="https://www.e-verify.gov/about-e-verify/e-verify-data/e-verify-employer-search"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 hover:underline"
            >
              official E-Verify Employer Search
            </a>
            .
          </li>
          <li>
            <strong>Past filings are not job openings.</strong> FY2026
            volume shows historical sponsorship activity, not current
            vacancies or OPT hiring intent. Cross-check petition outcomes
            in the{" "}
            <a
              href="https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 hover:underline"
            >
              USCIS H-1B Employer Data Hub
            </a>
            .
          </li>
        </ul>
      </div>

      <h2 className="mt-12 border-l-4 border-blue-700 pl-3 text-2xl font-bold text-slate-900">
        Largest FY2026 filers
      </h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Employer (exact DOL legal-entity name)</th>
              <th scope="col" className="px-4 py-3 font-semibold">City, State</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">FY2026 cases</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Positions</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Worksite locations</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Median offered wage</th>
              <th scope="col" className="px-4 py-3 font-semibold">Top occupations</th>
            </tr>
          </thead>
          <tbody>
            {TOP_EMPLOYERS.map((r, i) => (
              <tr key={r.n} className={i % 2 ? "bg-slate-50/60" : "bg-white"}>
                <td className="px-4 py-3 font-medium text-slate-900">{r.n}</td>
                <td className="px-4 py-3 text-slate-600">
                  {r.c}
                  {r.s ? `, ${r.s}` : ""}
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{r.cases.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.pos.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.loc.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {r.med ? `$${r.med.toLocaleString("en-US")}` : "—"}
                </td>
                <td className="px-4 py-3 text-slate-600">{r.top.join("; ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 border-l-4 border-blue-700 pl-3 text-2xl font-bold text-slate-900">
        Explore all 2,307 employers
      </h2>
      <DirectoryClient />

      <h2 className="mt-12 border-l-4 border-blue-700 pl-3 text-2xl font-bold text-slate-900">
        Methodology in brief
      </h2>
      <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
        Cohort: FY2026 H-1B Labor Condition Applications, strict Certified
        status, full-time, wage-cleaned (n=482,938). Each case was assigned
        one disposition by worksite priority; the ACWIA cohort (A3,
        n=22,186) is the set whose prevailing wage matched the DOL ACWIA
        education wage tables. Employers are exact DOL legal-entity names
        with no parent rollup, so a university system may appear as
        several entities. Part-time ACWIA filings (891 cases, 263
        employers) are excluded from this directory. Full method:{" "}
        <a href="/methodology" className="font-medium text-blue-700 hover:underline">
          visatalentusa.com/methodology
        </a>
        . Official wage tables:{" "}
        <a
          href="https://flag.dol.gov/wage-data/wage-search"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-blue-700 hover:underline"
        >
          DOL FLAG Wage Search
        </a>
        ; student guidance:{" "}
        <a
          href="https://studyinthestates.dhs.gov/stem-opt-hub"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-blue-700 hover:underline"
        >
          Study in the States
        </a>
        .
      </p>
      <p className="mt-4 text-sm text-slate-500">
        General information only, not legal advice. Confirm cap-exemption,
        E-Verify enrollment and current openings with the employer, your
        DSO, or an immigration attorney.
      </p>
    </main>
  );
}

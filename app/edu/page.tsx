import type { Metadata } from "next";

// University Advisor & ISSS Hub (Step 5). Ad-free by owner decision: this
// route is in NO_ADS_PATHS (app/AdSenseScript.tsx and app/Header.tsx), and
// every inbound link from an ad-bearing page must be a plain <a> anchor so
// a full page load drops any already-loaded Auto Ads script. Figures come
// from the FY2026 DOL LCA disclosure file (strict Certified full-time clean
// cohort, n=482,938); ACWIA cohort A3 n=22,186. Do not edit a number
// without re-running the export.

export const metadata: Metadata = {
  title: "University Advisor & ISSS Hub: Cap-Exempt H-1B Data for F-1 and OPT Students",
  description:
    "Ad-free H-1B data resources for university advisors, DSOs and Class of 2027 F-1/OPT graduates: the 2,307 ACWIA-matched FY2026 employers (22,186 filings), the February 9, 2027 wage-floor study, and official .gov links. No login, no email gate.",
  alternates: { canonical: "https://visatalentusa.com/edu" },
  authors: [
    { name: "Muhammad Talha", url: "https://visatalentusa.com/author/muhammad-talha" },
  ],
  openGraph: {
    title: "University Advisor & ISSS Hub — VisaTalentUSA",
    description:
      "Ad-free cap-exempt H-1B data for advisors and F-1/OPT graduates, built from FY2026 Department of Labor disclosure data.",
    url: "https://visatalentusa.com/edu",
    type: "website",
    siteName: "VisaTalentUSA",
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://visatalentusa.com/" },
    { "@type": "ListItem", position: 2, name: "University Advisor & ISSS Hub", item: "https://visatalentusa.com/edu" },
  ],
};

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="h-fit self-start rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-3xl font-bold tracking-tight text-blue-700">{value}</div>
      <div className="mt-1 text-sm leading-snug text-slate-600">{label}</div>
    </div>
  );
}

const GOV_LINKS = [
  {
    name: "USCIS H-1B Employer Data Hub",
    href: "https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub",
    note: "Official petition approval and denial counts by employer and fiscal year.",
  },
  {
    name: "E-Verify Employer Search",
    href: "https://www.e-verify.gov/about-e-verify/e-verify-data/e-verify-employer-search",
    note: "The only authoritative check of E-Verify enrollment, required for the 24-month STEM OPT extension. DOL LCA data does not record E-Verify status.",
  },
  {
    name: "Study in the States (DHS)",
    href: "https://studyinthestates.dhs.gov/stem-opt-hub",
    note: "Official F-1, OPT and STEM OPT guidance for students and DSOs.",
  },
  {
    name: "DOL FLAG Wage Search",
    href: "https://flag.dol.gov/wage-data/wage-search",
    note: "Official prevailing-wage tables from the Department of Labor.",
  },
];

export default function EduHubPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-800">
        For university advisors, DSOs and career counselors
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
        University Advisor &amp; ISSS Hub
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        By{" "}
        <a href="/author/muhammad-talha" className="font-medium text-blue-700 hover:underline">
          Muhammad Talha
        </a>{" "}
        · Updated December 30, 2026 · Ad-free, no login, no email gate
      </p>
      <p className="mt-5 text-[17px] leading-relaxed text-slate-700">
        A small set of data resources for advising Class of 2027 F-1 and OPT
        graduates on the cap-exempt H-1B pathway, built strictly from the
        U.S. Department of Labor&apos;s FY2026 Labor Condition Application
        disclosure data. Universities, affiliated nonprofits and research
        institutions that qualify as cap-exempt under INA § 214(g)(5) can
        file H-1B petitions outside the annual cap and the weighted
        lottery — which makes them a distinct advising track from
        cap-subject employers, especially with the February 9, 2027
        prevailing-wage floors (91 FR 82032) approaching.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat value="2,307" label="ACWIA-matched FY2026 employers in the directory (exact DOL legal-entity names)" />
        <Stat value="22,186" label="Strict Certified full-time FY2026 H-1B filings behind the directory" />
        <Stat value="23,257" label="Positions covered by those filings, across 32,721 worksite locations" />
        <Stat value="$80,000" label="Median offered wage, strict Certified full-time (n = 22,186; 891 part-time cases separate)" />
      </div>

      <h2 className="mt-12 border-l-4 border-blue-700 pl-3 text-2xl font-bold text-slate-900">
        Resources
      </h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <a
          href="/edu/acwia-cap-exempt-directory"
          className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300"
        >
          <p className="text-lg font-semibold text-blue-800">
            FY2026 ACWIA Institutional Employer Explorer
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            The 2,307 ACWIA-matched FY2026 employers, filterable by
            state, metro area and occupation (SOC) code, with filing
            volume, worksite locations and median offered wage. Open CSV
            download included.
          </p>
        </a>
        <a
          href="/h1b-wage-level-demotion-index"
          className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300"
        >
          <p className="text-lg font-semibold text-blue-800">
            H-1B Wage-Level Demotion Index
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Modeled exposure of FY2026 filings to the February 9, 2027 wage
            floors: 79.5% of OEWS-governed filings (range 74.5–83.3%) and
            66.9% of all strict Certified full-time filings sit below their
            new floor. Useful context for seniors weighing cap-subject
            offers this spring.
          </p>
        </a>
        <a
          href="/tools/cap-exempt-employers"
          className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300"
        >
          <p className="text-lg font-semibold text-blue-800">Cap-Exempt Employer Finder</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Our broader interactive lookup of cap-exempt sponsors across
            FY2024–FY2026, complementing the FY2026 ACWIA directory above.
          </p>
        </a>
        <a
          href="/h1b-statistics"
          className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300"
        >
          <p className="text-lg font-semibold text-blue-800">H-1B Statistics FY2026</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            The full FY2026 picture: 553,859 cases, employer rankings,
            salaries and LCA certification rates, with a downloadable CSV.
          </p>
        </a>
      </div>

      <h2 className="mt-12 border-l-4 border-blue-700 pl-3 text-2xl font-bold text-slate-900">
        Official .gov sources
      </h2>
      <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
        Everything on this hub is a presentation of public federal data.
        For decisions, always confirm against the issuing agency:
      </p>
      <ul className="mt-4 space-y-3">
        {GOV_LINKS.map((g) => (
          <li key={g.href} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <a
              href={g.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-800 hover:underline"
            >
              {g.name} ↗
            </a>
            <p className="mt-1 text-sm text-slate-600">{g.note}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 rounded-xl border border-amber-300 bg-amber-50 p-5">
        <h2 className="text-lg font-bold text-slate-900">What this data does not show</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>ACWIA-matched is not a cap-exemption determination.</strong>{" "}
            Matching the Department of Labor&apos;s ACWIA wage tables does
            not by itself establish statutory cap-exemption under INA
            § 214(g)(5); USCIS decides that on Form I-129. Confirm with
            employer HR or counsel.
          </li>
          <li>
            <strong>No E-Verify status.</strong> DOL LCA files do not record
            E-Verify participation. For STEM OPT, check the official
            E-Verify Employer Search linked above.
          </li>
          <li>
            <strong>Past filings are not job openings.</strong> A FY2026
            filing shows historical sponsorship activity, not a current
            vacancy or a willingness to hire F-1 OPT students.
          </li>
          <li>
            This hub is general information, not legal advice. Students
            should confirm eligibility with their DSO or an immigration
            attorney. Methodology:{" "}
            <a href="/methodology" className="font-medium text-blue-700 hover:underline">
              visatalentusa.com/methodology
            </a>
            .
          </li>
        </ul>
      </div>

      <h2 className="mt-12 border-l-4 border-blue-700 pl-3 text-2xl font-bold text-slate-900">
        How to share this hub
      </h2>
      <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
        Advisors are welcome to link to this page or the directory from
        student resource pages, newsletters and course portals — no
        permission needed, and the pages carry no advertising, login or
        email capture. Questions or a custom state/metro cut for your
        campus:{" "}
        <a href="mailto:contact@visatalentusa.com" className="font-medium text-blue-700 hover:underline">
          contact@visatalentusa.com
        </a>
        .
      </p>
    </main>
  );
}

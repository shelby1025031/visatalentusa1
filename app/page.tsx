// v1.0.1 - cap fix + mobile stats
import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { getSiteStats, formatNum, formatUSD, formatPct } from "@/lib/data";

export default async function Home() {
  const stats = await getSiteStats();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "VisaTalentUSA",
        url: "https://visatalentusa.com/",
        description:
          "Search U.S. employers that sponsor H-1B visas. Salaries, certification rates, and lottery odds from official Department of Labor data.",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://visatalentusa.com/?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        name: "VisaTalentUSA",
        url: "https://visatalentusa.com/",
        description:
          "The H-1B sponsor intelligence database: which U.S. companies sponsor work visas, what they pay, and how the lottery treats their filings.",
        logo: "https://visatalentusa.com/opengraph-image",
        founder: {
          "@type": "Person",
          name: "Muhammad Talha",
          url: "https://visatalentusa.com/author/muhammad-talha",
        },
        sameAs: [
          "https://www.instagram.com/visatalentusa/",
          "https://www.threads.net/@visatalentusa",
          "https://www.youtube.com/@VisaTalentUSA",
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Which U.S. Companies Sponsor H-1B Visas?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Search {formatNum(stats.total_sponsors_fy2026)} employers,{" "}
            {formatNum(stats.total_cases_fy2026)} filings, real salaries and
            certification rates — from official Department of Labor data.
          </p>
          <div className="mt-8">
            <SearchBox />
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Trending:{" "}
            {stats.top50.slice(0, 5).map((e, i) => (
              <span key={e.slug}>
                {i > 0 && " · "}
                <Link
                  href={`/sponsors/${e.slug}`}
                  className="text-blue-700 underline underline-offset-2"
                >
                  {e.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 text-center sm:grid-cols-3 sm:gap-4">
          <div>
            <p className="text-2xl font-bold text-blue-800 sm:text-3xl">
              {formatNum(stats.total_sponsors_fy2026)}
            </p>
            <p className="mt-1 text-sm text-slate-600">Top sponsoring employers in our database (full-year FY2026)</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-800 sm:text-3xl">
              {formatNum(stats.total_cases_fy2026)}
            </p>
            <p className="mt-1 text-sm text-slate-600">H-1B filings analyzed (listed employers)</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-800 sm:text-3xl">
              {formatUSD(stats.median_wage_fy2026)}
            </p>
            <p className="mt-1 text-sm text-slate-600">Median salary (listed employers)</p>
          </div>
        </div>
      </section>
      <p className="mx-auto max-w-6xl px-4 pb-2 text-center text-sm text-slate-500">
        Coverage: the database lists the employers with the most FY2026 filings. The full FY2026 market is 539,670 filings — see the State of H-1B 2026 report.
      </p>

      {/* Demotion Index report */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            New data report
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            H-1B Wage-Level Demotion Index
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-slate-700">
            Roughly four in five OEWS-governed FY2026 filings sit below the
            wage floors that take effect on February 9, 2027 — 79.5% modeled
            (range 74.5–83.3%), 66.9% of all strict Certified full-time
            filings. Employer, metro and lottery-tier breakdowns, with
            methodology and a downloadable CSV.
          </p>
          {/* Plain anchor, not Next <Link>: full page load keeps the
              already-loaded Auto Ads script off this ad-free report. */}
          <a
            href="/h1b-wage-level-demotion-index"
            className="mt-4 inline-block rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Read the Demotion Index
          </a>
        </div>
      </section>

      {/* Top sponsors */}
      <section id="top-sponsors" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Top 50 H-1B Sponsors — FY2026
        </h2>
        <p className="mt-2 text-slate-600">
          Ranked by certified labor condition applications. Click any employer
          for salaries, certification rates, top roles, and lottery odds.
        </p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">#</th>
                <th scope="col" className="px-4 py-3 font-semibold">Employer</th>
                <th scope="col" className="px-4 py-3 font-semibold text-right">Filings</th>
                <th scope="col" className="px-4 py-3 font-semibold text-right">DOL certified %</th>
                <th scope="col" className="px-4 py-3 font-semibold text-right">
                  Median salary
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.top50.map((e, i) => (
                <tr key={e.slug} className="hover:bg-blue-50/50">
                  <td className="px-4 py-2.5 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-2.5">
                    <Link
                      href={`/sponsors/${e.slug}`}
                      className="font-medium text-blue-700 underline underline-offset-2 active:text-blue-900"
                    >
                      {e.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums">
                    {formatNum(e.cases)}
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums">
                    {formatPct(e.approval_rate)}
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums">
                    {formatUSD(e.median_wage)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/sponsors"
            className="inline-flex items-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
          >
            View all {formatNum(stats.total_sponsors_fy2026)} sponsors →
          </Link>
        </div>
      </section>

      {/* H-1B Statistics hub — featured data page */}
      <section className="mx-auto max-w-6xl px-4 pb-6">
        {/* Plain anchor for the same ad-free reason as the report banner. */}
        <a
          href="/h1b-statistics"
          className="block rounded-xl border-2 border-blue-700 bg-blue-700 p-6 text-white hover:bg-blue-800 md:p-8"
        >
          <p className="text-sm font-semibold tracking-wide text-blue-200">
            H-1B STATISTICS · FULL-YEAR FY2026 · FREE CSV
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-tight">
            H-1B Statistics FY2026: 539,670 Filings, $128,877 Median Wage
          </h2>
          <p className="mt-2 text-blue-100">
            Wage levels, top sponsors, states and job titles from real U.S.
            Department of Labor disclosure data — every number labelled by
            its set, with a downloadable CSV for researchers and journalists.
          </p>
          <p className="mt-4 text-sm font-semibold">Explore the statistics →</p>
        </a>
      </section>

      {/* State of H-1B 2026 report — featured data report */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <Link
          href="/state-of-h1b-2026"
          className="block rounded-xl border border-blue-200 bg-blue-50 p-6 hover:border-blue-300 md:p-8"
        >
          <p className="text-sm font-semibold tracking-wide text-blue-700">
            DATA REPORT · FULL-YEAR FY2026
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-tight text-slate-900">
            State of H-1B 2026: Filings Fell 5.7%, Pay Rose, and Consulting
            Pulled Back
          </h2>
          <p className="mt-2 text-slate-600">
            U.S. employers filed 539,670 H-1B Labor Condition Applications
            in full-year FY2026 — down 5.7% from FY2025.
            The decline is a consulting story: the big IT services firms
            pulled back 30.6%, Big Tech stayed roughly flat, and the median offered
            wage across full-time certified filings was $128,877. Built from real U.S. Department of
            Labor disclosure data.
          </p>
          <p className="mt-4 text-sm font-semibold text-blue-700">
            Read the full report →
          </p>
        </Link>
      </section>

      {/* Why section */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Why sponsor data matters
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-slate-900">
                Find real sponsors
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Stop guessing which companies file. Every employer page shows
                verified filing counts, so you target companies that actually
                sponsor.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-slate-900">
                Know the salary
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Median and average offered salaries by employer and role —
                straight from the disclosure filings employers submit to the
                Department of Labor.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-slate-900">
                Understand lottery odds
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                The 2026 wage-weighted lottery gives up to 4× entries to
                higher-wage filings. Our wage-level analysis shows how each
                employer&apos;s filings are positioned.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Frequently asked questions
        </h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              Where does this data come from?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              The U.S. Department of Labor&apos;s Office of Foreign Labor
              Certification publishes every Labor Condition Application (LCA)
              filing quarterly. Before filing an H-1B petition with USCIS, an
              employer must file an LCA — so this dataset is the most complete
              public record of who sponsors.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              Does a filing guarantee the company will sponsor me?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              No. Filing volume shows a company sponsors H-1B workers in
              general, but sponsorship decisions depend on the role, your
              qualifications, and the company&apos;s current policy. Always
              confirm with the employer.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              What is a cap-exempt employer?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Universities, nonprofit research organizations, and government
              research institutions can sponsor H-1B workers outside the annual
              lottery and its cap. We flag likely cap-exempt employers on their
              pages.
            </p>
          </div>
        </div>
        <p className="mt-8 text-xs text-slate-500">
          Data vintage: FY2024–FY2026 disclosure files, updated quarterly. FY2026 is the full fiscal year (decisions through September 30, 2026).
          LCA data reflects applications filed with the Department of Labor,
          not USCIS petition outcomes.
        </p>
      </section>
    </div>
  );
}

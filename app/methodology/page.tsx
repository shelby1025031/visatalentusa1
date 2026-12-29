import type { Metadata } from "next";
import Link from "next/link";
import { getSearchIndex } from "@/lib/data";

export const metadata: Metadata = {
  title: "Methodology — How Our H-1B Data Is Built",
  description:
    "How VisaTalentUSA builds its H-1B sponsor database from DOL LCA data: coverage, grouping, salary medians, certification rates, and limitations.",
  alternates: { canonical: "https://visatalentusa.com/methodology" },
  openGraph: {
    title: "Methodology — How Our H-1B Data Is Built | VisaTalentUSA",
    description:
      "Coverage, employer grouping, salary medians, LCA certification rates, refresh cadence, and limitations of our DOL-based sponsor database.",
    url: "https://visatalentusa.com/methodology",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VisaTalentUSA — H-1B Sponsor Database" }],
  },
};

export default async function MethodologyPage() {
  const sponsors = await getSearchIndex();
  const employerCount = sponsors.length.toLocaleString("en-US");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "VisaTalentUSA H-1B Sponsor Database",
      description:
        "Employer H-1B filing statistics computed from U.S. Department of Labor OFLC Labor Condition Application disclosure data, fiscal years 2024-2026.",
      url: "https://visatalentusa.com/sponsors",
      creator: { "@type": "Organization", name: "VisaTalentUSA", url: "https://visatalentusa.com" },
      isBasedOn: "https://www.dol.gov/agencies/eta/foreign-labor/performance",
      temporalCoverage: "2023-10-01/2026-09-30",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://visatalentusa.com" },
        { "@type": "ListItem", position: 2, name: "Methodology", item: "https://visatalentusa.com/methodology" },
      ],
    },
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-blue-700">Home</Link> / Methodology
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Methodology</h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated December 30, 2026
      </p>
      <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
        <p>
          Every sponsor profile, salary figure, and filing statistic in our
          sponsor database is computed from one source: the U.S. Department
          of Labor&apos;s public Labor Condition Application (LCA)
          disclosure data, published by the Office of Foreign Labor
          Certification (OFLC). Other tools on this site use additional
          official datasets, listed below. This page documents what the
          data covers, how we process it, and where its limits are. It is
          maintained by{" "}
          <Link href="/author/muhammad-talha" className="font-semibold text-blue-700 hover:underline">
            Muhammad Talha
          </Link>
          .
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Source data and coverage
        </h2>
        <p>
          Before an employer can file an H-1B petition, it must obtain a
          certified LCA from the Department of Labor. OFLC publishes these
          filings as quarterly disclosure files on its{" "}
          <a href="https://www.dol.gov/agencies/eta/foreign-labor/performance" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 hover:underline">
            performance data portal
          </a>
          . We include only records whose visa class is H-1B — H-1B1 and E-3
          filings in the same files are excluded. Our database currently
          covers <strong>fiscal years 2024 through 2026</strong>, including
          the full-year FY2026 file, and holds{" "}
          <strong>1,644,807 LCA records</strong> across those years.
        </p>
        <p>
          An LCA is not a visa approval. It is the labor-market step that
          precedes a USCIS petition, and one worker can be covered by more
          than one filing. Our statistics describe filings, and we label
          them that way.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Employer grouping
        </h2>
        <p>
          Employers file under name variations — punctuation, legal suffixes,
          abbreviations, and subsidiary names all differ across filings. We
          normalize these variants into a single employer profile so that,
          for example, filings under slightly different spellings of the same
          company are counted together. The database currently profiles{" "}
          <strong>{employerCount} employer groups</strong>, ranked by filing volume.
          New profiles are added in checked batches as they are built.
        </p>
        <p>
          To keep profiles meaningful, an employer needs at least{" "}
          <strong>50 filings across FY2024–FY2026</strong> before we publish
          a new profile. Employers below that threshold are held back rather
          than published with statistics too thin to interpret. A small
          number of profiles published before this floor was adopted remain
          live below it; the floor applies to every new profile. Grouping is
          automated with manual spot-checks; in a dataset of this size, minor
          attribution quirks are possible, and we correct them when reported
          (see our{" "}
          <Link
            href="/editorial-policy"
            className="font-semibold text-blue-700 hover:underline"
          >
            editorial policy
          </Link>
          ).
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          How our numbers are defined
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Filings</strong> counts LCA records (cases) in the
            stated fiscal years for that employer group. One case can cover
            multiple worker positions; we count cases, not positions, and
            label them as filings.
          </li>
          <li>
            <strong>LCA certification rate</strong> is the share of those
            filings the Department of Labor certified, counting both
            &ldquo;Certified&rdquo; and &ldquo;Certified – Withdrawn&rdquo;
            outcomes as certified — a withdrawn case was certified first,
            then withdrawn by the employer. It measures the labor
            certification step only — it is not a USCIS petition outcome,
            and we never present it as one.
          </li>
          <li>
            <strong>Median offered salary</strong> is the median of the
            annualized offered wage on the filings in the stated set. We use
            the lower bound of the offered range (the FROM wage), converted
            to an annual figure by pay unit — hourly × 2,080, weekly × 52,
            bi-weekly × 26, monthly × 12. Implausible annualized values
            (above $3 million, usually a unit error on the filing) fall back
            to the stated figure if it is itself plausible, and are
            otherwise excluded; filings with no usable wage figure are
            left out of the median. Employer-profile medians cover filings
            of every case status — certified, certified-then-withdrawn,
            denied, and withdrawn alike — because they describe the wages
            employers offered on their filings. The FY2026 national
            headline median is defined more narrowly below.
            Offered
            wages are what the employer put on the LCA; actual pay can
            differ. Each median we publish names the set it covers — fiscal
            years, employer, or job title — because a median without its set
            is meaningless.
          </li>
          <li>
            <strong>Wage-level mix</strong> reflects the prevailing-wage
            level (I–IV) recorded on each filing, which matters under the
            wage-weighted H-1B selection rule. Shares are computed only
            over filings that report a level: filings with a blank or
            &ldquo;N/A&rdquo; wage level are excluded from both the counts
            and the denominator, so the four shares always sum to 100% of
            reported levels.
          </li>
          <li>
            <strong>Cap-exempt candidates</strong> are identified from the
            filing data itself: an employer is flagged when its industry
            code (NAICS) is colleges and universities (611310), general
            medical and surgical hospitals (622110), or research and
            development services (541714, 541715), or when its legal name
            contains terms such as &ldquo;university&rdquo;,
            &ldquo;college&rdquo;, &ldquo;hospital&rdquo;, &ldquo;medical
            center&rdquo;, &ldquo;research institute&rdquo;, or
            &ldquo;nonprofit&rdquo;. Filing data alone cannot prove the
            legal cap-exempt category — affiliation and research-purpose
            tests are not in the disclosure files — so we label these
            employers cap-exempt <em>candidates</em> and readers should
            confirm status with the employer.
          </li>
        </ul>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          FY2026 headline figures: definitions and limits
        </h2>
        <p>
          Our FY2026 national statistics are built case by case from the
          DOL OFLC LCA disclosure files for Q1–Q4 (553,859 processed
          cases across all programs; 539,670 of them H-1B; fiscal year is
          by decision date). Of the H-1B filings,{" "}
          <strong>492,941 are strictly Certified</strong> and a further{" "}
          <strong>35,324 were certified then later withdrawn</strong> —
          528,265 certified at some point. Headline counts lead with
          strict Certified; any table built on the wider certified set
          (Certified including Certified-Withdrawn) names that set and keeps
          528,265 as its denominator, so shares in those tables remain
          exact.
        </p>
        <p>
          The FY2026 headline median offered wage is{" "}
          <strong>$128,877</strong>: the median annualised offered wage
          (lower bound of the offered range) on{" "}
          <strong>full-time, strictly Certified</strong> H-1B filings
          (n = 482,938, after quarantining 327 implausible unit-error
          values above $2,000,000; part-time filings are excluded, not
          annualised — their hourly median is $49.14). It replaces an
          earlier all-status headline: across all 539,670 filings of
          every status the median is $126,447, and across the certified
          set $126,818. We quote those only with their set named.
        </p>
        <p>
          <strong>Worksite scope.</strong> 40.5% of FY2026 cases list
          more than one worksite location (832,878 locations in DOL&apos;s
          worksites file, which we join case by case; DOL&apos;s main file
          claims 75 more locations across 68 cases — an upstream
          discrepancy we disclose rather than adjust). State and metro
          cuts therefore describe listed worksite geography, and a
          multi-location case is not a single-place job.{" "}
          <strong>Prevailing-wage source</strong> is reported split, never
          merged: 8.7% of H-1B cases used a private wage survey and 1.3%
          a collective bargaining agreement, neither of which carries an
          OEWS wage level.{" "}
          <strong>Snapshot note (hypothesis, labelled as such):</strong>{" "}
          DOL&apos;s published FY2026 selected-statistics total counts
          12,542 more cases as Certified than the disclosure file shows
          as strictly Certified, with the same 12,542 appearing on the
          withdrawn side and denied counts matching exactly. That pattern
          is consistent with cases certified at DOL&apos;s snapshot date
          and withdrawn before the disclosure extract, but DOL does not
          publish withdrawal dates, so we treat the explanation as a
          hypothesis, not a fact.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Other datasets we use
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>USCIS I-140 data</strong> — quarterly petition statistics
            behind our{" "}
            <Link href="/tools/i140-approval-rates" className="font-semibold text-blue-700 hover:underline">
              I-140 approval-rate tool
            </Link>{" "}
            and related guides. This is petition data, kept separate from
            LCA sponsor profiles.
          </li>
          <li>
            <strong>Department of State Visa Bulletin</strong> — monthly
            priority-date cutoffs behind our{" "}
            <Link href="/tools/priority-date-tracker" className="font-semibold text-blue-700 hover:underline">
              priority date tracker
            </Link>{" "}
            and Visa Bulletin coverage.
          </li>
          <li>
            <strong>DOL prevailing-wage (OEWS-based) levels</strong> — the
            wage-level structure behind our{" "}
            <Link href="/tools/wage-level" className="font-semibold text-blue-700 hover:underline">
              wage-level checker
            </Link>
            , alongside the wage levels recorded on LCA filings themselves.
            The sponsor profiles built from the LCA data are in the{" "}
            <Link href="/sponsors" className="font-semibold text-blue-700 hover:underline">
              sponsor database
            </Link>
            .
          </li>
        </ul>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Refresh cadence
        </h2>
        <p>
          OFLC publishes disclosure data quarterly. When a new quarterly or
          full-year file appears, we reload the affected fiscal year in full
          rather than appending the new quarter — filings change status
          between quarters (for example, certified cases later withdrawn),
          and a full reload is the only way the counts stay exact. Between
          releases, new employer profiles are added daily from the existing
          data.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Limitations
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            LCA data shows intent to hire, not who was ultimately approved,
            started work, or stayed. USCIS petition outcomes are a separate
            dataset we do not merge into sponsor profiles.
          </li>
          <li>
            Offered wages are filing figures, not payroll records, and may
            not reflect bonuses, equity, or later raises.
          </li>
          <li>
            Employer grouping cannot be perfect: unrelated firms with similar
            names, and subsidiaries that file independently, can be grouped
            or split imperfectly.
          </li>
          <li>
            Coverage begins at FY2024. An employer with a long sponsorship
            history but no recent filings will look smaller here than its
            full history suggests.
          </li>
        </ul>
        <p>
          Questions about a figure, or a grouping you believe is wrong? Write
          to{" "}
          <a
            href="mailto:contact@visatalentusa.com"
            className="font-semibold text-blue-700 hover:underline"
          >
            contact@visatalentusa.com
          </a>{" "}
          with the page URL. How we handle corrections is described in our{" "}
          <Link
            href="/editorial-policy"
            className="font-semibold text-blue-700 hover:underline"
          >
            editorial policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

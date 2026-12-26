import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "How VisaTalentUSA fact-checks and corrects its H-1B guides: primary government sources, a correction policy, and editorial independence from advertisers.",
  alternates: { canonical: "https://visatalentusa.com/editorial-policy" },
  openGraph: {
    title: "Editorial Policy | VisaTalentUSA",
    description:
      "Primary government sources, a documented correction policy, and editorial independence from advertisers.",
    url: "https://visatalentusa.com/editorial-policy",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VisaTalentUSA — H-1B Sponsor Database" }],
  },
};

export default function EditorialPolicyPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Editorial Policy",
      url: "https://visatalentusa.com/editorial-policy",
      isPartOf: { "@type": "WebSite", name: "VisaTalentUSA", url: "https://visatalentusa.com" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://visatalentusa.com" },
        { "@type": "ListItem", position: 2, name: "Editorial Policy", item: "https://visatalentusa.com/editorial-policy" },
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
        <Link href="/" className="hover:text-blue-700">Home</Link> / Editorial Policy
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Editorial Policy</h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated December 26, 2026
      </p>
      <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
        <p>
          VisaTalentUSA publishes guides and data tools about H-1B sponsorship
          for international professionals. Immigration rules affect
          people&apos;s jobs, status, and families, so we hold our content to
          a simple standard: every factual claim should be traceable to a
          primary source, and every number should be reproducible from the
          data we cite.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Sources we use
        </h2>
        <p>
          Policy and legal claims are sourced from primary government
          material only: U.S. Citizenship and Immigration Services (USCIS),
          the U.S. Department of State, the U.S. Department of Labor (DOL),
          the Federal Register, the U.S. Department of the Treasury and IRS
          for tax rules, Congress.gov for bill text and status, and court
          dockets for litigation. Where a rule is proposed rather than
          final, or a bill rather than a law, we say so in the article.
          For legal and policy claims, secondary reporting is used only to
          find the primary document, never as the citation itself; where we
          cite secondary reporting for non-legal context, we name it.
        </p>
        <p>
          Sponsor, salary, and filing statistics come from the DOL Office of
          Foreign Labor Certification (OFLC) Labor Condition Application
          disclosure files. How that data is cleaned, grouped, and measured
          is documented on our{" "}
          <Link
            href="/methodology"
            className="font-semibold text-blue-700 hover:underline"
          >
            methodology page
          </Link>
          .
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          How we fact-check
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Dates, fees, deadlines, and eligibility rules are checked against
            the official source text before publication — not against other
            websites summarizing it.
          </li>
          <li>
            Statistics are computed from the underlying disclosure data, with
            the set each number describes stated in the article (for example,
            which fiscal years and which filings a median covers).
          </li>
          <li>
            We use precise terminology. Our sponsor pages report an{" "}
            <strong>LCA certification rate</strong> — the share of Labor
            Condition Applications the Department of Labor certified. That is
            not a USCIS petition decision, and we do not label it as one.
          </li>
          <li>
            When a claim cannot be verified from a primary source, we either
            leave it out or label it clearly as unverified or estimated.
          </li>
        </ul>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Updates
        </h2>
        <p>
          Guides carry a published date and a modified date. When a rule,
          fee, or official figure changes, we update the affected guide and
          its modified date rather than publishing a near-duplicate article.
          Time-sensitive pages — such as the monthly Visa Bulletin coverage
          and our policy-news guides — state the period they describe so
          readers can tell current guidance from older material.
        </p>
        <p>
          The sponsor database is refreshed when the Department of Labor
          publishes new quarterly disclosure files, and new employer profiles
          are added on a rolling basis between releases.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Corrections
        </h2>
        <p>
          If we get something wrong, we fix it. Material corrections are made
          in the article itself and reflected in its modified date. Where a
          correction changes earlier advice or a published figure, we add a
          visible correction note to the article stating what changed and
          when, rather than silently rewriting it. Readers who spot an error can report it to{" "}
          <a
            href="mailto:contact@visatalentusa.com"
            className="font-semibold text-blue-700 hover:underline"
          >
            contact@visatalentusa.com
          </a>{" "}
          with the page URL and, where possible, the official source. We
          review every correction report against the primary source before
          changing content.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Who writes and reviews our content
        </h2>
        <p>
          VisaTalentUSA is written and maintained by{" "}
          <Link
            href="/author/muhammad-talha"
            className="font-semibold text-blue-700 hover:underline"
          >
            Muhammad Talha
          </Link>
          , founder of HireSkys. He is not an immigration attorney, and our
          guides are not reviewed by one. We state that plainly because it
          matters: our strength is the filing data and careful reading of
          official sources, not legal representation.
        </p>
        <p>
          We use AI tools to assist with research organization, data
          analysis, and drafting. Every published claim is checked against
          its primary source before publication, and responsibility for the
          final content rests with the author named above.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          Advertising and editorial independence
        </h2>
        <p>
          VisaTalentUSA is supported by display advertising (Google AdSense).
          Advertisers have no influence over our guides, rankings, or data:
          no employer, law firm, or agency can pay for a better ranking, a
          changed statistic, or favorable coverage, and sponsor profiles are
          computed from Department of Labor data by the same formula for
          every employer. We do not sell placements in our sponsor database
          or rankings.
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">
          What our content is not
        </h2>
        <p>
          Nothing on VisaTalentUSA is legal or tax advice, and reading a guide does
          not create an attorney–client relationship. Immigration outcomes
          depend on individual facts. For decisions about your own case,
          consult a qualified immigration attorney or qualified tax
          professional. Filing data shows that an
          employer has sponsored H-1B workers in general; it does not
          guarantee sponsorship for any individual, role, or year.
        </p>
        <p>
          VisaTalentUSA is an independent research project operated by{" "}
          <a
            href="https://www.hireskys.com"
            className="font-semibold text-blue-700 hover:underline"
          >
            HireSkys
          </a>
          . We are not affiliated with the U.S. Department of Labor, USCIS,
          the Department of State, any employer listed on this site, or any
          U.S. government agency.
        </p>
        <p>
          More about the project is on our{" "}
          <Link href="/about" className="font-semibold text-blue-700 hover:underline">
            about page
          </Link>
          ; the data itself is in the{" "}
          <Link href="/sponsors" className="font-semibold text-blue-700 hover:underline">
            sponsor database
          </Link>{" "}
          and the guides it supports are on the{" "}
          <Link href="/blog" className="font-semibold text-blue-700 hover:underline">
            blog
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

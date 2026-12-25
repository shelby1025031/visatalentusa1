import type { Metadata } from "next";
import Link from "next/link";
import OddsCalculator from "./OddsCalculator";

export const metadata: Metadata = {
  title: "H-1B Lottery Odds Calculator 2028",
  description:
    "Free H-1B lottery odds calculator: enter your salary to estimate your wage level and selection odds (15%–61%) under the wage-weighted system. Includes the master's second selection round explained and negotiation tips.",
  keywords: [
    "h1b lottery odds calculator",
    "h1b lottery chances",
    "h1b wage level calculator",
    "h1b lottery 2028 odds",
    "h1b selection probability",
  ],
  alternates: { canonical: "https://visatalentusa.com/tools/lottery-odds" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VisaTalentUSA — H-1B Sponsor Database" }],
    title: "H-1B Lottery Odds Calculator 2028",
    description:
      "Enter your salary, get your estimated wage level and H-1B lottery odds. Free interactive tool with DHS projections.",
    url: "https://visatalentusa.com/tools/lottery-odds",
    type: "website",
    siteName: "VisaTalentUSA",
  },
  twitter: {
    card: "summary_large_image",
    title: "H-1B Lottery Odds Calculator 2028",
    description:
      "Estimate your H-1B lottery selection odds by salary and wage level. Free tool.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LotteryOddsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "H-1B Lottery Odds Calculator 2028",
        description:
          "Free interactive calculator: enter your salary to estimate your OEWS wage level and H-1B lottery selection odds under the wage-weighted selection system (DHS December 2025 final rule).",
        url: "https://visatalentusa.com/tools/lottery-odds",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: {
          "@type": "Organization",
          name: "VisaTalentUSA",
          url: "https://visatalentusa.com/",
        },
      },
      {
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
            name: "Tools",
            item: "https://visatalentusa.com/tools",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "H-1B Lottery Odds Calculator",
            item: "https://visatalentusa.com/tools/lottery-odds",
          },
        ],
      },
      {
        "@type": "HowTo",
        name: "How to estimate your H-1B lottery odds",
        step: [
          {
            "@type": "HowToStep",
            name: "Enter your salary",
            text: "Move the salary slider to your offered annual salary. The tool estimates your OEWS wage level from national salary bands anchored to FY2026 median offered wages by level, with a toggle for DOL's higher percentiles scheduled from 9 February 2027.",
          },
          {
            "@type": "HowToStep",
            name: "Check master's eligibility",
            text: "If you hold a U.S. master's degree or higher, tick the box — USCIS selects the regular cap first, then runs a second advanced-degree round for remaining master's registrations, so your true chance is higher than the DHS pooled figure shown.",
          },
          {
            "@type": "HowToStep",
            name: "See your boost",
            text: "The tool shows how much more salary you'd need to reach the next wage level and how much your odds would jump.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How are H-1B lottery odds calculated?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Under the wage-weighted system (DHS final rule 90 FR 60864, effective 27 February 2026), each registration gets 1–4 lottery entries based on its OEWS wage level. DHS modeled ~15% selection for Level I, ~31% for Level II, ~46% for Level III, and ~61% for Level IV, treating the 65,000 regular cap and 20,000 advanced-degree exemption as one combined pool and using a past registration pool — a model, not a forecast for FY2028, whose registration dates USCIS has not announced.",
            },
          },
          {
            "@type": "Question",
            name: "Does a master's degree improve H-1B lottery odds?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — but the order is regular cap first. USCIS first selects for the 65,000 regular cap from all registrations (including U.S. master's holders), then selects for the 20,000 advanced-degree exemption from the remaining master's registrations; wage weighting applies in both rounds. DHS published only combined-pool odds by wage level, with no separate official percentage for master's holders, so this calculator shows the DHS pooled figure and labels it as such: a master's holder's true chance is higher than that figure, a non-master's slightly lower.",
            },
          },
          {
            "@type": "Question",
            name: "How accurate is the salary-to-wage-level estimate?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It is a rough national model. Bands are rounded midpoints between FY2026 median offered wages by level ($86,154 / $112,500 / $135,465 / $169,100), shifted up in the from-9-February-2027 view for DOL's higher percentiles (34th/~52nd/~70th/88th, if that rule takes effect as scheduled). Your actual OEWS wage level is the highest level your wage equals or exceeds for your SOC occupation code and worksite area — the same salary can be Level II in one city and Level I in another. Confirm with your employer or immigration attorney, or use our title-specific wage-level checker.",
            },
          },
          {
            "@type": "Question",
            name: "Can negotiating a higher salary really improve my lottery odds?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — crossing a wage-level threshold is the highest-leverage move. Moving from the top of Level I to the bottom of Level II doubles your lottery entries (1→2). The calculator's boost box shows exactly how much more you'd need and the odds jump.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-blue-700 underline underline-offset-2">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">H-1B Lottery Odds Calculator</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
        H-1B Lottery Odds Calculator 2028
      </h1>
      <div className="mt-4 max-w-3xl space-y-3 text-slate-600">
        <p className="text-lg">
          What are your <strong>H-1B lottery chances</strong>? Enter your
          offered salary below — the calculator estimates your{" "}
          <strong>wage level</strong>, shows your{" "}
          <strong>projected selection odds</strong> under the wage-weighted
          system, and tells you exactly how much more salary you&apos;d need to
          reach the next level.
        </p>
        <p>
          Since 27 February 2026, USCIS no longer draws names purely
          randomly: <strong>Level IV filings get 4 lottery entries, Level I
          gets just 1</strong>. DHS modeled selection rates from ~15%
          (Level I) to ~61% (Level IV) across both caps combined. FY2028
          registration dates have not been announced by USCIS (registration
          typically runs in March), and DOL&apos;s higher wage-level
          percentiles are scheduled for filings from 9 February 2027 if
          that rule takes effect — the calculator defaults to that view
          and lets you switch back.
        </p>
      </div>

      <div className="mt-8">
        <OddsCalculator />
      </div>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Calculator FAQs
        </h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              How are H-1B lottery odds calculated?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Each registration gets 1–4 entries by OEWS wage level. DHS
              modeled ~15% (Level I), ~31% (Level II), ~46% (Level III),
              ~61% (Level IV) selection probabilities in its December 2025
              final rule (effective 27 February 2026), treating the regular
              cap and advanced-degree exemption as one combined pool based
              on a past registration pool. Treat them as a model, not a
              FY2028 forecast: the actual pool size and wage mix will
              differ, and USCIS has not announced FY2028 dates.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              Does a U.S. master&apos;s degree improve my odds?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Yes. USCIS selects the 65,000 regular cap first from all
              registrations, then runs a second selection for the 20,000
              advanced-degree exemption among the remaining U.S.
              master&apos;s registrations — wage weighting applies in both
              rounds. DHS published only combined-pool odds by wage level,
              so there is no official separate master&apos;s percentage to
              show: your true chance with a qualifying master&apos;s is
              higher than the pooled figure in the calculator, and without
              one slightly lower. We label it that way rather than invent a
              multiplier.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              How accurate is the salary-to-level estimate?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Rough national model only: bands sit between the FY2026 median
              offered wages by level ($86,154 / $112,500 / $135,465 /
              $169,100) and shift up in the February 2027 view for DOL&apos;s
              higher percentiles. Your real level depends on SOC code and
              worksite area — the same salary can be Level II in one metro
              and Level I in another. Confirm with your employer or
              attorney, or try the{" "}
              <Link href="/tools/wage-level" className="text-blue-700 underline underline-offset-2">
                wage-level checker
              </Link>{" "}
              for a title-specific estimate.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              Can a higher salary really improve my odds?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Yes — crossing a wage-level threshold doubles (or more) your
              entries. The boost box above shows your personal number. Also
              explore{" "}
              <Link
                href="/sponsors"
                className="text-blue-700 underline underline-offset-2"
              >
                top H-1B sponsors
              </Link>{" "}
              to find employers whose filings skew toward higher wage levels.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-10 rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">Want the full breakdown?</p>
        <p className="mt-1 text-sm text-blue-800">
          Our in-depth guide covers registration dates, fees, anti-gaming
          rules, and 7 strategies to maximize your odds — grounded in real DOL LCA filing records —
          including 539,670 H-1B cases in FY2026 alone.
        </p>
        <Link
          href="/blog/h1b-lottery-2028"
          className="mt-3 inline-block rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Read the H-1B Lottery 2028 Guide →
        </Link>
      </div>
    </div>
  );
}

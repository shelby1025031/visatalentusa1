import type { Metadata } from "next";
import Link from "next/link";
import LotteryResultsHub from "./LotteryResultsHub";

export const metadata: Metadata = {
  title: "H-1B Lottery Results Tracker — FY2027 Results, FY2028 Upcoming",
  description:
    "FY2027 H-1B lottery results: selection completed March 31, 2026, cap reached July 17, 2026 with no second round, and about 211,600 properly submitted registrations (secondary reporting of a USCIS figure). FY2021–FY2026 USCIS historical data, plus the upcoming FY2028 cycle — registration dates not yet announced, expected March 2027.",
  keywords: [
    "h1b lottery results",
    "h1b lottery results 2026",
    "h1b lottery results 2027",
    "fy2027 h1b lottery results",
    "fy2028 h1b registration",
    "h1b lottery 2028 dates",
    "h1b selection rate",
    "h1b lottery tracker",
    "h1b registration numbers",
    "uscis h1b lottery results date",
  ],
  alternates: { canonical: "https://visatalentusa.com/tools/lottery-results" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VisaTalentUSA — H-1B Sponsor Database" }],
    title: "H-1B Lottery Results Tracker — FY2027 Results, FY2028 Upcoming",
    description:
      "FY2027 selection completed March 31, 2026 and the cap was reached July 17, 2026 with no second round. FY2021–FY2026 USCIS historical data and the upcoming FY2028 cycle (dates not announced, expected March 2027).",
    url: "https://visatalentusa.com/tools/lottery-results",
    type: "website",
    siteName: "VisaTalentUSA",
  },
  twitter: {
    card: "summary_large_image",
    title: "H-1B Lottery Results Tracker — FY2027 Results, FY2028 Upcoming",
    description:
      "FY2027 results, FY2021–FY2026 USCIS historical data, and the upcoming FY2028 cycle. Free tool.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LotteryResultsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "H-1B Lottery Results Tracker — Historical Data & Selection Rates",
        description:
          "Free interactive tool: FY2027 H-1B lottery results (selection completed March 31, 2026; cap reached July 17, 2026; no second round), FY2021–FY2026 official USCIS registration numbers and selection rates, the upcoming FY2028 cycle (registration dates not announced, expected March 2027), and guidance for selected and non-selected registrants.",
        url: "https://visatalentusa.com/tools/lottery-results",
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
            item: "https://visatalentusa.com/tools/lottery-results",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "H-1B Lottery Results Tracker",
            item: "https://visatalentusa.com/tools/lottery-results",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "When are H-1B lottery results announced?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "For FY2027, USCIS completed the initial selection process on March 31, 2026 and announced on July 17, 2026 that the cap was reached, with no second selection round. FY2028 registration dates have not been announced yet; registration is expected in March 2027 based on prior seasons. Your employer or attorney receives any selection notification — you cannot check independently.",
            },
          },
          {
            "@type": "Question",
            name: "What is the H-1B lottery selection rate?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Based on official USCIS data, selected registrations as a share of eligible registrations were 24.8% in FY2024, 28.7% in FY2025, and 34.9% in FY2026. Since FY2025, USCIS selects unique beneficiaries (beneficiary-centric selection), so pre- and post-FY2025 rates are not directly comparable. USCIS has not published a selected count for FY2027 in its historical table, which still ends at FY2026, so no FY2027 selection rate is shown.",
            },
          },
          {
            "@type": "Question",
            name: "How do I check my H-1B lottery result?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You cannot check directly. USCIS sends selection notifications to the employer's or attorney's online account, and your employer must inform you. For FY2027 the cap was reached on July 17, 2026 with no second round, so unselected FY2027 registrations cannot be used to file a cap-subject petition.",
            },
          },
          {
            "@type": "Question",
            name: "What happens if I'm not selected in the H-1B lottery?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Options include: registering again for FY2028 (dates not announced, expected March 2027), O-1 visa (extraordinary ability), L-1 (intracompany transfer), cap-exempt employers — institutions of higher education, nonprofits related or affiliated with them, nonprofit research organizations, and government research organizations (nonprofit status alone is not enough) — or working remotely from abroad. Day 1 CPT carries real status risks and needs attorney guidance.",
            },
          },
          {
            "@type": "Question",
            name: "Is there a second H-1B lottery?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sometimes. If USCIS does not receive enough petitions to fill the 85,000 cap, it may conduct additional selection rounds, as in FY2021, FY2022, FY2024, and FY2025. FY2027 had no second round: USCIS announced on July 17, 2026 that the cap was reached.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-blue-700 underline underline-offset-2">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/tools/lottery-odds" className="hover:text-blue-700 underline underline-offset-2">
          Tools
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">H-1B Lottery Results Tracker</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
        H-1B Lottery Results Tracker
      </h1>
      <div className="mt-4 max-w-3xl space-y-3 text-slate-600">
        <p className="text-lg">
          Track <strong>H-1B lottery results</strong> with real USCIS data.{" "}
          <strong>FY2027 is complete:</strong> selection finished on{" "}
          <strong>March 31, 2026</strong> and the cap was reached on{" "}
          <strong>July 17, 2026</strong>, with no second round. Explore{" "}
          <strong>6 years of historical results</strong> (FY2021–FY2026), see the{" "}
          <strong>upcoming FY2028 cycle</strong> (registration dates not announced yet,
          expected March 2027), and get step-by-step guidance for what to do{" "}
          <strong>whether you're selected or not</strong>.
        </p>
        <p className="text-sm text-slate-500">
          FY2021–FY2026 registration numbers are from the official USCIS H-1B Electronic Registration
          Process page, whose historical table still ends at FY2026. The FY2027 registration figure
          (about 211,600 properly submitted registrations) is secondary reporting of a USCIS figure.
          Last verified: December 25, 2026.
        </p>
      </div>

      <div className="mt-8">
        <LotteryResultsHub />
      </div>

      {/* Detailed Content Section */}
      <section className="mt-12 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Understanding H-1B Lottery Results
          </h2>
          <div className="mt-4 space-y-4 text-slate-600">
            <p>
              The H-1B lottery (officially the <strong>H-1B Electronic Registration Process</strong>) is how
              U.S. Citizenship and Immigration Services (USCIS) selects which employers can file H-1B petitions
              each fiscal year. Since demand far exceeds the annual cap of 85,000 (65,000 regular cap +
              20,000 U.S. advanced-degree exemption), USCIS runs a selection from properly submitted
              registrations for unique beneficiaries — wage-weighted since FY2027, so higher wage levels
              receive more entries.
            </p>
            <p>
              <strong>How results are announced:</strong> USCIS does not publish a public list of winners.
              Instead, selection notifications appear in the online accounts of the petitioning employer or
              their authorized attorney/representative. Your employer is responsible for informing you.
              For FY2027, USCIS completed the initial selection process on <strong>March 31, 2026</strong>,
              and on <strong>July 17, 2026</strong> announced it had received enough petitions to reach both
              the 65,000 regular cap and the 20,000 advanced-degree exemption — so there was{" "}
              <strong>no second FY2027 selection round</strong>.
            </p>
            <p>
              <strong>The fraud crackdown changed everything:</strong> In FY2024 there were 758,994 eligible
              registrations, of which 408,891 were <em>eligible registrations for beneficiaries with multiple
              eligible registrations</em> — USCIS's label for registrations belonging to people registered by
              more than one employer (the eligible count already excludes duplicate registrations). USCIS
              responded with <strong>beneficiary-centric selection</strong> (selecting unique people, not
              registrations) starting in FY2025. By FY2026 that multiple-registration figure had fallen to
              7,828. Selected registrations as a share of eligible registrations rose from 24.8% (FY2024) to
              34.9% (FY2026) — but because selection is per unique beneficiary since FY2025, those rates are
              not directly comparable across the change.
            </p>
            <p>
              <strong>FY2027 results and what comes next:</strong> FY2027 was the first wage-weighted cycle.
              About 211,600 properly submitted registrations were reported (secondary reporting of a USCIS
              figure; the USCIS historical table still ends at FY2026 and no FY2027 selected count has been
              published there, so we do not show an FY2027 selection rate). The $100,000 H-1B payment is{" "}
              <strong>blocked by federal court — not in effect and not being collected</strong>: a District of
              Massachusetts order vacated the implementing guidance on June 8, 2026, the First Circuit denied
              a stay on July 24, 2026, and the Northern District of California blocked enforcement, including
              the September 2026 extension, on September 30, 2026. USCIS says DHS will comply while it
              considers next steps and still plans to collect if the order is lifted.{" "}
              <strong>FY2028 is next:</strong> USCIS has not announced registration dates yet; based on prior
              seasons, registration is expected in March 2027.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            H-1B Lottery Results: Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-4">
            {[
              {
                q: "When are H-1B lottery results announced?",
                a: "FY2027 is done: USCIS completed the initial selection on March 31, 2026 and announced the cap was reached on July 17, 2026, with no second round. FY2028 registration dates have not been announced yet; registration is expected in March 2027.",
              },
              {
                q: "How do I check if I was selected?",
                a: "You cannot check directly. USCIS notifies your employer or their attorney through their online account. For FY2027, unselected registrations cannot be used to file, because the cap was reached with no second round.",
              },
              {
                q: "What is the current H-1B selection rate?",
                a: "Selected registrations as a share of eligible registrations: FY2026 34.9% (120,141 selected from 343,981 eligible), FY2025 28.7%, FY2024 24.8%. Since FY2025 selection is per unique beneficiary, rates before and after that change are not directly comparable. No FY2027 selected count has been published in the USCIS historical table, so no FY2027 rate is shown.",
              },
              {
                q: "Is there a second round of selections?",
                a: "Sometimes. If USCIS does not receive enough petitions to fill the 85,000 cap, additional selection rounds can occur, as in FY2021, FY2022, FY2024, and FY2025. FY2027 had none — the cap was reached on July 17, 2026.",
              },
              {
                q: "Can I be registered by multiple employers?",
                a: "Yes, but under beneficiary-centric selection it doesn't improve your odds — USCIS selects unique beneficiaries, not registrations. Multiple legitimate job offers are fine, but coordinated fraud will result in denial and potential criminal referral.",
              },
            ].map((faq, i) => (
              <div key={i} className="rounded-lg border border-slate-200 p-5">
                <h3 className="font-semibold text-slate-900">{faq.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
          <p className="font-semibold text-blue-900">Estimate your personal odds</p>
          <p className="mt-1 text-sm text-blue-800">
            Use our wage-weighted odds calculator to estimate your FY2028 selection chances by salary level.
          </p>
          <Link
            href="/tools/lottery-odds"
            className="mt-3 inline-block rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Lottery Odds Calculator →
          </Link>
        </div>
        <div className="rounded-lg border border-green-200 bg-green-50 p-5">
          <p className="font-semibold text-green-900">Find H-1B sponsors</p>
          <p className="mt-1 text-sm text-green-800">
            Browse the Top 1,660 real H-1B sponsoring employers from DOL disclosure data.
          </p>
          <Link
            href="/sponsors"
            className="mt-3 inline-block rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
          >
            Browse Sponsors →
          </Link>
        </div>
      </div>

      <p className="mt-8 text-xs text-slate-400">
        Data sources: USCIS H-1B Electronic Registration Process (
        <a
          href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/h-1b-electronic-registration-process"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          uscis.gov
        </a>
        ), USCIS FY2027 selection and cap-reached alerts (March 31 and July 17, 2026), and the USCIS
        Form I-129 alert on the $100,000 payment court orders. The FY2027 registration figure is secondary
        reporting of a USCIS figure. This tool is for informational purposes only and does not constitute legal advice.
        Consult a licensed immigration attorney for your specific situation.
      </p>
    </div>
  );
}

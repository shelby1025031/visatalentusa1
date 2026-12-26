import type { Metadata } from "next";
import Link from "next/link";
import { getTitles, isDelistedTitleSlug } from "@/lib/data";

export const metadata: Metadata = {
  title: "Browse All H-1B Job Titles A-Z | VisaTalentUSA",
  description:
    "Browse the most-filed FY2026 H-1B job titles A-Z with real sponsor data: total filings, median salaries, and DOL LCA certification rates from 1.6M+ official Department of Labor records.",
  keywords: [
    "h1b job titles",
    "h1b job titles list",
    "h1b sponsored job titles",
    "h1b sponsor by job title",
  ],
  alternates: { canonical: "https://visatalentusa.com/tools/sponsor-match/titles" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VisaTalentUSA — H-1B Sponsor Database" }],
    title: "Browse All H-1B Job Titles A-Z | VisaTalentUSA",
    description:
      "The A-Z directory of the most-filed FY2026 H-1B job titles, with real filing counts, median salaries, and sponsor data from official DOL records.",
    url: "https://visatalentusa.com/tools/sponsor-match/titles",
    type: "website",
    siteName: "VisaTalentUSA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Browse All H-1B Job Titles A-Z",
    description:
      "H-1B job titles with real sponsor data — filings, salaries, and certification rates. Free.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function letterOf(title: string): string {
  const ch = title.trim().charAt(0).toUpperCase();
  return ch >= "A" && ch <= "Z" ? ch : "#";
}

export default async function TitlesHubPage() {
  // Root cause of the recurring 457/500 hub (Oct + Dec 2026): getTitles()
  // read .build-data/titles.json via fs, which the bundler does not track,
  // so a restored build cache could reuse a stale prerender of this route
  // while the data file (and the [slug] pages) had moved on. lib/data.ts
  // now imports titles.json, so a data change changes the module graph and
  // busts the prerender cache. The assertion below makes any future
  // partial render fail the build loudly instead of shipping silently.
  const titles = await getTitles();
  // Delisted junk titles ("mgr"/"lead", Group C 2026-12-26) stay tracked
  // (their pages serve noindex) but come off this directory. Every other
  // tracked title is still listed; the heading/intro count is dynamic.
  const sorted = titles
    .filter((t) => !isDelistedTitleSlug(t.slug))
    .sort((a, b) => b.total_cases - a.total_cases);

  const groups = new Map<string, typeof sorted>();
  for (const t of sorted) {
    const letter = letterOf(t.title);
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter)!.push(t);
  }
  const letters = [...groups.keys()].sort();
  const groupedCount = letters.reduce((a, l) => a + groups.get(l)!.length, 0);
  if (groupedCount !== sorted.length) {
    throw new Error(
      `Titles hub grouped ${groupedCount} of ${sorted.length} titles — refusing to prerender a partial hub.`
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
            name: "H-1B Sponsor Match Finder",
            item: "https://visatalentusa.com/tools/sponsor-match",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Browse All Job Titles",
            item: "https://visatalentusa.com/tools/sponsor-match/titles",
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
        <Link
          href="/tools/sponsor-match"
          className="hover:text-blue-700 underline underline-offset-2"
        >
          Sponsor Match Finder
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">All Job Titles</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
        Browse All {sorted.length} H-1B Job Titles A-Z
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        {sorted.length} of the 500 most-filed FY2026 job titles in our H-1B
        database, grouped alphabetically ({groupedCount} titles in{" "}
        {letters.length} letter groups). Click any title for the full sponsor
        report: total filings (all case statuses), median offered salary, DOL
        LCA certification rate, and the top sponsoring companies — all from
        1.6M+ official Department of Labor records (FY2024–FY2026). Titles
        ranked below the top 500 exist in the DOL data but have no page here
        yet.
      </p>

      {/* Sticky A-Z jump nav */}
      <nav
        aria-label="Jump to letter"
        className="sticky top-0 z-10 mt-8 rounded-lg border border-slate-200 bg-white/95 py-2 shadow-sm backdrop-blur"
      >
        <div className="flex flex-wrap justify-center gap-1 px-2">
          {letters.map((l) => (
            <a
              key={l}
              href={`#letter-${l}`}
              className="flex h-8 w-8 items-center justify-center rounded-md text-sm font-bold text-blue-700 hover:bg-blue-50"
            >
              {l}
            </a>
          ))}
        </div>
      </nav>

      <div className="mt-10 space-y-10">
        {letters.map((l) => (
          <section key={l} id={`letter-${l}`} className="scroll-mt-24">
            <h2 className="flex items-center gap-3 border-b border-slate-200 pb-2 text-2xl font-bold text-slate-900">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-800">
                {l}
              </span>
              <span className="text-base font-normal text-slate-500">
                {groups.get(l)!.length} title{groups.get(l)!.length === 1 ? "" : "s"}
              </span>
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {groups.get(l)!.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tools/sponsor-match/${t.slug}`}
                    className="flex items-baseline justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-blue-700 hover:border-blue-300 hover:bg-blue-50"
                  >
                    <span>{t.title}</span>
                    <span className="shrink-0 text-xs font-normal tabular-nums text-slate-500">
                      {t.total_cases.toLocaleString()} filings
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-xl bg-slate-50 p-6">
        <h2 className="text-xl font-bold text-slate-900">Related tools</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <Link
              href="/tools/sponsor-match"
              className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
            >
              H-1B Sponsor Match Finder
            </Link>
            <p className="mt-1 text-slate-600">
              Search your job title and instantly see the top sponsoring
              companies with real salaries.
            </p>
          </li>
          <li>
            <Link
              href="/sponsors"
              className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
            >
              Top 1,670 H-1B Sponsors
            </Link>
            <p className="mt-1 text-slate-600">
              Browse the full employer database ranked by FY2026 filings.
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, AUTHOR } from "@/lib/blog";
import { getSearchIndex } from "@/lib/data";

const BASE = "https://visatalentusa.com";

export const metadata: Metadata = {
  title: "Muhammad Talha — Founder & Author",
  description:
    "Muhammad Talha is the founder of HireSkys and the author behind VisaTalentUSA's H-1B sponsor guides, built on official U.S. Department of Labor disclosure data.",
  alternates: { canonical: `${BASE}${AUTHOR.path}` },
  openGraph: {
    title: "Muhammad Talha — Founder & Author | VisaTalentUSA",
    description:
      "Founder of HireSkys. Writing VisaTalentUSA's H-1B guides from official Department of Labor filing data.",
    url: `${BASE}${AUTHOR.path}`,
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "VisaTalentUSA — H-1B Sponsor Database",
      },
    ],
  },
};

export default async function AuthorPage() {
  const sponsors = await getSearchIndex();
  const employerCount = sponsors.length.toLocaleString("en-US");
  const jsonLd = [
    {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: AUTHOR.name,
      url: `${BASE}${AUTHOR.path}`,
      image: `${BASE}${AUTHOR.image}`,
      jobTitle: "Founder",
      description:
        "Founder of HireSkys and author of VisaTalentUSA's H-1B guides, built on official U.S. Department of Labor LCA disclosure data. Not an immigration attorney; guides are not attorney-reviewed.",
      worksFor: [
        {
          "@type": "Organization",
          name: "HireSkys",
          url: "https://www.hireskys.com",
        },
        {
          "@type": "Organization",
          name: "VisaTalentUSA",
          url: BASE,
        },
      ],
      knowsAbout: [
        "H-1B sponsorship data",
        "Department of Labor LCA disclosure data",
        "Remote jobs",
        "Software development",
      ],
    },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE },
        { "@type": "ListItem", position: 2, name: "Muhammad Talha", item: `${BASE}${AUTHOR.path}` },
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
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>{" "}
        /{" "}
        <span aria-current="page" className="font-medium text-slate-700">
          Muhammad Talha
        </span>
      </nav>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={AUTHOR.image}
          alt={AUTHOR.name}
          width={144}
          height={144}
          className="h-36 w-36 shrink-0 rounded-2xl object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {AUTHOR.name}
          </h1>
          <p className="mt-1 font-medium text-blue-700">{AUTHOR.role}</p>
          <p className="mt-3 text-sm text-slate-500">
            Author of VisaTalentUSA&apos;s H-1B guides · A{" "}
            <a
              href="https://www.hireskys.com"
              className="text-blue-700 underline underline-offset-2"
            >
              HireSkys
            </a>{" "}
            company project
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-4 leading-relaxed text-slate-700">
        {AUTHOR.bioLong.map((para) => (
          <p key={para.slice(0, 24)}>{para}</p>
        ))}
        <h2 className="pt-4 text-xl font-bold text-slate-900">
          What he works on
        </h2>
        <p>
          Muhammad Talha is a software developer who founded{" "}
          <a href="https://www.hireskys.com" className="font-semibold text-blue-700 hover:underline">
            HireSkys
          </a>
          , a remote-jobs platform, and built VisaTalentUSA as its H-1B
          research project — including the data pipeline that turns the
          Department of Labor&apos;s quarterly LCA disclosure files
          (1,644,807 records across FY2024–FY2026, as of December 26, 2026)
          into{" "}
          <Link href="/sponsors" className="font-semibold text-blue-700 hover:underline">
            {employerCount} searchable employer profiles
          </Link>
          , salary statistics, and 11 interactive tools covering the lottery,
          wage levels, sponsor matching, and processing times.
        </p>
        <p>
          He has written {blogPosts.length} guides on this site, each checked
          against primary sources — USCIS, the Department of State, the
          Department of Labor, the Federal Register, the Treasury and IRS
          for tax rules, Congress.gov for legislation, and court dockets
          for litigation — before publication. The{" "}
          <Link href="/tools" className="font-semibold text-blue-700 hover:underline">
            interactive tools
          </Link>{" "}
          run on the same official datasets.
          How the data is built is documented on the{" "}
          <Link
            href="/methodology"
            className="font-semibold text-blue-700 hover:underline"
          >
            methodology page
          </Link>
          ; how content is fact-checked and corrected is in the{" "}
          <Link
            href="/editorial-policy"
            className="font-semibold text-blue-700 hover:underline"
          >
            editorial policy
          </Link>
          .
        </p>
        <p>
          He is not an immigration attorney, these guides are not reviewed
          by an attorney, and nothing here is legal or tax advice.
          VisaTalentUSA is operated by HireSkys. What he offers instead is the filing record itself: which
          employers actually sponsor, what they offer, and how policy changes
          show up in real filings — so readers can judge claims against data
          rather than rumors.
        </p>
        <p>
          Questions or a data correction? Write to{" "}
          <a
            href="mailto:contact@visatalentusa.com"
            className="text-blue-700 underline underline-offset-2"
          >
            contact@visatalentusa.com
          </a>
          .
        </p>
      </div>

      <section className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="text-xl font-bold text-slate-900">
          Guides by {AUTHOR.name}
        </h2>
        <div className="mt-4 space-y-4">
          {blogPosts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="block rounded-lg border border-slate-200 p-4 hover:border-blue-300 hover:bg-blue-50/30"
            >
              <p className="font-semibold text-slate-900 hover:text-blue-700">
                {p.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">{p.excerpt}</p>
              <p className="mt-2 text-xs text-slate-400">
                {new Date(p.datePublished).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                {p.dateModified &&
                new Date(p.dateModified) > new Date(p.datePublished)
                  ? ` · Updated ${new Date(p.dateModified).toLocaleDateString(
                      "en-US",
                      { year: "numeric", month: "long", day: "numeric" },
                    )}`
                  : ""}{" "}
                · {p.readingMinutes} min read
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

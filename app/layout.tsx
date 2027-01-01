import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import Header from "./Header";
import AdSenseScript from "./AdSenseScript";
import RouteProgress from "./RouteProgress";
import EmailCapture from "@/components/EmailCapture";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "VisaTalentUSA — H1B Visa Sponsors Database",
    template: "%s | VisaTalentUSA",
  },
  description:
    "Search 1,680 U.S. employers that sponsor H-1B visas. Salaries, LCA certification rates, and lottery odds from official Department of Labor disclosure data.",
  metadataBase: new URL("https://visatalentusa.com"),
  alternates: {
    canonical: "https://visatalentusa.com/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    siteName: "VisaTalentUSA",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // AdSense site verification (account ca-pub-7375069227835841, added 2026-10-20)
  other: {
    "google-adsense-account": "ca-pub-7375069227835841",
  },
};

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-blue-800">
              VisaTalent<span className="text-slate-500">USA</span>
            </p>
            <p className="mt-2 text-sm text-slate-600">
              The H-1B sponsor intelligence database: which U.S. companies
              sponsor work visas, what they pay, and how the lottery treats
              their filings.
            </p>
            <div className="mt-5">
              <p className="text-sm font-semibold text-slate-800">Connect</p>
              <div className="mt-2 space-y-1.5 text-sm">
                <a
                  href="mailto:contact@visatalentusa.com"
                  className="block text-slate-600 hover:text-blue-700"
                >
                  contact@visatalentusa.com
                </a>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/visatalentusa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-blue-700 font-medium"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.threads.com/@visatalentusa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-blue-700 font-medium"
                  >
                    Threads
                  </a>
                  <a
                    href="https://www.youtube.com/@VisaTalentUSA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-blue-700 font-medium"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Company</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li>
                <Link href="/blog" className="hover:text-blue-700">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-700">
                  About
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-blue-700">
                  Editorial Policy
                </Link>
              </li>
              <li>
                {/* Plain anchor: ad-free page, full load drops Auto Ads. */}
                <a href="/methodology" className="hover:text-blue-700">
                  Methodology
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-700">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-blue-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-700">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-blue-700">
                  Disclaimer
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-blue-700">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Popular Titles</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li><Link href="/tools/sponsor-match/software-engineer-2" className="hover:text-blue-700">Software Engineer</Link></li>
              <li><Link href="/tools/sponsor-match/software-developer-2" className="hover:text-blue-700">Software Developer</Link></li>
              <li><Link href="/tools/sponsor-match/data-engineer" className="hover:text-blue-700">Data Engineer</Link></li>
              <li><Link href="/tools/sponsor-match/data-scientist" className="hover:text-blue-700">Data Scientist</Link></li>
              <li><Link href="/tools/sponsor-match/manager" className="hover:text-blue-700">Manager</Link></li>
              <li><Link href="/tools/sponsor-match/engineer" className="hover:text-blue-700">Engineer</Link></li>
              <li><Link href="/tools/sponsor-match/assistant-professor" className="hover:text-blue-700">Assistant Professor</Link></li>
              <li><Link href="/tools/sponsor-match/software-dev-engineer" className="hover:text-blue-700">Software Dev Engineer</Link></li>
              <li><Link href="/tools/sponsor-match/associate" className="hover:text-blue-700">Associate</Link></li>
              <li><Link href="/tools/sponsor-match/software-development-engineer" className="hover:text-blue-700">Software Dev. Engineer</Link></li>
              <li><Link href="/tools/sponsor-match/titles" className="font-semibold hover:text-blue-700">Browse all job titles →</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Data</p>
            <p className="mt-2 text-sm text-slate-600">
              Built from the U.S. Department of Labor&apos;s public Labor
              Condition Application (LCA) disclosure data, FY2024–FY2026 (full-year FY2026).
            </p>
            <p className="mt-2 text-sm">
              <a href="/h1b-statistics" className="font-medium text-blue-700 hover:underline">
                H-1B Statistics FY2026 →
              </a>
            </p>
            <p className="mt-2 text-sm">
              {/* Plain anchor: ad-free page, full load drops Auto Ads. */}
              <a href="/edu" className="font-medium text-blue-700 hover:underline">
                University Advisor &amp; ISSS Hub →
              </a>
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} VisaTalentUSA. All rights reserved. This
            site is an independent research project and is not affiliated with
            the U.S. Department of Labor or USCIS. Filing data does not guarantee
            visa sponsorship or approval.
          </p>
          <p className="text-sm">
            A{" "}
            <a
              href="https://hireskys.com"
              className="font-bold text-blue-800 hover:underline"
            >
              HireSkys
            </a>{" "}
            company
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-N9EKFJDEB3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N9EKFJDEB3');
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yw61le22k3");
          `}
        </Script>
        <AdSenseScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "VisaTalentUSA",
              url: "https://visatalentusa.com",
              publishingPrinciples:
                "https://visatalentusa.com/editorial-policy",
              correctionsPolicy:
                "https://visatalentusa.com/editorial-policy",
              founder: {
                "@type": "Person",
                name: "Muhammad Talha",
                url: "https://visatalentusa.com/author/muhammad-talha",
              },
              parentOrganization: {
                "@type": "Organization",
                name: "HireSkys",
                url: "https://www.hireskys.com",
              },
            }),
          }}
        />
        <RouteProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <EmailCapture />
        <Footer />
      </body>
    </html>
  );
}

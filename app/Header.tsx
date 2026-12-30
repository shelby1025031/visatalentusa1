"use client";

import Link from "next/link";
import { useState } from "react";

const tools = [
  {
    href: "/h1b-wage-level-demotion-index",
    label: "Wage-Level Demotion Index",
    desc: "79.5% of OEWS filings below the Feb 9, 2027 floors (modeled)",
  },
  {
    href: "/tools/lottery-odds",
    label: "H-1B Lottery Odds Calculator",
    desc: "Estimate your selection odds by wage level",
  },
  {
    href: "/tools/sponsor-match",
    label: "H-1B Sponsor Match Finder",
    desc: "Find companies that sponsor your job title",
  },
  {
    href: "/tools/wage-level",
    label: "H-1B Wage Level Checker",
    desc: "Estimate your DOL wage level (I–IV) from real filings",
  },
  {
    href: "/tools/h1b-transfer",
    label: "H-1B Transfer Guide",
    desc: "Fees, timeline, eligibility checker & document list",
  },
  {
    href: "/tools/processing-time",
    label: "H-1B Processing Time Tracker",
    desc: "Check USCIS times by service center & petition type",
  },
  {
    href: "/tools/lottery-results",
    label: "H-1B Lottery Results Tracker",
    desc: "Historical results, selection rates & FY2027 timeline",
  },
  {
    href: "/tools/cap-exempt-employers",
    label: "Cap-Exempt Employers Finder",
    desc: "Universities & nonprofits that skip the lottery — with salaries",
  },
  {
    href: "/tools/day-1-cpt",
    label: "Day 1 CPT Guide",
    desc: "Rules, OPT calculator & 2026 SEVP updates",
  },
  {
    href: "/tools/i140-approval-rates",
    label: "I-140 Approval Rate Explorer",
    desc: "Real USCIS approval rates by EB category with trends",
  },
  {
    href: "/tools/priority-date-tracker",
    label: "Priority Date Tracker",
    desc: "Is your EB-2 date current? Wait estimator & bulletin history",
  },
  {
    href: "/tools/h1b-amendment-checker",
    label: "H-1B Amendment Checker",
    desc: "Do you need an amended petition? 7-question checker",
  },
  {
    href: "/state-of-h1b-2026",
    label: "State of H-1B 2026 — Data Report",
    desc: "539,670 FY2026 filings: consulting pullback, flat Big Tech, rising pay",
  },
];

// Ad-free authority pages (see AdSenseScript.tsx). Links to these routes
// must be plain anchors, not Next <Link>: client-side navigation would carry
// an already-loaded Auto Ads script onto the page, while a plain anchor
// forces a full page load where the script is never requested.
const NO_ADS_PATHS = new Set([
  "/h1b-statistics",
  "/methodology",
  "/h1b-wage-level-demotion-index",
  "/edu",
  "/edu/acwia-cap-exempt-directory",
]);

function NavLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (NO_ADS_PATHS.has(href)) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/#top-sponsors", label: "Top Sponsors" },
    { href: "/h1b-statistics", label: "Statistics", highlight: true },
    { href: "/h1b-wage-level-demotion-index", label: "Demotion Index" },
    { href: "/edu", label: "University Hub" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-blue-800">
          VisaTalent<span className="text-slate-500">USA</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {links.slice(0, 4).map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              className={
                l.highlight
                  ? "rounded-full bg-blue-700 px-3 py-1 font-semibold text-white hover:bg-blue-800"
                  : "hover:text-blue-700"
              }
            >
              {l.label}
            </NavLink>
          ))}

          {/* Tools dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              className="flex items-center gap-1 hover:text-blue-700"
              aria-expanded={toolsOpen}
              aria-haspopup="true"
            >
              Tools
              <svg
                className={`h-3.5 w-3.5 transition-transform ${toolsOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {toolsOpen && (
              <div className="absolute left-0 top-full z-50 w-72 pt-2">
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                  {tools.map((t) => (
                    <NavLink
                      key={t.href}
                      href={t.href}
                      className="block px-4 py-3 hover:bg-blue-50"
                      onClick={() => setToolsOpen(false)}
                    >
                      <p className="font-semibold text-slate-900">{t.label}</p>
                      <p className="text-xs text-slate-500">{t.desc}</p>
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          {links.slice(4).map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              className={
                l.highlight
                  ? "rounded-full bg-blue-700 px-3 py-1 font-semibold text-white hover:bg-blue-800"
                  : "hover:text-blue-700"
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="rounded p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-2 md:hidden">
          {links.slice(0, 4).map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              className={l.highlight ? "block py-2.5 text-sm font-semibold text-blue-700" : "block py-2.5 text-sm font-medium text-slate-700 hover:text-blue-700"}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}

          {/* Mobile tools expandable */}
          <button
            className="flex w-full items-center justify-between py-2.5 text-sm font-medium text-slate-700"
            onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
          >
            Tools
            <svg
              className={`h-4 w-4 transition-transform ${mobileToolsOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {mobileToolsOpen && (
            <div className="pl-4">
              {tools.map((t) => (
                <NavLink
                  key={t.href}
                  href={t.href}
                  className="block py-2 text-sm text-slate-600 hover:text-blue-700"
                  onClick={() => setOpen(false)}
                >
                  {t.label}
                </NavLink>
              ))}
            </div>
          )}

          {links.slice(4).map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-blue-700"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

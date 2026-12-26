"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { TitleEntry } from "@/lib/data";
import { formatNum, formatUSD } from "@/lib/format";

function certRate(t: TitleEntry): number | null {
  if (!t.total_cases || t.total_cases <= 0) return null;
  return (t.certified_cases / t.total_cases) * 100;
}

// Simple typo-tolerant matcher: exact includes first, then token-based.
function matchScore(title: string, query: string): number {
  const t = title.toLowerCase();
  const q = query.toLowerCase().trim();
  if (!q) return -1;
  if (t === q) return 100;
  if (t.startsWith(q)) return 90;
  if (t.includes(q)) return 80;
  const qTokens = q.split(/\s+/);
  const tTokens = t.split(/\s+/);
  let hits = 0;
  for (const qt of qTokens) {
    if (tTokens.some((tt) => tt.startsWith(qt) || tt.includes(qt))) hits++;
  }
  if (hits === qTokens.length && qTokens.length > 0) return 60;
  if (hits > 0) return 30;
  return -1;
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "employer";
}

/** Employer name in the results table: a link only when the sponsor has a
 * live page (canonical slug from the loaded index, passed from the server);
 * otherwise plain text, so the finder never links to a 404. */
function SponsorLink({
  name,
  slugMap,
}: {
  name: string;
  slugMap: Record<string, string>;
}) {
  const canonical = slugMap[slugify(name)];
  if (!canonical) return <span className="text-slate-800">{name}</span>;
  return (
    <Link
      href={`/sponsors/${canonical}`}
      className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
    >
      {name}
    </Link>
  );
}

export default function SponsorMatchSearch({
  titles,
  sponsorSlugs,
}: {
  titles: TitleEntry[];
  sponsorSlugs: Record<string, string>;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<TitleEntry | null>(null);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    return titles
      .map((t) => ({ t, s: matchScore(t.title, q) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || b.t.total_cases - a.t.total_cases)
      .slice(0, 8)
      .map((x) => x.t);
  }, [query, titles]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setHighlight((h) => Math.min(h + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      if (open && suggestions.length > 0) {
        e.preventDefault();
        pick(suggestions[highlight] ?? suggestions[0]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const pick = (t: TitleEntry) => {
    setSelected(t);
    setQuery(t.title);
    setOpen(false);
  };

  const rate = selected ? certRate(selected) : null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
      <div ref={boxRef} className="relative">
        <label htmlFor="sponsor-match-search" className="text-sm font-semibold text-slate-700">
          Enter your job title
        </label>
        <input
          id="sponsor-match-search"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(null);
            setOpen(true);
            setHighlight(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={open && query.trim().length >= 2}
          aria-controls="sponsor-match-listbox"
          aria-activedescendant={
            open && suggestions.length > 0
              ? `sponsor-match-option-${(suggestions[highlight] ?? suggestions[0]).slug}`
              : undefined
          }
          aria-autocomplete="list"
          placeholder="e.g. Software Engineer, Data Analyst, Accountant…"
          autoComplete="off"
          className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
        {open && suggestions.length > 0 && (
          <ul
            id="sponsor-match-listbox"
            role="listbox"
            aria-label="Job title suggestions"
            className="absolute z-10 mt-1 max-h-72 w-full overflow-auto rounded-lg border border-slate-200 bg-white shadow-lg"
          >
            {suggestions.map((t, i) => (
              <li
                key={t.slug}
                id={`sponsor-match-option-${t.slug}`}
                role="option"
                aria-selected={i === highlight}
              >
                <button
                  type="button"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setHighlight(i)}
                  onClick={() => pick(t)}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-blue-50 ${
                    i === highlight ? "bg-blue-50" : ""
                  }`}
                >
                  <span className="font-medium text-slate-800">{t.title}</span>
                  <span className="text-xs text-slate-500">
                    {formatNum(t.total_cases)} filings
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {open && query.trim().length >= 2 && suggestions.length === 0 && (
          <div className="absolute z-10 mt-1 w-full rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-lg">
            No exact match for &ldquo;{query.trim()}&rdquo;. Try a broader term
            like &ldquo;Engineer&rdquo;, &ldquo;Analyst&rdquo;, or
            &ldquo;Developer&rdquo; — this tool tracks the 500 most-filed
            FY2026 titles, so a rarer real DOL title may not have a page yet.
          </div>
        )}
      </div>

      {selected && (
        <div className="mt-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                Total H-1B filings
              </p>
              <p className="mt-1 text-2xl font-bold text-blue-900">
                {formatNum(selected.total_cases)}
              </p>
              <p className="text-xs text-blue-700">FY2026, DOL records</p>
            </div>
            <div className="rounded-lg bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Median salary
              </p>
              <p className="mt-1 text-2xl font-bold text-emerald-900">
                {selected.median_wage != null ? formatUSD(selected.median_wage) : "—"}
              </p>
              <p className="text-xs text-emerald-700">offered wage, FY2026</p>
            </div>
            <div className="rounded-lg bg-violet-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
                DOL LCA certification rate
              </p>
              <p className="mt-1 text-2xl font-bold text-violet-900">
                {rate != null ? `${rate.toFixed(1)}%` : "—"}
              </p>
              <p className="text-xs text-violet-700">certified ÷ filed</p>
            </div>
          </div>

          <h3 className="mt-6 font-semibold text-slate-900">
            Top companies sponsoring {selected.title}s
          </h3>
          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <th scope="col" className="px-4 py-2.5">#</th>
                  <th scope="col" className="px-4 py-2.5">Company</th>
                  <th scope="col" className="px-4 py-2.5 text-right">H-1B filings</th>
                </tr>
              </thead>
              <tbody>
                {selected.top_employers.slice(0, 10).map((e, i) => (
                  <tr key={e.employer} className="border-t border-slate-100">
                    <td className="px-4 py-2.5 text-slate-500">{i + 1}</td>
                    <td className="px-4 py-2.5 font-medium">
                      <SponsorLink name={e.employer} slugMap={sponsorSlugs} />
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-700">
                      {formatNum(e.cases)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link
            href={`/tools/sponsor-match/${selected.slug}`}
            className="mt-4 inline-block rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            View full {selected.title} sponsor report →
          </Link>
        </div>
      )}

      {!selected && (
        <div className="mt-6">
          <p className="text-sm font-semibold text-slate-700">
            Popular job titles
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {titles.slice(0, 10).map((t) => (
              <button
                key={t.slug}
                type="button"
                onClick={() => pick(t)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
              >
                {t.title}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

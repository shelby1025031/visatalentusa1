"use client";

import { useEffect, useMemo, useState } from "react";

// Filterable table over /data/acwia-fy2026-employers.json (2,307 employers,
// slim export of the Step 5 ACWIA cohort). Loaded client-side so the page
// itself stays light; the server page renders the top employers statically
// for readers without JavaScript.

type Employer = {
  n: string;
  c: string;
  s: string;
  cases: number;
  pos: number;
  loc: number;
  ws: string[];
  areas: string[];
  soc: string[];
  top: string[];
  med: number | null;
};

const PAGE_SIZE = 50;

export default function DirectoryClient() {
  const [rows, setRows] = useState<Employer[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [metro, setMetro] = useState("");
  const [soc, setSoc] = useState("");
  const [shown, setShown] = useState(PAGE_SIZE);

  useEffect(() => {
    fetch("/data/acwia-fy2026-employers.json")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((d) => setRows(d.employers as Employer[]))
      .catch(() => setError(true));
  }, []);

  const states = useMemo(() => {
    if (!rows) return [];
    const set = new Set<string>();
    rows.forEach((r) => r.ws.forEach((s) => set.add(s)));
    return [...set].sort();
  }, [rows]);

  const metros = useMemo(() => {
    if (!rows) return [];
    const counts = new Map<string, number>();
    rows.forEach((r) => r.areas.forEach((a) => counts.set(a, (counts.get(a) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([a]) => a);
  }, [rows]);

  const filtered = useMemo(() => {
    if (!rows) return [];
    const q = query.trim().toLowerCase();
    const socQ = soc.trim().toLowerCase();
    return rows.filter((r) => {
      if (q && !`${r.n} ${r.c}`.toLowerCase().includes(q)) return false;
      if (state && !r.ws.includes(state)) return false;
      if (metro && !r.areas.includes(metro)) return false;
      if (
        socQ &&
        !r.soc.some((c) => c.toLowerCase().includes(socQ)) &&
        !r.top.some((t) => t.toLowerCase().includes(socQ))
      )
        return false;
      return true;
    });
  }, [rows, query, state, metro, soc]);

  useEffect(() => setShown(PAGE_SIZE), [query, state, metro, soc]);

  if (error) {
    return (
      <p className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-slate-700">
        The interactive table could not load. The top employers are listed
        above, and the full dataset is available as a{" "}
        <a href="/data/acwia-fy2026-employers.csv" className="font-medium text-blue-700 hover:underline">
          CSV download
        </a>
        .
      </p>
    );
  }
  if (!rows) {
    return <p className="mt-6 text-sm text-slate-500">Loading the directory…</p>;
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100";

  return (
    <div className="mt-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Search employer or city
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Stanford"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Worksite state
          </span>
          <select value={state} onChange={(e) => setState(e.target.value)} className={inputClass}>
            <option value="">All states</option>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Metro area
          </span>
          <select value={metro} onChange={(e) => setMetro(e.target.value)} className={inputClass}>
            <option value="">All metro areas</option>
            {metros.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Occupation (SOC code or title)
          </span>
          <input
            type="search"
            value={soc}
            onChange={(e) => setSoc(e.target.value)}
            placeholder="e.g. 19-1029 or biologists"
            className={inputClass}
          />
        </label>
      </div>

      <p className="mt-4 text-sm text-slate-600" role="status">
        {filtered.length.toLocaleString("en-US")} of 2,307 employers match.
        {filtered.length > shown &&
          ` Showing the first ${shown.toLocaleString("en-US")} by FY2026 filing volume.`}{" "}
        Filters match across all states, metros and occupations where an
        employer filed; case, position and median figures are each
        employer&apos;s total FY2026 ACWIA filings, not only the filtered
        slice.
      </p>

      <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Employer (exact DOL legal-entity name)</th>
              <th scope="col" className="px-4 py-3 font-semibold">City, State</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">FY2026 cases</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Positions</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Worksite locations</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Median offered wage</th>
              <th scope="col" className="px-4 py-3 font-semibold">Top occupations</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, shown).map((r, i) => (
              <tr key={`${r.n}-${i}`} className={i % 2 ? "bg-slate-50/60" : "bg-white"}>
                <td className="px-4 py-3 font-medium text-slate-900">{r.n}</td>
                <td className="px-4 py-3 text-slate-600">
                  {r.c}
                  {r.s ? `, ${r.s}` : ""}
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{r.cases.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.pos.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.loc.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {r.med ? `$${r.med.toLocaleString("en-US")}` : "—"}
                </td>
                <td className="px-4 py-3 text-slate-600">{r.top.join("; ")}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-slate-500">
                  No employer matches these filters. Try widening the state,
                  metro or occupation.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > shown && (
        <button
          type="button"
          onClick={() => setShown((v) => v + PAGE_SIZE)}
          className="mt-4 rounded-lg border border-blue-700 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50"
        >
          Show more employers
        </button>
      )}
    </div>
  );
}

// lib/data.ts — Local JSON data layer (build time).
// Data is fetched from Supabase by scripts/fetch-all-data.mjs during prebuild
// and written to .build-data/. The aggregate files (index, titles,
// cap-exempt, stats) are IMPORTED, not read via fs: an fs read is invisible
// to the bundler, so a restored build cache reused stale prerenders when
// only the data changed (titles hub shipped 457/500 titles in Oct and again
// in Dec 2026). Importing makes the data part of the module graph, so a
// data change busts the prerender cache for every page that uses it.
// Per-sponsor files stay on fs (1,600+ files; new sponsor routes are new
// prerenders, and existing ones re-render when the imported index changes).
import fs from "node:fs";
import path from "node:path";
import indexJson from "../.build-data/index.json";
import titlesJson from "../.build-data/titles.json";
import capExemptJson from "../.build-data/cap-exempt.json";
import statsJson from "../.build-data/stats.json";
import { displayEmployerName, displayJobTitle } from "./format";

export interface TitleStat {
  title: string;
  cases: number;
  avg_wage: number | null;
  // Year avg_wage comes from (latest year the title appears); cap-exempt
  // cards pair it with a 3-year case count, so the vintage must be shown.
  avg_wage_year?: number | null;
}
export interface StateStat {
  state: string;
  cases: number;
}
export interface YearData {
  total_cases: number;
  certified_cases: number;
  denied_cases: number;
  approval_rate: number | null;
  avg_wage_annual: number | null;
  median_wage_annual: number | null;
  wage_level_mix: Record<string, number>;
  top_titles: TitleStat[];
  top_states: StateStat[];
  naics_code: string | null;
  is_cap_exempt_candidate: boolean;
  yoy_change_pct: number | null;
}
export interface Sponsor {
  slug: string;
  display_name: string;
  years: Record<string, YearData>;
}
export interface IndexEntry {
  slug: string;
  name: string;
  cases: number;
  approval_rate: number | null;
  median_wage: number | null;
}
export interface SiteStats {
  total_sponsors_fy2026: number;
  total_cases_fy2026: number;
  median_wage_fy2026: number;
  top50: {
    slug: string;
    name: string;
    cases: number;
    approval_rate: number | null;
    median_wage: number | null;
  }[];
}

const DATA_DIR = path.join(process.cwd(), ".build-data");

function readJson<T>(filename: string): T {
  const fp = path.join(DATA_DIR, filename);
  return JSON.parse(fs.readFileSync(fp, "utf-8")) as T;
}

export async function getSearchIndex(): Promise<IndexEntry[]> {
  // Display-layer name normalization (lib/format.ts): casing only, slugs and
  // counts untouched. Mapped to new objects so the imported JSON is never
  // mutated. Every consumer (sponsors hub, A-Z index, search, related
  // sponsors, sponsor-match employer links) gets the fixed name for free.
  return (indexJson as unknown as IndexEntry[]).map((e) => ({
    ...e,
    name: displayEmployerName(e.name),
  }));
}

/** Slugify an employer display name (same rule title pages used to build links). */
export function slugifyEmployerName(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * Canonical sponsor-page slug by slugified employer name — but ONLY for
 * employers that actually have a live page (i.e. are in the loaded search
 * index). Employers with no page yet are absent, so callers render them as
 * plain text instead of linking to a 404. Ambiguous keys (two loaded
 * sponsors slugifying identically) are dropped so a link can never point at
 * the wrong employer. This also fixes the -2 dedupe suffix: the canonical
 * slug (e.g. citi-2) is used, not the slugified name (citi).
 */
export async function getSponsorSlugMap(): Promise<Record<string, string>> {
  const index = await getSearchIndex();
  const byName = new Map<string, string>();
  const ambiguous = new Set<string>();
  for (const e of index) {
    const key = slugifyEmployerName(e.name);
    if (!key || key === "employer") continue;
    const prev = byName.get(key);
    if (prev !== undefined && prev !== e.slug) ambiguous.add(key);
    else byName.set(key, e.slug);
  }
  for (const k of ambiguous) byName.delete(k);
  return Object.fromEntries(byName);
}

export async function getSponsor(slug: string): Promise<Sponsor | null> {
  try {
    const sponsor = readJson<Sponsor>(`${slug}.json`);
    // Display-layer normalization: employer name + per-year top job titles.
    // lib/analysis.ts intro/FAQ copy and the sponsor page table all read
    // these fields, so "Sw Engineer" / "Ul" are fixed everywhere at once.
    sponsor.display_name = displayEmployerName(sponsor.display_name);
    for (const year of Object.values(sponsor.years)) {
      if (Array.isArray(year.top_titles)) {
        year.top_titles = year.top_titles.map((t) => ({
          ...t,
          title: displayJobTitle(t.title),
        }));
      }
    }
    return sponsor;
  } catch {
    return null;
  }
}

export interface TitleEntry {
  slug: string;
  title: string;
  total_cases: number;
  certified_cases: number;
  median_wage: number | null;
  avg_wage: number | null;
  top_employers: { employer: string; cases: number }[];
}

export async function getSiteStats(): Promise<SiteStats> {
  const stats = statsJson as unknown as SiteStats;
  return {
    ...stats,
    top50: stats.top50.map((e) => ({ ...e, name: displayEmployerName(e.name) })),
  };
}

export async function getTitles(): Promise<TitleEntry[]> {
  // Display-layer normalization: title casing + top-employer names. Slugs
  // are untouched, so title URLs, ranks and the 500-title list do not move.
  // Employer-link resolution slugifies the name (lowercase), so casing
  // fixes cannot change which sponsor page a name links to.
  return (titlesJson as unknown as TitleEntry[]).map((t) => ({
    ...t,
    title: displayJobTitle(t.title),
    top_employers: (t.top_employers ?? []).map((e) => ({
      ...e,
      employer: displayEmployerName(e.employer),
    })),
  }));
}

export interface CapExemptEmployer {
  slug: string;
  name: string;
  total_cases: number;
  certified_cases: number;
  cert_rate: number | null;
  median_wage: number | null;
  avg_wage: number | null;
  latest_year: number;
  years_active: number[];
  top_titles: TitleStat[];
  top_states: StateStat[];
}

export async function getCapExemptEmployers(): Promise<CapExemptEmployer[]> {
  return (capExemptJson as unknown as CapExemptEmployer[]).map((e) => ({
    ...e,
    name: displayEmployerName(e.name),
    top_titles: (e.top_titles ?? []).map((t) => ({
      ...t,
      title: displayJobTitle(t.title),
    })),
  }));
}

// Formatting helpers live in the client-safe "./format" module.
// Re-exported here so existing "@/lib/data" imports keep working.
export {
  formatNum,
  formatUSD,
  formatPct,
  displayEmployerName,
  displayJobTitle,
  isJunkTitleSlug,
  isDelistedTitleSlug,
} from "./format";

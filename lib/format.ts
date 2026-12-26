// Pure formatting helpers — safe to import from client components.
// (No node:fs here, unlike lib/data.ts which reads build-time JSON.)

export function formatNum(n: number | null | undefined): string {
  if (n == null) return "—";
  return Math.round(n).toLocaleString("en-US");
}

export function formatUSD(n: number | null | undefined): string {
  if (n == null) return "—";
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function formatPct(n: number | null | undefined, digits = 1): string {
  if (n == null) return "—";
  return (n * 100).toFixed(digits) + "%";
}

// ---------------------------------------------------------------------------
// Display-name normalization (audit bundle Group C, 2026-12-26)
//
// Employer display_name / job display_title values come from Supabase
// (h1b_employers.display_name, h1b_titles.display_title, top_titles JSON),
// where upstream title-casing flattened acronyms: "Ul", "Ltm", "Cgi",
// "Geico", "Ut Southwestern", "Sw Engineer", "Qa Engineer", ...
// These helpers fix casing at render time only. Slugs, grouping, counts and
// the underlying data are never touched, and slugifyEmployerName() output is
// unchanged (it lowercases), so sponsor-link resolution cannot break.
//
// Two separate dictionaries on purpose: a token that is safe to expand in an
// employer name is not automatically safe in a job title, and vice versa
// (e.g. "Ul" is only fixed for employers; "Sw"/"Qa" only for job titles).
//
// Abbreviations are NOT expanded into a different title/entity: "Sw
// Engineer" (243 FY2026 filings) and "Software Engineer" (50,632) are
// distinct DOL title strings, and both appear as separate rows on the Visa
// sponsor page (170 vs 70 cases) — renaming one to the other would create
// duplicate rows/title tags with different numbers. Same for "Mgr" vs
// "Manager", and for LTM (a real company, distinct from the LTIMindtree
// entity also in the database): casing is fixed, identity is not merged.
// ---------------------------------------------------------------------------

const EMPLOYER_TOKEN_FIXES: Record<string, string> = {
  Ul: "UL",
  Ltm: "LTM",
  Cgi: "CGI",
  Geico: "GEICO",
  Ut: "UT",
  Asml: "ASML",
  Amd: "AMD",
  Sap: "SAP",
  Kla: "KLA",
  Fis: "FIS",
  Gp: "GP",
  Tiktok: "TikTok",
};

const JOB_TITLE_TOKEN_FIXES: Record<string, string> = {
  Sw: "SW",
  Qa: "QA",
  Qc: "QC",
  Ui: "UI",
  Ux: "UX",
  Ai: "AI",
  It: "IT",
  Hr: "HR",
  Avp: "AVP",
  Asic: "ASIC",
  Etl: "ETL",
  Bi: "BI",
  Rf: "RF",
  Ml: "ML",
  Dc: "DC",
  Sdet: "SDET",
  Mts: "MTS",
  Smts: "SMTS",
  Lmts: "LMTS",
  Sap: "SAP",
  Devops: "DevOps",
  Servicenow: "ServiceNow",
  Tiktok: "TikTok",
};

function applyTokenFixes(
  value: string,
  fixes: Record<string, string>
): string {
  if (!value) return value;
  const pattern = new RegExp(`\\b(${Object.keys(fixes).join("|")})\\b`, "g");
  return value.replace(pattern, (token) => fixes[token] ?? token);
}

/** Employer name for display: "Ul" -> "UL", "Ut Southwestern" -> "UT Southwestern". */
export function displayEmployerName(name: string): string {
  return applyTokenFixes(name, EMPLOYER_TOKEN_FIXES);
}

/** Job title for display: "Sw Engineer" -> "SW Engineer", "Qa Lead" -> "QA Lead". */
export function displayJobTitle(title: string): string {
  if (!title) return title;
  // ".Net Developer" / "Dot Net Developer" are the same filed-title family;
  // ".NET" is the product's actual casing.
  const dotted = title
    .replace(/^\.Net\b/, ".NET")
    .replace(/^Dot Net\b/, ".NET");
  return applyTokenFixes(dotted, JOB_TITLE_TOKEN_FIXES);
}

// ---------------------------------------------------------------------------
// Junk / delisted sponsor-match title slugs
//
// Single source of truth — previously this set was duplicated in
// app/tools/sponsor-match/[slug]/page.tsx and app/sitemap.ts with a
// "must mirror" comment. Junk titles are code artifacts or meaningless
// generics: served with per-page noindex and kept out of the sitemap.
// The sponsor-match section as a whole stays indexable.
//
// "mgr" (429 FY2026 filings, rank #150) and "lead" (538, #121) joined the
// junk set in this change: both are abbreviation/generic fragments, not
// titles a job seeker searches, and neither has a sensible redirect target
// ("mgr" -> "manager" would imply the Manager page's counts include Mgr
// filings — they do not; "lead" has no single equivalent title).
// They additionally come off the discovery surfaces (titles hub,
// sponsor-match search, related-title links) via isDelistedTitleSlug().
// Their URLs keep returning 200 (noindex, follow) so no existing link or
// indexed URL breaks, and the tracked-title count/ranks/copy ("500 titles")
// stay truthful — excluding them from the title list would either drop the
// list to 498 or backfill unknown rank-501/502 titles at prebuild time.
// ---------------------------------------------------------------------------

const JUNK_TITLE_SLUGS = new Set([
  "ii",
  "ui",
  "ar",
  "avp",
  "systems",
  "software",
  "leader",
  "staff",
  "tiktok-shop",
  "mgr",
  "lead",
]);

/** Junk title page: per-page noindex + excluded from the sitemap. */
export function isJunkTitleSlug(slug: string): boolean {
  return JUNK_TITLE_SLUGS.has(slug) || /-jc\d+/.test(slug);
}

const DELISTED_TITLE_SLUGS = new Set(["mgr", "lead"]);

/**
 * Removed from discovery surfaces (hub, search, related links) in the
 * 2026-12-26 Group C change. Deliberately narrower than isJunkTitleSlug:
 * the pre-existing junk slugs keep their current hub/search presence until
 * a separate decision covers them (no mass delisting mid traffic-drop).
 */
export function isDelistedTitleSlug(slug: string): boolean {
  return DELISTED_TITLE_SLUGS.has(slug);
}

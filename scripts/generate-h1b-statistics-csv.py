#!/usr/bin/env python3
"""Regenerate public/data/h1b-statistics-fy2026.csv from DOL LCA disclosure data.

Usage:
    python3 generate-h1b-statistics-csv.py [path-to-lca_fy2026.parquet] [output.csv]

Defaults: ~/workspace/h1b-data/raw/lca_fy2026.parquet and
../public/data/h1b-statistics-fy2026.csv relative to this script.
Requires pandas + pyarrow (locally: ~/workspace/h1b-data/.venv-loader/bin/python).

Definitions (must stay in sync with app/h1b-statistics/page.tsx):
- H-1B filings: visa_class == 'H-1B' in the FY2026 LCA disclosure file.
- Certified set: case_status in ('Certified', 'Certified - Withdrawn').
- LCA certification rate: certified set / H-1B filings (NOT a USCIS approval rate).
- Wage-level set: certified set with pw_wage_level in (I, II, III, IV).
- Employer counts use the grouped employer family (employer_group), all filings.
- Salaries are annualised offered wages (wage_annual).
"""
import csv
import sys
from pathlib import Path

import pandas as pd

SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / "workspace/h1b-data/raw/lca_fy2026.parquet"
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parent.parent / "public/data/h1b-statistics-fy2026.csv"

df = pd.read_parquet(SRC)
h = df[df.visa_class == "H-1B"]
cert = h[h.case_status.isin(["Certified", "Certified - Withdrawn"])]
levels = cert[cert.pw_wage_level.isin(["I", "II", "III", "IV"])]

rows = []
def add(section, category, metric, value, denominator, definition):
    rows.append([section, category, metric, value, denominator, definition])

add("summary", "FY2026", "h1b_lca_filings", len(h), "all programs in FY2026 LCA file", "visa_class = H-1B")
add("summary", "FY2026", "certified_or_certified_withdrawn", len(cert), len(h), "case_status in (Certified, Certified - Withdrawn)")
add("summary", "FY2026", "lca_certification_rate_pct", round(100 * len(cert) / len(h), 1), len(h), "certified set / H-1B filings; DOL LCA stage only, not USCIS petition approval")
add("summary", "FY2026", "median_offered_wage_all_filings_usd", int(h.wage_annual.median()), int(h.wage_annual.notna().sum()), "median annualised offered wage, all H-1B filings")
add("summary", "FY2026", "median_offered_wage_certified_set_usd", int(cert.wage_annual.median()), int(cert.wage_annual.notna().sum()), "median annualised offered wage, certified set")
for q in (10, 25, 75, 90):
    add("summary", "FY2026", f"offered_wage_p{q}_certified_set_usd", int(cert.wage_annual.quantile(q / 100)), len(cert), "annualised offered wage percentile, certified set")
add("summary", "FY2026", "employer_groups_certified_set", int(cert.employer_group.nunique()), len(cert), "distinct grouped employer families with a certified-set filing")

for lvl in ("I", "II", "III", "IV"):
    s = levels[levels.pw_wage_level == lvl]
    add("wage_level", f"Level {lvl}", "filings", len(s), len(levels), "certified set with a wage level")
    add("wage_level", f"Level {lvl}", "share_pct", round(100 * len(s) / len(levels), 1), len(levels), "share of wage-level set")
    add("wage_level", f"Level {lvl}", "median_offered_wage_usd", int(s.wage_annual.median()), len(s), "median annualised offered wage")
    add("wage_level", f"Level {lvl}", "median_prevailing_wage_usd", int(s.pw_annual.median()), len(s), "median annualised prevailing wage")
    add("wage_level", f"Level {lvl}", "median_offered_to_prevailing_ratio", round(float((s.wage_annual / s.pw_annual).median()), 4), len(s), "median filing-by-filing offered/prevailing ratio")

emp = h.groupby("employer_group").agg(n=("case_number", "count"), med=("wage_annual", "median")).sort_values("n", ascending=False).head(25)
for name, r in emp.iterrows():
    add("top_employers_all_filings", name, "filings", int(r.n), len(h), "grouped employer family, all H-1B filings")
    add("top_employers_all_filings", name, "median_offered_wage_usd", int(r.med), int(r.n), "median annualised offered wage, all filings")

for col, section in (("worksite_state", "top_states_certified_set"), ("title_group", "top_titles_certified_set")):
    g = cert.groupby(col).agg(n=("case_number", "count"), med=("wage_annual", "median")).sort_values("n", ascending=False).head(15)
    for name, r in g.iterrows():
        label = str(name).title() if col == "title_group" else str(name)
        add(section, label, "filings", int(r.n), len(cert), "certified set")
        add(section, label, "share_pct", round(100 * r.n / len(cert), 1), len(cert), "share of certified set")
        add(section, label, "median_offered_wage_usd", int(r.med), int(r.n), "median annualised offered wage, certified set")

OUT.parent.mkdir(parents=True, exist_ok=True)
with OUT.open("w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["section", "category", "metric", "value", "denominator", "definition"])
    w.writerows(rows)
print(f"Wrote {len(rows)} rows to {OUT}")
print(f"Verify: filings={len(h)} certified={len(cert)} median_all={int(h.wage_annual.median())} median_cert={int(cert.wage_annual.median())}")

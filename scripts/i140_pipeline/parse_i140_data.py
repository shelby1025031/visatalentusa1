#!/usr/bin/env python3
"""
Parse USCIS I-140 XLSX files into structured JSON for Supabase loading.

Input: data/*.xlsx (from download_i140_data.py)
Output: data/parsed/i140_quarterly.json

Schema per record:
{
    "fiscal_year": 2026,
    "quarter": 1,
    "category": "EB-1A",
    "category_label": "Alien of Extraordinary Ability (E11)",
    "received": 7814,
    "approved": 2164,
    "denied": 2394,
    "pending": 24785,
    "approval_rate": 47.5,  # approved / (approved + denied) * 100
    "source_file": "i140_fy2026_q3_v1.xlsx",
    "data_as_of": "2026-10-17"
}
"""

import argparse
import json
import os
import re
from datetime import date

try:
    import openpyxl
except ImportError:
    print("ERROR: openpyxl not installed. Run: pip install openpyxl")
    exit(1)

# Map USCIS row labels to clean category codes
CATEGORY_MAP = {
    "TOTAL": ("ALL", "All Categories"),
    "First Preference (EB1)": ("EB-1", "First Preference (EB-1)"),
    "Alien of Extraordinary Ab": ("EB-1A", "Alien of Extraordinary Ability (EB-1A)"),
    "Outstanding Professor or": ("EB-1B", "Outstanding Professor or Researcher (EB-1B)"),
    "Multi-national Executive": ("EB-1C", "Multinational Executive or Manager (EB-1C)"),
    "Second Preference (EB2)": ("EB-2", "Second Preference (EB-2)"),
    "Professionals with Advanc": ("EB-2-PERM", "Professionals with Advanced Degrees (EB-2)"),
    "National Interest Waiver": ("EB-2-NIW", "National Interest Waiver (EB-2 NIW)"),
    "Third Preference (EB3)": ("EB-3", "Third Preference (EB-3)"),
    "Skilled Workers": ("EB-3-Skilled", "Skilled Workers (EB-3)"),
    "Professionals": ("EB-3-Prof", "Professionals (EB-3)"),
    "Other Workers": ("EB-3-Other", "Other Workers (EB-3)"),
}


def extract_fy_quarter(filename):
    """Extract fiscal year and quarter from filename like i140_fy2026_q3_v1.xlsx"""
    m = re.search(r"fy(\d{4})_q(\d)", filename.lower())
    if m:
        return int(m.group(1)), int(m.group(2))
    return None, None


def parse_summary_sheet(filepath):
    """Parse the RADP Summary sheet with quarterly data by category."""
    filename = os.path.basename(filepath)
    fy, latest_q = extract_fy_quarter(filename)

    wb = openpyxl.load_workbook(filepath, data_only=True)
    ws = wb["RADP Summary"] if "RADP Summary" in wb.sheetnames else wb.active

    records = []

    # Find header row with "Received" to locate quarter columns
    # Structure: Row 5 has quarter labels (1st Quarter, 2nd Quarter...)
    # Row 6 has Received/Approved/Denied/Pending under each quarter
    # Data starts row 7

    # Quarter columns: B-E (Q1), F-I (Q2), J-M (Q3), N-Q (Q4)
    quarter_cols = {
        1: (2, 3, 4, 5),    # B, C, D, E
        2: (6, 7, 8, 9),    # F, G, H, I
        3: (10, 11, 12, 13), # J, K, L, M
        4: (14, 15, 16, 17), # N, O, P, Q
    }

    for row_idx in range(7, ws.max_row + 1):
        label = ws.cell(row=row_idx, column=1).value
        if not label or not isinstance(label, str):
            continue
        label = label.strip()

        # Match to known categories
        cat_code, cat_label = None, label
        for prefix, (code, full_label) in CATEGORY_MAP.items():
            if label.startswith(prefix):
                cat_code, cat_label = code, full_label
                break
        if not cat_code:
            continue

        for q in [1, 2, 3, 4]:
            cols = quarter_cols[q]
            received = ws.cell(row=row_idx, column=cols[0]).value
            approved = ws.cell(row=row_idx, column=cols[1]).value
            denied = ws.cell(row=row_idx, column=cols[2]).value
            pending = ws.cell(row=row_idx, column=cols[3]).value

            # Skip empty quarters (None or all zeros)
            if received is None and approved is None:
                continue
            if (received or 0) == 0 and (approved or 0) == 0 and (denied or 0) == 0 and (pending or 0) == 0:
                continue

            # Calculate approval rate
            approval_rate = None
            if approved and denied is not None:
                total_decided = approved + denied
                if total_decided > 0:
                    approval_rate = round(approved / total_decided * 100, 1)

            records.append({
                "fiscal_year": fy,
                "quarter": q,
                "category": cat_code,
                "category_label": cat_label,
                "received": int(received) if received else 0,
                "approved": int(approved) if approved else 0,
                "denied": int(denied) if denied else 0,
                "pending": int(pending) if pending else 0,
                "approval_rate": approval_rate,
                "source_file": filename,
                "data_as_of": date.today().isoformat(),
            })

    return records


def main():
    parser = argparse.ArgumentParser(description="Parse USCIS I-140 XLSX data")
    parser.add_argument("--input-dir", default="data", help="Input directory with XLSX files")
    parser.add_argument("--output-dir", default="data/parsed", help="Output directory")
    args = parser.parse_args()

    os.makedirs(args.output_dir, exist_ok=True)

    all_records = []

    for filename in os.listdir(args.input_dir):
        if not filename.endswith((".xlsx", ".xls")):
            continue
        if "i140_fy" not in filename.lower():
            continue

        filepath = os.path.join(args.input_dir, filename)
        print(f"Parsing {filename}...")
        try:
            records = parse_summary_sheet(filepath)
            print(f"  Extracted {len(records)} records")
            all_records.extend(records)
        except Exception as e:
            print(f"  ERROR: {e}")

    output_path = os.path.join(args.output_dir, "i140_quarterly.json")
    with open(output_path, "w") as f:
        json.dump(all_records, f, indent=2)

    print(f"\nTotal: {len(all_records)} records -> {output_path}")

    # Print summary
    if all_records:
        print("\nSample (latest quarter totals):")
        latest = max(all_records, key=lambda r: (r["fiscal_year"], r["quarter"]))
        for r in all_records:
            if (r["fiscal_year"] == latest["fiscal_year"]
                    and r["quarter"] == latest["quarter"]
                    and r["category"] in ("ALL", "EB-1", "EB-2", "EB-3")):
                print(f"  FY{r['fiscal_year']} Q{r['quarter']} {r['category']}: "
                      f"{r['received']:,} received, {r['approval_rate']}% approval rate")


if __name__ == "__main__":
    main()

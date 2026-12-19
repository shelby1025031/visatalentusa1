#!/usr/bin/env python3
"""
Load parsed I-140 quarterly data into Supabase.

Table: i140_quarterly_stats
Columns:
    fiscal_year INT, quarter INT, category TEXT, category_label TEXT,
    received INT, approved INT, denied INT, pending INT,
    approval_rate FLOAT, source_file TEXT, data_as_of DATE,
    updated_at TIMESTAMPTZ

Usage:
    python3 load_to_supabase.py [--input data/parsed/i140_quarterly.json]

Requires the visatalentusa Supabase connector (sb.py).
"""

import argparse
import json
import os
import subprocess
import sys

SB_PY = os.path.expanduser(
    "~/workspace/custom-connectors/custom.legacy-supabase-visatalentusa/bin/sb.py"
)
PYTHONPATH = "/opt/muse/skills/custom-connector-setup/bin"
TABLE = "i140_quarterly_stats"


def sb_insert(rows, upsert=True):
    """Insert rows via sb.py CLI."""
    tmp = "/tmp/i140_load.json"
    with open(tmp, "w") as f:
        json.dump(rows, f)

    cmd = [sys.executable, SB_PY, "insert", TABLE, "--file", tmp]
    if upsert:
        cmd.append("--upsert")

    env = os.environ.copy()
    env["PYTHONPATH"] = PYTHONPATH

    result = subprocess.run(cmd, capture_output=True, text=True, env=env, timeout=120)
    os.remove(tmp)
    return result


def main():
    parser = argparse.ArgumentParser(description="Load I-140 data to Supabase")
    parser.add_argument("--input", default="data/parsed/i140_quarterly.json")
    parser.add_argument("--dry-run", action="store_true", help="Don't actually insert")
    args = parser.parse_args()

    with open(args.input) as f:
        records = json.load(f)

    print(f"Loaded {len(records)} records from {args.input}")

    if args.dry_run:
        print("DRY RUN - not inserting")
        print(json.dumps(records[:2], indent=2))
        return

    # Insert in batches of 50
    batch_size = 50
    for i in range(0, len(records), batch_size):
        batch = records[i:i + batch_size]
        print(f"Inserting batch {i//batch_size + 1} ({len(batch)} rows)...")
        result = sb_insert(batch)
        if result.returncode != 0:
            print(f"ERROR: {result.stderr[:500]}")
            sys.exit(1)
        print(f"  OK")

    print(f"\nDone! Inserted {len(records)} records into {TABLE}")


if __name__ == "__main__":
    main()

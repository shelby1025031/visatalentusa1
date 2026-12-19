#!/usr/bin/env python3
"""
USCIS I-140 Quarterly Data Pipeline
Downloads the latest I-140 XLSX files from USCIS and parses them into JSON.

Data sources (USCIS Immigration and Citizenship Data page):
1. "Form I-140 by Fiscal Year, Quarter and Case Status" - receipts/approvals/denials by quarter
2. "Form I-140, Receipts and Current Status by Preference and Country" - by EB category/country
3. "Historic Processing Times" - historical median processing times

Usage:
    python3 download_i140_data.py [--output-dir DIR]

Output:
    JSON files with parsed I-140 statistics
"""

import argparse
import json
import os
import re
import sys
import urllib.request
from html.parser import HTMLParser

USCIS_DATA_PAGE = "https://www.uscis.gov/tools/reports-and-studies/immigration-and-citizenship-data"

# Patterns to match I-140 data file links
I140_PATTERNS = [
    r"Form I-140 by Fiscal Year.*Case Status",
    r"Form I-140.*Receipts and Current Status by Preference and Country",
    r"Historic Processing Times",
]


class LinkParser(HTMLParser):
    """Extract all links from USCIS data page."""

    def __init__(self):
        super().__init__()
        self.links = []
        self.current_href = None
        self.current_text = ""

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            for name, value in attrs:
                if name == "href":
                    self.current_href = value
                    self.current_text = ""

    def handle_data(self, data):
        if self.current_href:
            self.current_text += data

    def handle_endtag(self, tag):
        if tag == "a" and self.current_href:
            self.links.append({
                "href": self.current_href,
                "text": self.current_text.strip(),
            })
            self.current_href = None
            self.current_text = ""


def find_i140_files():
    """Scrape USCIS data page for I-140 XLSX download URLs."""
    print(f"Fetching {USCIS_DATA_PAGE}...")
    req = urllib.request.Request(
        USCIS_DATA_PAGE,
        headers={"User-Agent": "Mozilla/5.0 (compatible; VisaTalentUSA data pipeline)"}
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        html = resp.read().decode("utf-8", errors="ignore")

    parser = LinkParser()
    parser.feed(html)

    matches = []
    for link in parser.links:
        href = link["href"]
        text = link["text"]
        # Only XLSX files
        if not href.lower().endswith((".xlsx", ".xls")):
            continue
        for pattern in I140_PATTERNS:
            if re.search(pattern, text, re.IGNORECASE):
                # Make absolute URL
                if href.startswith("/"):
                    href = "https://www.uscis.gov" + href
                matches.append({"url": href, "title": text, "pattern": pattern})
                break

    return matches


def download_file(url, output_path):
    """Download a file from URL."""
    print(f"  Downloading {url}...")
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; VisaTalentUSA data pipeline)"}
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    with open(output_path, "wb") as f:
        f.write(data)
    print(f"  Saved to {output_path} ({len(data)} bytes)")
    return output_path


def main():
    parser = argparse.ArgumentParser(description="Download USCIS I-140 quarterly data")
    parser.add_argument("--output-dir", default="data", help="Output directory")
    parser.add_argument("--list-only", action="store_true", help="Only list found files, don't download")
    args = parser.parse_args()

    os.makedirs(args.output_dir, exist_ok=True)

    matches = find_i140_files()

    if not matches:
        print("No I-140 data files found!")
        sys.exit(1)

    print(f"\nFound {len(matches)} I-140 data files:")
    for m in matches:
        print(f"  - {m['title']}")
        print(f"    {m['url']}")

    if args.list_only:
        return

    # Save manifest
    manifest_path = os.path.join(args.output_dir, "manifest.json")
    with open(manifest_path, "w") as f:
        json.dump(matches, f, indent=2)
    print(f"\nManifest saved to {manifest_path}")

    # Download files
    for m in matches:
        filename = os.path.basename(m["url"].split("?")[0])
        if not filename.lower().endswith((".xlsx", ".xls")):
            filename += ".xlsx"
        output_path = os.path.join(args.output_dir, filename)
        try:
            download_file(m["url"], output_path)
        except Exception as e:
            print(f"  ERROR downloading {m['url']}: {e}")


if __name__ == "__main__":
    main()

#!/usr/bin/env node
// IndexNow submission for visatalentusa.com (Bing/Yandex/Naver/Seznam).
// The key file already lives in the repo: public/d946758f972efe78d0514ceba8428a46.txt
// and must stay publicly reachable at https://visatalentusa.com/<key>.txt
// before any submission is accepted.
//
// Usage:
//   node scripts/indexnow-submit.mjs                 # dry run, prints payload
//   node scripts/indexnow-submit.mjs --send          # submit default key pages
//   node scripts/indexnow-submit.mjs --send <url>... # submit specific URLs
// Run --send only after the deploy carrying the changed pages is live.

const HOST = "visatalentusa.com";
const KEY = "d946758f972efe78d0514ceba8428a46";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const DEFAULT_URLS = [
  "https://visatalentusa.com/",
  "https://visatalentusa.com/sponsors",
  "https://visatalentusa.com/blog",
  "https://visatalentusa.com/blog/h1b-wage-level-salary-2027",
  "https://visatalentusa.com/state-of-h1b-2026",
  "https://visatalentusa.com/h1b-statistics",
  "https://visatalentusa.com/tools",
  "https://visatalentusa.com/tools/wage-level",
  "https://visatalentusa.com/tools/sponsor-match",
  "https://visatalentusa.com/tools/h1b-amendment-checker",
];

const args = process.argv.slice(2);
const send = args.includes("--send");
const urls = args.filter((a) => a.startsWith("https://"));
const urlList = urls.length ? urls : DEFAULT_URLS;

for (const u of urlList) {
  if (new URL(u).host !== HOST) {
    console.error(`Refusing non-${HOST} URL: ${u}`);
    process.exit(1);
  }
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList,
};

if (!send) {
  console.log("DRY RUN — nothing submitted. Payload would be:");
  console.log(JSON.stringify(payload, null, 2));
  console.log("Re-run with --send after the deploy is live.");
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});
console.log(`IndexNow responded ${res.status} ${res.statusText} for ${urlList.length} URLs`);
// 200 = accepted, 202 = accepted, key validation pending. 403 = key file
// not reachable/mismatched; 422 = URL/host mismatch; 429 = slow down.
if (res.status !== 200 && res.status !== 202) process.exit(1);

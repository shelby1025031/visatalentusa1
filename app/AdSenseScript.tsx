"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// AdSense Auto Ads, gated by route. Owner decision 2026-12-30: no ads on the
// authority pages (/h1b-statistics, /methodology, the Demotion Index report,
// the /edu advisor hub and ACWIA directory)
// so journalists and attorneys citing them never meet an ad mid-report.
// Every other route keeps Auto Ads exactly as before. The
// google-adsense-account verification meta in layout.tsx stays site-wide.
const NO_ADS_PATHS = new Set([
  "/h1b-statistics",
  "/methodology",
  "/h1b-wage-level-demotion-index",
  "/edu",
  "/edu/acwia-cap-exempt-directory",
]);

export default function AdSenseScript() {
  const pathname = usePathname();
  if (pathname && NO_ADS_PATHS.has(pathname)) return null;
  return (
    <Script
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7375069227835841"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}

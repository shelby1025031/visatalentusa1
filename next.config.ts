import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Renamed sponsor slugs (FY2026 data reload grouped/renamed entities).
  // Old URLs Google already knows 301 to the current sponsor page.
  // Verified 22 Dec 2026 against live sitemap; only exact-entity matches.
  async redirects() {
    const sponsorRenames: Record<string, string> = {
      "hcl-america": "hcl-technologies",
      "tata-consultancy-services": "tata-consultancy-services-tcs",
      "merck-and-co": "merck",
      "cognizant-technology-solutions": "cognizant",
      "infosys-limited": "infosys",
      "dell-technologies": "dell",
      "wipro-limited": "wipro",
      "ibm-corporation": "ibm",
      "capgemini-america": "capgemini",
      "mount-sinai-hospital": "mount-sinai",
      // Added 26 Dec 2026 (23 Dec GSC 404 match, live-verified same-entity):
      "citi": "citi-2",
      "louisiana-state-university-and-a-m-college":
        "louisiana-state-university-and-a-m-college-2",
      "macys-systems-technology": "macys-systems-and-technology",
    };
    return Object.entries(sponsorRenames).map(([from, to]) => ({
      source: `/sponsors/${from}`,
      destination: `/sponsors/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;

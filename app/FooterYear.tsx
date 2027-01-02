"use client";

import { useEffect, useState } from "react";

// Rendered on the client so the year always matches the visitor's
// current year. Reading new Date() in the server layout breaks the
// Next.js 16 Cache Components prerender (unstable value), which
// failed the Vercel build on 2027-01-02.
export default function FooterYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year ?? ""}</>;
}

import { NextResponse } from "next/server";

// POST /api/newsletter — H-1B Data Brief signup (name + email only).
// Inserts into Supabase `newsletter_subscribers` with the service-role key
// (server-only env; NEVER expose as NEXT_PUBLIC_*). RLS is enabled with no
// anon/authenticated policies, so only this route can write. See
// supabase/newsletter_subscribers.sql — run it only after owner approval.
//
// Required Vercel env vars: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-IP rate limit. In-memory only: resets on cold start and is
// per-instance on serverless, so it slows bots but is not a hard guarantee.
// The honeypot + unique-email constraint are the real backstops.
const hits = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

export async function POST(req: Request) {
  let body: { name?: unknown; email?: unknown; website?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: silently accept so bots learn nothing, store nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  const source = typeof body.source === "string" ? body.source.trim().slice(0, 40) : "sitewide";
  if (!name || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Name and a valid email are required" }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many signups, try again later" }, { status: 429 });
  }

  const url = process.env.SUPABASE_URL || "https://fytleawqvncryxfjmjre.supabase.co";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("newsletter: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set");
    return NextResponse.json({ error: "Signup is not configured yet" }, { status: 503 });
  }

  const res = await fetch(`${url}/rest/v1/newsletter_subscribers`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      // Duplicate email = already subscribed; treat as success, don't error.
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify({ name, email, source }),
  });

  if (!res.ok) {
    console.error(`newsletter insert failed: ${res.status} ${(await res.text()).slice(0, 200)}`);
    return NextResponse.json({ error: "Could not save your signup" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

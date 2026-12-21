"use client";

import { useState } from "react";

// Sitewide H-1B Data Brief capture (name + email only, no account).
// Posts to /api/newsletter, which inserts into Supabase server-side.
// Honeypot field "website" must stay hidden and empty for real users.
export default function EmailCapture({ source = "sitewide" }: { source?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, website, source }),
      });
      if (res.ok) {
        // The brief is sent from Substack, so finish the signup there too:
        // open the publication subscribe page with the email prefilled.
        window.open(
          "https://theh1bdatabrief.substack.com/subscribe?email=" + encodeURIComponent(email),
          "_blank",
          "noopener"
        );
        setState("done");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <section className="border-t border-slate-200 bg-blue-50">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center">
          <p className="text-lg font-bold text-slate-900">You&apos;re on the list.</p>
          <p className="mt-1 text-sm text-slate-600">
            One last step: confirm on the Substack page that just opened, and the next H-1B Data Brief will land in your inbox.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="border-t border-slate-200 bg-blue-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xl font-bold text-slate-900">Get the H-1B Data Brief</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            One email a month: new DOL filing data, wage-rule and lottery changes, and the
            sponsor numbers that actually moved. Free, unsubscribe anytime.
          </p>
        </div>
        <form onSubmit={submit} className="mx-auto mt-5 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="ec-name">Name</label>
          <input
            id="ec-name" type="text" required maxLength={80} autoComplete="name"
            placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
          <label className="sr-only" htmlFor="ec-email">Email</label>
          <input
            id="ec-email" type="email" required maxLength={254} autoComplete="email"
            placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
          {/* Honeypot: hidden from humans, bots fill it. */}
          <input
            type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            value={website} onChange={(e) => setWebsite(e.target.value)}
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <button
            type="submit" disabled={state === "sending"}
            className="shrink-0 rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {state === "sending" ? "Joining…" : "Join free"}
          </button>
        </form>
        {state === "error" && (
          <p className="mt-3 text-center text-sm text-red-700">
            Something went wrong — please check your email and try again.
          </p>
        )}
        <p className="mt-3 text-center text-xs text-slate-500">
          We store only your name and email for the newsletter. No account, no selling your data.
        </p>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/* USCIS Form I-129 (H-1B) processing times.                          */
/* USCIS no longer posts separate H-1B times by service center. It    */
/* posts one consolidated time under Service Center Operations        */
/* (SCOPS) for each of three H-1B categories below: the time within   */
/* which 80% of cases were completed.                                 */
/* Figures: USCIS posting dated December 15, 2026 (cases completed    */
/* June–November 2026), checked December 25, 2026. Always confirm     */
/* the current figure at egov.uscis.gov/processing-times.             */
/* ------------------------------------------------------------------ */

type CategoryId = "change-of-status" | "extension-of-stay" | "visa-abroad";

interface Category {
  id: CategoryId;
  label: string;
  desc: string;
  // USCIS posted time: 80% of cases completed within this many months
  months80: number;
  detail: string;
}

const CATEGORIES: Category[] = [
  {
    id: "change-of-status",
    label: "Change of Status in the U.S.",
    desc: "Worker is in the U.S. in another status (e.g. F-1) and asks to change to H-1B",
    months80: 6,
    detail:
      "USCIS category: “H-1B — Specialty occupation — Change of status in the U.S.” A new cap-subject petition for a worker already in the United States who requests a change of status falls in this category.",
  },
  {
    id: "extension-of-stay",
    label: "Extension of Stay in the U.S.",
    desc: "Worker is in H-1B status in the U.S. and asks to extend that stay",
    months80: 12,
    detail:
      "USCIS category: “H-1B — Specialty occupation — Extension of stay in the U.S.” Extensions can be filed up to 6 months before the current I-94 expires — file as early as you can, because the posted time is longer than that filing window.",
  },
  {
    id: "visa-abroad",
    label: "Visa to Be Issued Abroad",
    desc: "Worker will get the H-1B visa at a U.S. consulate outside the U.S.",
    months80: 16,
    detail:
      "USCIS category: “H-1B — Specialty occupation — Visa to be issued abroad.” This is the USCIS petition time only — consular visa processing after approval is separate and is not included.",
  },
];

const PREMIUM_DAYS = 15; // business days to adjudicative action (USCIS)
const PREMIUM_FEE = 2965;

export default function ProcessingTimeTool() {
  const [categoryId, setCategoryId] = useState<CategoryId>("change-of-status");
  const [premium, setPremium] = useState(false);

  const category = CATEGORIES.find((c) => c.id === categoryId)!;

  const resultLabel = premium
    ? `≤ ${PREMIUM_DAYS} business days`
    : `80% completed within ${category.months80} months`;

  // Timeline stages — no invented receipt/RFE durations; only the
  // USCIS posted figure and the premium-processing clock are timed.
  const stages = useMemo(() => {
    if (premium) {
      return [
        {
          name: "Petition filed",
          time: "Day 0",
          detail:
            "Employer files Form I-129 with Form I-907 (premium processing request) at the correct USCIS lockbox filing location.",
        },
        {
          name: "Premium clock starts",
          time: "On USCIS receipt",
          detail:
            "The 15-business-day period begins when USCIS receives a properly completed Form I-907 at the correct filing address — not when the package is mailed.",
        },
        {
          name: "USCIS adjudicative action",
          time: `≤ ${PREMIUM_DAYS} business days`,
          detail:
            "Within the period USCIS must issue an approval notice, denial notice, notice of intent to deny, or request for evidence, or open an investigation for fraud or misrepresentation — or refund the premium fee. Action is not necessarily an approval.",
        },
        {
          name: "If USCIS issues an RFE or NOID",
          time: "Clock stops and resets",
          detail:
            "The premium period stops and a new 15-business-day period begins when USCIS receives the response. Respond by the deadline stated in the notice.",
        },
      ];
    }
    return [
      {
        name: "Petition filed",
        time: "Day 0",
        detail:
          "Employer files Form I-129. Paper petitions go to a USCIS lockbox facility — for certain H-1B petitions the lockbox is set by the state of the petitioner's primary office, not the worksite.",
      },
      {
        name: "Receipt notice",
        time: "After filing",
        detail:
          "USCIS issues Form I-797C receipt notice with the case number. Refer to the receipt notice for the form, category, and office handling the case.",
      },
      {
        name: "Case adjudication",
        time: `80% within ${category.months80} months`,
        detail: `USCIS completed 80% of ${category.label.toLowerCase()} cases within ${category.months80} months in its December 15, 2026 posting. About 1 in 5 cases took longer. The posted time runs from the received date to the first adjudicative decision and may include days spent responding to a request for evidence.`,
      },
      {
        name: "Decision issued",
        time: "After adjudication",
        detail:
          "Approval, denial, notice of intent to deny, or request for evidence (RFE). If an RFE is issued, respond by the deadline stated in the notice.",
      },
    ];
  }, [premium, category]);

  const maxBar = Math.max(...CATEGORIES.map((c) => c.months80));

  return (
    <div className="space-y-8">
      {/* Category selector */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="font-bold text-slate-900">1. Select Your USCIS Category</p>
        <p className="mt-1 text-xs text-slate-500">
          USCIS times H-1B petitions by what the petition asks for — not by service
          center. There are no separate California / Vermont / Texas H-1B times to
          choose between; USCIS posts one consolidated time under Service Center
          Operations (SCOPS) for each category. USCIS posts no separate time for
          “transfer” or “amendment” petitions, so pick the category that matches
          the action your petition requests.
        </p>
        <div className="mt-4 space-y-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategoryId(c.id)}
              className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${
                categoryId === c.id
                  ? "border-blue-600 bg-blue-50 shadow-sm"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-semibold text-sm ${categoryId === c.id ? "text-blue-900" : "text-slate-800"}`}>
                  {c.label}
                </span>
                <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-800 shrink-0">
                  80% in {c.months80} mo
                </span>
              </div>
              <span className="block text-xs text-slate-500 mt-0.5">{c.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Premium toggle */}
      <div className="rounded-xl border-2 border-blue-200 bg-blue-50 p-6">
        <label className="flex cursor-pointer items-start gap-4">
          <input
            type="checkbox"
            checked={premium}
            onChange={(e) => setPremium(e.target.checked)}
            className="mt-1 h-5 w-5 accent-blue-700"
          />
          <div>
            <span className="font-bold text-slate-900">
              Add Premium Processing (+${PREMIUM_FEE.toLocaleString()})
            </span>
            <span className="mt-1 block text-sm text-slate-600">
              USCIS guarantees adjudicative action — approval, denial, RFE, NOID, or
              opening a fraud/misrepresentation investigation — within {PREMIUM_DAYS}{" "}
              business days of receiving a properly completed Form I-907 at the
              correct filing address, or the fee is refunded. It can be filed with
              the initial petition or requested later for a pending case.
            </span>
          </div>
        </label>
      </div>

      {/* Result */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-5">
          <p className="text-sm font-medium text-blue-200">
            {premium ? "Premium processing timeframe" : "USCIS posted processing time"}
          </p>
          <p className="mt-1 text-3xl font-bold text-white">{resultLabel}</p>
          <p className="mt-1 text-sm text-blue-200">
            {category.label}
            {premium ? " · Premium Processing" : " · Regular Processing · Service Center Operations (SCOPS)"}
          </p>
        </div>
        <div className="px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-600">{category.detail}</p>
          {!premium && (
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              <strong className="text-slate-800">What “80% within {category.months80} months” means:</strong>{" "}
              of the cases USCIS decided in the period behind its December 15, 2026
              posting (cases completed June–November 2026), 80% were finished within{" "}
              {category.months80} months of receipt — and about 1 in 5 took longer.
              It is a backward-looking measure of completed cases, not a promise or
              a deadline for your case.
            </p>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="font-bold text-slate-900">What happens at each stage</p>
        <ol className="relative mt-6 space-y-6 border-l-2 border-blue-200 pl-6">
          {stages.map((s, i) => (
            <li key={s.name} className="relative">
              <span className={`absolute -left-[33px] flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${i === 0 ? "bg-blue-700" : "bg-blue-400"}`}>
                {i + 1}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-slate-900">{s.name}</p>
                <p className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">{s.time}</p>
              </div>
              <p className="mt-1 text-sm text-slate-600">{s.detail}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Comparison chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="font-bold text-slate-900">Compare all three USCIS categories</p>
        <p className="mt-1 text-xs text-slate-500">
          Form I-129, H-1B specialty occupation · Service Center Operations (SCOPS) ·
          USCIS posting December 15, 2026
        </p>
        <div className="mt-6 space-y-4">
          {CATEGORIES.map((c) => (
            <div key={c.id} className={c.id === categoryId ? "rounded-lg bg-blue-50 p-3 -m-1" : ""}>
              <div className="flex items-baseline justify-between gap-2">
                <p className={`text-sm font-semibold ${c.id === categoryId ? "text-blue-900" : "text-slate-700"}`}>
                  {c.label}
                </p>
                <p className="text-sm font-bold text-slate-900 tabular-nums shrink-0">
                  80% within {c.months80} months
                </p>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${c.id === categoryId ? "bg-blue-600" : "bg-slate-400"}`}
                  style={{ width: `${Math.max((c.months80 / maxBar) * 100, 5)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Premium processing, by comparison, is ≤ {PREMIUM_DAYS} business days to
          adjudicative action for any of these categories (+$
          {PREMIUM_FEE.toLocaleString()}).
        </p>
      </div>

      {/* Premium vs Regular comparison */}
      {!premium && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
          <p className="font-bold text-amber-900">💡 Consider premium processing?</p>
          <p className="mt-2 text-sm leading-relaxed text-amber-800">
            For {category.label.toLowerCase()} cases, USCIS completed 80% within{" "}
            <strong>{category.months80} months</strong> under regular processing —
            and about 1 in 5 took longer. Premium processing guarantees adjudicative
            action in <strong>≤ {PREMIUM_DAYS} business days</strong> for $
            {PREMIUM_FEE.toLocaleString()}. Toggle premium processing above to
            compare. It is especially worth considering if your start date is tight,
            your status is expiring soon, or you need certainty for travel plans.
          </p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-xs leading-relaxed text-slate-500">
          <strong className="text-slate-700">Important:</strong> The regular-processing
          figures above are USCIS&apos;s posted times from its December 15, 2026
          posting (cases completed June–November 2026), checked December 25, 2026.
          USCIS updates these figures periodically and individual cases vary, so
          always confirm the current time for your category at{" "}
          <a href="https://egov.uscis.gov/processing-times/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 hover:underline">
            egov.uscis.gov/processing-times
          </a>{" "}
          before making decisions. This tool is for informational purposes only and
          is not legal advice. Updated December 25, 2026.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/* USCIS fee schedule for H-1B change-of-employer ("transfer")         */
/* petitions, per the G-1055 fee schedule (edition 11/30/26). Base     */
/* filing fees are the ONLINE rates (paper filing is $780 for a        */
/* regular employer). The $100,000 proclamation payment is NOT a       */
/* calculator line: it is currently blocked / not collected, and even  */
/* under the original USCIS guidance an in-U.S. change-of-employer     */
/* petition granted a stay was outside its scope. Always verify        */
/* current fees at uscis.gov before filing.                            */
/* ------------------------------------------------------------------ */
const FEES = {
  baseRegular: 730, // Form I-129, online filing, regular employer
  baseSmallNonprofit: 460, // Form I-129, small employer or nonprofit
  acwiaSmall: 750, // 1–25 employees
  acwiaLarge: 1500, // 26+ employees
  asylumRegular: 600, // Asylum Program fee, regular employer
  asylumSmall: 300, // Asylum Program fee, 1–25 employees
  asylumNonprofit: 0, // nonprofits are exempt from the Asylum Program fee
  fraudPrevention: 500, // change of employer petitions
  premium: 2965, // Form I-907, 15 business days (since Mar 1, 2026)
  pl114113: 4000, // Pub. L. 114-113: 50+ U.S. employees, >50% in H-1B/L status
};

const fmt = (n: number) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });

type TabId = "fees" | "timeline" | "eligibility" | "checklist";

const TABS: { id: TabId; label: string; desc: string }[] = [
  { id: "fees", label: "Fee Calculator", desc: "What the transfer costs" },
  { id: "timeline", label: "Timeline Estimator", desc: "How long it takes" },
  {
    id: "eligibility",
    label: "Eligibility Checker",
    desc: "Can you transfer?",
  },
  {
    id: "checklist",
    label: "Document Checklist",
    desc: "What to prepare",
  },
];

/* ------------------------- Fee Calculator ------------------------- */

function FeeCalculator() {
  const [size, setSize] = useState<"small" | "large">("large");
  const [orgType, setOrgType] = useState<"forProfit" | "nonprofit">("forProfit");
  const [premium, setPremium] = useState(false);
  const [acwiaExempt, setAcwiaExempt] = useState(false);
  const [pl114113, setPl114113] = useState(false);

  const rows = useMemo(() => {
    const baseFee =
      orgType === "nonprofit"
        ? FEES.baseSmallNonprofit
        : size === "small"
          ? FEES.baseSmallNonprofit
          : FEES.baseRegular;
    const asylumFee =
      orgType === "nonprofit"
        ? FEES.asylumNonprofit
        : size === "small"
          ? FEES.asylumSmall
          : FEES.asylumRegular;
    const list: { label: string; amount: number; note: string }[] = [
      {
        label: "Form I-129 base filing fee",
        amount: baseFee,
        note:
          orgType === "nonprofit"
            ? "Online filing rate for nonprofit petitioners ($460). Paper filing is also $460 for nonprofits."
            : size === "small"
              ? "Online filing rate for employers with 25 or fewer full-time employees ($460)."
              : "Online filing rate for a regular employer ($730). Paper filing is $780.",
      },
      {
        label: "ACWIA training fee",
        amount: acwiaExempt
          ? 0
          : size === "small"
            ? FEES.acwiaSmall
            : FEES.acwiaLarge,
        note: acwiaExempt
          ? "ACWIA-exempt employer (e.g. institution of higher education, affiliated nonprofit, nonprofit/government research organization, primary/secondary school, or qualifying clinical-training nonprofit) — no ACWIA fee."
          : size === "small"
            ? "Employers with 25 or fewer full-time equivalent employees (counting affiliates/subsidiaries) pay $750."
            : "Employers with 26+ full-time equivalent employees (counting affiliates/subsidiaries) pay $1,500.",
      },
      {
        label: "Asylum Program fee",
        amount: asylumFee,
        note:
          orgType === "nonprofit"
            ? "Nonprofit organizations are exempt from the Asylum Program fee."
            : size === "small"
              ? "Employers with 25 or fewer full-time employees pay $300."
              : "Employers with 26+ full-time employees pay $600.",
      },
      {
        label: "Fraud prevention & detection fee",
        amount: FEES.fraudPrevention,
        note: "Applies to change-of-employer (transfer) petitions.",
      },
    ];
    if (premium) {
      list.push({
        label: "Premium processing (Form I-907)",
        amount: FEES.premium,
        note: "Optional. USCIS must take an agency action — approval, denial, RFE, or notice of intent to deny — within 15 business days.",
      });
    }
    if (pl114113) {
      list.push({
        label: "Public Law 114-113 fee",
        amount: FEES.pl114113,
        note: "Covered employers only: 50+ employees in the U.S. (full- and part-time) with more than 50% in H-1B/L status, for petitions filed on or before Sept 30, 2027. Applies to change-of-employer petitions.",
      });
    }
    return list;
  }, [size, orgType, premium, acwiaExempt, pl114113]);

  const total = rows.reduce((a, r) => a + r.amount, 0);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="font-semibold text-slate-900">New employer size</p>
          <div className="mt-3 flex gap-2">
            {(
              [
                { v: "small", l: "1–25 full-time employees" },
                { v: "large", l: "26+ full-time employees" },
              ] as const
            ).map((o) => (
              <button
                key={o.v}
                onClick={() => setSize(o.v)}
                className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                  size === o.v
                    ? "border-blue-600 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {o.l}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Employer size sets the ACWIA training fee ($750 vs $1,500) and
            the Asylum Program fee ($300 vs $600 for for-profit employers).
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="font-semibold text-slate-900">Employer type</p>
          <div className="mt-3 flex gap-2">
            {(
              [
                { v: "forProfit", l: "For-profit" },
                { v: "nonprofit", l: "Nonprofit" },
              ] as const
            ).map((o) => (
              <button
                key={o.v}
                onClick={() => setOrgType(o.v)}
                className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                  orgType === o.v
                    ? "border-blue-600 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {o.l}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Type sets the I-129 base fee ($730 vs $460) and the Asylum
            Program fee (nonprofits are exempt).
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="font-semibold text-slate-900">Options</p>
          <label className="mt-3 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={premium}
              onChange={(e) => setPremium(e.target.checked)}
              className="mt-1 h-4 w-4 accent-blue-700"
            />
            <span className="text-sm text-slate-700">
              <span className="font-semibold">Premium processing</span> (+
              {fmt(FEES.premium)})
              <span className="block text-xs text-slate-500">
                15-business-day USCIS agency action instead of months of
                waiting.
              </span>
            </span>
          </label>
          <label className="mt-3 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={acwiaExempt}
              onChange={(e) => setAcwiaExempt(e.target.checked)}
              className="mt-1 h-4 w-4 accent-blue-700"
            />
            <span className="text-sm text-slate-700">
              <span className="font-semibold">ACWIA-exempt employer</span>{" "}
              (ACWIA fee $0)
              <span className="block text-xs text-slate-500">
                Higher education, affiliated nonprofit, nonprofit/government
                research, primary/secondary school, or qualifying
                clinical-training nonprofit.
              </span>
            </span>
          </label>
          <label className="mt-3 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={pl114113}
              onChange={(e) => setPl114113(e.target.checked)}
              className="mt-1 h-4 w-4 accent-blue-700"
            />
            <span className="text-sm text-slate-700">
              <span className="font-semibold">
                Public Law 114-113 covered employer
              </span>{" "}
              (+{fmt(FEES.pl114113)})
              <span className="block text-xs text-slate-500">
                50+ U.S. employees with more than 50% in H-1B/L status.
              </span>
            </span>
          </label>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            The $100,000 proclamation payment is not included: it is
            currently blocked and not being collected, and an in-U.S.
            change-of-employer petition granted a stay was outside its
            original USCIS scope. Check USCIS before filing — court orders
            can change.
          </p>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="bg-slate-50 px-5 py-3">
          <p className="font-semibold text-slate-900">
            Estimated employer cost breakdown
          </p>
        </div>
        <ul className="divide-y divide-slate-100">
          {rows.map((r) => (
            <li key={r.label} className="px-5 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-medium text-slate-800">{r.label}</p>
                <p className="shrink-0 font-bold tabular-nums text-slate-900">
                  {fmt(r.amount)}
                </p>
              </div>
              <p className="mt-1 text-xs text-slate-500">{r.note}</p>
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between bg-blue-50 px-5 py-4">
          <p className="font-bold text-slate-900">Estimated total</p>
          <p className="text-2xl font-bold tabular-nums text-blue-800">
            {fmt(total)}
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Estimates only, based on the USCIS fee schedule (G-1055, edition
        11/30/26). The ACWIA and fraud fees can never be borne by the
        worker; the I-129 and Asylum Program fees are employer business
        expenses that cannot push pay below the required wage. Premium
        processing may be worker-paid only where it is sought for the
        worker&apos;s benefit and does not drop pay below the required
        wage. Fees change: verify at uscis.gov before filing. Not legal
        advice.
      </p>
    </div>
  );
}

/* ------------------------ Timeline Estimator ------------------------ */

const TIMELINES = {
  regular: {
    label: "Regular processing",
    stages: [
      { name: "Certified LCA, then petition filed", range: "Day 0", detail: "New employer first obtains a certified LCA from DOL, then properly files Form I-129. Under AC21 portability, eligible workers may start on proper filing (or the requested start date, if later) — the receipt notice is evidence, not the legal trigger." },
      { name: "Receipt notice", range: "1–3 weeks", detail: "USCIS issues Form I-797C receipt. Many workers prudently wait for it before resigning, even though portability starts on proper filing." },
      { name: "USCIS adjudication", range: "2–4 months", detail: "Typical range for change-of-employer petitions; varies by service center and workload." },
      { name: "Approval (I-797)", range: "Month 2–4+", detail: "Approval notice extends your H-1B with the new employer." },
    ],
    note: "Regular processing has no guaranteed decision date. If timing is critical, premium processing is the lever.",
  },
  premium: {
    label: "Premium processing",
    stages: [
      { name: "Petition filed", range: "Day 0", detail: "I-129 + I-907 filed together (or I-907 upgraded later)." },
      { name: "Receipt notice", range: "Days", detail: "Receipt arrives quickly; AC21 portability runs from proper filing (or the requested start date, if later)." },
      { name: "USCIS agency action", range: "≤ 15 business days", detail: "Approval, denial, RFE, or notice of intent to deny — an agency action, not necessarily a final decision, within 15 business days." },
      { name: "Start date", range: "~3–4 weeks", detail: "Most premium transfer cases are fully resolved within about a month of filing." },
    ],
    note: "If USCIS issues an RFE or NOID, a new 15-business-day period runs from receipt of the response.",
  },
} as const;

function TimelineEstimator() {
  const [mode, setMode] = useState<"regular" | "premium">("regular");
  const t = TIMELINES[mode];

  return (
    <div>
      <div className="flex gap-2">
        {(Object.keys(TIMELINES) as ("regular" | "premium")[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
              mode === m
                ? "border-blue-600 bg-blue-50 text-blue-800"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            {TIMELINES[m].label}
            <span className="block text-xs font-normal text-slate-500">
              {m === "regular" ? "No extra fee · 2–4 months" : `+${fmt(FEES.premium)} · 15 business days`}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
        <ol className="relative space-y-6 border-l-2 border-blue-200 pl-6">
          {t.stages.map((s, i) => (
            <li key={s.name} className="relative">
              <span
                className={`absolute -left-[33px] flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                  i === 0 ? "bg-blue-700" : "bg-blue-400"
                }`}
              >
                {i + 1}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-slate-900">{s.name}</p>
                <p className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
                  {s.range}
                </p>
              </div>
              <p className="mt-1 text-sm text-slate-600">{s.detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-lg bg-amber-50 border border-amber-200 p-4">
          <p className="text-sm font-semibold text-amber-900">
            AC21 portability — you don&apos;t have to wait
          </p>
          <p className="mt-1 text-sm text-amber-800">
            Once the new employer <em>properly files</em> a non-frivolous
            petition (or on the requested start date, if later), eligible
            workers may begin working for the new employer while USCIS
            adjudicates — you don&apos;t need to wait for the receipt or
            approval. Conditions: lawfully admitted in H-1B status, filed
            before your authorized stay expires, and no unauthorized
            employment since your last admission. Waiting for the receipt
            before resigning is prudent practice, not the legal trigger.
            {t.note && <span className="mt-1 block">{t.note}</span>}
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Ranges are typical, not guarantees — check current USCIS processing
        times for your form and category. Premium processing guarantees an
        agency <em>action</em> (approval, denial, RFE, or NOID) within 15
        business days, not necessarily an approval. Not legal advice.
      </p>
    </div>
  );
}

/* ------------------------ Eligibility Checker ------------------------ */

const QUIZ: { q: string; hint: string }[] = [
  {
    q: "Are you currently maintaining valid H-1B status?",
    hint: "Working for your petitioning employer and in status. After employment ends, a discretionary grace period of up to 60 days (or until your authorized validity ends, whichever is shorter, once per validity period, no work authorization) may apply — DHS proposed eliminating it in Sept 2026 (91 FR 57807); no final rule yet, so check before relying on it.",
  },
  {
    q: "Have you already been counted against the H-1B cap?",
    hint: "Answer Yes only if you were previously counted against the cap (e.g. selected in the lottery). A cap-exempt H-1B alone does NOT count: moving from a cap-exempt to a cap-subject employer is cap-subject and needs cap selection — unless the cap-exempt job continues concurrently.",
  },
  {
    q: "Are you within your 6-year H-1B maximum (or eligible for extensions beyond it)?",
    hint: "Time can be recaptured for days spent outside the US; AC21 allows extensions beyond 6 years with a pending/approved PERM or I-140.",
  },
  {
    q: "Do you have a bona fide job offer from the new employer?",
    hint: "The new employer must file the petition — you cannot self-petition an H-1B transfer.",
  },
  {
    q: "Can you document recent employment (e.g., pay stubs within the last 60 days)?",
    hint: "USCIS typically wants proof you maintained status — recent pay stubs are the standard evidence.",
  },
];

function EligibilityChecker() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(
    Array(QUIZ.length).fill(null)
  );

  const answered = answers.filter((a) => a !== null).length;
  const yesCount = answers.filter((a) => a === true).length;
  const done = answered === QUIZ.length;

  // Fatal-answer scoring: status, cap-count, and a bona fide offer are
  // gating — a "no" there cannot be averaged away by other yeses.
  const verdict = !done
    ? null
    : answers[1] === false
      ? {
          tone: "rose",
          title: "Cap selection likely needed first",
          body: "You have not been counted against the cap. Moving from cap-exempt to cap-subject employment is cap-subject: the new employer generally needs cap selection (the lottery) before filing, unless you keep the cap-exempt job and add the cap-subject job concurrently. This is not a routine transfer — get attorney advice on timing and the concurrent-employment option.",
        }
      : answers[0] === false || answers[3] === false
        ? {
            tone: "rose",
            title: "Consult an immigration attorney first",
            body: "A gating answer is \u201cno\u201d — current valid status and a bona fide offer from the petitioning employer are prerequisites for a routine transfer, and other yeses do not cure them. Do not resign or assume portability until an attorney reviews your status history.",
          }
        : answers[2] === false || answers[4] === false
          ? {
              tone: "amber",
              title: "Possibly eligible — review the \u201cno\u201d answers",
              body: "The gating checks pass, but the 6-year clock / extension eligibility or status documentation needs review before filing. Confirm recapture time, any AC21 extension basis, and recent pay evidence with the new employer's attorney.",
            }
          : {
              tone: "emerald",
              title: "Likely eligible",
              body: "You answered yes to all five checks — the classic fact pattern for a routine H-1B change-of-employer petition. Your new employer can file Form I-129 and, if portability conditions are met, you may start on proper filing (or the requested start date, if later).",
            };

  const toneClasses: Record<string, string> = {
    emerald: "border-emerald-300 bg-emerald-50",
    amber: "border-amber-300 bg-amber-50",
    rose: "border-rose-300 bg-rose-50",
  };
  const titleClasses: Record<string, string> = {
    emerald: "text-emerald-900",
    amber: "text-amber-900",
    rose: "text-rose-900",
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">
          {answered} of {QUIZ.length} answered
        </p>
        {answered > 0 && (
          <button
            onClick={() => setAnswers(Array(QUIZ.length).fill(null))}
            className="text-xs font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
          >
            Start over
          </button>
        )}
      </div>
      <div className="space-y-3">
        {QUIZ.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-slate-200 bg-white p-5"
          >
            <p className="font-semibold text-slate-900">
              <span className="mr-2 text-slate-400">{i + 1}.</span>
              {item.q}
            </p>
            <p className="mt-1 text-xs text-slate-500">{item.hint}</p>
            <div className="mt-3 flex gap-2">
              {(
                [
                  { v: true, l: "Yes" },
                  { v: false, l: "No" },
                ] as const
              ).map((o) => (
                <button
                  key={o.l}
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = [...prev];
                      next[i] = o.v;
                      return next;
                    })
                  }
                  className={`rounded-lg border px-6 py-2 text-sm font-semibold transition-colors ${
                    answers[i] === o.v
                      ? o.v
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                        : "border-rose-600 bg-rose-50 text-rose-800"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {verdict && (
        <div
          className={`mt-6 rounded-lg border p-5 ${toneClasses[verdict.tone]}`}
        >
          <p className={`text-lg font-bold ${titleClasses[verdict.tone]}`}>
            {verdict.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {verdict.body}
          </p>
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        This quiz is a rough self-screen, not a legal determination. H-1B
        transfer eligibility turns on your full immigration history — always
        have an attorney review before changing employers.
      </p>
    </div>
  );
}

/* ------------------------ Document Checklist ------------------------ */

const CHECKLIST: { category: string; items: string[] }[] = [
  {
    category: "Personal documents",
    items: [
      "Valid passport (valid 6+ months beyond intended stay)",
      "Current I-94 arrival/departure record",
      "Prior visa stamps and approval notices",
    ],
  },
  {
    category: "Current H-1B employment proof",
    items: [
      "Most recent pay stubs (last 2–3 months)",
      "Current H-1B approval notice (Form I-797)",
      "Employment verification letter from current employer (if available)",
      "W-2s / tax returns (last 1–2 years, if available)",
    ],
  },
  {
    category: "New employer petition package",
    items: [
      "Signed job offer letter with title, duties, salary, worksite",
      "Certified Labor Condition Application (LCA) for the new role",
      "Company support letter describing the specialty occupation",
      "Evidence of employer's ability to pay (financials, if requested)",
    ],
  },
  {
    category: "Education & credentials",
    items: [
      "Degree certificates and transcripts",
      "Credential evaluation (if degree is from outside the US)",
      "Resume / CV",
      "Professional licenses, if the role requires them",
    ],
  },
];

function DocumentChecklist() {
  const total = CHECKLIST.reduce((a, c) => a + c.items.length, 0);
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const pct = Math.round((checked.size / total) * 100);

  return (
    <div>
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex items-baseline justify-between">
          <p className="font-semibold text-slate-900">
            {checked.size} of {total} documents ready
          </p>
          <p className="text-2xl font-bold tabular-nums text-blue-800">
            {pct}%
          </p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        {pct === 100 && (
          <p className="mt-3 text-sm font-semibold text-emerald-700">
            Document package complete — share this list with your new
            employer&apos;s attorney to start the filing.
          </p>
        )}
      </div>

      <div className="mt-6 space-y-5">
        {CHECKLIST.map((cat) => (
          <div key={cat.category}>
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">
              {cat.category}
            </p>
            <div className="space-y-2">
              {cat.items.map((item) => {
                const key = `${cat.category}::${item}`;
                const on = checked.has(key);
                return (
                  <label
                    key={key}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${
                      on
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(key)}
                      className="mt-1 h-4 w-4 accent-emerald-600"
                    />
                    <span
                      className={`text-sm ${
                        on
                          ? "text-slate-500 line-through"
                          : "text-slate-700"
                      }`}
                    >
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        Your attorney may request additional evidence depending on your case
        (RFE history, travel records, prior denials). This checklist covers the
        standard package — not legal advice.
      </p>
    </div>
  );
}

/* ------------------------------ Shell ------------------------------ */

export default function H1BTransferTool() {
  const [tab, setTab] = useState<TabId>("fees");

  return (
    <div>
      <div
        role="tablist"
        aria-label="H-1B transfer tool sections"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg border px-3 py-3 text-left transition-colors ${
              tab === t.id
                ? "border-blue-600 bg-blue-700 text-white shadow"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
            }`}
          >
            <span className="block text-sm font-bold">{t.label}</span>
            <span
              className={`block text-xs ${
                tab === t.id ? "text-blue-100" : "text-slate-500"
              }`}
            >
              {t.desc}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6" role="tabpanel">
        {tab === "fees" && <FeeCalculator />}
        {tab === "timeline" && <TimelineEstimator />}
        {tab === "eligibility" && <EligibilityChecker />}
        {tab === "checklist" && <DocumentChecklist />}
      </div>
    </div>
  );
}

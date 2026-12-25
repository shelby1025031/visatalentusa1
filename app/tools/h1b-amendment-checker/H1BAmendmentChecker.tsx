"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/* H-1B Amendment Checker — decision logic.                            */
/* Rules applied (see the guide sections on the page for sources):    */
/*  - New employer = change-of-employer petition (transfer), NOT an   */
/*    amendment.                                                       */
/*  - Material change (Matter of Simeio Solutions, 2015; 8 CFR        */
/*    214.2(h)(2)(i)(E)): amended/new petition required, filed        */
/*    BEFORE the change takes effect.                                  */
/*  - Move outside the MSA on the certified LCA = new LCA + amended    */
/*    petition. Move within the same MSA generally needs neither.      */
/*  - Short-term placement (20 CFR 655.735): up to 30 WORKDAYS total   */
/*    per year, 31-60 workdays only in limited cases, with conditions */
/*    (required wage, travel/lodging, permanent-worksite ties) —       */
/*    temporary placement only, not a permanent move.                  */
/*  - Same-area move: no new LCA/amendment for location alone, but     */
/*    LCA notice must be posted/provided at the new worksite on or     */
/*    before day one (20 CFR 655.734(a)(2)).                           */
/*  - Simeio: once the amended petition is properly filed, work at     */
/*    the new location/terms may begin — no waiting for approval.      */
/*  - Salary must never drop below the LCA required wage, amended or  */
/*    not. A pay cut below that wage is a violation in itself.         */
/*  - Full-time <-> part-time change and a new third-party client     */
/*    site are material changes. Title-only change with the same      */
/*    duties generally is not.                                         */
/* ------------------------------------------------------------------ */

type AnswerMap = Record<string, string>;

type Option = { value: string; label: string; hint?: string };

type Question = {
  id: string;
  q: string;
  sub: string;
  options: Option[];
};

const QUESTIONS: Question[] = [
  {
    id: "employer",
    q: "Are you changing employers?",
    sub: "An amendment only covers changes with the SAME employer. A new employer means a different petition type entirely.",
    options: [
      { value: "no", label: "No — same employer" },
      {
        value: "yes",
        label: "Yes — new employer",
        hint: "This is a transfer, not an amendment",
      },
    ],
  },
  {
    id: "location",
    q: "Is your work location changing?",
    sub: "The key test is the metropolitan area (MSA) on your certified LCA — not the street address.",
    options: [
      { value: "no", label: "No location change" },
      {
        value: "same-msa",
        label: "Yes — within the same metro area (MSA)",
        hint: "Same city area as your current LCA worksite",
      },
      {
        value: "diff-msa",
        label: "Yes — to a different metro area (MSA)",
        hint: "Different city / region than your LCA covers",
      },
      {
        value: "short-30",
        label: "Short-term placement — 30 workdays or fewer this year (total)",
        hint: "Temporary placement outside the LCA area, not a permanent move",
      },
      {
        value: "short-60",
        label: "Short-term placement — 31–60 workdays this year (total)",
        hint: "Only in limited cases with extra conditions; count all trips this year",
      },
    ],
  },
  {
    id: "duties",
    q: "Are your job duties changing?",
    sub: "A new job title alone is not the test — what you actually DO is. Minor tweaks to the same role are not a material change.",
    options: [
      { value: "no", label: "No — same duties" },
      {
        value: "minor",
        label: "Minor tweaks only",
        hint: "Same role, small task changes",
      },
      {
        value: "material",
        label: "Yes — materially different duties",
        hint: "New role, new responsibilities, different occupation",
      },
    ],
  },
  {
    id: "salary",
    q: "Is your salary changing?",
    sub: "One rule is absolute: your pay must never drop below the wage on your certified LCA — amended or not.",
    options: [
      { value: "no", label: "No salary change" },
      {
        value: "up",
        label: "Going up",
        hint: "Raise with the same role",
      },
      {
        value: "down-above",
        label: "Going down, but still at or above the LCA required wage",
        hint: "Same duties/hours/location unless you say otherwise below",
      },
      {
        value: "down-below",
        label: "Going down below the LCA required wage, or not sure",
        hint: "Pay must never drop below the higher of prevailing/actual wage",
      },
    ],
  },
  {
    id: "hours",
    q: "Are your hours changing between full-time and part-time?",
    sub: "A switch between full-time and part-time employment changes the terms of the petition itself.",
    options: [
      { value: "no", label: "No — same full/part-time status" },
      {
        value: "yes",
        label: "Yes — switching full-time ↔ part-time",
      },
    ],
  },
  {
    id: "client",
    q: "Are you moving to a new client or third-party worksite?",
    sub: "Working at a client site brings its own LCA and evidence requirements — a new client letter and statement of work are typical.",
    options: [
      { value: "no", label: "No — same worksite arrangement" },
      {
        value: "same-msa",
        label: "Yes — new client site in the same metro area (MSA)",
        hint: "Same duties and within the LCA area",
      },
      {
        value: "diff-msa",
        label: "Yes — new client site in a different metro area, or unsure",
      },
      {
        value: "na",
        label: "Not applicable — I do not work at a client site",
      },
    ],
  },
  {
    id: "wfh",
    q: "Is your work-from-home worksite changing?",
    sub: "A home address is a worksite. A home in a different metro area is treated like any other location move.",
    options: [
      { value: "no", label: "No — same home worksite (or no remote work)" },
      {
        value: "same-msa",
        label: "Yes — new home, same metro area",
      },
      {
        value: "diff-msa",
        label: "Yes — new home, different metro area",
      },
    ],
  },
];

type Verdict = "transfer" | "amendment" | "review" | "none";

function compute(answers: AnswerMap): {
  verdict: Verdict;
  triggers: string[];
  notes: string[];
} {
  if (answers.employer === "yes") {
    return {
      verdict: "transfer",
      triggers: ["You are changing employers."],
      notes: [
        "A change of employer is a brand-new Form I-129 petition from the new employer — it reuses your existing cap count, so no new lottery is needed if you were already counted.",
        "Under AC21 portability you may start work for the new employer once the new petition is properly filed (or on the requested start date, if later) — you do not need to wait for the receipt or approval, provided you were lawfully admitted in H-1B status, the petition is filed before your authorized stay expires, and you have not worked without authorization since your last admission.",
      ],
    };
  }
  const triggers: string[] = [];
  const reviews: string[] = [];
  const notes: string[] = [];
  if (answers.location === "diff-msa")
    triggers.push(
      "Work location moves outside the metro area (MSA) covered by your certified LCA."
    );
  if (answers.location === "short-30")
    notes.push(
      "Short-term placement of up to 30 workdays total in a one-year period (20 CFR 655.735) outside the LCA area may not need a new LCA or amendment if every condition is met: required wage continued, actual travel/lodging costs paid, no strike/lockout placement, and LCA compliance at the permanent worksite. Count workdays cumulatively across trips — a second trip can exhaust the allowance."
    );
  if (answers.location === "short-60")
    reviews.push(
      "31–60 workdays of short-term placement in a year is allowed only in limited cases (20 CFR 655.735(c)): e.g. you keep an office/workstation at the permanent worksite, spend a substantial portion of time there, and maintain a residence there, with required wage and travel/lodging paid. Confirm every condition with counsel before relying on it — if any fails, a new LCA and amended petition are needed before the placement."
    );
  if (answers.location === "same-msa")
    notes.push(
      "A move within the same area of intended employment generally does not need a new LCA or amendment for the location alone — but the employer must post/provide the LCA notice at the new worksite on or before the first day of work there (20 CFR 655.734(a)(2), 10 calendar days) and document it in the public access file."
    );
  if (answers.duties === "material")
    triggers.push("Your job duties are changing materially.");
  if (answers.duties === "minor")
    notes.push(
      "Minor duty tweaks to the same role are generally not a material change — but if the tweaks grow into a different role, re-check."
    );
  if (answers.salary === "down-above")
    reviews.push(
      "A pay cut that stays at or above the LCA required wage, with the same duties, hours, and location, is not an automatic amendment trigger — but materiality is fact-specific. Document the new wage against the required wage (higher of prevailing/actual), and have counsel review before the cut takes effect; if duties, hours, or location also change, those decide."
    );
  if (answers.salary === "down-below")
    reviews.push(
      "Urgent wage-floor problem: pay must never drop below the required wage on the certified LCA (the higher of the prevailing wage and the actual wage). A cut below that wage is a violation an amendment on that LCA cannot cure — do not implement it; a new LCA at a supportable wage and an amended petition, reviewed by counsel first, would be needed for any lower-wage terms."
    );
  if (answers.salary === "up")
    notes.push(
      "A raise alone, with the same duties and location, usually does not require an amendment — but if duties or location changed too, those changes decide."
    );
  if (answers.hours === "yes")
    triggers.push(
      "You are switching between full-time and part-time employment."
    );
  if (answers.client === "same-msa")
    notes.push(
      "A new client site within the same metro area, with the same duties and within the LCA area, is not an automatic amendment trigger for location alone — but LCA notice must be posted/provided at the new worksite on or before day one (20 CFR 655.734(a)(2)), and client evidence (letter/statement of work) should be kept current. If duties, control, or hours materially change, an amendment is required."
    );
  if (answers.client === "diff-msa")
    triggers.push(
      "You are moving to a new third-party client worksite outside the LCA area (or the area is unconfirmed) — new LCA, amended petition, and client evidence needed."
    );
  if (answers.wfh === "diff-msa")
    triggers.push(
      "Your work-from-home worksite moves to a different metro area."
    );
  if (answers.wfh === "same-msa")
    notes.push(
      "A home move within the same area of intended employment generally needs no new LCA or amendment for the location alone, and the new home address does not need to be added to the existing LCA — but LCA notice must be posted/provided for the new worksite on or before day one (20 CFR 655.734(a)(2)) and documented. A home in a different area is a location move (see above)."
    );
  if (triggers.length > 0) {
    return {
      verdict: "amendment",
      triggers,
      notes: [
        "Timing rule: the amended petition must be filed BEFORE the change takes effect — not after you have already moved or changed duties. Once it is properly filed, you may begin work at the new location / on the new terms; you do not have to wait for approval (USCIS Simeio guidance).",
        "Sequence: a corresponding certified LCA from the Department of Labor (a new LCA where the existing one does not cover the new area, wage, or occupation), then the amended Form I-129 petition to USCIS with that LCA, support letter, and updated evidence.",
        ...reviews,
        ...notes,
      ],
    };
  }
  if (reviews.length > 0) {
    return {
      verdict: "review",
      triggers: [],
      notes: [...reviews, ...notes],
    };
  }
  return {
    verdict: "none",
    triggers: [],
    notes: [
      "On the answers given, no amended petition is required for this change. Keep the certified LCA, approval notice, and pay records showing the LCA wage is maintained.",
      "Re-check if anything else changes — a second change (location, duties, hours, or client) can create a filing duty even when this one does not.",
      ...notes,
    ],
  };
}

const VERDICT_META: Record<
  Verdict,
  { title: string; box: string; heading: string }
> = {
  transfer: {
    title: "This is a transfer, not an amendment",
    box: "rounded-lg border border-blue-300 bg-blue-50 p-5",
    heading: "text-blue-900",
  },
  amendment: {
    title: "Amendment required — file BEFORE the change",
    box: "rounded-lg border border-red-300 bg-red-50 p-5",
    heading: "text-red-900",
  },
  review: {
    title: "Review before the change — not automatic, not clearly exempt",
    box: "rounded-lg border border-amber-300 bg-amber-50 p-5",
    heading: "text-amber-900",
  },
  none: {
    title: "No amendment needed for this change",
    box: "rounded-lg border border-green-300 bg-green-50 p-5",
    heading: "text-green-900",
  },
};

export default function H1BAmendmentChecker() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [done, setDone] = useState(false);

  const question = QUESTIONS[step];
  const result = useMemo(() => (done ? compute(answers) : null), [done, answers]);
  const meta = result ? VERDICT_META[result.verdict] : null;

  function answer(value: string) {
    const next = { ...answers, [question.id]: value };
    setAnswers(next);
    if (question.id === "employer" && value === "yes") {
      setDone(true);
      return;
    }
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  }

  function back() {
    if (done) {
      setDone(false);
      // From the transfer verdict, going back returns to question 1,
      // since that verdict was decided there.
      setStep(answers.employer === "yes" ? 0 : QUESTIONS.length - 1);
      return;
    }
    if (step > 0) setStep(step - 1);
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setDone(false);
  }

  if (result && meta) {
    return (
      <div>
        <div className={meta.box}>
          <p className={`font-semibold ${meta.heading}`}>{meta.title}</p>
          {result.triggers.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {result.triggers.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 space-y-3">
          {result.notes.map((n, i) => (
            <p key={i} className="text-sm leading-relaxed text-slate-600">
              {n}
            </p>
          ))}
        </div>

        {result.verdict === "amendment" && (
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
            <p className="font-semibold text-slate-900">
              What to file — amendment checklist
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
              <li>
                Corresponding certified LCA (Form ETA-9035) from the
                Department of Labor — a new LCA where the existing one
                does not cover the new area, wage, or occupation —
                certified BEFORE the I-129 is filed.
              </li>
              <li>
                Amended Form I-129 petition to USCIS, reflecting the
                updated employment terms.
              </li>
              <li>
                Employer support letter explaining exactly what changed
                and why.
              </li>
              <li>
                Updated offer letter / job description, prior approval
                notice (Form I-797), recent pay stubs, passport and
                I-94.
              </li>
              <li>
                Client letter or statement of work, if the new worksite
                is a third-party site.
              </li>
              <li>
                Optional premium processing (Form I-907, $2,965) for a
                decision within 15 business days.
              </li>
            </ul>
            <p className="mt-3 text-sm text-slate-500">
              Fees for an amendment without an extension: I-129 base
              fee ($730 online / $780 paper regular; $460 small
              employer or nonprofit) plus the Asylum Program Fee
              ($600 regular / $300 small / $0 nonprofit). ACWIA, the
              $500 fraud fee, and the $4,000 Public Law 114-113 fee
              are not due on an amendment without an extension (they
              can apply if an extension is bundled). Confirm on the
              USCIS H and L filing fees page / G-1055 (edition
              11/30/26) before filing.
            </p>
          </div>
        )}

        {result.verdict === "transfer" && (
          <div className="mt-6">
            <Link
              href="/tools/h1b-transfer"
              className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
            >
              Open the H-1B Transfer Guide — fees, timeline &amp;
              eligibility checker
            </Link>
          </div>
        )}

        <div className="mt-6">
          <p className="text-sm font-semibold text-slate-900">
            Your answers
          </p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            {QUESTIONS.filter((q) => answers[q.id]).map((q) => {
              const opt = q.options.find((o) => o.value === answers[q.id]);
              return (
                <li key={q.id}>
                  {q.q} — <strong>{opt ? opt.label : answers[q.id]}</strong>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={back}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Change an answer
          </button>
          <button
            type="button"
            onClick={restart}
            className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Start over
          </button>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          This checker is for informational purposes only and is not
          legal advice. Whether a change is &ldquo;material&rdquo; can
          depend on facts this quiz cannot see — when in doubt, confirm
          with an immigration attorney before the change takes effect.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
        <span>
          Question {step + 1} of {QUESTIONS.length}
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className="font-semibold text-blue-700 underline underline-offset-2"
          >
            Back
          </button>
        )}
      </div>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-700 transition-all"
          style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <h2 className="text-xl font-bold text-slate-900">{question.q}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {question.sub}
      </p>

      <div className="mt-5 space-y-3">
        {question.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => answer(opt.value)}
            className="block w-full rounded-lg border border-slate-200 bg-white p-4 text-left hover:border-blue-600 hover:bg-blue-50"
          >
            <span className="font-semibold text-slate-900">
              {opt.label}
            </span>
            {opt.hint && (
              <span className="mt-1 block text-sm text-slate-500">
                {opt.hint}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

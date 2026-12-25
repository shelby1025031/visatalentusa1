"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BULLETIN,
  CATEGORIES,
  COUNTRIES,
  COUNTRY_LABELS,
  FINAL_ACTION,
  DATES_FOR_FILING,
  EB2_HISTORY,
  RECENT_PACE_DAYS_PER_MONTH,
  parseBulletinDate,
  formatBulletinDate,
  monthsBetween,
  formatDuration,
  type Category,
  type Country,
} from "./bulletinData";

function Pill<T extends string>({
  options,
  value,
  onChange,
  labels,
}: {
  options: T[];
  value: T;
  onChange: (v: T) => void;
  labels?: Record<T, string>;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            value === opt
              ? "bg-indigo-600 text-white shadow"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          {labels ? labels[opt] : opt}
        </button>
      ))}
    </div>
  );
}

export default function PriorityDateTracker() {
  const [category, setCategory] = useState<Category>("EB-2");
  const [country, setCountry] = useState<Country>("India");
  const [pdInput, setPdInput] = useState("");
  const [checked, setChecked] = useState(false);
  // Set after mount so prerender never reads the current time.
  const [maxDate, setMaxDate] = useState("");
  // December-vs-January banner: shown only before Jan 1, 2027. Starts false
  // so prerendered HTML never reads the current time; set after mount.
  const [showDecemberBanner, setShowDecemberBanner] = useState(false);
  useEffect(() => {
    const d = new Date();
    setShowDecemberBanner(d < new Date(2027, 0, 1));
    setMaxDate(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`
    );
  }, []);

  const result = useMemo(() => {
    if (!checked || !pdInput) return null;
    const pd = new Date(pdInput + "T00:00:00");
    if (Number.isNaN(pd.getTime())) return null;
    const cutoffStr = FINAL_ACTION[category][country];
    const filingStr = DATES_FOR_FILING[category][country];
    const filingDate = parseBulletinDate(filingStr);
    if (cutoffStr === "U") {
      return { status: "unavailable" as const, cutoffStr, filingStr, filingDate, pd };
    }
    if (cutoffStr === "C") {
      return { status: "current" as const, cutoffStr, filingStr, filingDate, pd };
    }
    const cutoff = parseBulletinDate(cutoffStr)!;
    // USCIS/State Dept rule: PD must be *earlier than* the cutoff.
    // A PD equal to the cutoff day is NOT current yet.
    if (pd < cutoff) {
      return { status: "current" as const, cutoffStr, filingStr, filingDate, pd, cutoff };
    }
    const gapMonths = monthsBetween(cutoff, pd);
    // Rough wait estimate (EB-2 only, where we track pace)
    let estimateMonths: number | null = null;
    let pace: number | null = null;
    if (category === "EB-2") {
      pace = RECENT_PACE_DAYS_PER_MONTH[country] ?? null;
      if (pace && pace > 0) {
        estimateMonths = (gapMonths * 30.44) / pace;
      }
    }
    return {
      status: "waiting" as const,
      cutoffStr,
      filingStr,
      filingDate,
      pd,
      cutoff,
      gapMonths,
      estimateMonths,
      pace,
    };
  }, [checked, pdInput, category, country]);

  return (
    <div className="space-y-6">
      {showDecemberBanner && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 shadow-sm">
          <p className="text-base font-bold text-amber-900">
            ⚠️ December 2026 bulletin still controls through December 31, 2026
          </p>
          <div className="mt-2 space-y-2 text-sm leading-relaxed text-amber-900">
            <p>
              The January 2027 cutoffs below apply from{" "}
              <strong>January 1, 2027</strong> — not in December. USCIS has{" "}
              <strong>confirmed</strong> (announced December 23, 2026) that
              January 2027 adjustment-of-status filings will use the{" "}
              <strong>Dates for Filing</strong> chart.
            </p>
            <p>
              Already eligible under December&apos;s Dates for Filing chart —
              including India EB-2/EB-3 priority dates{" "}
              <strong>earlier than January 15, 2015</strong>?{" "}
              <strong>File Form I-485 by December 31, 2026 — don&apos;t wait
              for January.</strong>{" "}
              And don&apos;t mail a filing in December relying on January
              dates: January-only eligibility starts January 1.
            </p>
            <p>
              <Link
                href="/blog/january-2027-visa-bulletin"
                className="font-semibold text-indigo-700 hover:underline"
              >
                January 2027 Visa Bulletin explained →
              </Link>{" "}
              ·{" "}
              <a
                href="https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/when-to-file-your-adjustment-of-status-application-for-family-sponsored-or-employment-based-132"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-700 hover:underline"
              >
                USCIS January 2027 filing chart →
              </a>
            </p>
          </div>
        </div>
      )}

      {/* Checker card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          Is my priority date current?
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Answer 3 quick questions — we check against the real{" "}
          {BULLETIN.month} Visa Bulletin (applies from January 1, 2027). A
          priority date must be <strong>earlier than</strong> the cutoff to be
          current — equal to the cutoff is not current yet.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700">
              1. Your green card category
            </p>
            <Pill options={CATEGORIES} value={category} onChange={(v) => { setCategory(v); setChecked(false); }} />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700">
              2. Your country of birth (chargeability)
            </p>
            <Pill
              options={COUNTRIES}
              value={country}
              onChange={(v) => { setCountry(v); setChecked(false); }}
              labels={COUNTRY_LABELS}
            />
          </div>
          <div>
            <label
              htmlFor="pd"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              3. Your priority date
            </label>
            <input
              id="pd"
              type="date"
              max={maxDate || undefined}
              value={pdInput}
              onChange={(e) => { setPdInput(e.target.value); setChecked(false); }}
              className="w-full max-w-xs rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
            <p className="mt-1 text-xs text-slate-500">
              Usually the date your PERM labor certification or I-140 was filed.
            </p>
          </div>
          <button
            type="button"
            disabled={!pdInput}
            onClick={() => setChecked(true)}
            className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:px-10"
          >
            Check My Date →
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-6">
            {result.status === "current" && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                <p className="text-lg font-bold text-green-800">
                  🎉 Your priority date is CURRENT!
                </p>
                <p className="mt-2 text-sm text-green-700">
                  {result.cutoffStr === "C" ? (
                    <>
                      {category} for {COUNTRY_LABELS[country]} is{" "}
                      <strong>Current</strong> in the {BULLETIN.month}{" "}
                      bulletin — no backlog, so a visa number is available
                      for you.
                    </>
                  ) : (
                    <>
                      {category} cutoff for {COUNTRY_LABELS[country]} is{" "}
                      <strong>{formatBulletinDate(result.cutoffStr)}</strong>{" "}
                      and your date (
                      {result.pd.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                      ) is earlier than it. A visa number is available for
                      you under the {BULLETIN.month} bulletin.
                    </>
                  )}
                </p>
                {showDecemberBanner && (
                  <p className="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                    <strong>Timing:</strong> January dates apply from January
                    1, 2027. Don&apos;t mail a filing in December relying on
                    January eligibility — unless you are already eligible
                    under December&apos;s Dates for Filing chart, in which
                    case file by December 31, 2026 instead of waiting.
                  </p>
                )}
                <div className="mt-3 rounded-lg bg-white/70 p-3">
                  <p className="text-sm font-bold text-slate-800">
                    What to do now:
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    <li>
                      Talk to your immigration attorney <strong>immediately</strong>{" "}
                      about filing Form I-485 (adjustment of status) or starting
                      consular processing — dates can retrogress without warning.
                    </li>
                    <li>
                      Get your medical exam (Form I-693) and civil documents
                      ready so nothing delays your filing.
                    </li>
                    <li>
                      If you are on H-1B, you no longer need AC21 extensions tied
                      to a pending green card — but keep valid status until the
                      green card is approved.
                    </li>
                  </ul>
                </div>
              </div>
            )}
            {result.status === "unavailable" && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                <p className="text-lg font-bold text-amber-800">
                  ⏸️ Currently Unavailable
                </p>
                <p className="mt-2 text-sm text-amber-700">
                  {category} for {COUNTRY_LABELS[country]} is marked
                  “Unavailable” in the {BULLETIN.month} bulletin — the annual
                  limit was reached. New visa numbers open with the next
                  fiscal year (October). Check back after the next bulletin.
                </p>
              </div>
            )}
            {result.status === "waiting" && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-lg font-bold text-slate-900">
                  ⏳ Not yet current
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  The {category} cutoff for {COUNTRY_LABELS[country]} is{" "}
                  <strong>{formatBulletinDate(result.cutoffStr)}</strong>.{" "}
                  {result.cutoff &&
                  result.pd.getTime() === result.cutoff.getTime() ? (
                    <>
                      Your priority date is{" "}
                      <strong className="text-indigo-700">
                        equal to the cutoff — that is not current yet
                      </strong>
                      . Only priority dates{" "}
                      <strong>earlier than</strong> the cutoff are eligible,
                      so the cutoff must advance past your date first.
                    </>
                  ) : (
                    <>
                      Your priority date is{" "}
                      <strong className="text-indigo-700">
                        {formatDuration(result.gapMonths)} behind
                      </strong>{" "}
                      the cutoff.
                    </>
                  )}
                </p>
                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs font-medium text-slate-500">
                    <span>{formatBulletinDate(result.cutoffStr)}</span>
                    <span>Your date</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-indigo-600"
                      style={{ width: "100%" }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    The cutoff must advance past your priority date before a
                    visa number becomes available.
                  </p>
                </div>
                {result.filingDate && result.pd < result.filingDate && (
                  <p className="mt-3 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
                    💡 Good news: your date is earlier than the{" "}
                    <strong>Dates for Filing</strong> cutoff (
                    {formatBulletinDate(result.filingStr)}). USCIS has
                    confirmed January 2027 filings use the Dates for Filing
                    chart, so you may be able to file Form I-485 in January
                    if otherwise eligible — ask your attorney.
                    {showDecemberBanner &&
                      country === "India" &&
                      (category === "EB-2" || category === "EB-3") && (
                        <>
                          {" "}
                          <strong>
                            You are also eligible under December&apos;s chart
                            (earlier than January 15, 2015) — file by December
                            31, 2026, don&apos;t wait for January.
                          </strong>
                        </>
                      )}
                  </p>
                )}
                {result.filingDate &&
                  result.pd.getTime() === result.filingDate.getTime() && (
                    <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                      Note: your date is{" "}
                      <strong>equal to</strong> the Dates for Filing cutoff (
                      {formatBulletinDate(result.filingStr)}), which is{" "}
                      <strong>not</strong> filing-eligible yet — your priority
                      date must be earlier than the cutoff.
                    </p>
                  )}
                {result.estimateMonths !== null &&
                  result.estimateMonths !== undefined && (
                    <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50 p-4">
                      <p className="text-sm font-bold text-indigo-900">
                        Rough wait estimate: {formatDuration(result.estimateMonths)}
                      </p>
                      <p className="mt-1 text-xs text-indigo-700">
                        Based on the recent pace (~{result.pace} days of
                        cutoff movement per bulletin month). This is a rough
                        projection, not a promise — the bulletin can stall,
                        retrogress, or jump without warning. Not legal advice.
                      </p>
                    </div>
                  )}
                {(result.estimateMonths === null ||
                  result.estimateMonths === undefined) && (
                  <p className="mt-3 text-xs text-slate-500">
                    No wait estimate available for this combination yet — we
                    only track movement pace for EB-2 India and EB-2 China so
                    far.
                  </p>
                )}
                <div className="mt-4 rounded-lg bg-white/70 p-3">
                  <p className="text-sm font-bold text-slate-800">
                    What you can do while waiting:
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    <li>
                      <strong>Protect your status.</strong> Once your PERM or
                      I-140 has been pending 365+ days, you can extend H-1B
                      beyond the 6-year limit under AC21 — even with years of
                      wait left.
                    </li>
                    <li>
                      <strong>Prepare early.</strong> Gather birth/marriage
                      certificates, police clearances, and medical exam paperwork
                      now so you can file the moment your date turns current.
                    </li>
                    <li>
                      <strong>Watch every bulletin.</strong> Cutoffs move
                      monthly and can retrogress — check back here after each
                      new Visa Bulletin (published mid-month).
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Current bulletin tables */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          Visa Bulletin — {BULLETIN.month} (applies from January 1, 2027)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Final Action Dates (employment-based), exactly as published by the
          U.S. Department of State.{" "}
          <a
            href={BULLETIN.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 hover:underline"
          >
            View official bulletin →
          </a>
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 pr-4">Category</th>
                <th className="py-2 pr-4">India</th>
                <th className="py-2 pr-4">China</th>
                <th className="py-2 pr-4">Rest of World</th>
                <th className="py-2 pr-4">Mexico</th>
                <th className="py-2">Philippines</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((cat) => (
                <tr key={cat} className="border-b border-slate-100">
                  <td className="py-2.5 pr-4 font-bold text-slate-900">{cat}</td>
                  {(["India", "China", "ROW", "Mexico", "Philippines"] as Country[]).map(
                    (c) => {
                      const v = FINAL_ACTION[cat][c];
                      return (
                        <td
                          key={c}
                          className={`py-2.5 pr-4 font-mono text-[13px] ${
                            v === "C"
                              ? "font-bold text-green-700"
                              : "text-slate-700"
                          }`}
                        >
                          {formatBulletinDate(v)}
                        </td>
                      );
                    }
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          “Current” means no backlog — a visa number is immediately available.
          Source: U.S. Department of State, {BULLETIN.month} Visa Bulletin (
          {BULLETIN.number}).
        </p>
      </div>

      {/* EB-2 movement chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          EB-2 cutoff movement — last 10 bulletins
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Final Action Dates for EB-2, Apr 2026–Jan 2027. Note India&apos;s
          “Unavailable” stretch (Jul–Sep 2026), the October resumption, and
          the January 2027 jump.
        </p>
        <MovementChart />
        <p className="mt-3 text-xs text-slate-500">
          Gaps = “Unavailable” months (no visa numbers). Data: U.S. Department
          of State monthly Visa Bulletins.
        </p>
      </div>
    </div>
  );
}

function MovementChart() {
  const W = 640;
  const H = 300;
  const PAD = { l: 64, r: 16, t: 16, b: 36 };
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;

  // Numeric scale: days since 2012-01-01
  const base = new Date(2012, 0, 1).getTime();
  const day = 86400000;
  const toNum = (s: string): number | null => {
    if (s === "C") return 4200; // plot "Current" at top
    const d = parseBulletinDate(s);
    return d ? (d.getTime() - base) / day : null;
  };

  const series = [
    { key: "India" as const, color: "#4F46E5" },
    { key: "China" as const, color: "#0EA5E9" },
    { key: "ROW" as const, color: "#22C55E" },
  ];

  const allVals: number[] = [];
  EB2_HISTORY.forEach((r) =>
    series.forEach(({ key }) => {
      const v = toNum(r[key]);
      if (v !== null) allVals.push(v);
    })
  );
  const min = Math.min(...allVals) - 60;
  const max = Math.max(...allVals) + 60;
  const x = (i: number) => PAD.l + (i / (EB2_HISTORY.length - 1)) * iw;
  const y = (v: number) => PAD.t + ih - ((v - min) / (max - min)) * ih;

  const yTicks = [2013, 2015, 2017, 2019, 2021, 2023, 2025, 2026];
  const tickNum = (yr: number) => (new Date(yr, 0, 1).getTime() - base) / day;

  return (
    <div className="mt-4 overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="min-w-[560px]"
        role="img"
        aria-label="EB-2 final action date movement chart, April 2026 to January 2027"
      >
        {yTicks.map((yr) => (
          <g key={yr}>
            <line
              x1={PAD.l}
              x2={W - PAD.r}
              y1={y(tickNum(yr))}
              y2={y(tickNum(yr))}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <text
              x={PAD.l - 8}
              y={y(tickNum(yr)) + 4}
              textAnchor="end"
              fontSize={11}
              fill="#64748B"
            >
              {yr}
            </text>
          </g>
        ))}
        {EB2_HISTORY.map((r, i) => (
          <text
            key={r.month}
            x={x(i)}
            y={H - 10}
            textAnchor="middle"
            fontSize={11}
            fill="#64748B"
          >
            {r.month}
          </text>
        ))}
        {series.map(({ key, color }) => {
          // split into segments around gaps (U months)
          const pts = EB2_HISTORY.map((r, i) => ({ i, v: toNum(r[key]) }));
          const segments: { i: number; v: number }[][] = [];
          let cur: { i: number; v: number }[] = [];
          pts.forEach((p) => {
            if (p.v === null) {
              if (cur.length > 1) segments.push(cur);
              cur = [];
            } else {
              cur.push({ i: p.i, v: p.v });
            }
          });
          if (cur.length > 1) segments.push(cur);
          return (
            <g key={key}>
              {segments.map((seg, si) => (
                <polyline
                  key={si}
                  fill="none"
                  stroke={color}
                  strokeWidth={2.5}
                  points={seg.map((p) => `${x(p.i)},${y(p.v)}`).join(" ")}
                />
              ))}
              {pts.map(
                (p) =>
                  p.v !== null && (
                    <circle
                      key={p.i}
                      cx={x(p.i)}
                      cy={y(p.v)}
                      r={4}
                      fill={color}
                      stroke="#fff"
                      strokeWidth={1.5}
                    />
                  )
              )}
            </g>
          );
        })}
        {/* Legend */}
        {series.map(({ key, color }, i) => (
          <g key={key} transform={`translate(${PAD.l + i * 130}, 4)`}>
            <rect width={12} height={12} rx={6} fill={color} />
            <text x={18} y={11} fontSize={12} fill="#334155" fontWeight={600}>
              EB-2 {key === "ROW" ? "Rest of World" : key}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import { formatPct, formatUSD } from "@/lib/format";

const LEVELS = [
  {
    level: 1,
    name: "Level I",
    label: "Entry level",
    entries: 1,
    odds: 0.15,
    color: "bg-red-500",
    textColor: "text-red-700",
    bgLight: "bg-red-50",
    border: "border-red-200",
    bar: "bg-red-500",
  },
  {
    level: 2,
    name: "Level II",
    label: "Qualified",
    entries: 2,
    odds: 0.31,
    color: "bg-orange-500",
    textColor: "text-orange-700",
    bgLight: "bg-orange-50",
    border: "border-orange-200",
    bar: "bg-orange-500",
  },
  {
    level: 3,
    name: "Level III",
    label: "Experienced",
    entries: 3,
    odds: 0.46,
    color: "bg-blue-500",
    textColor: "text-blue-700",
    bgLight: "bg-blue-50",
    border: "border-blue-200",
    bar: "bg-blue-500",
  },
  {
    level: 4,
    name: "Level IV",
    label: "Fully competent",
    entries: 4,
    odds: 0.61,
    color: "bg-emerald-500",
    textColor: "text-emerald-700",
    bgLight: "bg-emerald-50",
    border: "border-emerald-200",
    bar: "bg-emerald-500",
  },
];

/*
 * Salary-to-level bands are a rough national model, not an official
 * determination (the real level is the highest OEWS level the offered wage
 * equals or exceeds for the SOC code + worksite area).
 *
 * "current" thresholds ($100K / $125K / $150K) are rounded midpoints between
 * the FY2026 median offered wages by level in our DOL LCA data / blog #33
 * (Level I $86,154, II $112,500, III $135,465, IV $169,100), so each level's
 * median offer falls inside its own band.
 *
 * "feb2027" thresholds shift those boundaries by the same percentile ratios
 * the wage-level checker uses for DOL's final rule (34th/~52nd/~70th/88th
 * percentiles for prevailing-wage requests and LCAs filed on or after
 * 9 Feb 2027, if the rule takes effect as scheduled): x1.187 / x1.193 /
 * x1.271, rounded to $120K / $150K / $190K. FY2028 registration is expected
 * after that date (USCIS has not announced FY2028 dates), so feb2027 is the
 * default view here; switch to "current" if the rule is delayed or blocked.
 */
const REGIMES = {
  current: {
    label: "Current percentiles (~17th/34th/50th/67th)",
    thresholds: [100000, 125000, 150000],
  },
  feb2027: {
    label: "From 9 Feb 2027 if DOL rule takes effect (34th/~52nd/~70th/88th)",
    thresholds: [120000, 150000, 190000],
  },
} as const;
type RegimeKey = keyof typeof REGIMES;

function levelForSalary(salary: number, regime: RegimeKey) {
  const t = REGIMES[regime].thresholds;
  if (salary < t[0]) return LEVELS[0];
  if (salary < t[1]) return LEVELS[1];
  if (salary < t[2]) return LEVELS[2];
  return LEVELS[3];
}

export default function OddsCalculator() {
  const [salary, setSalary] = useState(130000);
  const [masters, setMasters] = useState(false);
  const [manualLevel, setManualLevel] = useState<number | null>(null);
  const [regime, setRegime] = useState<RegimeKey>("feb2027");

  const estimated = useMemo(() => levelForSalary(salary, regime), [salary, regime]);
  const current = manualLevel ? LEVELS[manualLevel - 1] : estimated;

  /*
   * Odds shown are DHS's published modeled selection probabilities by wage
   * level (weighted-selection final rule, 90 FR 60864, effective
   * 27 Feb 2026): ~15% / ~31% / ~46% / ~61%. DHS modeled the 65,000
   * regular cap and the 20,000 advanced-degree exemption as one combined
   * pool, so there is no official separate combined percentage for U.S.
   * master's holders. In the real two-round process (regular cap first
   * from all registrations, then the advanced-degree round from the
   * remaining master's registrations) a master's holder's true chance is
   * higher than the pooled figure and a non-master's slightly lower — by
   * an amount DHS does not publish. We therefore show the DHS pooled
   * figure labelled as such instead of inventing a master's multiplier.
   */
  const baseOdds = current.odds;

  // Next level boost — always from the salary-implied level, so a manual
  // level override cannot produce a nonsensical negotiation target.
  const nextLevel = estimated.level < 4 ? LEVELS[estimated.level] : null;
  const nextThreshold = nextLevel
    ? REGIMES[regime].thresholds[estimated.level - 1]
    : 0;
  const salaryToNext = nextLevel ? nextThreshold - salary : 0;

  return (
    <div>
      {/* Percentile regime toggle */}
      <div className="mb-6 rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-sm font-semibold text-slate-900">
          Which DOL wage-level percentiles?
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2" role="group" aria-label="Wage-level percentile regime">
          {(Object.keys(REGIMES) as RegimeKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => { setRegime(k); setManualLevel(null); }}
              aria-pressed={regime === k}
              className={`rounded-lg border-2 px-3 py-2 text-left text-xs ${
                regime === k
                  ? "border-blue-600 bg-blue-50 font-semibold text-slate-900"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {REGIMES[k].label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          FY2028 registration dates have not been announced by USCIS, but
          registration typically runs in March — after DOL&apos;s higher
          percentiles are scheduled to apply to filings on or after
          9 February 2027, if that rule takes effect as scheduled
          (litigation could delay or block it). That is why the
          February 2027 view is the default here; switch to current
          percentiles to compare, or if the rule is blocked. Same salary,
          higher floors = a lower estimated level. For a title-specific
          estimate use our wage-level checker.
        </p>
      </div>

      {/* Salary slider */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-900">
            Your offered annual salary
          </label>
          <span className="rounded-lg bg-slate-100 px-3 py-1 text-lg font-bold text-slate-900">
            {formatUSD(salary)}
          </span>
        </div>
        <input
          type="range"
          min={60000}
          max={300000}
          step={5000}
          value={salary}
          onChange={(e) => {
            setSalary(Number(e.target.value));
            setManualLevel(null);
          }}
          className="mt-4 w-full"
          aria-label="Annual salary"
        />
        <div className="mt-1 flex justify-between text-xs text-slate-500">
          <span>$60K</span>
          <span>$300K</span>
        </div>
        <p className="mt-3 text-sm text-slate-600">
          Estimated wage level:{" "}
          <strong className={estimated.textColor}>
            {estimated.name} ({estimated.label})
          </strong>
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Rough national model: bands are rounded midpoints between the
          FY2026 median offered wages by level ($86,154 / $112,500 / $135,465 /
          $169,100), shifted for the February 2027 percentiles in that view.
          Your actual level is the highest OEWS level your wage equals or
          exceeds for your SOC occupation code and worksite area.
        </p>
      </div>

      {/* Manual level override */}
      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-900">
          Or pick your wage level directly:
        </p>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {LEVELS.map((l) => {
            const active = (manualLevel ?? estimated.level) === l.level;
            return (
              <button
                key={l.level}
                onClick={() => setManualLevel(l.level)}
                className={`rounded-lg border-2 p-3 text-left transition ${
                  active
                    ? `${l.border} ${l.bgLight} shadow-md`
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <p className="font-bold text-slate-900">{l.name}</p>
                <p className="text-xs text-slate-500">{l.label}</p>
                <p className={`mt-1 text-sm font-semibold ${l.textColor}`}>
                  {l.entries} {l.entries === 1 ? "entry" : "entries"} ·{" "}
                  {formatPct(l.odds, 0)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Master's toggle */}
      <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white p-4">
        <input
          type="checkbox"
          checked={masters}
          onChange={(e) => setMasters(e.target.checked)}
          className="h-5 w-5 rounded text-blue-700"
        />
        <span className="text-sm">
          <span className="font-semibold text-slate-900">
            I hold a U.S. master&apos;s degree or higher
          </span>
          <span className="block text-slate-500">
            Second selection round: USCIS selects the 65,000 regular cap first (all registrations), then the 20,000 advanced-degree exemption from remaining U.S. master's registrations
          </span>
        </span>
      </label>

      {/* Result gauge */}
      <div className={`mt-6 rounded-lg border-2 ${current.border} ${current.bgLight} p-6`}>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600">
              DHS modeled selection odds for {current.name} (both caps combined)
            </p>
            <p className={`mt-1 text-6xl font-extrabold ${current.textColor}`}>
              {formatPct(baseOdds, 0)}
            </p>
          </div>
          <div className="text-right text-sm text-slate-600">
            <p>
              <strong>{current.name}</strong> ({current.label})
            </p>
            <p>
              {current.entries} {current.entries === 1 ? "lottery entry" : "lottery entries"}
            </p>
            {masters && (
              <p className="text-xs">
                + advanced-degree 2nd round (true chance higher than this
                pooled figure — see note below)
              </p>
            )}
          </div>
        </div>
        {/* Gauge bar */}
        <div className="mt-4 h-4 overflow-hidden rounded-full bg-white/70">
          <div
            className={`h-full rounded-full ${current.bar} transition-all duration-500`}
            style={{ width: `${baseOdds * 100}%` }}
          />
        </div>
      </div>

      {/* Boost calculator */}
      {nextLevel && salaryToNext > 0 && (
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-5">
          <p className="font-semibold text-amber-900">💡 Boost your odds</p>
          <p className="mt-1 text-sm text-amber-800">
            Negotiate <strong>{formatUSD(salaryToNext)} more</strong> (to{" "}
            {formatUSD(nextThreshold)}) and your salary-implied level would
            move from <strong>{estimated.name}</strong> to{" "}
            <strong>{nextLevel.name}</strong> in this percentile view —
            DHS modeled odds <strong>{formatPct(estimated.odds, 0)}</strong>{" "}
            → <strong>{formatPct(nextLevel.odds, 0)}</strong>. Whether that
            salary actually reaches {nextLevel.name} depends on your SOC
            code and worksite area.
          </p>
        </div>
      )}

      {/* Comparison */}
      <div className="mt-8">
        <h3 className="font-semibold text-slate-900">Compare all levels</h3>
        <div className="mt-4 space-y-3">
          {LEVELS.map((l) => {
            const active = (manualLevel ?? estimated.level) === l.level;
            return (
              <button
                key={l.level}
                onClick={() => setManualLevel(l.level)}
                className="block w-full text-left"
              >
                <div className="flex items-center justify-between text-sm">
                  <span
                    className={`font-medium ${active ? "text-slate-900" : "text-slate-600"}`}
                  >
                    {l.name} — {l.entries} {l.entries === 1 ? "entry" : "entries"}
                    {active && " ← you"}
                  </span>
                  <span className={`font-bold ${l.textColor}`}>
                    {formatPct(l.odds, 0)}
                  </span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${l.bar} transition-all`}
                    style={{ width: `${l.odds * 100}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-xs text-slate-500">
        How to read these odds: ~15% / ~31% / ~46% / ~61% are DHS&apos;s
        modeled selection probabilities by wage level from the
        weighted-selection final rule (90 FR 60864, effective 27 February
        2026), based on a past registration pool — not a forecast for
        FY2028, whose registration dates USCIS has not announced and whose
        pool size and wage mix will differ. DHS modeled the 65,000 regular
        cap and 20,000 advanced-degree exemption as one combined pool, so
        no official separate percentage exists for U.S. master&apos;s
        holders: with a qualifying master&apos;s your true chance is higher
        than the pooled figure shown (you are in the regular-cap round and,
        if not selected, the advanced-degree round), and without one it is
        slightly lower. Salary-to-level mapping is a rough national model
        (see bands above); your actual OEWS wage level depends on your SOC
        occupation code and worksite area — consult your employer or
        attorney. Educational estimate only, not legal advice.
      </p>
    </div>
  );
}

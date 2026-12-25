"use client";

import { useState } from "react";

// Real USCIS I-140 quarterly data (FY2026 Q1-Q4)
// Source: USCIS Form I-140 by Fiscal Year, Quarter and Case Status
// (FY2026 Q4 file, published December 16, 2026)
// https://www.uscis.gov/tools/reports-and-studies/immigration-and-citizenship-data
// Analyzed by VisaTalentUSA from official quarterly XLSX publications.
// Approval rate = approved / (approved + denied) for decisions made in
// that quarter. Pending is shown only where verified against the Q4
// file (Q4); earlier-quarter pending values were removed on
// 2026-12-25 after an audit found them internally inconsistent.
const I140_DATA = [
  // Q1 FY2026
  { fy: 2026, q: 1, category: "EB-1A", label: "EB-1A (Extraordinary Ability)", received: 7813, approved: 2161, denied: 2387, pending: null, rate: 47.5 },
  { fy: 2026, q: 1, category: "EB-1B", label: "EB-1B (Outstanding Researcher)", received: 1509, approved: 1328, denied: 72, pending: null, rate: 94.9 },
  { fy: 2026, q: 1, category: "EB-1C", label: "EB-1C (Multinational Executive)", received: 3787, approved: 2429, denied: 75, pending: null, rate: 97.0 },
  { fy: 2026, q: 1, category: "EB-2-NIW", label: "EB-2 NIW (National Interest Waiver)", received: 13884, approved: 2358, denied: 3199, pending: null, rate: 42.4 },
  { fy: 2026, q: 1, category: "EB-2-PERM", label: "EB-2 (PERM-based)", received: 10954, approved: 15755, denied: 242, pending: null, rate: 98.5 },
  { fy: 2026, q: 1, category: "EB-3", label: "EB-3 (Skilled/Professional/Other)", received: 21423, approved: 23578, denied: 420, pending: null, rate: 98.2 },
  // Q2 FY2026
  { fy: 2026, q: 2, category: "EB-1A", label: "EB-1A (Extraordinary Ability)", received: 6645, approved: 1716, denied: 2384, pending: null, rate: 41.9 },
  { fy: 2026, q: 2, category: "EB-1B", label: "EB-1B (Outstanding Researcher)", received: 1334, approved: 1543, denied: 103, pending: null, rate: 93.7 },
  { fy: 2026, q: 2, category: "EB-1C", label: "EB-1C (Multinational Executive)", received: 3648, approved: 3334, denied: 104, pending: null, rate: 97.0 },
  { fy: 2026, q: 2, category: "EB-2-NIW", label: "EB-2 NIW (National Interest Waiver)", received: 12648, approved: 3028, denied: 3280, pending: null, rate: 48.0 },
  { fy: 2026, q: 2, category: "EB-2-PERM", label: "EB-2 (PERM-based)", received: 10923, approved: 10926, denied: 693, pending: null, rate: 94.0 },
  { fy: 2026, q: 2, category: "EB-3", label: "EB-3 (Skilled/Professional/Other)", received: 15944, approved: 26714, denied: 647, pending: null, rate: 97.6 },
  // Q3 FY2026
  { fy: 2026, q: 3, category: "EB-1A", label: "EB-1A (Extraordinary Ability)", received: 6042, approved: 1340, denied: 2815, pending: null, rate: 32.3 },
  { fy: 2026, q: 3, category: "EB-1B", label: "EB-1B (Outstanding Researcher)", received: 1328, approved: 1408, denied: 106, pending: null, rate: 93.0 },
  { fy: 2026, q: 3, category: "EB-1C", label: "EB-1C (Multinational Executive)", received: 3554, approved: 3658, denied: 96, pending: null, rate: 97.4 },
  { fy: 2026, q: 3, category: "EB-2-NIW", label: "EB-2 NIW (National Interest Waiver)", received: 13831, approved: 3819, denied: 3103, pending: null, rate: 55.2 },
  { fy: 2026, q: 3, category: "EB-2-PERM", label: "EB-2 (PERM-based)", received: 15476, approved: 12154, denied: 323, pending: null, rate: 97.4 },
  { fy: 2026, q: 3, category: "EB-3", label: "EB-3 (Skilled/Professional/Other)", received: 22707, approved: 15572, denied: 609, pending: null, rate: 96.2 },
  // Q4 FY2026 (Jul-Sep 2026), published December 16, 2026
  { fy: 2026, q: 4, category: "EB-1A", label: "EB-1A (Extraordinary Ability)", received: 5411, approved: 1217, denied: 3183, pending: 29770, rate: 27.7 },
  { fy: 2026, q: 4, category: "EB-1B", label: "EB-1B (Outstanding Researcher)", received: 1375, approved: 1464, denied: 94, pending: 1515, rate: 94.0 },
  { fy: 2026, q: 4, category: "EB-1C", label: "EB-1C (Multinational Executive)", received: 3628, approved: 3085, denied: 140, pending: 13023, rate: 95.7 },
  { fy: 2026, q: 4, category: "EB-2-NIW", label: "EB-2 NIW (National Interest Waiver)", received: 13693, approved: 3714, denied: 4727, pending: 101854, rate: 44.0 },
  { fy: 2026, q: 4, category: "EB-2-PERM", label: "EB-2 (PERM-based)", received: 21525, approved: 15902, denied: 312, pending: 14194, rate: 98.1 },
  { fy: 2026, q: 4, category: "EB-3", label: "EB-3 (Skilled/Professional/Other)", received: 26316, approved: 17801, denied: 636, pending: 63425, rate: 96.6 },
];

const CATEGORIES = [
  { id: "EB-1A", label: "EB-1A (Extraordinary Ability)" },
  { id: "EB-1B", label: "EB-1B (Outstanding Researcher)" },
  { id: "EB-1C", label: "EB-1C (Multinational Executive)" },
  { id: "EB-2-NIW", label: "EB-2 NIW (National Interest Waiver)" },
  { id: "EB-2-PERM", label: "EB-2 (PERM-based)" },
  { id: "EB-3", label: "EB-3 (Skilled/Professional/Other)" },
];

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

function getRateColor(rate: number): string {
  if (rate >= 90) return "text-green-600";
  if (rate >= 70) return "text-blue-600";
  if (rate >= 50) return "text-amber-600";
  return "text-red-600";
}

function getBarColor(rate: number): string {
  if (rate >= 90) return "bg-green-500";
  if (rate >= 70) return "bg-blue-500";
  if (rate >= 50) return "bg-amber-500";
  return "bg-red-500";
}

export default function I140ApprovalExplorer() {
  const [selectedCategory, setSelectedCategory] = useState("EB-1A");
  const [compareCategory, setCompareCategory] = useState("EB-2-NIW");

  const categoryData = I140_DATA.filter((d) => d.category === selectedCategory);
  const latestData = categoryData[categoryData.length - 1];
  const earliestData = categoryData[0];
  const trendChange = latestData.rate - earliestData.rate;

  const compareData = I140_DATA.filter((d) => d.category === compareCategory);
  const compareLatest = compareData[compareData.length - 1];

  // All categories latest quarter for overview
  const latestQuarter = I140_DATA.filter((d) => d.fy === 2026 && d.q === 4);

  return (
    <div className="space-y-8">
      {/* Category selector */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Select EB Category</h2>
        <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                selectedCategory === cat.id
                  ? "bg-blue-700 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main stats card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          {latestData.label} — FY2026 Q4
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Approval Rate</p>
            <p className={`text-3xl font-bold ${getRateColor(latestData.rate)}`}>
              {latestData.rate}%
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Received</p>
            <p className="text-3xl font-bold text-slate-900">
              {formatNumber(latestData.received)}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Approved</p>
            <p className="text-3xl font-bold text-green-600">
              {formatNumber(latestData.approved)}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Denied</p>
            <p className="text-3xl font-bold text-red-600">
              {formatNumber(latestData.denied)}
            </p>
          </div>
        </div>

        {/* Trend */}
        <div className="mt-6">
          <h3 className="font-semibold text-slate-900">Quarterly Trend (FY2026)</h3>
          <div className="mt-3 space-y-2">
            {categoryData.map((d) => (
              <div key={`${d.fy}-Q${d.q}`} className="flex items-center gap-3">
                <span className="w-16 text-sm font-medium text-slate-600">
                  Q{d.q}
                </span>
                <div className="flex-1 rounded-full bg-slate-100 h-6 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${getBarColor(d.rate)} transition-all`}
                    style={{ width: `${d.rate}%` }}
                  />
                </div>
                <span className={`w-16 text-sm font-bold text-right ${getRateColor(d.rate)}`}>
                  {d.rate}%
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-600">
            {trendChange > 0 ? (
              <>📈 Trend: <strong className="text-green-600">+{trendChange.toFixed(1)}pp</strong> improving since Q1</>
            ) : trendChange < 0 ? (
              <>📉 Trend: <strong className="text-red-600">{trendChange.toFixed(1)}pp</strong> declining since Q1</>
            ) : (
              <>➡️ Trend: Stable since Q1</>
            )}
          </p>
        </div>

        {latestData.pending !== null && (
          <p className="mt-4 text-sm text-slate-500">
            Pending: {formatNumber(latestData.pending)} cases awaiting decision
            (as of September 30, 2026)
          </p>
        )}
      </div>

      {/* Comparison */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Compare Categories</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.id !== selectedCategory).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCompareCategory(cat.id)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                compareCategory === cat.id
                  ? "bg-purple-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border-2 border-blue-200 bg-blue-50 p-5">
            <p className="font-semibold text-blue-900">{latestData.label}</p>
            <p className={`text-4xl font-bold mt-2 ${getRateColor(latestData.rate)}`}>
              {latestData.rate}%
            </p>
            <p className="text-sm text-blue-700 mt-1">
              {formatNumber(latestData.received)} received · {formatNumber(latestData.denied)} denied
            </p>
          </div>
          <div className="rounded-lg border-2 border-purple-200 bg-purple-50 p-5">
            <p className="font-semibold text-purple-900">{compareLatest.label}</p>
            <p className={`text-4xl font-bold mt-2 ${getRateColor(compareLatest.rate)}`}>
              {compareLatest.rate}%
            </p>
            <p className="text-sm text-purple-700 mt-1">
              {formatNumber(compareLatest.received)} received · {formatNumber(compareLatest.denied)} denied
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-600">
          Difference:{" "}
          <strong className={latestData.rate > compareLatest.rate ? "text-blue-600" : "text-purple-600"}>
            {Math.abs(latestData.rate - compareLatest.rate).toFixed(1)}pp
          </strong>{" "}
          {latestData.rate > compareLatest.rate ? (
            <>{latestData.label} has the higher approval rate</>
          ) : (
            <>{compareLatest.label} has the higher approval rate</>
          )}
        </p>
      </div>

      {/* All categories overview */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">All Categories — FY2026 Q4 Overview</h2>
        <div className="mt-4 space-y-3">
          {latestQuarter
            .sort((a, b) => b.rate - a.rate)
            .map((d) => (
              <div key={d.category} className="flex items-center gap-3">
                <span className="w-40 text-sm font-medium text-slate-700 truncate">
                  {d.label}
                </span>
                <div className="flex-1 rounded-full bg-slate-100 h-5 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${getBarColor(d.rate)}`}
                    style={{ width: `${d.rate}%` }}
                  />
                </div>
                <span className={`w-16 text-sm font-bold text-right ${getRateColor(d.rate)}`}>
                  {d.rate}%
                </span>
              </div>
            ))}
        </div>
        <p className="mt-4 text-xs text-slate-400">
          Source: USCIS Form I-140 quarterly data, FY2026 Q4 (Jul–Sep 2026, published December 16, 2026). Approval rate = approved ÷ (approved + denied) for decisions made in the quarter; pending and withdrawn cases are excluded. Updated December 25, 2026.
        </p>
      </div>
    </div>
  );
}

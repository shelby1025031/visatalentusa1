"use client";

import { useState } from "react";

// Real USCIS data: H-1B Electronic Registration Process historical data
// Source: uscis.gov — H-1B Electronic Registration Process page
const LOTTERY_DATA = [
  { fy: "2021", total: 274237, eligible: 269424, selected: 124415, rate: 46.2 },
  { fy: "2022", total: 308613, eligible: 301447, selected: 131924, rate: 43.8 },
  { fy: "2023", total: 483927, eligible: 474421, selected: 127600, rate: 26.9 },
  { fy: "2024", total: 780884, eligible: 758994, selected: 188400, rate: 24.8 },
  { fy: "2025", total: 479953, eligible: 470342, selected: 135137, rate: 28.7 },
  { fy: "2026", total: 358737, eligible: 343981, selected: 120141, rate: 34.9 },
];

// FY2028 dates are NOT announced by USCIS as of December 25, 2026.
// Every date below is an expectation based on prior seasons, not an announcement.
const TIMELINE_EVENTS = [
  {
    date: "Not announced yet",
    title: "USCIS Announces FY2028 Dates",
    description:
      "As of December 25, 2026, USCIS has not announced FY2028 registration dates — its registration page still shows the completed FY2027 season. Do not treat any specific March 2027 date circulating online as official until USCIS publishes it.",
  },
  {
    date: "Expected March 2027 — not announced",
    title: "Registration Window (Expected)",
    description:
      "Based on prior seasons, FY2028 registration is expected in March 2027. Employers submit electronic registrations for unique beneficiaries via the USCIS online portal. The FY2028 registration fee will be confirmed in the USCIS announcement (it was $215 for FY2027).",
  },
  {
    date: "Expected by end of March 2027 — not announced",
    title: "Selection Notifications (Expected)",
    description:
      "USCIS is expected to notify selected registrants through employer or attorney accounts, as it did for FY2027 (selection completed March 31, 2026). You cannot check your status independently — your employer must inform you.",
  },
  {
    date: "Expected from April 1, 2027 — not announced",
    title: "Petition Filing Window (Expected)",
    description:
      "Employers of selected beneficiaries file full H-1B petitions (Form I-129). The filing period on the selection notice is at least 90 days — the notice, not a fixed calendar date, controls your deadline.",
  },
  {
    date: "October 1, 2027",
    title: "Employment Start Date",
    description:
      "Earliest date FY2028 H-1B workers can begin employment. This is the start of the federal fiscal year.",
  },
];

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

type TabId = "dashboard" | "timeline" | "selected" | "not-selected";

export default function LotteryResultsHub() {
  const [selectedYear, setSelectedYear] = useState("2026");
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");

  const yearData = LOTTERY_DATA.find((d) => d.fy === selectedYear) ?? LOTTERY_DATA[5];
  const maxTotal = Math.max(...LOTTERY_DATA.map((d) => d.total));

  const tabs: { id: TabId; label: string }[] = [
    { id: "dashboard", label: "📊 Results Dashboard" },
    { id: "timeline", label: "📅 FY2028 Timeline" },
    { id: "selected", label: "✅ If Selected" },
    { id: "not-selected", label: "❌ If Not Selected" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === tab.id
                ? "bg-blue-700 text-white shadow-md"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "dashboard" && (
        <div className="space-y-8">
          <div className="rounded-xl border border-green-200 bg-green-50 p-6">
            <h3 className="text-lg font-semibold text-green-900">FY2027 Results — Cycle Complete</h3>
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-green-700">Registrations</p>
                <p className="mt-1 text-2xl font-bold text-green-900">≈211,600</p>
                <p className="mt-1 text-xs text-green-800">Properly submitted; secondary reporting of a USCIS figure</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-green-700">Selection Completed</p>
                <p className="mt-1 text-2xl font-bold text-green-900">Mar 31, 2026</p>
                <p className="mt-1 text-xs text-green-800">USCIS initial selection process completed</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-green-700">Cap Reached</p>
                <p className="mt-1 text-2xl font-bold text-green-900">Jul 17, 2026</p>
                <p className="mt-1 text-xs text-green-800">65,000 regular cap + 20,000 advanced-degree exemption</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-green-700">Second Round</p>
                <p className="mt-1 text-2xl font-bold text-green-900">None</p>
                <p className="mt-1 text-xs text-green-800">No additional FY2027 selection was conducted</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-green-800">
              USCIS has not published an FY2027 selected count in its historical table (which still ends at
              FY2026), so no FY2027 selection rate is shown — we do not estimate one. Next up is FY2028:
              registration dates are not announced yet and are expected in March 2027.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-900">Select Fiscal Year</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {LOTTERY_DATA.map((d) => (
                <button
                  key={d.fy}
                  onClick={() => setSelectedYear(d.fy)}
                  className={`rounded-lg px-5 py-2.5 font-semibold transition ${
                    selectedYear === d.fy
                      ? "bg-blue-700 text-white shadow-md"
                      : "bg-white border border-slate-300 text-slate-700 hover:border-blue-500"
                  }`}
                >
                  FY{d.fy}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total Registrations</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">{formatNumber(yearData.total)}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Eligible Registrations</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">{formatNumber(yearData.eligible)}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Selected</p>
              <p className="mt-2 text-2xl font-bold text-green-700 md:text-3xl">{formatNumber(yearData.selected)}</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-blue-600">Selection Rate</p>
              <p className="mt-2 text-2xl font-bold text-blue-800 md:text-3xl">{yearData.rate}%</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Registration Trends FY2021–FY2026</h3>
            <p className="mt-1 text-sm text-slate-500">Total registrations per fiscal year (official USCIS data)</p>
            <div className="mt-6 space-y-3">
              {LOTTERY_DATA.map((d) => (
                <div key={d.fy} className="flex items-center gap-3">
                  <span className={`w-16 text-sm font-semibold ${d.fy === selectedYear ? "text-blue-700" : "text-slate-600"}`}>
                    FY{d.fy}
                  </span>
                  <div className="flex-1">
                    <div
                      className={`h-8 rounded-md transition-all ${d.fy === selectedYear ? "bg-blue-600" : "bg-slate-200"}`}
                      style={{ width: `${(d.total / maxTotal) * 100}%`, minWidth: "40px" }}
                    />
                  </div>
                  <span className="w-24 text-right text-sm text-slate-600">{formatNumber(d.total)}</span>
                  <span className={`w-16 text-right text-sm font-semibold ${d.rate >= 30 ? "text-green-600" : d.rate >= 25 ? "text-amber-600" : "text-red-500"}`}>
                    {d.rate}%
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Right column shows selected registrations as a share of eligible registrations. Since FY2025,
              USCIS selects unique beneficiaries, so rates before and after that change are not directly comparable.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Selection Rate Trend</h3>
            <p className="mt-1 text-sm text-slate-500">
              Selected registrations ÷ eligible registrations (FY2021–FY2026). Beneficiary-centric selection
              since FY2025 changed the denominator, so read the trend with that break in mind.
            </p>
            <div className="mt-6 flex items-end justify-between gap-2 md:gap-4">
              {LOTTERY_DATA.map((d) => (
                <div key={d.fy} className="flex flex-1 flex-col items-center justify-end">
                  <span className={`mb-2 text-sm font-bold ${d.fy === selectedYear ? "text-blue-700" : "text-slate-600"}`}>
                    {d.rate}%
                  </span>
                  <div
                    className={`w-full rounded-t-lg transition-all ${
                      d.fy === selectedYear ? "bg-blue-600" : d.rate >= 30 ? "bg-green-500" : d.rate >= 25 ? "bg-amber-400" : "bg-red-400"
                    }`}
                    style={{ height: `${(d.rate / 50) * 160}px`, minHeight: "20px" }}
                  />
                  <span className="mt-2 text-xs font-medium text-slate-500">FY{d.fy}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
            <h3 className="text-lg font-semibold text-amber-900">🔍 Key Insights from the Data</h3>
            <ul className="mt-4 space-y-3 text-sm text-amber-800">
              <li className="flex gap-2">
                <span className="font-bold">•</span>
                <span><strong>FY2024 was the peak:</strong> 780,884 total registrations, 758,994 eligible. Of those, 408,891 were eligible registrations for beneficiaries with multiple eligible registrations — people registered by more than one employer, not duplicate filings (the eligible count already excludes duplicates).</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold">•</span>
                <span><strong>Beneficiary-centric selection works:</strong> Since FY2025 USCIS selects unique people, not registrations. Eligible registrations for beneficiaries with multiple eligible registrations fell from 408,891 (FY2024) to 7,828 (FY2026).</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold">•</span>
                <span><strong>Rates rose, with a denominator change:</strong> Selected registrations as a share of eligible registrations rose from 24.8% (FY2024) to 34.9% (FY2026). Since FY2025 selection is per unique beneficiary (about 339,000 eligible unique beneficiaries vs 343,981 eligible registrations in FY2026), pre- and post-FY2025 rates are not directly comparable.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold">•</span>
                <span><strong>FY2027 is complete:</strong> About 211,600 properly submitted registrations (secondary reporting of a USCIS figure), selection completed March 31, 2026, cap reached July 17, 2026, no second round. The $100,000 payment is blocked by federal court — not in effect and not being collected (D. Mass. vacatur June 8, 2026; First Circuit stay denied July 24, 2026; N.D. Cal. block September 30, 2026). FY2028 registration is expected in March 2027; dates are not announced yet.</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-amber-700">
              Data sources: USCIS H-1B Electronic Registration Process page (FY2021–FY2026 table) and USCIS
              FY2027 alerts; the FY2027 registration figure is secondary reporting of a USCIS figure. Last
              verified December 25, 2026.
            </p>
          </div>
        </div>
      )}

      {activeTab === "timeline" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">FY2028 H-1B Cap Season Timeline — Expected, Not Announced</h3>
            <p className="mt-2 text-slate-600">
              FY2027 is complete (selection March 31, 2026; cap reached July 17, 2026; no second round).
              FY2028 is the upcoming cycle: USCIS has not announced registration dates yet, so every date
              below is an expectation based on prior seasons — not an official announcement.
            </p>
          </div>
          <div className="space-y-4">
            {TIMELINE_EVENTS.map((event, i) => (
              <div key={i} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                    {i + 1}
                  </div>
                  {i < TIMELINE_EVENTS.length - 1 && <div className="mt-2 w-0.5 flex-1 bg-slate-200" />}
                </div>
                <div className="flex-1 pb-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{event.date}</p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900">{event.title}</h4>
                  <p className="mt-2 text-sm text-slate-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50 p-5">
            <h4 className="font-semibold text-red-900">⚠️ Critical Reminders</h4>
            <ul className="mt-3 space-y-2 text-sm text-red-800">
              <li>• <strong>You cannot check results yourself.</strong> Only your employer or attorney sees the selection notice.</li>
              <li>• <strong>FY2027 had no second round.</strong> The cap was reached on July 17, 2026, so do not wait for another FY2027 selection. In other years (FY2021, FY2022, FY2024, FY2025) additional rounds did occur.</li>
              <li>• <strong>The selection notice controls the filing deadline.</strong> The petition filing period is at least 90 days from the selection notice — there is no single fixed deadline for everyone. A selection notice alone is not a visa — the full I-129 petition must be approved.</li>
              <li>• <strong>$100,000 payment: blocked, not collected.</strong> Court orders (D. Mass. June 8, 2026; First Circuit stay denied July 24, 2026; N.D. Cal. September 30, 2026) currently block enforcement. Status can change on appeal — verify before filing.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === "selected" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">🎉 Selected? Here&apos;s What to Do Next</h3>
            <p className="mt-2 text-slate-600">
              Congratulations! Selection is a major milestone — but it&apos;s not a visa yet. Follow these steps carefully.
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                step: "1",
                title: "Confirm with your employer immediately",
                desc: "Contact your employer or immigration attorney to confirm the selection notice. Get written confirmation and ask about their petition filing timeline.",
              },
              {
                step: "2",
                title: "Gather your documents",
                desc: "Passport, degree certificates + evaluations, transcripts, resume, prior visa stamps, I-20s (if on F-1/OPT), pay stubs, and employment verification letters. Start as soon as selection is confirmed — the filing window is at least 90 days from the selection notice.",
              },
              {
                step: "3",
                title: "Employer files Form I-129 within the notice window",
                desc: "Your employer files the full H-1B petition with USCIS, including the Labor Condition Application (LCA), support letter, and filing fees, within the filing period on the selection notice — at least 90 days from that notice. Premium processing is $2,965 (since March 1, 2026) for action within 15 business days.",
              },
              {
                step: "4",
                title: "Respond to RFEs if issued",
                desc: "If USCIS issues a Request for Evidence, respond thoroughly and before the deadline printed on the notice. That deadline controls: the maximum response period is 84 days, plus 3 days if the notice was mailed (87 days at most), and USCIS may set a shorter period. Common RFE topics: specialty occupation, employer-employee relationship, and maintenance of status.",
              },
              {
                step: "5",
                title: "Approval → October 1 start",
                desc: "Once approved, H-1B status begins on October 1 of the fiscal year (October 1, 2027 for FY2028) or the requested start date, whichever applies. If you're outside the US, attend a visa interview at a US consulate. If on F-1/OPT, cap-gap extension may cover you until Oct 1.",
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-4 rounded-xl border border-green-200 bg-green-50 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">
                  {s.step}
                </div>
                <div>
                  <h4 className="font-semibold text-green-900">{s.title}</h4>
                  <p className="mt-1 text-sm text-green-800">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "not-selected" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Not Selected? You Still Have Options</h3>
            <p className="mt-2 text-slate-600">
              Most registrants are not selected (FY2026: 34.9% of eligible registrations were selected; no
              FY2027 rate has been published). FY2027 had no second round, so the next cap chance is FY2028,
              expected March 2027 with dates not announced yet. Here are proven alternatives — many people
              succeed on their second or third attempt.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "🔄 Try Again Next Year",
                desc: "The most common path — next registration is FY2028, expected March 2027 (dates not announced yet). Improve your odds: negotiate a higher salary (wage-weighted selection favors higher wage levels) and consider the advanced-degree exemption if eligible.",
              },
              {
                title: "🎓 Day 1 CPT (F-1 Students)",
                desc: "If you're on F-1/OPT, some students use Day 1 CPT programs to keep working while studying — but this is a high-risk area: USCIS and consular officers scrutinize CPT use, and misuse can damage future H-1B and green-card cases. Get attorney guidance before enrolling; do not treat it as a safe default.",
              },
              {
                title: "⭐ O-1 Visa",
                desc: "For individuals with extraordinary ability in sciences, arts, education, business, or athletics. No lottery, no cap — but the bar is high (awards, publications, press coverage).",
              },
              {
                title: "🏢 L-1 Intracompany Transfer",
                desc: "If your employer has offices abroad, work there for 1 year, then transfer to the US on L-1. No lottery required. Common at multinational tech companies.",
              },
              {
                title: "🎓 Cap-Exempt Employers",
                desc: "Institutions of higher education, nonprofits related or affiliated with them, nonprofit research organizations, and government research organizations are exempt from the H-1B cap — no lottery needed, and petitions can be filed any time of year. Nonprofit status alone is not enough.",
              },
              {
                title: "🌍 Work Remotely from Abroad",
                desc: "Many US companies hire internationally as contractors or through Employer of Record (EOR) services. Build experience, then try the lottery again or pursue L-1 after a year.",
              },
            ].map((opt, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h4 className="font-semibold text-slate-900">{opt.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{opt.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
            <h4 className="font-semibold text-blue-900">💡 Second lottery rounds happen</h4>
            <p className="mt-2 text-sm text-blue-800">
              If USCIS doesn&apos;t receive enough petitions to fill the 85,000 cap, additional selection
              rounds can occur — as in FY2021, FY2022, FY2024, and FY2025. But FY2027 had none: the cap was
              reached on July 17, 2026. For FY2028, stay in contact with your employer through the season
              rather than assuming a second round will happen.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

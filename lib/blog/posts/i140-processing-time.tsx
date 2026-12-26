import Link from "next/link";

export default function I140ProcessingTimeContent() {
  return (
    <>
      <p className="lead">
        <strong>I-140 processing time</strong> is the question every
        employment-based green card applicant asks after PERM approval — and
        the answer in 2026 is better than it has been in years. USCIS decided
        half of all regular I-140 petitions in just <strong>3.6 months</strong>{" "}
        in FY 2026, the fastest median since 2021. But your timeline depends
        heavily on your EB category, whether you pay for premium processing,
        and which service center handles your case. This complete guide breaks
        down current I-140 processing times by category with real USCIS data,
        explains premium processing, and shows exactly where I-140 fits in
        your green card journey.
      </p>


      <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">I-140 Processing Time: Key Facts</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-900">
          <li><strong>National median (regular):</strong> 3.6 months in FY 2026 — fastest since 2021, down from 7.9 months in FY 2025</li>
          <li><strong>Approval rates vary wildly:</strong> EB-1A only 27.7%, EB-2 NIW 44.0%, but EB-2 PERM 98.1% and EB-3 96.6% (USCIS FY2026 Q4 data; checked December 26, 2026)</li>
          <li><strong>Premium processing:</strong> $2,965 fee; 15 business-day guarantee for most categories, 45 business days for EB-1C and EB-2 NIW</li>
          <li><strong>Base filing fee:</strong> $715 paper / $665 online for Form I-140, plus the Asylum Program Fee: $600 standard, $300 for small employers (25 or fewer full-time-equivalent (FTE) employees, or qualifying self-petitioners), $0 for nonprofits</li>
          <li><strong>By category range:</strong> 4.5–22.5 months standard across EB categories; EB-2 NIW up to 20 months at some centers</li>
          <li><strong>What comes before:</strong> PERM labor certification for EB-2/EB-3 — plan on roughly 15–18 months end to end (prevailing wage, recruitment, and DOL analyst review); DOL FLAG reported analyst-review averages of 300 days (last 30 days), 315 days (last 90 days), and 360 days (last 180 days) as of November 30, 2026. See our <Link href="/blog/perm-processing-time" className="underline">PERM processing time guide</Link></li>
          <li><strong>Checked:</strong> December 26, 2026, against USCIS, DOL FLAG, Federal Register, and eCFR sources listed at the end of this guide</li>
        </ul>
      </div>

      <h2>What Is Form I-140 and Where Does It Fit?</h2>
      <p>
        Form I-140, Immigrant Petition for Alien Workers, is the USCIS petition
        your employer files (or you file yourself, for EB-1A and EB-2 NIW) to
        classify you under an employment-based green card category. It is{" "}
        <strong>step two</strong> of the standard employment-based green card
        pipeline:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li><strong>PERM labor certification</strong> (EB-2/EB-3 only) — DOL certifies no qualified U.S. workers available. Plan on roughly 15–18 months end to end; DOL analyst review alone averaged 300 days over the last 30 days reported as of November 30, 2026 (315 days over 90 days, 360 days over 180 days), before any audit.</li>
        <li><strong>Form I-140</strong> — USCIS adjudicates the immigrant petition. This guide.</li>
        <li><strong>Priority date waits</strong> — applicants from India and China often wait years for visa availability per the monthly Visa Bulletin.</li>
        <li><strong>Form I-485 or consular processing</strong> — the final green card application once the priority date is current.</li>
      </ol>
      <p>
        Your <strong>priority date</strong> is generally the PERM filing date
        for PERM-based cases, or the I-140 filing date where no labor
        certification is required. I-140 approval is what secures your right
        to retain that date for a later employment-based petition under{" "}
        <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-204/subpart-A" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">8 CFR 204.5(e)</a>{" "}
        — subject to the exceptions explained below. That is why processing
        speed here matters so much.
      </p>

      <h2>Current I-140 Processing Times by Category</h2>
      <p>
        USCIS publishes processing time ranges by form, category, and service
        center (SCOPS). The standard ranges in this table are the ranges
        carried in this guide and were checked on December 26, 2026; because
        USCIS updates center-level ranges without a fixed schedule, treat
        them as a planning range only and confirm your category and center
        in the official USCIS processing times tool before relying on a
        specific figure:
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th scope="col" className="border border-slate-200 p-3 text-left">EB Category</th>
              <th scope="col" className="border border-slate-200 p-3 text-left">Standard Processing</th>
              <th scope="col" className="border border-slate-200 p-3 text-left">Premium Available?</th>
              <th scope="col" className="border border-slate-200 p-3 text-left">Premium Guarantee</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-1A (Extraordinary Ability)</td>
              <td className="border border-slate-200 p-3">4.5 – 22.5 months</td>
              <td className="border border-slate-200 p-3">Yes</td>
              <td className="border border-slate-200 p-3">15 business days</td>
            </tr>
            <tr className="bg-slate-50">
              <td className="border border-slate-200 p-3 font-medium">EB-1B (Outstanding Researcher)</td>
              <td className="border border-slate-200 p-3">4.5 – 22.5 months</td>
              <td className="border border-slate-200 p-3">Yes</td>
              <td className="border border-slate-200 p-3">15 business days</td>
            </tr>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-1C (Multinational Executive)</td>
              <td className="border border-slate-200 p-3">4.5 – 22.5 months</td>
              <td className="border border-slate-200 p-3">Yes</td>
              <td className="border border-slate-200 p-3">45 business days</td>
            </tr>
            <tr className="bg-slate-50">
              <td className="border border-slate-200 p-3 font-medium">EB-2 NIW (National Interest Waiver)</td>
              <td className="border border-slate-200 p-3">Up to 20 months</td>
              <td className="border border-slate-200 p-3">Yes</td>
              <td className="border border-slate-200 p-3">45 business days</td>
            </tr>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-2 (PERM-based) / EB-3</td>
              <td className="border border-slate-200 p-3">Up to 22.5 months</td>
              <td className="border border-slate-200 p-3">Yes</td>
              <td className="border border-slate-200 p-3">15 business days</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-500">
        Source: USCIS processing times tool, checked December 26, 2026.
        Center-level ranges change as USCIS updates them, so the live tool —
        not this table — controls for your specific category and service
        center. Our <Link href="/tools/processing-time" className="underline">processing time tool</Link>{" "}
        and <Link href="/tools/i140-approval-rates" className="underline">I-140 approval rates tool</Link>{" "}
        summarize the same USCIS data.
      </p>

      <h2>I-140 Processing Is Faster Than Any Year Since 2021</h2>
      <p>
        Here is the trend that matters most. USCIS historical data shows regular
        I-140 processing hit its fastest median in years:
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th scope="col" className="border border-slate-200 p-3 text-left">Fiscal Year</th>
              <th scope="col" className="border border-slate-200 p-3 text-left">Regular I-140 Median</th>
              <th scope="col" className="border border-slate-200 p-3 text-left">Premium I-140 Median</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-slate-200 p-3">2021</td><td className="border border-slate-200 p-3">8.2 months</td><td className="border border-slate-200 p-3">0.4 months</td></tr>
            <tr className="bg-slate-50"><td className="border border-slate-200 p-3">2022</td><td className="border border-slate-200 p-3">9.3 months</td><td className="border border-slate-200 p-3">0.3 months</td></tr>
            <tr><td className="border border-slate-200 p-3">2023</td><td className="border border-slate-200 p-3">4.3 months</td><td className="border border-slate-200 p-3">0.3 months</td></tr>
            <tr className="bg-slate-50"><td className="border border-slate-200 p-3">2024</td><td className="border border-slate-200 p-3">7.1 months</td><td className="border border-slate-200 p-3">0.3 months</td></tr>
            <tr><td className="border border-slate-200 p-3">2025</td><td className="border border-slate-200 p-3">7.9 months</td><td className="border border-slate-200 p-3">0.7 months</td></tr>
            <tr className="bg-green-50"><td className="border border-slate-200 p-3 font-semibold">2026 (full year, through September 30)</td><td className="border border-slate-200 p-3 font-semibold text-green-700">3.6 months</td><td className="border border-slate-200 p-3">1.0 months</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Regular processing <strong>more than halved</strong> from FY 2025 (7.9
        months) to FY 2026 (3.6 months). Interestingly, premium processing medians
        have crept up — the premium clock's fine print (pauses for RFEs, clock
        restarts) means real-world premium timelines often exceed the nominal
        guarantee.
      </p>

      <h2>Real I-140 Approval Rates by Category (USCIS Quarterly Data)</h2>
      <p>
        Processing speed is only half the story. Our analysis of USCIS quarterly
        I-140 petition data (FY 2026 Q4, the latest published — released December 16, 2026) reveals dramatic
        differences in <strong>approval rates</strong> across EB categories:
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th scope="col" className="border border-slate-200 p-3 text-left">EB Category</th>
              <th scope="col" className="border border-slate-200 p-3 text-right">Received</th>
              <th scope="col" className="border border-slate-200 p-3 text-right">Approved</th>
              <th scope="col" className="border border-slate-200 p-3 text-right">Denied</th>
              <th scope="col" className="border border-slate-200 p-3 text-right">Approval Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-red-50">
              <td className="border border-slate-200 p-3 font-medium">EB-1A (Extraordinary Ability)</td>
              <td className="border border-slate-200 p-3 text-right">5,411</td>
              <td className="border border-slate-200 p-3 text-right">1,217</td>
              <td className="border border-slate-200 p-3 text-right">3,183</td>
              <td className="border border-slate-200 p-3 text-right font-bold text-red-600">27.7%</td>
            </tr>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-2 NIW (National Interest Waiver)</td>
              <td className="border border-slate-200 p-3 text-right">13,693</td>
              <td className="border border-slate-200 p-3 text-right">3,714</td>
              <td className="border border-slate-200 p-3 text-right">4,727</td>
              <td className="border border-slate-200 p-3 text-right font-bold text-amber-600">44.0%</td>
            </tr>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-1 (Overall)</td>
              <td className="border border-slate-200 p-3 text-right">10,414</td>
              <td className="border border-slate-200 p-3 text-right">5,766</td>
              <td className="border border-slate-200 p-3 text-right">3,417</td>
              <td className="border border-slate-200 p-3 text-right font-semibold">62.8%</td>
            </tr>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-2 (Overall)</td>
              <td className="border border-slate-200 p-3 text-right">35,218</td>
              <td className="border border-slate-200 p-3 text-right">19,616</td>
              <td className="border border-slate-200 p-3 text-right">5,039</td>
              <td className="border border-slate-200 p-3 text-right font-semibold">79.6%</td>
            </tr>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-1B (Outstanding Researcher)</td>
              <td className="border border-slate-200 p-3 text-right">1,375</td>
              <td className="border border-slate-200 p-3 text-right">1,464</td>
              <td className="border border-slate-200 p-3 text-right">94</td>
              <td className="border border-slate-200 p-3 text-right font-semibold text-green-600">94.0%</td>
            </tr>
            <tr>
              <td className="border border-slate-200 p-3 font-medium">EB-3 (Overall)</td>
              <td className="border border-slate-200 p-3 text-right">26,316</td>
              <td className="border border-slate-200 p-3 text-right">17,801</td>
              <td className="border border-slate-200 p-3 text-right">636</td>
              <td className="border border-slate-200 p-3 text-right font-semibold text-green-600">96.6%</td>
            </tr>
            <tr className="bg-green-50">
              <td className="border border-slate-200 p-3 font-medium">EB-1C (Multinational Executive)</td>
              <td className="border border-slate-200 p-3 text-right">3,628</td>
              <td className="border border-slate-200 p-3 text-right">3,085</td>
              <td className="border border-slate-200 p-3 text-right">140</td>
              <td className="border border-slate-200 p-3 text-right font-bold text-green-700">95.7%</td>
            </tr>
            <tr className="bg-green-50">
              <td className="border border-slate-200 p-3 font-medium">EB-2 (PERM-based)</td>
              <td className="border border-slate-200 p-3 text-right">21,525</td>
              <td className="border border-slate-200 p-3 text-right">15,902</td>
              <td className="border border-slate-200 p-3 text-right">312</td>
              <td className="border border-slate-200 p-3 text-right font-bold text-green-700">98.1%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-500">
        Source: USCIS Form I-140 quarterly data, FY 2026 Q4 (Jul–Sep 2026, published December 16, 2026). Analyzed by VisaTalentUSA from official USCIS publications. Approval rate = approved ÷ (approved + denied) for decisions made in the quarter; pending and withdrawn cases are excluded. Checked December 26, 2026.
      </p>

      <div className="overflow-hidden rounded-lg border border-slate-200 mt-4">
        <img
          src="/blog/i140-approval-rates.svg"
          alt="I-140 approval rates by EB category FY2026 Q4: EB-2 PERM 98.1%, EB-3 96.6%, EB-1C 95.7%, EB-1B 94.0%, EB-2 79.6%, EB-2 NIW 44.0%, EB-1A 27.7% — USCIS quarterly data"
          className="h-auto w-full"
          width={1200}
          height={630}
        />
      </div>

      <div className="rounded-lg border border-purple-200 bg-purple-50 p-5 mt-4">
        <p className="font-semibold text-purple-900">Key Insights From the Data</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-purple-900">
          <li><strong>EB-1A is the toughest:</strong> Only 27.7% approval rate in Q4 (1,217 approved, 3,183 denied) — extraordinary ability has the highest evidentiary bar, and the rate fell every quarter of FY2026.</li>
          <li><strong>EB-2 NIW trend reversed:</strong> 44.0% approval rate in Q4, down from 55.2% in Q3 after rising earlier in the year — most NIW petitions decided in Q4 were denied (4,727 denials, the most of any subcategory).</li>
          <li><strong>Employer-sponsored is safest:</strong> EB-2 PERM (98.1%, highest of any category), EB-3 (96.6%), and EB-1C (95.7%) have the highest approval rates — the PERM labor certification does heavy lifting upfront.</li>
          <li><strong>Volume leader:</strong> EB-2 received 35,218 petitions in Q4 — the largest category by far, driven by both PERM and NIW filings.</li>
        </ul>
      </div>

      <h2>Premium Processing: Is the $2,965 Worth It?</h2>
      <p>
        Premium processing (Form I-907, <strong>$2,965</strong> as of 2026)
        guarantees USCIS will take adjudicative action — approval, denial, RFE,
        or notice of intent to deny — within <strong>15 business days</strong>{" "}
        for most I-140 categories, or <strong>45 business days</strong> for
        EB-1C and EB-2 NIW.
      </p>
      <p>
        Filing-location alert: USCIS changed the mailing location for
        Form I-907 on December 1, 2026, with a grace period accepting
        forms postmarked on or before January 4, 2027 at prior
        locations. Check the Where to File section on the USCIS Form
        I-907 page for your reason for filing before mailing — a
        premium request sent to the wrong address does not start the
        clock.
      </p>
      <div className="rounded-lg border border-slate-300 bg-slate-50 p-5">
        <p className="font-semibold text-slate-900">Proposed change — not in effect</p>
        <p className="mt-1 text-sm text-slate-700">
          DHS has proposed extending the premium processing timeframe for
          EB-1A and EB-1B Form I-140 petitions from 15 to 30 business days
          (<a href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">91 FR 82691</a>,
          published December 15, 2026). This is a proposal only: the current
          15-business-day timeframe still applies, public comments are due
          by February 16, 2027, and no final rule or effective date exists
          yet. File under the current timeframes until DHS publishes a
          final rule.
        </p>
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">Important: premium processing does NOT increase approval odds</p>
        <p className="mt-1 text-sm text-amber-800">
          USCIS applies the exact same legal standards whether or not you pay
          for premium. It only speeds up the decision timeline. A weak petition
          gets denied faster — not approved.
        </p>
      </div>
      <p className="mt-4"><strong>When premium processing makes sense:</strong></p>
      <ul className="list-disc space-y-1 pl-6">
        <li>You need the I-140 approved quickly to preserve H-1B extensions beyond year 6</li>
        <li>Your priority date is near-current and every month counts</li>
        <li>AC21 section 204(j) job portability (once an I-485 has been pending 180+ days) is cleaner with an approved I-140</li>
        <li>Employer is willing to pay (many do for key hires)</li>
      </ul>
      <p className="mt-2"><strong>When to skip it:</strong></p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Your priority date is years away anyway (common for India/China EB-2/EB-3)</li>
        <li>The petition has any weakness — an RFE under premium clock creates time pressure</li>
        <li>Regular processing is already fast (3.6-month median in FY 2026)</li>
      </ul>

      <h2>What Slows Down I-140 Processing?</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li><strong>Requests for Evidence (RFEs):</strong> The #1 delay. Ability-to-pay issues are the most common RFE trigger — USCIS scrutinizes whether the employer can pay the offered wage from the priority date onward.</li>
        <li><strong>Denial without an RFE or NOID:</strong> Since August 5, 2026, USCIS Policy Alert <a href="https://www.uscis.gov/newsroom/alerts/uscis-to-reduce-frivolous-immigration-benefits-requests-by-reinforcing-evidence-standards" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">PA-2026-05</a> restores officers&apos; discretion to deny a benefit request without first issuing a Request for Evidence (RFE) or Notice of Intent to Deny (NOID) when required initial evidence is missing or eligibility is not established at filing. If an RFE is issued, the response period printed on the notice controls and may not exceed 12 weeks — 12 weeks is a maximum, not a guaranteed standard period. File a complete petition up front; do not plan on a chance to fix it later.</li>
        <li><strong>Incomplete petitions:</strong> Missing credential evaluations, experience letters, or financial documents.</li>
        <li><strong>Service center workload:</strong> Texas and Nebraska centers historically carry heavier I-140 loads than others.</li>
        <li><strong>Category complexity:</strong> EB-2 NIW requires adjudicators to evaluate the three-prong Dhanasar framework — inherently more subjective and variable than EB-1 credential review.</li>
        <li><strong>PERM issues carrying over:</strong> If the underlying PERM had problems, USCIS may re-examine them at the I-140 stage.</li>
      </ul>

      <h2>How to Check Your I-140 Status</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li><strong>USCIS Case Status Online:</strong> Enter your receipt number (three letters + ten digits, e.g., LIN2490123456) at{" "}
          <a href="https://egov.uscis.gov/" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">egov.uscis.gov</a>.</li>
        <li><strong>USCIS Processing Times tool:</strong> Select Form I-140, your category, and service center for the current estimated range at{" "}
          <a href="https://egov.uscis.gov/processing-times/" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">egov.uscis.gov/processing-times</a>.</li>
        <li><strong>Ask your attorney/employer:</strong> They receive all notices. Beneficiaries often cannot see the full picture alone.</li>
        <li><strong>e-Request / Service Request:</strong> If your case is outside normal processing times, file an online service request.</li>
      </ol>

      <h2>What Happens After I-140 Approval?</h2>
      <p>
        I-140 approval secures your <strong>priority date</strong> for retention purposes. Then:
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Watch the monthly <strong>Visa Bulletin</strong> (Department of State) for your priority date to become current — track it with our <Link href="/tools/priority-date-tracker" className="underline">priority date tracker</Link></li>
        <li>Once current: file <strong>Form I-485</strong> (adjustment of status, if in the U.S.) or go through <strong>consular processing</strong> abroad</li>
        <li>After an I-485 has been pending 180 days or more, <strong>AC21 portability</strong> under INA 204(j) can let you move to a same-or-similar job without restarting the process</li>
      </ul>
      <h3>What an Approved I-140 Protects — and What It Does Not</h3>
      <ul className="list-disc space-y-2 pl-6">
        <li><strong>H-1B extensions beyond six years (AC21 section 104(c)):</strong> If you are the beneficiary of an approved EB-1, EB-2, or EB-3 I-140 and cannot get a green card only because of per-country visa limits, your employer can generally seek H-1B extensions in increments of up to three years beyond the usual six-year limit. This is separate from section 106(a) one-year extensions based on a labor certification or I-140 pending 365 days or more.</li>
        <li><strong>180-day withdrawal rule:</strong> Under <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-205/section-205.1" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">8 CFR 205.1(a)(3)(iii)(C)</a>, if the employer withdraws the petition less than 180 days after approval (and no associated I-485 has been pending 180 days or more), the approval is automatically revoked. A petition withdrawn 180 days or more after approval, or 180 days or more after the associated I-485 was filed, remains approved unless USCIS revokes it on other grounds — so it can still support section 104(c) extensions. Withdrawal still ends that employer&apos;s job offer either way.</li>
        <li><strong>Priority-date retention:</strong> Under 8 CFR 204.5(e), an approved I-140 generally lets you retain its priority date for a later EB-1, EB-2, or EB-3 petition, even if the original employer withdraws it. Retention is lost only in narrow cases, such as revocation for fraud or willful misrepresentation, DOL revocation or USCIS invalidation of the underlying labor certification, or an approval based on material error.</li>
      </ul>
      <p>
        For applicants from India and China in EB-2/EB-3, the Visa Bulletin wait
        — not I-140 processing — is the real bottleneck, often stretching 7–14+
        years.
      </p>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">Coming from PERM?</p>
        <p className="mt-1 text-sm text-blue-800">
          If you are still in the PERM stage, read our{" "}
          <Link href="/blog/perm-processing-time" className="underline font-medium">
            complete PERM processing time guide
          </Link>{" "}
          with real DOL data — it is the step right before I-140 for EB-2 and EB-3 cases.
        </p>
      </div>

      <h2>Frequently Asked Questions</h2>

      <h3>How long does regular I-140 processing take?</h3>
      <p>
        USCIS decided half of all regular I-140 petitions in 3.6 months in
        FY 2026, but that national median hides wide variation: the
        service-center ranges in this guide run up to 22.5 months for some
        categories. Check your category and center in the USCIS processing
        times tool, checked here on December 26, 2026, for the range that
        applies to your case.
      </p>

      <h3>Does premium processing improve my approval chances?</h3>
      <p>
        No. Premium processing (Form I-907, $2,965) only guarantees USCIS
        action — approval, denial, RFE, or NOID — within 15 business days
        for most I-140 categories, or 45 business days for EB-1C and EB-2
        NIW. The legal standard is identical, so a weak petition is decided
        faster, not approved. Note the pending proposal at 91 FR 82691 to
        move EB-1A and EB-1B to 30 business days; it is not in effect, and
        comments are due February 16, 2027.
      </p>

      <h3>What fees do I pay to file Form I-140?</h3>
      <p>
        The base fee is $715 for paper filing or $665 online, plus the
        Asylum Program Fee: $600 for standard petitioners, $300 for small
        employers with 25 or fewer full-time-equivalent (FTE) employees (or qualifying self-petitioners), and $0 for nonprofits. Premium processing, if
        requested, adds $2,965. Confirm current amounts on the USCIS fee
        schedule before filing, since an incorrect fee can cause rejection.
      </p>

      <h3>Can USCIS deny my I-140 without sending an RFE first?</h3>
      <p>
        Yes. Since August 5, 2026, Policy Alert PA-2026-05 gives officers
        discretion to deny without first issuing an RFE or NOID when required
        initial evidence is missing or eligibility is not established. If an
        RFE is issued, the deadline on the notice controls and cannot exceed
        12 weeks. Filing a complete petition at the start is the protection.
      </p>

      <h3>What happens to my priority date if my employer withdraws the I-140?</h3>
      <p>
        You generally keep the priority date for a future EB-1, EB-2, or
        EB-3 petition under 8 CFR 204.5(e), unless the approval is revoked
        for fraud or willful misrepresentation, the labor certification is
        revoked or invalidated, or the approval rested on material error.
        Separately, under 8 CFR 205.1(a)(3)(iii)(C), withdrawal 180 days or
        more after approval leaves the petition approved (unless revoked on
        other grounds), while earlier withdrawal automatically revokes it.
      </p>

      <h3>How long is the full PERM-to-I-140 timeline for EB-2 and EB-3?</h3>
      <p>
        Plan on roughly 15–18 months for PERM end to end — prevailing wage,
        recruitment, then DOL analyst review, which averaged 300 days over
        the last 30 days reported as of November 30, 2026 (315 days over 90
        days, 360 days over 180 days) — followed by I-140 processing, then
        any Visa Bulletin wait for your priority date. Audits and RFEs add
        time at each stage.
      </p>

      <h2>Official Sources</h2>
      <ul className="list-disc space-y-1 pl-6 text-sm">
        <li><a href="https://egov.uscis.gov/processing-times/" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">USCIS Processing Times</a> — official current estimates by form, category, and service center</li>
        <li><a href="https://www.uscis.gov/i-140" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">USCIS Form I-140</a> — official form page, instructions, and filing guidance</li>
        <li><a href="https://www.uscis.gov/i-907" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">USCIS Form I-907</a> — official premium processing request, fees, and eligible categories</li>
        <li><a href="https://www.uscis.gov/tools/reports-and-studies/immigration-and-citizenship-data" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">USCIS Immigration Data &amp; Statistics</a> — quarterly petition data by form type</li>
        <li><a href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">Federal Register, 91 FR 82691</a> — proposed premium processing timeframe change for EB-1A/EB-1B (proposal only; comments due February 16, 2027)</li>
        <li><a href="https://www.uscis.gov/newsroom/alerts/uscis-to-reduce-frivolous-immigration-benefits-requests-by-reinforcing-evidence-standards" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">USCIS Policy Alert PA-2026-05</a> — evidence standards; denial without RFE/NOID (August 5, 2026)</li>
        <li><a href="https://flag.dol.gov/processingtimes" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">DOL FLAG Processing Times</a> — PERM analyst-review averages as of November 30, 2026</li>
        <li><a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-205/section-205.1" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">8 CFR 205.1</a> — automatic revocation and the 180-day I-140 withdrawal rule</li>
        <li><a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-204/subpart-A" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">8 CFR Part 204, Subpart A (including 204.5(e))</a> — priority-date retention</li>
        <li><a href="https://www.uscis.gov/newsroom/alerts/guidance-on-paying-fees-and-completing-information-for-form-i-140-immigrant-petition-for-alien" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">USCIS I-140 Fee Guidance</a> — Asylum Program Fee tiers ($600 / $300 / $0)</li>
        <li><a href="https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">Visa Bulletin (Department of State)</a> — monthly priority-date movement</li>
      </ul>


      <div className="rounded-lg bg-slate-50 p-4 text-xs text-slate-500">
        <p>
          <strong>Disclaimer:</strong> This guide is for informational
          purposes only. It is not legal or tax advice, and has not been
          reviewed by an attorney. Immigration rules and processing times
          change frequently — consult a qualified immigration attorney for
          advice about your specific situation. See our{" "}
          <Link
            href="/editorial-policy"
            className="text-blue-700 underline underline-offset-2"
          >
            editorial policy
          </Link>{" "}
          for how we source and correct content. VisaTalentUSA is operated
          by{" "}
          <a
            href="https://www.hireskys.com"
            className="text-blue-700 underline underline-offset-2"
          >
            HireSkys
          </a>
          .
        </p>
      </div>

      <h2>Related Guides</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <Link href="/blog/perm-processing-time" className="font-semibold text-blue-700 hover:underline">
            PERM Processing Time Guide
          </Link>{" "}
          — the DOL stage before most EB-2 and EB-3 I-140s.
        </li>
        <li>
          <Link href="/blog/january-2027-visa-bulletin" className="font-semibold text-blue-700 hover:underline">
            January 2027 Visa Bulletin
          </Link>{" "}
          — whether a priority date is current after I-140 approval.
        </li>
        <li>
          <Link href="/blog/h4-ead-guide" className="font-semibold text-blue-700 hover:underline">
            H-4 EAD Guide
          </Link>{" "}
          — the spouse work permit an approved I-140 can unlock.
        </li>
      </ul>
    </>
  );
}

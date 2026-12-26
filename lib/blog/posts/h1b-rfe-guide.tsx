import Link from "next/link";

export default function H1BRfeGuideContent() {
  return (
    <>
      <p className="lead">
        An H-1B Request for Evidence is the letter no H-1B worker or employer
        wants to receive — and the letter most of them misunderstand. An RFE
        is <strong>not a denial</strong>. It is USCIS saying the record does
        not yet show eligibility, and listing exactly what it wants to see.
        In fiscal year 2026 as a whole (FY2026 Q4 workbook, published December 16, 2026), USCIS issued an RFE
        on <strong>9.2% of H-1B petitions decided</strong>, and{" "}
        <strong>82.7% of the petitions that drew one were still approved</strong>
        (percentages calculated from USCIS counts). But the RFE stage is also where cases are lost:{" "}
        <strong>54.3% of H-1B denials in fiscal year 2026 followed an
        RFE</strong> (FY2026 Q4 workbook; calculated). And since August 5, 2026, the rules have changed —
        USCIS may now deny a petition <strong>without issuing an RFE at
        all</strong> when the record does not establish eligibility. This
        guide explains what an RFE is, how often USCIS issues one, how long
        you have to respond, what evidence answers each type of RFE, and how
        to build a response that wins — with the figures taken from USCIS&apos;s
        own data and the regulation itself, and every source listed at the end
        of the guide.
      </p>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">
          H-1B RFE: Key Facts (December 26, 2026)
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-900">
          <li>
            <strong>What it is:</strong> a written notice in which USCIS says
            the record does not yet show eligibility and lists the evidence it
            wants. It is not a denial — but it is the stage where roughly half
            of denied petitions are lost.
          </li>
          <li>
            <strong>How often:</strong> 8.5% of H-1B petitions decided in
            fiscal year 2025 drew an RFE, and 9.2% in fiscal year 2026 as a
            whole (37,605 of 407,171 completions; calculated from USCIS,
            Nonimmigrant Worker Petitions by Case Status and Request for
            Evidence (RFE) (Fiscal Year 2026, Quarter 4), published
            December 16, 2026). The quarterly
            rate jumped to 10.9% in Q4. That is still far below the fiscal
            year 2019 peak of 40.1%.
          </li>
          <li>
            <strong>Your odds after an RFE:</strong> 82.7% of H-1B petitions
            that drew an RFE in fiscal year 2026 were approved (31,086 of
            37,605; FY2026 Q4 workbook, calculated), down from 86.0% in
            fiscal year 2025.
            Petitions that drew no RFE were approved about 98.5% of the
            time (calculated).
          </li>
          <li>
            <strong>Deadline:</strong> the response period printed on the RFE
            controls, up to a legal maximum of 12 weeks (84 days); USCIS may
            set a shorter window. Mailed RFEs get 3 extra days. No
            extensions are possible — not even by a day.
          </li>
          <li>
            <strong>The 2026 change that matters most:</strong> since August
            5, 2026 (Policy Alert PA-2026-05), USCIS may deny a petition
            without first issuing an RFE or a Notice of Intent to Deny. And
            attorneys report some RFEs arriving with response windows of about
            30 days instead of the customary 84 — no USCIS-published data
            exists on how often this happens.
          </li>
          <li>
            <strong>Deference proposal:</strong> DHS has proposed removing
            deference to prior approvals on H-1B extensions (91 FR 65119,
            October 14, 2026). DHS projects about 6,044 additional RFEs a
            year if it is finalized. It is a proposal only — comments closed
            November 13, 2026, and no final rule has been published.
          </li>
        </ul>
      </div>

      <h2 id="what-is-rfe">What Is an H-1B RFE — and What It Is Not</h2>
      <p>
        A Request for Evidence (RFE) is a written notice from USCIS stating
        that the evidence in your petition does not yet establish eligibility
        for the benefit requested, and listing the additional evidence USCIS
        wants to see before it decides. Under the{" "}
        <a href="https://www.uscis.gov/policy-manual/volume-1-part-e-chapter-6" className="text-blue-700 underline underline-offset-2">
          USCIS Policy Manual, Volume 1, Part E, Chapter 6
        </a>
        , an RFE must do five things: identify the
        eligibility requirement that has not been established and why the
        evidence submitted is insufficient; identify any missing or deficient
        evidence specifically required by the statute, regulation, or form
        instructions; say whether the requested evidence is initial evidence
        or additional evidence; give examples of other evidence that could
        establish eligibility; and request that evidence.
      </p>
      <p>
        Three things an RFE is not. First, it is not a denial. A denial ends
        the petition; an RFE is an invitation to complete the record. Second,
        it is not a request for a stronger version of evidence you already
        gave — it is USCIS telling you what is missing or unconvincing, and
        the response has to answer the officer&apos;s stated reason, not
        resubmit the same file with a new cover letter. Third, it is not
        something USCIS has to send. The Policy Manual is explicit: with
        limited exceptions, issuing an RFE or a Notice of Intent to Deny
        (NOID) is not required by regulation, and USCIS has discretion to
        deny a request without first issuing either one when the case does
        not establish eligibility. That discretion was restored in full on
        August 5, 2026, and it is the single most important change in this
        guide — see{" "}
        <a href="#pa-2026-05" className="text-blue-700 underline underline-offset-2">
          the section on PA-2026-05
        </a>
        .
      </p>
      <p>
        An RFE is also different from a NOID. A NOID says USCIS intends to
        deny the petition unless you persuade it otherwise, and gives you a
        maximum of 30 days to respond. An RFE says the record is incomplete
        and gives you up to 12 weeks. A NOID is the more serious of the two —
        it usually means the officer has already formed a view against the
        case — but the response discipline is the same: answer every item,
        with evidence, before the deadline printed on the notice.
      </p>
      <p>
        One more distinction that confuses many workers: an RFE on the
        petition is not the same as administrative processing at a consulate.
        A 221(g) hold at a visa interview is a State Department process, not
        a USCIS RFE, and it follows different rules. This guide is about
        USCIS RFEs on Form I-129 petitions.
      </p>
      <p>
        One practical point: the employer is the petitioner and answers the
        RFE — but the worker lives with the consequences. Ask for a copy of
        the notice, track the deadline yourself, and make sure the response is
        filed on time. The deadline does not wait for anyone to forward the
        letter.
      </p>

      <h2 id="rfe-rates">H-1B RFE Rates: The Real Numbers</h2>
      <p>
        USCIS publishes quarterly counts of H-1B petitions decided with and
        without an RFE, in a workbook called &ldquo;Nonimmigrant Worker
        Petitions by Case Status and Request for Evidence (RFE).&rdquo; The
        numbers below come from those workbooks, published in USCIS&apos;s{" "}
        <a href="https://www.uscis.gov/tools/reports-and-studies/immigration-and-citizenship-data" className="text-blue-700 underline underline-offset-2">
          Immigration and Citizenship Data
        </a>{" "}
        library — the fiscal year 2026 figures from{" "}
        <a href="https://www.uscis.gov/sites/default/files/document/data/i129_quarterly_request_for_evidence_fy2026_q4_v1.xlsx" className="text-blue-700 underline underline-offset-2">
          Nonimmigrant Worker Petitions by Case Status and Request for
          Evidence (RFE) (Fiscal Year 2026, Quarter 4) (XLSX)
        </a>{" "}
        (published December 16, 2026){" "}
        and the fiscal year 2025 figures from the{" "}
        <a href="https://www.uscis.gov/sites/default/files/document/data/i129_quarterly_request_for_evidence_fy2025_q4_v1.xlsx" className="text-blue-700 underline underline-offset-2">
          fourth-quarter workbook (XLSX)
        </a>
        . Earlier years are recomputations from the same workbooks by
        immigration analysts, and small differences of a few dozen petitions
        exist between versions of the workbooks. The RFE
        rate is completions with an RFE divided by total completions, and the
        approval-after-RFE rate is petitions approved with an RFE divided by
        completions with an RFE.
      </p>

      <table>
        <thead>
          <tr>
            <th scope="col">Fiscal year</th>
            <th scope="col">Decided</th>
            <th scope="col">With RFE</th>
            <th scope="col">RFE rate</th>
            <th scope="col">Approved after RFE</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>FY2017</td>
            <td>403,254</td>
            <td>85,991</td>
            <td>21.3%</td>
            <td>73.6%</td>
          </tr>
          <tr>
            <td>FY2018</td>
            <td>396,306</td>
            <td>150,395</td>
            <td>37.9%</td>
            <td>62.3%</td>
          </tr>
          <tr>
            <td>FY2019</td>
            <td>458,894</td>
            <td>184,226</td>
            <td>40.1%</td>
            <td>65.4%</td>
          </tr>
          <tr>
            <td>FY2020</td>
            <td>466,638</td>
            <td>134,045</td>
            <td>28.7%</td>
            <td>73.4%</td>
          </tr>
          <tr>
            <td>FY2021</td>
            <td>418,286</td>
            <td>67,748</td>
            <td>16.2%</td>
            <td>86.5%</td>
          </tr>
          <tr>
            <td>FY2022</td>
            <td>451,507</td>
            <td>43,519</td>
            <td>9.6%</td>
            <td>85.6%</td>
          </tr>
          <tr>
            <td>FY2023</td>
            <td>397,252</td>
            <td>39,229</td>
            <td>9.9%</td>
            <td>81.4%</td>
          </tr>
          <tr>
            <td>FY2024</td>
            <td>407,641</td>
            <td>33,379</td>
            <td>8.2%</td>
            <td>84.9%</td>
          </tr>
          <tr>
            <td>FY2025</td>
            <td>415,275</td>
            <td>35,155</td>
            <td>8.5%</td>
            <td>86.0%</td>
          </tr>
          <tr>
            <td>FY2026 full year (Q4 workbook)</td>
            <td>407,171</td>
            <td>37,605</td>
            <td>9.2%</td>
            <td>82.7%</td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm text-slate-600">
        Source: USCIS, Nonimmigrant Worker Petitions by Case Status and
        Request for Evidence (RFE), quarterly workbooks. FY2026 Q4 workbook
        figures cover
        October 1, 2025 – September 30, 2026 (Q4 workbook published
        December 16, 2026); FY2026 Q4 percentages are calculated from the
        workbook counts. Counts cover initial and extension
        filings, first decisions only; a petition with several RFEs is counted
        once.
      </p>

      <h3 id="no-surge">The FY2026 RFE rate rose late — but it is still far below the 2019 peak</h3>
      <p>
        Two things are true at once, and both matter. First, the full-year
        RFE rate rose: 8.2% in fiscal year 2024, 8.5% in fiscal year 2025,
        and 9.2% in fiscal year 2026 (FY2026 Q4 workbook; calculated from
        USCIS counts), with
        the quarterly rate reaching 10.9% in Q4 (July–September 2026).
        That is still a long way from the fiscal year 2019 peak of 40.1%,
        when two petitions in five drew an RFE — so “surge” claims need
        that context. Second, the outcome once an RFE arrives has slipped.
        In fiscal year 2025, 86.0% of petitions that drew an RFE were
        approved. In fiscal year 2026, that share was 82.7% (FY2026 Q4 workbook;
        calculated).
        The overall approval rate was 97.1% (395,176 of 407,171;
        calculated).
      </p>
      <p>
        The practical message is in the denials. In fiscal year 2026
        (FY2026 Q4 workbook), USCIS
        denied 11,995 H-1B petitions. Of those, 6,519 — 54.3%, calculated
        from the workbook counts — came after an RFE. So the RFE stage is
        where more than half of denied petitions are lost. It deserves the
        same planning as the original filing, not a last-minute scramble.
        And the gap between the two outcomes is wide: petitions that drew
        no RFE in fiscal year 2026 were approved about 98.5% of the time
        (FY2026 Q4 workbook; calculated), against 82.7% for
        petitions that drew one. An RFE does not doom a case — four in five
        still succeed — but it moves the case into a much harder bracket.
      </p>

      <h3 id="fy2026-detail">Fiscal year 2026, in detail</h3>
      <p>
        The FY2026 Q4 workbook — Nonimmigrant Worker Petitions by Case
        Status and Request for Evidence (RFE) (Fiscal Year 2026, Quarter 4)
        (data through
        September 30, 2026; published December 16, 2026) gives the
        full-year picture. USCIS received 404,539 H-1B petitions,
        completed 407,171, approved 395,176, denied 11,995, and had
        121,892 still pending at September 30, 2026. The overall approval
        rate was 97.1% (calculated). Of the 37,605 completions with an
        RFE, 31,086 were approved — the 82.7% figure above (calculated).
        One trap in reading the workbook: USCIS&apos;s own
        &ldquo;Approved with RFE (%)&rdquo; column divides
        approved-with-RFE by <em>all</em> completions, not by completions
        with an RFE. That is not the approval rate after an RFE. Always
        divide by the RFE completions.
      </p>
      <p>
        Within the year, the RFE rate ran 9.0% in the first quarter
        (October–December 2025), 8.7% in the second (January–March 2026),
        7.8% in the third (April–June 2026), and 10.9% in the fourth
        (July–September 2026) — quarterly rates calculated from the
        workbook rows. The Q4 jump is why the full-year rate (9.2%) sits
        above the first-three-quarters rate (8.5%) this guide previously
        reported.
      </p>

      <h3 id="initial-vs-extension">New petitions draw RFEs far more often than extensions</h3>
      <p>
        The quarterly RFE workbook does not split initial employment from
        continuing employment, but USCIS&apos;s{" "}
        <a href="https://www.uscis.gov/sites/default/files/document/legal-docs/ola_signed_fy2024_h1b_petitions.pdf" className="text-blue-700 underline underline-offset-2">
          Characteristics of H-1B Specialty Occupation Workers, Fiscal
          Year 2024 Annual Report to Congress
        </a>{" "}
        does. In fiscal year 2024, the overall RFE rate was about
        8%, but it was about 13% for initial employment and about 6% for
        continuing employment. A net-new filing and a transfer or extension
        do not carry the same RFE risk, and an employer budgeting for a
        first-time H-1B should plan for roughly double the RFE odds of a
        renewal. No fiscal year 2026 split has been published.
      </p>

      <h2 id="pa-2026-05">The 2026 Change That Matters Most: USCIS Can Now Deny Without an RFE</h2>
      <p>
        On August 5, 2026, USCIS issued{" "}
        <a href="https://www.uscis.gov/newsroom/alerts/uscis-to-reduce-frivolous-immigration-benefits-requests-by-reinforcing-evidence-standards" className="text-blue-700 underline underline-offset-2">
          Policy Alert PA-2026-05
        </a>
        , titled &ldquo;USCIS to Reduce Frivolous Immigration Benefits Requests
        by Reinforcing Evidence Standards.&rdquo; Its core sentence, in
        USCIS&apos;s own words:
      </p>
      <blockquote>
        <p>
          &ldquo;Generally, if a benefit requestor fails to demonstrate
          eligibility for a benefit or fails to provide all required initial
          evidence when filing an application, USCIS may deny their
          immigration benefit request without first issuing a Request for
          Evidence (RFE) or a Notice of Intent to Deny (NOID).&rdquo;
        </p>
      </blockquote>
      <p>
        The alert adds that &ldquo;USCIS has restored officers&apos; full
        discretion to deny a benefit request without first issuing an RFE or
        NOID in various situations,&rdquo; and that &ldquo;the policy is
        effective immediately and applies to requests pending or filed on or
        after Aug. 5, 2026, unless otherwise specified by regulations or
        USCIS policy.&rdquo; It amends the 2021 Biden-era policy, which
        encouraged officers to request evidence before denying a benefit
        request even when the requestor filed an incomplete application or
        failed to provide the initial evidence clearly required at the time
        of filing.
      </p>
      <p>
        Read together with the deadline rules below, the position is:
        where USCIS does issue an RFE, the response period is capped at
        12 weeks and USCIS may set a shorter window; and where required
        initial evidence is missing or eligibility is not demonstrated,
        USCIS may deny without issuing an RFE or NOID at all. Three
        consequences follow. First, the scope is <strong>all benefit
        requests</strong> — there is no carve-out for Form I-129 or for H-1B
        petitions. Second, the policy applies to cases already pending on
        August 5, 2026, not only to new filings. Third, receiving an RFE is
        now, in a sense, better news than it used to be: a petition weak
        enough to be denied outright can be denied without one, so an RFE
        means the officer has chosen to give the petitioner a chance to fix
        the record. The initial filing is the best place to win the case —
        the RFE is the second chance, not the first.
      </p>
      <p>
        The policy is in effect and has not been rescinded by USCIS. It has
        been cited in a court challenge — <em>American Association of
        University Professors v. Mullin</em>, No. 1:26-cv-14527 (D. Mass.),
        filed October 5, 2026 — but that case primarily challenges
        adjustment-of-status policies, and it has produced no H-1B injunction
        and no ruling on the merits as of December 26, 2026. For Form I-129
        filings, PA-2026-05 is active law. Do not plan a filing around the
        lawsuit succeeding.
      </p>

      <h3 id="thirty-day-rfes">The 30-day RFE window is real — but it is not a new rule</h3>
      <p>
        Since PA-2026-05, attorneys have reported H-1B RFEs arriving with
        response periods of about 30 days, where 84 days would once have been
        routine. This is attorney-reported practice, not an official USCIS
        figure: USCIS has not adopted a universal 30-day RFE deadline, and
        there is no USCIS-published data on how often 30-day windows are
        issued. Rather, the agency is exercising authority it already had:
        the regulation sets 12 weeks as a maximum, and the Policy Manual now
        states expressly that officers may choose a shorter period reflecting
        the evidence requested. So no frequency can be stated. The
        practical rule for any worker or employer is simple:{" "}
        <strong>read the deadline on your own RFE, not the deadline on
        someone else&apos;s.</strong> A 30-day window changes the resourcing
        of a response completely — expert opinion letters and credential
        evaluations cannot be commissioned in the last week — so the first
        two days after an RFE arrives should be spent fixing the deadline
        and starting the longest-lead evidence, not reading the notice for
        the third time.
      </p>

      <h2 id="deadlines">How Long Do You Have to Respond? The Deadline Rules</h2>
      <p>
        The deadline is whatever the RFE says, within limits set by
        regulation. The regulation,{" "}
        <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-103/section-103.2" className="text-blue-700 underline underline-offset-2">
          8 CFR 103.2(b)(8)(iv)
        </a>
        , states the limits in one sentence:
      </p>
      <blockquote>
        <p>
          &ldquo;The request for evidence or notice of intent to deny will
          indicate the deadline for response, but in no case shall the
          maximum response period provided in a request for evidence exceed
          twelve weeks, nor shall the maximum response time provided in a
          notice of intent to deny exceed thirty days. Additional time to
          respond to a request for evidence or notice of intent to deny may
          not be granted.&rdquo;
        </p>
      </blockquote>
      <p>
        The maximums are <strong>12 weeks (84 days) for an RFE</strong> and{" "}
        <strong>30 days for a NOID</strong>. The Policy Manual sets the same
        maximums by form: Form I-539 and Form I-601A get 30 days; all other
        form types, including Form I-129, get 84 days. And the last sentence
        is absolute: <strong>no extensions</strong>. Not by a day, not for a
        good reason, not by asking. A late response is a denial — the
        petition may be summarily denied as abandoned, denied based on the
        record, or denied for both reasons.
      </p>

      <h3 id="mailing-days">Mailed, online, and weekend rules</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Mailed RFE:</strong> service is complete on the mailing
          date, and 3 days are added under{" "}
          <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-103/section-103.8" className="text-blue-700 underline underline-offset-2">
            8 CFR 103.8(b)
          </a>
          . For an 84-day RFE,
          that means up to 87 days after mailing. For a NOID, up to 33 days.
          The old 14 extra days for notices mailed abroad is gone — PA-2026-05
          eliminated it, so only 3 days apply to all mailed notices.
        </li>
        <li>
          <strong>RFE uploaded to an online account:</strong> service is
          complete the day it is uploaded. No mailing days are added.
        </li>
        <li>
          <strong>Online response:</strong> received on the date you submit
          it, including weekends and holidays.
        </li>
        <li>
          <strong>Paper response due on a weekend or federal holiday:</strong>{" "}
          it is timely if USCIS receives it on the next business day. This is
          the day-counted-deadline rule confirmed by{" "}
          <a href="https://www.uscis.gov/sites/default/files/document/policy-manual-updates/20260923-DefinitionOfDay.pdf" className="text-blue-700 underline underline-offset-2">
            USCIS Policy Alert PA-2026-15
          </a>{" "}
          (September 23, 2026, effective October 23, 2026): RFE and
          NOID response periods are stated in days, so the next-business-day
          rule still applies to them for paper filings. The rollover does not
          extend the 84-day maximum — it only moves the last day — and receipt,
          not postmark, governs paper filings. Our{" "}
          <Link href="/blog/uscis-filing-deadline-rule-2026" className="text-blue-700 underline underline-offset-2">
            filing-deadline guide
          </Link>{" "}
          explains PA-2026-15 in full.
        </li>
      </ul>

      <h3 id="deadline-worksheet">Deadline worksheet: work it out in one minute</h3>
      <p>
        Take the date printed on the RFE, add the response period stated in
        the RFE, then add 3 days if the RFE was mailed to you. If you are
        responding on paper and the resulting last day falls on a Saturday,
        Sunday, or federal holiday, move it to the next business day. If you
        are responding online, the submission date is the receipt date,
        weekends included. The date printed on the RFE always controls over
        any calculation — if your arithmetic and the notice disagree, the
        notice wins, and you should confirm with your attorney the same day.
        Build in delivery time for paper filings: USCIS must <em>receive</em>{" "}
        the response by the deadline, and a courier delay is not an excuse
        the regulation recognizes.
      </p>

      <h2 id="triggers">What Triggers an H-1B RFE?</h2>
      <p>
        USCIS publishes no official list of what triggers a Request for
        Evidence, so any list is what immigration practitioners report seeing
        most often — not a USCIS publication. Our{" "}
        <Link href="/blog/h1b-change-of-status" className="text-blue-700 underline underline-offset-2">
          change-of-status guide
        </Link>{" "}
        carries the full triggers checklist with the mistakes to avoid, and
        this section summarizes it rather than repeating it. The eight
        triggers practitioners see most often are: specialty occupation not
        established (a generic job description, or a degree in a general field
        not shown to be directly related to the duties); wage-level mismatch
        (a Level I entry-level wage for a role described as highly complex, an
        SOC code that does not match the duties, or an LCA whose job title,
        wage, or worksite does not match the I-129); bona fide
        specialty-occupation position (since the January 17, 2025
        modernization rule, what matters is whether the petitioner has a bona
        fide position for the worker as of the requested start date, shown by
        contracts, statements of work, or work orders); beneficiary
        qualifications (a degree not in the required specific specialty, a
        foreign-degree equivalency not documented, or experience-based
        equivalency not established); maintenance of status (gaps in I-94,
        pay-stub, or tax evidence, unauthorized employment, or OPT or CPT used
        inconsistently with full-time study); LCA problems (a missing or
        uncertified LCA, an LCA wage below the prevailing wage, or worksite
        location errors including home and remote-work addresses); availability
        of work (no evidence of a bona fide position as of the requested start
        date); and employer viability (inconsistencies in business records,
        address, restructuring, or tax records).
      </p>
      <p>
        The most useful question is not &ldquo;what triggers an RFE?&rdquo;
        but &ldquo;which rule is <em>my</em> RFE testing?&rdquo; Read each
        request in the notice and ask, in order: does it question whether the
        job itself needs a specialized degree? Then answer the specialty
        occupation criteria. Does it question the worker&apos;s degree or
        experience? Then answer qualifications and equivalency. Does it compare
        the wage level or LCA with the duties or locations? Then answer wage
        and LCA fit. Does it ask for contracts, client letters, or where the
        work happens? Then answer bona fide position and worksite. Is it an
        extension asking for pay records? Then answer maintenance of status.
        A request that seems to cover two rules needs an answer for each.
      </p>

      <h2 id="evidence">Which Issues Do H-1B RFEs Raise, and What Evidence Answers Each One?</h2>
      <p>
        The table below maps the recurring H-1B RFE themes to the rule behind
        each one and to the evidence that speaks directly to it. One labeling
        rule matters here: USCIS guidance states the <em>standard</em> for
        each issue, and the Policy Manual requires an RFE to give examples of
        evidence that could fill the gap. But USCIS does not publish an
        H-1B-specific evidence checklist per RFE type. The evidence column is
        therefore practitioner synthesis — what immigration attorneys
        report using successfully — not a USCIS instruction. Treat it as a
        starting checklist for your attorney, not as a guarantee.
      </p>

      <table>
        <thead>
          <tr>
            <th scope="col">RFE issue</th>
            <th scope="col">What USCIS is asking</th>
            <th scope="col">Evidence that answers it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Specialty occupation</td>
            <td>Does the position require a bachelor&apos;s degree or higher in a directly related specific specialty, and does it meet at least one of the four criteria in 8 CFR 214.2(h)(4)(iii)(A)?</td>
            <td>A detailed duty breakdown with time percentages and the knowledge each duty requires. Add evidence aimed at the criterion relied on: occupational sources, industry postings and association statements, the employer&apos;s hiring history, or an expert analysis of complexity.</td>
          </tr>
          <tr>
            <td>Degree field too general</td>
            <td>Would a general degree (for example, any business or any engineering degree) be enough? If so, the position fails the definition.</td>
            <td>The specific majors, concentrations, or coursework accepted, with an explanation of the logical link between each field and the duties. If several fields are accepted, show that each one is directly related.</td>
          </tr>
          <tr>
            <td>Beneficiary qualifications</td>
            <td>Does the worker hold the required U.S. degree, a foreign equivalent, a full license, or an education-and-experience equivalent?</td>
            <td>Diplomas and transcripts, and a credential evaluation tied to the specific specialty. For experience-based equivalency, add detailed experience letters, the 3-years-for-1 analysis, and proof of recognized expertise under 8 CFR 214.2(h)(4)(iii)(D).</td>
          </tr>
          <tr>
            <td>Wage level vs. duties</td>
            <td>Does the wage level on the LCA fit the claimed complexity and seniority of the job?</td>
            <td>An explanation of how the wage level was chosen, the actual job requirements and supervision structure, and a duty description consistent with the level. Explain any apparent mismatch rather than ignoring it.</td>
          </tr>
          <tr>
            <td>Registration wage level (cap cases)</td>
            <td>Does the petition&apos;s proffered wage equal or exceed the OEWS wage level selected on the registration, for the same SOC code and area?</td>
            <td>Evidence of the basis for the wage level selected as of the registration date, the matching LCA, and an offer letter or payroll set-up showing the wage, under 8 CFR 214.2(h)(10)(ii).</td>
          </tr>
          <tr>
            <td>LCA correspondence and worksites</td>
            <td>Does the certified LCA match the petition&apos;s occupation, wage, and every work location?</td>
            <td>The certified LCA showing all places of employment, a worksite explanation, and remote-work arrangements. If the worker moved, show the new-LCA and amended-petition analysis. You cannot swap in a new LCA in the response — the LCA must pre-date filing.</td>
          </tr>
          <tr>
            <td>Bona fide position / third-party placement</td>
            <td>Is there a real specialty occupation job available on the requested start date? If the worker is staffed to a client, what does the client require?</td>
            <td>Contracts, statements of work, work orders, or client letters showing the role, its duration, and the client&apos;s degree requirement. Alternative evidence where contracts are unavailable, under 8 CFR 214.2(h)(4)(iii)(F) and (h)(4)(iv)(C).</td>
          </tr>
          <tr>
            <td>Maintenance of status (extensions)</td>
            <td>Did the worker keep H-1B status before the extension or amendment was filed?</td>
            <td>Pay stubs, W-2s, quarterly wage reports, tax returns, contracts, or work orders, under 8 CFR 214.1(c)(6). Explain any gaps, such as leave or unpaid periods, with documents.</td>
          </tr>
          <tr>
            <td>License</td>
            <td>Does the occupation require a state or local license to fully perform the duties?</td>
            <td>The license, or evidence that a supervised or temporary practice exception applies, under 8 CFR 214.2(h)(4)(v). The license must be held before approval, not at filing — and USCIS says it will generally issue an RFE when a required license is missing from the record.</td>
          </tr>
        </tbody>
      </table>

      <p>
        <strong>Prevailing-wage note (checked December 26, 2026):</strong>{" "}
        the Department of Labor&apos;s prevailing-wage final rule,{" "}
        <a href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals" className="text-blue-700 underline underline-offset-2">
          Improving Wage Protections for the Temporary and Permanent
          Employment of Certain Foreign Nationals in the United States
          (91 FR 82032, December 11, 2026)
        </a>
        , takes effect February 9, 2027 and resets the four OEWS wage
        levels to the 34th, 52nd, 70th, and 88th percentiles for Levels I
        through IV. For a wage-level RFE, first establish which wage
        methodology governed the LCA and filing date in your case — the
        new percentiles do not rewrite an LCA that was already certified
        under the earlier methodology, and, as noted above, a new LCA
        cannot simply be swapped into an RFE response.
      </p>

      <h2 id="response-process">How to Respond to an H-1B RFE: Six Steps</h2>
      <p>
        The response process below is the structure immigration attorneys use
        most often. The backbone is official — the Policy Manual&apos;s rules
        on responses and the regulation&apos;s three options — and the
        sequencing and cover-brief structure are practitioner practice, not a
        USCIS template. No USCIS-published cover-brief template exists.
      </p>

      <h3 id="step-1">Step 1. Read the whole notice and fix the deadline (Day 0–2)</h3>
      <p>
        Note the response date printed on the RFE, whether it was mailed or
        uploaded to the online account, and whether it asks for initial or
        additional evidence. Put the date on every calendar involved, and set
        an internal deadline well ahead of it. Do not plan around the maximum
        84 days — plan around the date on your notice, which may be 30 days.
      </p>

      <h3 id="step-2">Step 2. Sort every request into the rule it tests (Day 1–5)</h3>
      <p>
        Each RFE item should map to one requirement: the specialty occupation
        definition and four criteria, the worker&apos;s qualifications, the
        LCA and wage, the bona fide position, or maintenance of status. A
        request that seems to cover two rules needs an answer for each. This
        mapping is the whole response plan — if an item is not mapped, it will
        not be answered.
      </p>

      <h3 id="step-3">Step 3. Decide: full response, partial response, or withdrawal (Day 3–7)</h3>
      <p>
        Under 8 CFR 103.2(b)(11), the petitioner may answer fully, answer in
        part and ask for a decision on the record, or withdraw. Ask honestly
        whether the petition was approvable on the day it was filed. If it
        was not, no response can fix that — an RFE cannot cure ineligibility
        that existed at filing, because eligibility must exist at filing and
        continue through adjudication. A partial response is a real option
        when some items cannot be answered: it is treated as a request for a
        decision on the record as it stands. Withdrawal is the right call
        when the case cannot be won and a denial on the record would do more
        damage than a withdrawal — for example, where a denial would create a
        record that hurts a future filing.
      </p>

      <h3 id="step-4">Step 4. Build evidence issue by issue (Day 5–60)</h3>
      <p>
        Collect documents that answer the officer&apos;s stated reason, not
        generic support. Typical items: an expanded duty breakdown with time
        percentages, hiring records, industry evidence, expert opinions,
        credential evaluations, experience letters, client letters or
        contracts, and payroll records. Start the longest-lead items first —
        expert opinion letters and credential evaluations take weeks, and a
        30-day window leaves no room for them at the end. Every document
        should be tied to a specific numbered request in the RFE, not filed
        as a general pile of support.
      </p>

      <h3 id="step-5">Step 5. Write a cover brief that follows the RFE&apos;s headings (Day 45–70)</h3>
      <p>
        Quote each request, state the rule, point to the exhibit that answers
        it, and explain why it is enough under the preponderance-of-the-evidence
        (&ldquo;more likely than not&rdquo;) standard. Check every date,
        title, SOC code, wage, and address against the petition and the LCA —
        an inconsistency between the response and the original filing is the
        fastest way to turn an RFE into a denial. The cover brief is also
        where the response argues the law: for a specialty-occupation RFE,
        that means walking through the specific criterion or criteria being
        relied on, with separate evidence for each, rather than restating the
        job description and hoping the officer agrees.
      </p>

      <h3 id="step-6">Step 6. Submit everything together, with the RFE (before the deadline)</h3>
      <p>
        All requested materials go in one package with the original RFE notice.
        USCIS treats a partial submission as a request for a decision on the
        record and does not wait for a second mailing. Keep proof of delivery
        or the online submission confirmation. If the petition was filed
        online or is linked to an online account, respond through the account;
        otherwise follow the address and instructions on the RFE notice itself.
        Do not assume an online response is available for a paper-filed I-129 —
        USCIS has not confirmed that, and its own guidance says to follow the
        instructions on the receipt notice, case transfer notice, or RFE.
      </p>
      <p>
        <strong>Filing-location note (checked December 26, 2026):</strong>{" "}
        USCIS{" "}
        <a href="https://www.uscis.gov/forms/us-citizenship-and-immigration-services-filing-locations-and-online-filing-options-updates" className="text-blue-700 underline underline-offset-2">
          changed the paper filing location for Form I-129 on December 1,
          2026
        </a>
        , with a grace period for forms sent to a prior filing location
        and postmarked on or before January 4, 2027. That grace period is
        about where a new Form I-129 is filed; it does not move an RFE
        deadline. For an RFE response, the address and instructions on
        the RFE notice itself control.
      </p>

      <h2 id="response-packet">The RFE Response Packet — and the Pre-Filing Checklist That Prevents the Next One</h2>
      <p>
        A response is a packet, not a pile. Assemble it in this order: the
        RFE notice copy on top; a cover brief that follows the RFE&apos;s
        numbered headings, quoting each request, stating the rule, and pointing
        to the exhibit that answers it; an exhibit index mapping every request
        to its exhibits; the evidence itself, tabbed to the index; and a
        consistency audit — job title, SOC code, wage, worksite, and dates
        checked against the petition and the LCA, with every inconsistency
        explained or corrected.
      </p>
      <p>
        One document rule that sinks otherwise strong responses: any
        foreign-language document — a diploma, transcript, or employment
        letter — must be accompanied by a full English translation and a
        translator&apos;s certification that the translation is complete and
        accurate and that the translator is competent to translate, under 8
        CFR 103.2(b)(3). An uncertified or partial translation can be given no
        weight, whatever the underlying document says.
      </p>
      <p>
        PA-2026-05 also clarifies the distinction between primary and
        secondary evidence and the weight given to affidavits submitted in
        place of primary or secondary evidence. The practical rule for a
        response: lead with primary documents — the degree, the contract, the
        pay record — and use affidavits to support them, not to replace them.
      </p>
      <p>
        The better investment is preventing the RFE — and under PA-2026-05 it
        is no longer optional, because an incomplete filing can now be denied
        without an RFE at all. Before filing Form I-129, run this checklist:
        every item of required initial evidence is in the file; the SOC code
        and wage level match the duties as described; the certified LCA
        pre-dates the filing and covers every worksite, including home and
        remote-work addresses; maintenance-of-status evidence is included for
        extensions; the beneficiary&apos;s degree, credential evaluation, and
        any required license are in the file; and contracts or statements of
        work are attached for third-party placements. A filing that passes
        this checklist is the one least likely to draw an RFE — and the one
        most likely to survive a direct denial under the new policy.
      </p>

      <h2 id="specialty-occupation-2025">Specialty Occupation After the 2025 Rule: &ldquo;Directly Related&rdquo; and &ldquo;Normally&rdquo;</h2>
      <p>
        Most H-1B RFEs are specialty-occupation RFEs, and the rule they quote
        changed on January 17, 2025, when the{" "}
        <a href="https://www.federalregister.gov/documents/2024/12/18/2024-29354/modernizing-h-1b-requirements-providing-flexibility-in-the-f-1-program-and-program-improvements" className="text-blue-700 underline underline-offset-2">
          H-1B modernization final rule (89 FR 103054, December 18, 2024)
        </a>{" "}
        took effect. A specialty occupation
        now requires &ldquo;a bachelor&apos;s degree or higher in a directly
        related specific specialty, or its equivalent.&rdquo; Three consequences
        matter for a response.
      </p>
      <p>
        First, <strong>a general degree is not enough.</strong> A position is
        not a specialty occupation if a general degree &ldquo;without further
        specialization&rdquo; qualifies. In the rule&apos;s preamble, DHS
        explained that accepting any engineering degree for a software
        developer job would put the burden on the employer to show how chemical,
        marine, or mining engineering relates to the duties. The response has
        to show the logical connection between each accepted field and the
        duties — and &ldquo;directly related&rdquo; means exactly that: a
        logical connection between the required degree, or its equivalent, and
        the duties of the position.
      </p>
      <p>
        Second, <strong>a range of degrees is fine</strong> — if each accepted
        field is directly related to the duties. A position may accept computer
        science, software engineering, or a math-heavy specialty, for example.
        The response should explain the link for each one, not list them and
        move on.
      </p>
      <p>
        Third, <strong>&ldquo;normally&rdquo; does not mean
        &ldquo;always.&rdquo;</strong> Under 8 CFR 214.2(h)(4)(iii)(A)(5),
        &ldquo;normally&rdquo; means usual, typical, common, or routine. An
        occupational source that says most workers hold a relevant degree can
        support the first criterion. DHS declined to read it as &ldquo;more
        than 50%.&rdquo; A position must meet at least one of the four
        criteria, and strong responses usually argue more than one, with
        separate evidence for each.
      </p>
      <p>
        Two more modernization-rule points shape RFE responses. Where the
        beneficiary is staffed to a third party, the <em>third party&apos;s</em>{" "}
        requirements are the most relevant — the officer looks at what the
        client requires, not what the petitioner requires. And the rule
        replaced the old employer-employee control test with a bona fide
        position test: the petitioner must establish a bona fide
        specialty-occupation position available as of the requested start date,
        shown by contracts, statements of work, work orders, or similar
        evidence. The itinerary requirement is gone — DHS reasoned that the
        LCA and the I-129 already list work locations — so an RFE cannot
        demand a day-by-day itinerary for the whole validity period.
      </p>
      <p>
        One warning about evidence: DHS has said that no single source,
        O*NET included, decides the specialty-occupation question.
        Occupational data helps, but it rarely states which specialty is
        required. A response that relies only on a database printout is thin.
        Pair it with the employer&apos;s own hiring record, job postings from
        comparable companies, and a duty-level analysis. An expert opinion
        letter carries weight when the writer is qualified and the analysis is
        specific to this job&apos;s duties — a generic letter about the
        occupation does not.
      </p>

      <h2 id="premium-processing">Premium Processing and RFEs</h2>
      <p>
        Premium processing (Form I-907,{" "}
        <a href="https://www.uscis.gov/newsroom/alerts/uscis-to-increase-premium-processing-fees" className="text-blue-700 underline underline-offset-2">
          $2,965 since March 1, 2026
        </a>
        ) buys a clock, not an outcome. USCIS guarantees an adjudicative action —
        approval, denial, RFE, or NOID — within 15 business days of receiving
        a properly filed I-907. An RFE or a NOID counts as an action, and it
        stops the clock: a new full 15-business-day period begins when USCIS
        receives the response. If USCIS takes no qualifying action in time, the
        fee is refunded and the case continues on the premium track — except
        if USCIS has opened a fraud or misrepresentation investigation, in
        which case it may retain the fee. Premium processing does not change
        the odds of approval, does not make a weak petition strong, and does
        not protect a petition from an RFE. It only makes the answer come
        faster. When is it poor value? When the petition is likely to draw an
        RFE anyway — a complex specialty-occupation case, a third-party
        worksite, a wage-level dispute — because the RFE stops the clock and
        the $2,965 buys very little. Our{" "}
        <Link href="/blog/h1b-visa-cost" className="text-blue-700 underline underline-offset-2">
          H-1B cost guide
        </Link>{" "}
        covers premium processing fees and refunds in full, including the
        refund rules and the cases where it is worth the money.
      </p>

      <p>
        <strong>Proposal to watch (checked December 26, 2026):</strong>{" "}
        DHS has proposed amending the premium-processing timeframe in{" "}
        <a href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe" className="text-blue-700 underline underline-offset-2">
          Amending the Premium Processing Timeframe (91 FR 82691,
          December 15, 2026)
        </a>
        , including when the clock starts and stops and when USCIS may
        retain the fee. It is a proposal only — comments are due
        February 16, 2027 — so the current 15-business-day rule above is
        the one that governs an H-1B petition filed today.
      </p>

      <h2 id="after-response">What Happens After You Respond?</h2>
      <p>
        Four outcomes are possible. The petition is approved. It is denied.
        USCIS issues a NOID, giving a maximum of 30 days to persuade it not
        to deny. Or USCIS issues a second, follow-up RFE. The Policy Manual
        tells officers to include in a single RFE all the evidence they
        anticipate needing, but a response that raises new questions can
        trigger a follow-up RFE or NOID. USCIS publishes no processing time
        for post-response adjudication, so no timeline can be promised — and
        under premium processing, the new 15-business-day clock starts when
        USCIS receives the response.
      </p>
      <p>
        If the petition is denied, the options are an appeal to the
        Administrative Appeals Office or a motion to reopen (new facts) or
        reconsider (legal error), on{" "}
        <a href="https://www.uscis.gov/i-290b" className="text-blue-700 underline underline-offset-2">
          Form I-290B
        </a>
        , generally within 30 days of
        the decision — 33 days if the decision was mailed. The fee is $800
        ({" "}
        <a href="https://www.uscis.gov/sites/default/files/document/forms/g-1055.pdf" className="text-blue-700 underline underline-offset-2">
          USCIS Fee Schedule G-1055
        </a>
        , Edition 11/30/26, checked December 26, 2026 — check the current
        G-1055 schedule before filing, as editions change). General filing — certain exempt categories, such
        as SIJ, T and U nonimmigrants and VAWA self-petitioners, pay $0. A denial for
        abandonment — failure to respond to the RFE at all — cannot be
        appealed, though a motion to reopen is possible. Filing an I-290B
        generally does not restore status or work authorization, so a denied
        worker should get legal advice on status the same week as the denial,
        not after the appeal is filed.
      </p>

      <h2 id="deference">The Deference Proposal: What Changes If It Is Finalized</h2>
      <p>
        On October 14, 2026, DHS proposed removing deference to prior USCIS
        determinations of eligibility on Form I-129 extensions (<a href="https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility" className="text-blue-700 underline underline-offset-2">
          91 FR 65119
        </a>
        , Docket USCIS-2026-0529). Today, 8 CFR 214.1(c)(5) requires USCIS to
        defer to a prior approval involving the same parties and the same
        underlying facts, unless there was a material error, a material
        change, or new material information. The proposal would delete that
        paragraph. DHS projects about 6,044 additional RFEs a year, and
        reports that from fiscal year 2022 to fiscal year 2025 the average of
        the median processing times was 76 days for petitions with an RFE and
        12 days for petitions without one — a difference of 64 days. The
        comment period closed November 13, 2026, and no final rule has been
        published. This is a proposal only: deference remains the law today.
        Our{" "}
        <Link href="/blog/h1b-extension-process-2026-changes" className="text-blue-700 underline underline-offset-2">
          extension guide
        </Link>{" "}
        covers the proposal, its history, and what workers and employers
        should do about it in full. For RFE purposes the point is one line:
        if deference ends, extension filings will be adjudicated from scratch,
        and the RFE volume on extensions will rise — so extension files should
        already be built as thickly as initial petitions.
      </p>

      <h2 id="complications">Five Situations That Complicate an RFE</h2>
      <h3 id="cap-gap">F-1 cap-gap: the RFE does not end your work authorization</h3>
      <p>
        If you are an F-1 student and your employer timely filed a
        nonfrivolous cap-subject H-1B petition requesting a change of
        status, the H-1B modernization rule (89 FR 103054) extended
        cap-gap beyond the old October 1 end date: under 8 CFR
        214.2(f)(5)(vi), as explained on USCIS&apos;s{" "}
        <a href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/extension-of-post-completion-optional-practical-training-opt-and-f-1-status-for-eligible-students" className="text-blue-700 underline underline-offset-2">
          cap-gap page
        </a>
        , the extension runs until April 1 of the fiscal year for which
        H-1B status is being requested, or until the validity start date
        of the approved petition, whichever is earlier — and it
        terminates earlier if the petition is denied, withdrawn, revoked,
        rejected, or not selected, or if the change-of-status request is
        denied or withdrawn. While the petition is pending, including
        during an RFE, cap-gap continues; the RFE itself does not stop
        it. Two distinctions matter. First, cap-gap extends F-1{" "}
        <em>status</em> for an eligible student, but it extends{" "}
        <em>employment authorization</em> only where the student held
        post-completion OPT or STEM OPT authorization to extend — a
        student without OPT does not gain work authorization from
        cap-gap alone. Second, the standard 60-day grace period after
        cap-gap terminates does not apply where the change-of-status
        request is denied or revoked due to a status violation,
        misrepresentation, or fraud. Traveling abroad during cap-gap
        abandons the change of status.
      </p>
      <h3 id="amended-petitions">Material changes need an amended petition first</h3>
      <p>
        Under <em>Matter of Simeio Solutions</em>, 26 I&amp;N Dec. 542 (AAO
        2015), codified at 8 CFR 214.2(h)(2)(i)(E), a material change in the
        terms of employment — a new worksite outside the metropolitan
        statistical area, or a material change in duties — requires a new LCA
        and an amended petition <em>before</em> the change takes effect. An
        RFE asking about a worksite or duty change is often really asking
        whether that amendment was filed. The response must show the amended
        petition and the new LCA pre-date the change; a change made first and
        papered later is a classic RFE-to-denial path.
      </p>
      <h3 id="h4-timing">H-4 dependents ride on the principal&apos;s petition</h3>
      <p>
        An RFE on the principal&apos;s H-1B petition does not issue an RFE on
        the H-4, but the H-4 extension and the H-4 EAD renewal ride on the
        principal&apos;s approval — so a delayed principal means a delayed
        H-4 and a delayed EAD. File H-4 extensions together with the H-1B
        extension, and renew H-4 EADs early rather than at expiry. Our{" "}
        <Link href="/blog/h4-visa-guide" className="text-blue-700 underline underline-offset-2">
          H-4 visa guide
        </Link>{" "}
        covers H-4 extensions and EAD timing in full.
      </p>
      <h3 id="site-visits">Site visits and fraud holds</h3>
      <p>
        USCIS&apos;s Fraud Detection and National Security Directorate (FDNS)
        conducts site visits to verify what a petition claims — the worksite,
        the duties, the wage, and whether the worker is actually employed as
        described. Inconsistencies found on a visit can lead to a NOID or to
        revocation, and a worksite red flag on an RFE is often what triggers
        one. If USCIS opens a fraud or misrepresentation investigation, it may
        retain the premium-processing fee, as noted in the premium-processing
        section above. Keep the worksite, the duties, and the payroll
        consistent with the petition at all times, not just on the day it is
        filed.
      </p>
      <h3 id="beneficiary-owners">Founders and beneficiary-owners: the 18-month cap</h3>
      <p>
        If the beneficiary owns a controlling interest in the petitioning
        company — more than 50% ownership or majority voting rights, under 8
        CFR 214.2(h)(9)(iii)(E) — the modernization rule limits the initial
        petition and the first extension to 18 months each, with further
        extensions of up to 3 years to the 6-year maximum. USCIS scrutinizes
        these cases for whether the duties are a bona fide specialty
        occupation rather than general ownership work, so a founder&apos;s RFE
        response needs a duty-level analysis that separates the specialty
        occupation from the ownership role.
      </p>

      <h2 id="travel-stamping-job-changes">Travel, Visa Stamping, and Job Changes During an RFE</h2>
      <p>
        Three situations make an RFE urgent in a different way: traveling
        while an RFE is pending, getting a visa stamp while a petition is
        under RFE, and changing employer while an RFE is pending. The rules
        below are the ones our other guides already establish — they are
        collected here because an RFE makes each of them time-sensitive.
      </p>
      <p>
        <strong>Traveling while an RFE is pending.</strong> If you leave the
        United States while an extension of stay is pending, the extension-of-stay
        request is generally abandoned — the petition itself survives as a
        consular-notification petition, but you will need a visa stamp to
        return, and the extension of stay will not be granted. A pending RFE
        does not pause that. Avoid international travel while an extension is
        pending if you can, and never travel on a pending RFE response without
        your attorney&apos;s advice. If you are abroad when the RFE arrives,
        the employer can still answer it — your presence is not required for
        the response — but the deadline does not wait for your return.
      </p>
      <p>
        <strong>Visa stamping while a petition is under RFE.</strong> A pending
        petition does not by itself block a visa interview, but a visa cannot
        issue on a denied petition. If the petition is denied while you are
        abroad, the visa application fails with it. The safer sequence is to
        wait for the RFE response to be decided before traveling for
        stamping, unless the travel is unavoidable and your attorney has
        assessed the risk.
      </p>
      <p>
        <strong>Changing employer while an RFE is pending.</strong> Under AC21
        portability, you may begin working for a new employer once USCIS
        receives the new employer&apos;s transfer petition — a pending RFE on
        the transfer petition does not block the start. But the RFE is then
        the new employer&apos;s to answer, and the new employer must be ready
        to answer it with its own evidence. Before you move on a pending RFE,
        confirm the new employer has the file, the deadline, and a plan.
        Our{" "}
        <Link href="/tools/h1b-transfer" className="text-blue-700 underline underline-offset-2">
          H-1B transfer tool
        </Link>{" "}
        covers portability, fees, and timelines in full.
      </p>
      <p>
        <strong>Working while an RFE is pending.</strong> An RFE does not
        itself stop work authorization. If your extension was timely filed,
        you may continue working for up to 240 days while it is pending under
        8 CFR 274a.12(b)(20). If you are working on portability for a new
        employer, that authorization continues. What an RFE does not do is
        extend status by itself — your underlying status situation decides
        whether you may work, and the RFE response decides whether the
        petition survives.
      </p>
      <p>
        <strong>What the worker should do in the first week.</strong> Ask
        your employer or attorney for a copy of the RFE notice and read it.
        Write down the deadline from the notice and check it yourself against
        the worksheet above. Gather your personal documents fast — degrees,
        transcripts, credential evaluations, experience letters, pay stubs,
        tax returns — because these are the items that take the longest to
        collect and the attorney cannot start without them. Do not book
        travel. Do not assume the 84-day maximum applies to your notice. And
        do not panic: four in five H-1B petitions that draw an RFE are still
        approved.
      </p>

      <h2 id="faq">H-1B RFE: Frequently Asked Questions</h2>
      <h3>What is an H-1B RFE?</h3>
      <p>
        A Request for Evidence is a written notice from USCIS saying the
        record does not yet show eligibility for the H-1B petition, and
        listing the additional evidence it wants to see. It must identify the
        requirement not met, explain why the evidence falls short, and give
        examples of evidence that could fill the gap. It is not a denial.
      </p>
      <h3>Does an RFE mean my H-1B will be denied?</h3>
      <p>
        No. In fiscal year 2026, 82.7% of H-1B petitions that drew an RFE
        were approved (FY2026 Q4 workbook; calculated from USCIS counts). But the odds are
        worse than without an RFE — petitions with no RFE were approved
        about 98.5% of the time (calculated) — and 54.3% of H-1B denials
        in fiscal year 2026 followed an RFE (FY2026 Q4 workbook;
        calculated). An RFE means the case is winnable but no longer
        routine.
      </p>
      <h3>How long do I have to respond to an H-1B RFE?</h3>
      <p>
        The deadline printed on the RFE controls, up to a legal maximum of 12
        weeks (84 days). Mailed RFEs get 3 extra days. No extensions are
        possible. Since August 2026, some RFEs have carried response windows
        of about 30 days instead of 84, so read your own notice — do not
        assume the maximum applies. See the{" "}
        <a href="#deadlines" className="text-blue-700 underline underline-offset-2">
          deadline rules
        </a>{" "}
        above.
      </p>
      <h3>What is the H-1B RFE rate in 2026?</h3>
      <p>
        9.2% of H-1B petitions decided in fiscal year 2026 (October 1, 2025 –
        September 30, 2026; FY2026 Q4 workbook, published December 16,
        2026) drew an RFE — 37,605 of 407,171 completions (percentage
        calculated). The rate was 8.5% in fiscal year 2025 and
        8.2% in fiscal year 2024, far below the fiscal year 2019 peak of
        40.1%. The quarterly rate did jump to 10.9% in FY2026 Q4 (calculated). See the full table in the{" "}
        <a href="#rfe-rates" className="text-blue-700 underline underline-offset-2">
          RFE rates section
        </a>{" "}
        above.
      </p>
      <h3>Can USCIS deny my petition without issuing an RFE?</h3>
      <p>
        Yes. Since August 5, 2026 (Policy Alert PA-2026-05), USCIS may deny a
        benefit request without first issuing an RFE or a Notice of Intent to
        Deny when the record does not establish eligibility. The policy
        applies to all benefit requests, including Form I-129, and to cases
        already pending on August 5, 2026. It has been cited in court but
        remains in effect. See the{" "}
        <a href="#pa-2026-05" className="text-blue-700 underline underline-offset-2">
          PA-2026-05 section
        </a>{" "}
        above.
      </p>
      <h3>Can I work while an RFE is pending?</h3>
      <p>
        An RFE does not itself stop work authorization. If your extension was
        timely filed, you may continue working for up to 240 days while it is
        pending under 8 CFR 274a.12(b)(20). If you are working on AC21
        portability for a new employer, that authorization continues. Your
        underlying status situation decides whether you may work — the RFE
        response decides whether the petition survives.
      </p>
      <h3>Can I travel while an RFE is pending?</h3>
      <p>
        It is risky. Leaving the United States while an extension of stay is
        pending generally abandons the extension-of-stay request, and a pending
        RFE does not pause that. Avoid international travel while an extension
        is pending if you can, and never travel on a pending RFE response
        without your attorney&apos;s advice.
      </p>
      <h3>What happens if I miss the RFE deadline?</h3>
      <p>
        The petition may be summarily denied as abandoned, denied based on the
        record, or denied for both reasons. There are no extensions — the
        regulation states that additional time &ldquo;may not be
        granted.&rdquo; A denial for abandonment cannot be appealed, though a
        motion to reopen is possible. The deadline printed on the RFE is the
        only date that matters.
      </p>
      <h3>How much does responding to an RFE cost?</h3>
      <p>
        USCIS charges no fee for the RFE response itself. The costs are the
        attorney&apos;s fees for preparing the response and the cost of
        evidence such as credential evaluations and expert opinion letters,
        which vary by case. Premium processing ($2,965) is optional: it buys a
        15-business-day adjudicative action after the response, not an
        approval.
      </p>
      <h3>What is the difference between an RFE and a NOID?</h3>
      <p>
        An RFE says the record is incomplete and gives you up to 12 weeks to
        complete it. A Notice of Intent to Deny says USCIS intends to deny
        the petition unless you persuade it otherwise, and gives you a maximum
        of 30 days. A NOID is the more serious of the two — the officer has
        usually already formed a view against the case — but the response
        discipline is the same.
      </p>

      <h2 id="sources">Sources &amp; Methodology</h2>
      <p>
        Every claim in this guide carries its source. Official government
        sources are listed first; practitioner and third-party material is
        labeled as such and kept separate.
      </p>
      <h3>Official government sources</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          USCIS, Nonimmigrant Worker Petitions by Case Status and Request
          for Evidence (RFE) (Fiscal Year 2026, Quarter 4), published
          December 16, 2026 (XLSX) —{" "}
          <a href="https://www.uscis.gov/sites/default/files/document/data/i129_quarterly_request_for_evidence_fy2026_q4_v1.xlsx" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
        <li>
          USCIS, Nonimmigrant Worker Petitions by Case Status and Request
          for Evidence (RFE) (Fiscal Year 2025, Quarter 4) (XLSX) —{" "}
          <a href="https://www.uscis.gov/sites/default/files/document/data/i129_quarterly_request_for_evidence_fy2025_q4_v1.xlsx" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
        <li>
          USCIS, Immigration and Citizenship Data library —{" "}
          <a href="https://www.uscis.gov/tools/reports-and-studies/immigration-and-citizenship-data" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
        <li>
          8 CFR 103.2(b)(8) (RFE and NOID response periods) —{" "}
          <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-103/section-103.2" className="text-blue-700 underline underline-offset-2">
            eCFR
          </a>{" "}
          and 8 CFR 103.8 (service by mail, +3 days) —{" "}
          <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-103/section-103.8" className="text-blue-700 underline underline-offset-2">
            eCFR
          </a>
        </li>
        <li>
          USCIS Policy Manual, Volume 1, Part E, Chapter 6 (Requests for
          Evidence and Notices of Intent to Deny) —{" "}
          <a href="https://www.uscis.gov/policy-manual/volume-1-part-e-chapter-6" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
        <li>
          USCIS Policy Alert PA-2026-05 (August 5, 2026) —{" "}
          <a href="https://www.uscis.gov/newsroom/alerts/uscis-to-reduce-frivolous-immigration-benefits-requests-by-reinforcing-evidence-standards" className="text-blue-700 underline underline-offset-2">
            alert
          </a>{" "}
          and{" "}
          <a href="https://www.uscis.gov/sites/default/files/document/policy-manual-updates/20260805-EvidentiaryStandards.pdf" className="text-blue-700 underline underline-offset-2">
            policy text (PDF)
          </a>
        </li>
        <li>
          USCIS Policy Alert PA-2026-15 (September 23, 2026) —{" "}
          <a href="https://www.uscis.gov/sites/default/files/document/policy-manual-updates/20260923-DefinitionOfDay.pdf" className="text-blue-700 underline underline-offset-2">
            policy text (PDF)
          </a>
        </li>
        <li>
          DHS, Removing Deference to Prior USCIS Determinations, 91 FR 65119
          (October 14, 2026) —{" "}
          <a href="https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility" className="text-blue-700 underline underline-offset-2">
            Federal Register
          </a>
        </li>
        <li>
          DHS, Modernizing H-1B Requirements, 89 FR 103054 (December 18,
          2024) —{" "}
          <a href="https://www.federalregister.gov/documents/2024/12/18/2024-29354/modernizing-h-1b-requirements-providing-flexibility-in-the-f-1-program-and-program-improvements" className="text-blue-700 underline underline-offset-2">
            Federal Register
          </a>
        </li>
        <li>
          USCIS, H-1B Specialty Occupations —{" "}
          <a href="https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
        <li>
          USCIS, How Do I Request Premium Processing? —{" "}
          <a href="https://www.uscis.gov/forms/all-forms/how-do-i-request-premium-processing" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>{" "}
          and premium-processing fee notice —{" "}
          <a href="https://www.uscis.gov/newsroom/alerts/uscis-to-increase-premium-processing-fees" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
        <li>
          USCIS, Form I-290B —{" "}
          <a href="https://www.uscis.gov/i-290b" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>{" "}
          and USCIS Fee Schedule G-1055 —{" "}
          <a href="https://www.uscis.gov/sites/default/files/document/forms/g-1055.pdf" className="text-blue-700 underline underline-offset-2">
            uscis.gov (PDF; Edition 11/30/26, checked December 26, 2026 —
            check the current schedule before filing)
          </a>
        </li>
        <li>
          USCIS, Characteristics of H-1B Specialty Occupation Workers,
          Fiscal Year 2024 Annual Report to Congress —{" "}
          <a href="https://www.uscis.gov/sites/default/files/document/legal-docs/ola_signed_fy2024_h1b_petitions.pdf" className="text-blue-700 underline underline-offset-2">
            uscis.gov (PDF)
          </a>
        </li>
        <li>
          USCIS, Extension of Post-Completion Optional Practical Training
          (OPT) and F-1 Status for Eligible Students under the H-1B
          Cap-Gap Regulations —{" "}
          <a href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/extension-of-post-completion-optional-practical-training-opt-and-f-1-status-for-eligible-students" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
        <li>
          DHS, Amending the Premium Processing Timeframe, proposed rule,
          91 FR 82691 (December 15, 2026; comments due February 16, 2027)
          —{" "}
          <a href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe" className="text-blue-700 underline underline-offset-2">
            Federal Register
          </a>
        </li>
        <li>
          DOL, Improving Wage Protections for the Temporary and Permanent
          Employment of Certain Foreign Nationals in the United States,
          final rule, 91 FR 82032 (December 11, 2026; effective
          February 9, 2027) —{" "}
          <a href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals" className="text-blue-700 underline underline-offset-2">
            Federal Register
          </a>
        </li>
        <li>
          USCIS, Filing Locations and Online Filing Options Updates
          (Form I-129 filing-location change, December 1, 2026; prior
          locations accepted if postmarked on or before January 4, 2027)
          —{" "}
          <a href="https://www.uscis.gov/forms/us-citizenship-and-immigration-services-filing-locations-and-online-filing-options-updates" className="text-blue-700 underline underline-offset-2">
            uscis.gov
          </a>
        </li>
      </ul>
      <h3>Methodology and practitioner sources</h3>
      <p>
        The RFE rate is completions with an RFE divided by total completions.
        The approval-after-RFE rate is petitions approved with an RFE divided
        by completions with an RFE. Note that USCIS&apos;s own &ldquo;Approved
        with RFE (%)&rdquo; column divides by all completions instead, so it
        must not be quoted as the approval rate after an RFE. Fiscal year 2017–2024 figures are
        recomputations from the same USCIS workbooks by immigration analysts,
        and small differences of a few dozen petitions exist between workbook
        versions. The approval rate without an RFE (about 98.5%) is arithmetic
        from the workbook counts, not a USCIS-published figure. Monthly and
        quarterly RFE rates, and the counts of denials that followed an RFE,
        are likewise calculated from the workbook rows, not published as
        separate USCIS figures. The evidence
        mapping, the six-step response process, the response-packet structure,
        and the pre-filing checklist are practitioner synthesis from
        immigration attorneys&apos; published guidance, labeled as such in
        the text — they are not USCIS instructions. The 30-day RFE windows
        reported in practice are attorney-reported, with no USCIS-published
        data. The <em>AAUP v. Mullin</em> litigation note is reported by law
        firms and has not been verified on an official source; the case
        primarily challenges adjustment-of-status policies.
      </p>
      <h2 id="related-guides">Related Guides</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <Link href="/blog/h1b-change-of-status" className="font-semibold text-blue-700 hover:underline">
            H-1B Change of Status 2026
          </Link>{" "}
          — how change of status works, and the RFE triggers to avoid.
        </li>
        <li>
          <Link href="/blog/h1b-extension-process-2026-changes" className="font-semibold text-blue-700 hover:underline">
            H-1B Extension Process 2026: Deference Changes
          </Link>{" "}
          — the deference proposal and what it would mean for extension RFEs.
        </li>
        <li>
          <Link href="/blog/uscis-filing-deadline-rule-2026" className="font-semibold text-blue-700 hover:underline">
            USCIS Filing Deadline Rule 2026
          </Link>{" "}
          — the weekend rules for RFE and NOID response deadlines.
        </li>
      </ul>


      <p className="text-sm text-slate-500">
        <em>
          VisaTalentUSA is operated by{" "}
          <a href="https://www.hireskys.com" target="_blank" rel="noopener noreferrer" className="underline">
            HireSkys
          </a>{" "}
          (www.hireskys.com). This guide is general information, not legal
          or tax advice, and has not been reviewed by an attorney. See our{" "}
          <Link href="/editorial-policy" className="underline">editorial policy</Link>{" "}
          for how we source and update guides. Published: December 1, 2026.
          Updated: December 26, 2026.
        </em>
      </p>
    </>
  );
}

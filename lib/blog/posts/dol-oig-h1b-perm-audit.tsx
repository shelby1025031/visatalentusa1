{/*
  DRAFT ONLY — do not push to GitHub, do not edit lib/blog.ts, do not publish.
  Slug: dol-oig-h1b-perm-audit
  Date: 2026-12-05
  Focus keyword: "dol oig h1b audit"
  NOTE: The Semrush gate (volume ≥ 1,000, KD < 50) is user-run and still
  pending — this is a time-sensitive news piece ordered directly by the user.
  Every fact in this draft comes from the research report at
  ~/workspace/research_notes/dol-oig-h1b-perm-audit-2026-20261205-0729/report.md
  (verified fact sheet, Dec 5, 2026). Adjudicated Dec 5, 2026 against
  Gemini's B-grade review: the FR document number, Cloudera dates,
  Aug 13 OIG URL, USCIS fee dates, and the Dec 5 suspension re-check
  were verified first-hand against primary sources (govinfo, the DOJ
  settlement agreement, USCIS guidance, oig.dol.gov, fox.com); Gemini's
  Oct 8 firm list was rejected with evidence. Round 2 (Gemini A-,
  Dec 5, 2026) fixes applied the same day: Fox sourcing moved out of
  "Official government sources" into "Media coverage", second transcript
  source named + linked (VideoFoxNews), interview quotes re-attributed
  to the Fox appearance, USCIS compliance sentence reworded to the I-129
  alert verbatim, FR slug trimmed to the canonical API html_url,
  readingMinutes verified (6,991 rendered words = 28-31 min at 225-250
  wpm, so 30 stands). See the [VERIFY BEFORE
  PUBLISH] list in the comment at the bottom of this file before
  publishing.
*/}
import Link from "next/link";

export default function DolOigH1bPermAuditContent() {
  return (
    <>
      <p className="lead">
        On December 4, 2026, the Labor Department&apos;s Inspector General
        announced a nationwide audit of the H-1B and PERM programs — the
        sharpest escalation yet in a fraud crackdown that has already
        suspended eight major employers from the green-card process and
        produced two multi-million-dollar settlements. The audit asks one
        question: could American workers fairly compete for the PERM jobs
        the Labor Department certified for foreign workers holding H-1B
        visas? This guide explains what the audit actually is, what the
        document behind it says — and does not say — how we got here, what
        it means for employers and H-1B workers, and what to do now. Every
        fact is sourced, and where the government&apos;s own paperwork is
        more cautious than its press release, this guide says so.
      </p>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">
          DOL OIG H-1B and PERM Audit: Key Facts (December 5, 2026)
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-900">
          <li>
            <strong>What it is:</strong> an evaluation opened December 2,
            2026, by the Department of Labor&apos;s Office of Inspector
            General (OIG) of the H-1B and Permanent Labor Certification
            (PERM) programs inside the Employment and Training
            Administration&apos;s Office of Foreign Labor Certification.
            Project No. 06-P26-002-03-321.
          </li>
          <li>
            <strong>The one question it asks:</strong> whether U.S. workers
            have been able to fairly compete for PERM job vacancies the
            Labor Department certified for foreign workers holding H-1B
            visas.
          </li>
          <li>
            <strong>What it is not — yet:</strong> not a finding of fraud,
            not a rule change, and not a suspension. The December 2 memo
            that opened it names no employer, alleges no fraud, and sets no
            deadline. The December 4 press release calls the same work an
            &quot;aggressive Foreign Labor Visa Fraud Audit.&quot; Both
            documents are real; they are not the same document.
          </li>
          <li>
            <strong>Who runs it:</strong> Inspector General Anthony P.
            D&apos;Esposito, working with the White House Task Force to
            Eliminate Fraud. OIG is running auditors and investigators at
            the same time.
          </li>
          <li>
            <strong>What already happened:</strong> eight employers —
            Microsoft, Adobe, Cognizant, Infosys, Tata Consultancy
            Services, Wipro, HCL, and Capgemini — were suspended from PERM
            on October 8, 2026. Cloudera&apos;s settlement was finalized
            October 13 and announced October 16: a two-year PERM bar, a
            $1.4 million back-pay fund, and $600,000 in civil penalties.
            Instacart settled October 20 for $5 million. None of those
            actions is the audit itself.
          </li>
          <li>
            <strong>What changes for you today:</strong> nothing in the
            rules. But if you sponsor PERM cases, your recruitment file is
            now the most important document you own — the law already
            requires you to keep it for five years.
          </li>
        </ul>
        <p className="mt-3 text-sm italic text-blue-900">
          This guide is general information, not legal advice. PERM and
          H-1B compliance turns on the facts of each case; employers and
          workers with cases affected by the suspensions or the audit
          should consult an immigration attorney.
        </p>
      </div>

      <h2 id="what-happened">What Happened on December 2 and December 4</h2>
      <p>
        The audit began quietly, on paper. On December 2, 2026, Sean
        Gilkerson, the Acting Assistant Inspector General for Audit, sent a
        one-page engagement memorandum to Marek Laco, the Acting Assistant
        Secretary for Employment and Training. It said the Office of
        Inspector General was initiating an evaluation of the H-1B and
        Permanent Labor Certification programs within the Employment and
        Training Administration&apos;s Office of Foreign Labor Certification,
        and it stated the evaluation&apos;s focus in a single sentence:{" "}
        <em>
          whether U.S. workers have been able to fairly compete for PERM job
          vacancies DOL certified for foreign workers holding H-1B visas.
        </em>{" "}
        The memo&apos;s next step was procedural, not dramatic: OIG would
        contact the audit liaison to schedule an entrance conference to
        discuss the audit&apos;s objective, scope, and methodology, and
        begin work immediately after the meeting. The memo is listed on the
        OIG website as{" "}
        <a
          href="https://www.oig.dol.gov/public/oaprojects/H1-B%20PERM%20Engagement%20Memorandum%20120226.pdf"
          className="text-blue-700 underline underline-offset-2"
        >
          Evaluation of the Employment and Training Administration&apos;s
          H-1B and Permanent Labor Certification Programs, Project No.
          06-P26-002-03-321
        </a>
        .
      </p>
      <p>
        Two days later, the same work was announced very differently. On
        December 4, 2026, the OIG issued a press release titled{" "}
        <a
          href="https://www.oig.dol.gov/public/Press%20Releases/OIG-Press-Release-120426.htm"
          className="text-blue-700 underline underline-offset-2"
        >
          &quot;DOL OIG Launches Aggressive Foreign Labor Visa Fraud
          Audit—Targeting H-1B and PERM Applications&quot;
        </a>
        , and Inspector General Anthony P. D&apos;Esposito appeared on Fox
        News&apos; <em>The Ingraham Angle</em> the same evening to describe
        it. The press release&apos;s language was unsparing:
      </p>
      <blockquote>
        <p>
          &quot;For far too long, hardworking, skilled Americans have been
          put last and cheated out of American job opportunities. This audit
          will expose every corner of the H-1B and PERM process where foreign
          labor has been given an unfair advantage. We will find out who is
          applying, who is receiving these visas, and who is gaming the
          system. Those responsible will face justice. The days of
          rubber-stamping certifications that displace U.S. workers are
          over,&quot; said Anthony P. D&apos;Esposito, Inspector General,
          U.S. Department of Labor.
        </p>
      </blockquote>
      <p>
        D&apos;Esposito also tied the audit to the administration&apos;s
        wider enforcement structure: &quot;Just as President Donald Trump
        and Vice President JD Vance have established a whole-of-government
        approach to cracking down on fraud with the White House Task Force
        to Eliminate Fraud, the DOL OIG is adopting a whole-of-agency
        approach—utilizing both our investigators and auditors to uncover
        the fraud and hold criminals accountable.&quot;
      </p>
      <p>
        The two documents describe the same audit very differently — the
        memorandum is a program evaluation, the press release a fraud
        announcement — and the difference matters for anyone trying to
        understand what happens next. The next section reads both side by
        side.
      </p>

      <h2 id="memo-vs-release">The Memo vs. the Press Release: Read Both</h2>
      <p>
        This is the fact-check that most coverage of the audit has skipped,
        so it is worth stating precisely. The December 2 engagement
        memorandum — the formal document that opened the audit — makes no
        fraud allegation at all. It names no employer. It mentions neither
        fraud nor investigations. It sets no deadline. Its question is
        narrow: whether U.S. workers could fairly compete for PERM jobs the
        department certified for H-1B holders.
      </p>
      <p>
        That does not mean the press release is wrong. The OIG is genuinely
        running a fraud investigation alongside the audit — it has been
        since July 2026, and the December 4 release says so: &quot;The DOL
        OIG launched a historic investigation into H-1B and PERM visa fraud
        in July 2026. This audit will fuel ongoing investigations and
        deliver results for American workers.&quot; Investigators and
        auditors are different tools. Investigators build cases — subpoenas,
        search warrants, referrals for prosecution. Auditors test how a
        program works and write public reports with recommendations. The OIG
        is using both at once, and the press release collapses both tracks
        into one announcement. If you read only the press release, you will
        think a fraud verdict is coming. If you read only the memo, you will
        think a management review is coming. The honest answer is that both
        tracks are running, and only the investigation track can produce
        charges against a company.
      </p>
      <p>
        The same caution applies to the most striking claim of the December
        4 television appearance. On Fox News&apos;s{" "}
        <em>The Ingraham Angle</em> on December 4, D&apos;Esposito
        described a July 2026 door-to-door visit — made with independent
        journalist Sarah Gonzalez — to a building in Irving, Texas, of about
        36 offices that he said accounted for 498 approved H-1B
        applications, and called the filings &quot;completely
        fraudulent.&quot; That is the
        Inspector General&apos;s characterization on television. The OIG&apos;s own written record
        of the Dallas field checks, a press release dated August 13, 2026,
        says something more careful: at one multi-story building housing
        businesses &quot;linked to more than 500 approved H-1B
        applications,&quot; door-to-door inquiries found many offices
        showing &quot;clear signs of inactivity: doors locked, lights off,
        and little to no evidence of active business operations.&quot; The
        August release named no company, called no filing fraudulent, and
        announced no charges. Two points follow. First, the two numbers —
        498 on television, more than 500 in the written release — are
        different statements from different dates, and neither says whether
        it counts petitions, beneficiaries, or Labor Condition Applications,
        or over what years. They should not be merged into a single figure.
        Second, an empty office is evidence that an address should be
        checked, not proof of fraud: a locked door can mean a sham employer,
        or it can mean a lawful staffing model, a hybrid workforce, or a
        visit at the wrong hour. Only an investigation can tell which.
      </p>

      <div className="rounded-lg border border-slate-300 bg-slate-50 p-5">
        <p className="font-semibold text-slate-900">
          Audit vs. investigation vs. suspension vs. debarment
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-800">
          <li>
            <strong>Audit / evaluation:</strong> OIG auditors test how a
            program works and publish a report with recommendations. No one
            is charged; no application is denied. The December 2, 2026
            evaluation is an audit.
          </li>
          <li>
            <strong>Investigation:</strong> OIG investigators (a separate
            arm) pursue suspected wrongdoing — subpoenas, search warrants,
            criminal referrals. The July 8, 2026 H-1B/PERM probe and the
            October 2026 J-1 university probe are investigations.
          </li>
          <li>
            <strong>Suspension (of PERM processing):</strong> a temporary
            hold on processing — and, as announced October 8, accepting —
            PERM applications involving a named employer, typically under 20
            CFR 656.31(b), initially up to 180 days, extendable while an
            investigation runs. Not a finding of fraud; not a denial.
          </li>
          <li>
            <strong>Debarment:</strong> a formal exclusion from the PERM
            program for up to 3 years (20 CFR 656.31(f)), or — as with
            Cloudera — a negotiated agreement not to file PERM applications
            for a set period (2 years). A suspension can lead to a
            debarment; it does not automatically.
          </li>
        </ul>
      </div>

      <h2 id="what-audit-examines">What the Audit Will Actually Examine</h2>
      <p>
        Start with how PERM works, because the audit&apos;s question only
        makes sense inside that process. PERM — Program Electronic Review
        Management — is the labor certification an employer must usually
        clear before sponsoring a foreign worker for an employment-based
        green card in the EB-2 and EB-3 categories. Before filing, the
        employer must test the U.S. labor market: obtain a prevailing wage
        determination, place a job order with the state workforce agency,
        run newspaper and other advertisements, and conduct additional
        recruitment steps for professional occupations. Only if no able,
        willing, qualified, and available U.S. worker applies — or if every
        U.S. applicant is rejected for a lawful, job-related reason — may
        the employer file the Application for Permanent Employment
        Certification, Form ETA-9089, and certify that the recruitment
        happened. The Department of Labor generally relies on the
        employer&apos;s attestations; it does not see the recruitment file
        unless it audits the case or investigates the employer.
      </p>
      <p>
        That attestation model is exactly what the audit is testing. The
        evaluation asks whether U.S. workers could fairly compete for PERM
        vacancies the department certified for foreign workers holding H-1B
        visas. In practice, that means the auditors will be looking at how
        the Office of Foreign Labor Certification runs the program: how it
        selects cases for audit, how it checks recruitment, and whether the
        jobs certified for H-1B holders were ever realistically open to
        U.S. applicants. The memo does not say whether auditors will sample
        individual employer recruitment files — that is the first thing to
        watch when the entrance conference scope becomes public — but any
        serious test of the question has to look at recruitment records,
        because the recruitment file is where fair competition either
        happened or did not.
      </p>
      <p>
        Two features of the program make the audit consequential even
        before it reports. First, the recruitment file is the
        employer&apos;s problem to keep: under{" "}
        <a
          href="https://www.ecfr.gov/current/title-20/section-656.10#p-656.10(f)"
          className="text-blue-700 underline underline-offset-2"
        >
          20 CFR 656.10(f)
        </a>
        , an employer must retain the PERM application and all supporting
        documentation for five years from the filing date. A file that was
        thin when the case was filed cannot be rebuilt after an audit letter
        arrives. Second, the OIG publishes its final reports, along with
        the agency&apos;s response to its recommendations. Whatever the
        auditors find — including any numbers on how often U.S. applicants
        were turned away — will become public, and both sides of the
        H-1B debate will use it.
      </p>
      <p>
        One more scope note: this is the second PERM-related OIG project
        opened in 2026. On July 14, 2026, the OIG announced a separate
        audit of the Employment and Training Administration&apos;s Permanent
        Labor Certification Program. The December 2 evaluation is broader —
        it covers H-1B and PERM together — and it is the one the December 4
        announcement refers to. Do not confuse the two.
      </p>

      <h2 id="timeline">Timeline: How We Got Here</h2>
      <p>
        The December audit did not come out of nowhere. It is the latest
        step in an enforcement campaign that has run since the summer of
        2026, and each step raised the stakes for the next. The timeline
        below is the whole story in one place.
      </p>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Event</th>
            <th>Why it matters</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Apr 28, 2026</td>
            <td>
              The Justice Department sues Cloudera (OCAHO Case No.
              2026B00044), alleging discrimination against U.S. workers in
              PERM recruitment for seven positions.
            </td>
            <td>The case that becomes the template for the crackdown.</td>
          </tr>
          <tr>
            <td>May 12, 2026</td>
            <td>
              DOL&apos;s Employment and Training Administration suspends
              processing of all Cloudera PERM applications for 180 days,
              with a possible extension pending the Justice Department
              investigation.
            </td>
            <td>
              The first PERM suspension. It follows evidence that Cloudera
              engineered a recruitment process that kept qualified American
              workers from applying.
            </td>
          </tr>
          <tr>
            <td>July 8, 2026</td>
            <td>
              OIG announces a nationwide investigation into alleged H-1B
              and PERM fraud and human trafficking, alongside the White
              House Task Force to Eliminate Fraud. The release describes
              wage-kickback schemes and workers exploited through coercive
              arrangements.
            </td>
            <td>
              The investigation track opens. This is the probe the December
              audit is now set to &quot;fuel.&quot;
            </td>
          </tr>
          <tr>
            <td>July 14, 2026</td>
            <td>
              OIG lists a separate &quot;Audit of the Employment and
              Training Administration&apos;s Permanent Labor Certification
              Program&quot; on its projects page.
            </td>
            <td>
              A different project from the December 2 evaluation — do not
              conflate the two.
            </td>
          </tr>
          <tr>
            <td>July / Aug 2026</td>
            <td>
              Door-to-door checks at a Dallas-area building: the OIG&apos;s
              August 13 release says Dallas, &quot;this week&quot;
              (August), more than 500 approved H-1B applications; the
              Inspector General said on Fox News on December 4 that the
              visit was in Irving, in July, with about 36 offices
              accounting for 498 applications.
            </td>
            <td>
              The first public field evidence. No company named, no fraud
              declared, no charges announced. The two versions differ — see
              the memo-vs.-release section above.
            </td>
          </tr>
          <tr>
            <td>Sept 8, 2026</td>
            <td>
              Inspector General D&apos;Esposito announces on X that
              Cognizant&apos;s PERM filings are suspended, then
              Cloudera&apos;s. A separate post reportedly said H-1B
              processing for both was also suspended — no written DOL or
              OIG release confirms that part.
            </td>
            <td>
              First employer-specific suspensions. No allegations, counts,
              or durations disclosed.
            </td>
          </tr>
          <tr>
            <td>Sept 18, 2026</td>
            <td>
              OIG release: investigators have issued dozens of subpoenas
              and executed search warrants, and the department &quot;has
              suspended visa applications from Cognizant and Cloudera
              pending this criminal investigation.&quot; The same day,
              President Trump signs a separate executive order on H-1B
              program integrity.
            </td>
            <td>
              The strongest official wording on Cognizant and Cloudera —
              and still no written notice of an H-1B processing suspension.
            </td>
          </tr>
          <tr>
            <td>Oct 8, 2026</td>
            <td>
              White House press conference: DOL suspends eight employers
              from PERM — Microsoft, Adobe, Cognizant, Infosys, Tata
              Consultancy Services, Wipro, HCL, Capgemini. A J-1
              investigation opens at nine universities.
            </td>
            <td>
              The biggest single action so far. No end date; no sustained
              findings of wrongdoing identified.
            </td>
          </tr>
          <tr>
            <td>Oct 16, 2026</td>
            <td>
              DOJ and DOL announce the <strong>Cloudera</strong>{" "}
              settlement (agreement finalized October 13): two-year PERM
              bar, $1.4 million back-pay fund, $600,000 civil penalties.
            </td>
            <td>
              The first settlement shows what a suspension can turn into —
              and what conduct the government is targeting.
            </td>
          </tr>
          <tr>
            <td>Oct 20, 2026</td>
            <td>
              DOJ and the EEOC settle with <strong>Instacart</strong> for
              $5 million over PERM recruitment that allegedly shut out U.S.
              workers.
            </td>
            <td>
              Enforcement reaches beyond tech outsourcers — and beyond DOL
              alone. Instacart was never suspended from PERM.
            </td>
          </tr>
          <tr>
            <td>Nov 17, 2026</td>
            <td>
              DOL publishes the <strong>PERM overhaul proposal</strong>{" "}
              (91 FR 73916). Comments due January 19, 2027.
            </td>
            <td>
              The rulemaking track. A proposal only — the current PERM
              rules still apply.
            </td>
          </tr>
          <tr>
            <td>Dec 2, 2026</td>
            <td>
              OIG opens the <strong>H-1B and PERM evaluation</strong>{" "}
              (Project No. 06-P26-002-03-321).
            </td>
            <td>The audit track opens — the subject of this guide.</td>
          </tr>
          <tr>
            <td>Dec 4, 2026</td>
            <td>
              OIG press release and Fox News appearance announce the
              &quot;aggressive Foreign Labor Visa Fraud Audit.&quot;
            </td>
            <td>The audit becomes public, in the strongest possible terms.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="eight-firms">The Eight Suspended Employers — and Why Some Reports Say Ten</h2>
      <p>
        The October 8 suspensions are the most important context for the
        audit, because they show what the government does when it believes
        an employer&apos;s PERM recruitment failed American workers. At a
        White House press conference on anti-fraud initiatives, Vice
        President JD Vance, joined by Attorney General Todd Blanche and
        Labor Secretary Keith Sonderling — with Inspector General
        D&apos;Esposito also present — announced that DOL would suspend
        PERM for eight employers. Secretary Sonderling&apos;s words, as
        reported: &quot;We will not accept any new or process any pending
        permanent labor certification applications involving these
        companies.&quot;
      </p>
      <table>
        <thead>
          <tr>
            <th>Employer</th>
            <th>What was said about them on October 8</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link
                href="/sponsors/microsoft"
                className="font-semibold text-blue-700 hover:underline"
              >
                Microsoft
              </Link>
            </td>
            <td>
              Suspended &quot;due to multiple active federal
              investigations,&quot; as reported by CNBC. Vice President
              Vance said Microsoft laid off 6,000 American workers last
              year while obtaining about 6,300 H-1B visas (CNBC: 6,258
              approvals) and about 3,000 green cards (CNBC: 3,157 PERM
              cases) — figures stated by officials, not independently
              verified.
            </td>
          </tr>
          <tr>
            <td>
              <Link
                href="/sponsors/adobe"
                className="font-semibold text-blue-700 hover:underline"
              >
                Adobe
              </Link>
            </td>
            <td>
              Suspended &quot;due to multiple active federal
              investigations,&quot; as reported by CNBC — the same stated
              reason as Microsoft.
            </td>
          </tr>
          <tr>
            <td>
              <Link
                href="/sponsors/cognizant"
                className="font-semibold text-blue-700 hover:underline"
              >
                Cognizant
              </Link>
            </td>
            <td>
              Already suspended from PERM since the Inspector General&apos;s
              September 8 announcement on X. Not tied in the October 8
              announcement to a specific investigation.
            </td>
          </tr>
          <tr>
            <td>
              <Link
                href="/sponsors/infosys"
                className="font-semibold text-blue-700 hover:underline"
              >
                Infosys
              </Link>
            </td>
            <td>
              Not tied in the October 8 announcement to a specific
              investigation.
            </td>
          </tr>
          <tr>
            <td>
              <Link
                href="/sponsors/tata-consultancy-services-tcs"
                className="font-semibold text-blue-700 hover:underline"
              >
                Tata Consultancy Services
              </Link>
            </td>
            <td>
              Not tied in the October 8 announcement to a specific
              investigation.
            </td>
          </tr>
          <tr>
            <td>
              <Link
                href="/sponsors/wipro"
                className="font-semibold text-blue-700 hover:underline"
              >
                Wipro
              </Link>
            </td>
            <td>
              Not tied in the October 8 announcement to a specific
              investigation.
            </td>
          </tr>
          <tr>
            <td>
              <Link
                href="/sponsors/hcl-technologies"
                className="font-semibold text-blue-700 hover:underline"
              >
                HCL Technologies
              </Link>
            </td>
            <td>
              Not tied in the October 8 announcement to a specific
              investigation.
            </td>
          </tr>
          <tr>
            <td>
              <Link
                href="/sponsors/capgemini"
                className="font-semibold text-blue-700 hover:underline"
              >
                Capgemini
              </Link>
            </td>
            <td>
              Not tied in the October 8 announcement to a specific
              investigation.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Three things about the suspensions deserve emphasis, because they
        are widely misreported. First, the number is eight, not ten — see
        the box below. Second, the announcement identified no sustained
        findings of legal wrongdoing by any of the eight. As the law firm
        Willkie noted, the announcement &quot;did not allege that [any of
        the eight] violated any PERM regulation&quot; and instead focused
        on filing volume, branding it &quot;foreign labor favoritism.&quot;
        Only Microsoft and Adobe were cited for multiple active federal
        investigations; the other six appear to have been selected on the
        volume of their PERM filings. Vance&apos;s figures for the group —
        that since 2009 the eight &quot;requested nearly 3 million foreign
        workers&quot; and received &quot;over 230,000 H-1B visa
        approvals and over 100,000 permanent labor certifications&quot; —
        are officials&apos; claims, not independently verified numbers.
        Third, there is no end date. Vance said the suspensions would last
        &quot;as long as it needs to&quot; and could be extended, possibly to
        more companies.
      </p>

      <div className="rounded-lg border border-amber-300 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">
          Why some reports say &quot;ten companies&quot; — and why that is
          wrong
        </p>
        <p className="mt-2 text-sm text-amber-900">
          One widely forwarded law-firm alert is internally inconsistent:
          its title says &quot;nine major employers,&quot; its body says
          &quot;PERM processing suspensions and/or fines for ten
          companies: Microsoft, Adobe, Cloudera, Instacart, Cognizant,
          Infosys, Tata, Wipro, HCL, and Capgemini,&quot; and its own next
          section says &quot;PERM Suspensions Affect Eight Major
          Employers.&quot; The ten is the eight plus{" "}
          <strong>Cloudera</strong> — already suspended in May, and
          whose settlement was finalized October 13 and announced
          October 16, not among the October 8 eight — plus{" "}
          <strong>Instacart</strong>, which settled on
          October 20 and was never suspended from PERM at all. Correct
          statement: <strong>eight employers were suspended on October
          8</strong>.
        </p>
      </div>

      <h2 id="what-suspension-means">What a PERM Suspension Actually Means</h2>
      <p>
        A suspension sounds like a punishment. In the regulation it is a
        hold — and the distinction matters for every worker and employer
        caught in one. What follows is grounded in the regulation itself
        and in law-firm analysis of it, not in a DOL statement, because DOL
        has published no written notice explaining the October 8 action.
      </p>
      <p>
        Pending PERM applications involving a named employer are put on
        hold — reported as &quot;Hold&quot; status in DOL&apos;s FLAG
        system — and no new PERM applications from that employer are
        accepted. The suspension is <strong>not a denial</strong> of any
        application and <strong>not a finding of fraud</strong>. If no fraud
        is found, DOL must decide each application on its merits; if fraud
        is found, DOL may deny applications and debar the employer for up
        to 3 years under 20 CFR 656.31(f). It does{" "}
        <strong>not</strong> automatically revoke an already-approved PERM,
        an approved I-140, or anyone&apos;s H-1B status. And nothing in
        the October 8 announcement suspended H-1B petition filings — the
        action was about PERM.
      </p>
      <p>
        The provision law firms identify as the likely legal basis is{" "}
        <a
          href="https://www.law.cornell.edu/cfr/text/20/656.31"
          className="text-blue-700 underline underline-offset-2"
        >
          20 CFR 656.31(b)
        </a>
        . It provides that if DOL learns an employer, attorney, or agent is
        involved in possible fraud or willful misrepresentation in
        connection with PERM, DOL refers the matter to the Justice
        Department, Homeland Security, or another agency and sends a copy
        to the OIG; and in those cases — or if DOL learns the employer is
        under investigation by the Justice Department, Homeland Security, or
        another agency for possible fraud or willful misrepresentation
        regarding PERM — DOL &quot;may suspend processing of any permanent
        labor certification application involving such employer, attorney,
        or agent until completion of any investigation and/or judicial
        proceedings.&quot; Written notice to the employer is required
        unless the investigating agency requests otherwise in writing. The
        initial suspension runs up to 180 days, after which the National
        Certifying Officer may resume some or all applications or extend
        the suspension until the investigation or judicial proceedings
        conclude.
      </p>
      <p>
        Two caveats. First, <strong>DOL has not cited 656.31(b) — or any
        authority — in writing for the October 8 action.</strong> As of
        December 5, 2026, DOL had posted no news release, OFLC announcement,
        or Federal Register notice about October 8, so the scope of the
        action rests on press-conference statements as reported. Second,
        656.31(b) on its face covers suspending <em>processing</em>, not
        expressly refusing to accept new filings — the &quot;will not accept
        new&quot; element is a reported statement, not a regulatory
        mechanism.
      </p>
      <p>
        The practical risks law firms flag — again, not DOL — are real.
        A certified PERM expires if no I-140 is filed within 180 calendar
        days of approval under{" "}
        <a
          href="https://www.law.cornell.edu/cfr/text/20/656.30"
          className="text-blue-700 underline underline-offset-2"
        >
          20 CFR 656.30(b)(1)
        </a>
        , and that clock reportedly keeps running during a suspension. A
        frozen PERM can also block H-1B extensions beyond six years and
        spousal work authorization that depend on a pending or approved
        PERM. No end date or reinstatement process for the October 8
        suspensions had been published as of December 5, 2026.
      </p>

      <h2 id="cloudera">The Cloudera Case, in Detail</h2>
      <p>
        The audit&apos;s question — could U.S. workers fairly compete? — is
        abstract until you see what the government has already alleged and
        settled about how recruitment was run. The Cloudera case is the
        clearest picture available of the conduct the audit will be looking
        for.
      </p>
      <p>
        On May 12, 2026, the Labor Department&apos;s Employment and Training
        Administration suspended processing of all permanent labor
        certification applications filed by, or on behalf of, Cloudera for
        180 days, with a possible extension pending a Justice Department
        investigation. It followed evidence obtained by the Justice
        Department&apos;s Civil Rights Division alleging that Cloudera
        engineered a non-functional recruitment process that prevented
        qualified American workers from applying for high-paying technology
        positions while certifying to the Employment and Training
        Administration that no qualified U.S. workers were available. The
        Justice Department had filed suit on April 28, 2026, with the
        Office of the Chief Administrative Hearing Officer (OCAHO Case No.
        2026B00044).
      </p>
      <p>
        What Cloudera was accused of, per the Justice Department&apos;s
        complaint and the settlement agreement, was mundane — and that is
        the point. The PERM positions were <strong>not posted on
        Cloudera&apos;s public careers website</strong>, and applicants
        were directed to a <strong>recruitment email address that could
        not receive messages from external accounts</strong> — effectively
        preventing U.S. workers from applying. The complaint alleged this
        pattern for <strong>seven PERM positions</strong>, from at least
        March 31, 2024 through at least January 28, 2025. (The Justice
        Department&apos;s October 16 release itself does not spell out the
        email detail; the detail comes from the settlement agreement itself,
        which records that the email account &quot;could not receive
        e-mails from external accounts.&quot;)
      </p>
      <p>
        On October 16, 2026, the Justice and Labor Departments announced a
        settlement finalized October 13:{" "}
        <a
          href="https://www.justice.gov/opa/pr/us-departments-justice-and-labor-secure-settlement-cloudera-enforce-two-year-perm-debarment"
          className="text-blue-700 underline underline-offset-2"
        >
          Cloudera will be barred from participating in the PERM program
          for two years
        </a>
        ; a $1.4 million back-pay fund for qualified U.S. workers who tried
        to apply but were not fairly considered; $600,000 in civil
        penalties; enhanced monitoring, revised PERM compliance procedures,
        and reporting requirements. It resolves a lawsuit the Justice
        Department filed in April 2026 alleging that Cloudera violated the
        Immigration and Nationality Act by discriminating against U.S.
        workers when recruiting and hiring for seven positions under the
        PERM process. It was the 14th settlement since the Justice
        Department re-launched its Protecting U.S. Workers Initiative in
        2025. The agreement itself requires Cloudera to withdraw the
        affected PERM applications, and runs for a three-year term with
        monitoring and reporting.
      </p>
      <p>
        Two things about the settlement matter for how to read it. First,
        Cloudera denied discriminatory intent and said the email
        restriction was inadvertent — this was a <strong>settlement of
        allegations, not an admission and not a court finding</strong>.
        Second, the two-year bar was a <strong>negotiated settlement
        term</strong>, not a debarment imposed through DOL&apos;s formal
        debarment process under 20 CFR 656.31(f), which allows up to three
        years. Saying Cloudera &quot;agreed to stay out of PERM for two
        years under a settlement&quot; is the accurate version.
      </p>

      <h2 id="instacart">Instacart: the Mailbox Instead of the Apply Button</h2>
      <p>
        On October 20, 2026, the Justice Department&apos;s Civil Rights
        Division and the Equal Employment Opportunity Commission announced a{" "}
        <a
          href="https://www.eeoc.gov/newsroom/civil-rights-division-and-equal-employment-opportunity-commission-secure-5000000-joint"
          className="text-blue-700 underline underline-offset-2"
        >
          $5 million joint settlement with Maplebear Inc., doing business
          as Instacart
        </a>
        : a fund of up to $4 million for applicants and deterred applicants
        affected between December 2023 and February 2026, plus $1 million
        in civil penalties. The allegation: Instacart required U.S. workers
        to <strong>physically mail applications</strong> for PERM positions
        while ordinarily accepting electronic applications — so many U.S.
        applicants were not considered in time. Instacart must now post
        PERM positions on its public careers website and accept electronic
        applications.
      </p>
      <p>
        Two details matter. First, the mechanism was trivially small — a
        different application channel for PERM jobs than for ordinary jobs
        — and it was enough for a $5 million settlement. Second, the case
        was brought by the Justice Department and the EEOC, not by DOL:
        the enforcement net now spans agencies, which is what
        &quot;whole-of-government&quot; means in practice. And the
        contrast with Cloudera matters too: <strong>Instacart was never
        suspended from PERM and was never debarred.</strong> That is one
        reason the &quot;ten companies&quot; count in the October 8
        reporting is wrong.
      </p>
      <p>
        Both settlements turn on the same fact pattern the audit is built
        to test: a PERM job that a U.S. worker could not realistically
        apply for. The lesson for employers is not that PERM is now
        dangerous in general — it is that the specific, mundane mechanics
        of recruitment (where the job is posted, whether the application
        channel works, whether résumés are actually reviewed) are now the
        most heavily scrutinized part of the process.
      </p>

      <h2 id="what-it-does-not-do">What the Audit Does NOT Do</h2>
      <p>
        A week of alarming headlines has produced several claims that are
        simply wrong. State them plainly, because they are the questions
        readers are actually asking:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>No rule has changed.</strong> No H-1B or PERM regulation
          was amended on December 2 or December 4, 2026. The PERM overhaul
          is a separate proposal (91 FR 73916, November 17, 2026) with
          comments due January 19, 2027 — it is not in effect, and the
          audit does not make it effective.
        </li>
        <li>
          <strong>No findings exist yet.</strong> The December 2 document
          opens an evaluation. OIG final reports are posted publicly with
          the agency&apos;s response, but no report date has been
          announced, and nothing has been found yet.
        </li>
        <li>
          <strong>No company was named in the audit.</strong> The eight
          October 8 firms were named in a separate action. The audit
          documents name no employer.
        </li>
        <li>
          <strong>No visa was cancelled and no petition revoked.</strong>{" "}
          An audit does not cancel status, revoke an approved petition, or
          pause PERM for employers that were not named on October 8.
        </li>
        <li>
          <strong>No deadline was set.</strong> The engagement memorandum
          sets no completion date. Anyone giving you a date for the
          audit&apos;s findings is guessing.
        </li>
        <li>
          <strong>An audit is not a raid.</strong> Auditors test how a
          program works. The subpoenas and search warrants the Inspector
          General has described belong to the investigation track, which is
          separate — and which has been running since July.
        </li>
      </ul>

      <h2 id="what-it-means-workers">What It Means for H-1B Workers</h2>
      <p>
        <strong>Nothing in the December 4 announcement changes your
        status, processing, or timelines today.</strong> The audit is an
        evaluation of the program, not an action against individual
        workers; it announces no visa revocations, no status changes, and
        no processing pause for anyone other than the employers already
        suspended in May, September, and October.
      </p>
      <p>
        For workers at the eight October 8 employers, the practical effect
        — per law-firm analysis, not DOL — is a frozen green-card step:
        pending PERMs on hold, no new PERMs, with knock-on risk to I-140
        timing and H-1B extensions beyond six years — while H-1B status
        itself is not cancelled by a PERM suspension. Workers at Cognizant
        and Cloudera face the same uncertainty, compounded by the
        unclarified scope of the September 8 and September 18
        &quot;visa applications&quot; suspension. No official source tells
        workers what to do now beyond the OIG hotline for reporting fraud
        or exploitation.
      </p>
      <p>
        Three checks are worth your time, and none of them requires
        confronting anyone:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Check your LCA&apos;s worksite.</strong> Your Labor
          Condition Application lists a place of employment. It should
          match where you actually work. The Dallas field checks were
          about addresses on approved petitions. If your team moved
          offices or you went remote, ask your employer, in writing,
          whether the LCA covers your current worksite.
        </li>
        <li>
          <strong>Keep your own pay records.</strong> Pay stubs, offer
          letters, and any wage notices are your evidence if a compliance
          question ever touches your case.
        </li>
        <li>
          <strong>If your PERM is with one of the eight suspended firms,
          get advice — don&apos;t guess.</strong> A suspended PERM means
          the green-card path through that employer is paused with no
          announced end date. Alternatives exist for some workers — a
          different sponsor, a different category — but which, if any, fit
          your case is a question for an immigration attorney, not a
          headline. And watch the 180-day clock: a certified PERM expires
          if no I-140 is filed within 180 calendar days of approval, and
          law firms report that the clock keeps running during a
          suspension.
        </li>
      </ul>

      <h2 id="what-it-means-employers">What It Means for Employers and PERM Sponsors</h2>
      <p>
        The audit itself announces no new obligation, no filing freeze,
        and no penalty. Employers not named in any suspension are
        unaffected by the suspensions; PERM continues for all other
        employers. For the eight October 8 employers, new PERM filings are
        not being accepted and pending ones are not being processed, per
        the press-conference statements. For Cognizant and Cloudera, the
        September 18 OIG wording is that &quot;visa applications&quot; were
        suspended pending a criminal investigation.
      </p>
      <p>
        The only official instruction in the OIG releases is to report
        suspected wrongdoing to the{" "}
        <a
          href="https://oig.dol.gov/hotlinecontact.htm"
          className="text-blue-700 underline underline-offset-2"
        >
          OIG Hotline
        </a>{" "}
        at (800) 347-3756. The
        practical steps below are <strong>law-firm guidance, not OIG
        instructions</strong> — they are what immigration counsel is
        telling sponsors to check, because the audit&apos;s likely focus is
        recruitment files, which employers must retain for five years under
        20 CFR 656.10(f):
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Check your five-year files.</strong> Pull a sample of
          recent PERM filings and confirm the file exists, is complete,
          and can be produced — the application, the recruitment report,
          and the advertisement evidence. A missing recruitment report or
          a lost advertisement tear sheet is a finding waiting to happen.
        </li>
        <li>
          <strong>Audit your own recruitment mechanics.</strong> For every
          PERM job: was it on your public careers site? Did the
          application channel actually work — did external emails arrive,
          did the apply button function? Were U.S. résumés reviewed, and
          are the lawful, job-related reasons for each rejection written
          down? Cloudera and Instacart both turned on mechanics this
          basic.
        </li>
        <li>
          <strong>Test the job the way an applicant would.</strong> Open
          your careers page, find the PERM posting, and try to apply. If
          a U.S. worker cannot complete the process, neither can your
          recruitment defense.
        </li>
        <li>
          <strong>Keep H-1B worksites accurate.</strong> Confirm that every
          H-1B worker&apos;s Labor Condition Application lists the place
          of employment where they actually work, and that the public
          access file matches. A worksite change without an amended or new
          LCA is the oldest compliance failure in the program.
        </li>
        <li>
          <strong>Do not panic-file or panic-stop.</strong> Filing a flood
          of PERM cases before an imagined deadline, or freezing all PERM
          filings out of fear, both create problems. Decisions about
          individual cases belong with your immigration counsel.
        </li>
      </ul>
      <p>
        One more thing to watch, separately from the audit: the November
        17 PERM overhaul proposal would rewrite recruitment if finalized.
        Comments close January 19, 2027. Our full guide is{" "}
        <Link
          href="/blog/perm-overhaul-2026"
          className="font-semibold text-blue-700 hover:underline"
        >
          PERM Overhaul 2026: DOL&apos;s Proposed Rule Explained
        </Link>
        .
      </p>

      <h2 id="still-unknown">What We Still Don&apos;t Know</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>No company list for the audit.</strong> The audit
          documents name no employer. Whether auditors will sample
          individual employer recruitment files is unknown until the
          entrance conference scope becomes public.
        </li>
        <li>
          <strong>No timeline or report date.</strong> The December 2 memo
          sets no deadline, and no findings exist yet.
        </li>
        <li>
          <strong>No sample size or methodology.</strong> Nothing has been
          published about how many cases, which employers, or which years
          the auditors will examine.
        </li>
        <li>
          <strong>Whether any individual H-1B worker&apos;s petition will
          be re-examined.</strong> The audit evaluates the program; the
          investigation track is what examines companies and cases.
        </li>
        <li>
          <strong>Whether H-1B processing was ever suspended for Cognizant
          or Cloudera.</strong> Only an Inspector General post on X
          reportedly said so. No written DOL or OIG release confirms it.
        </li>
        <li>
          <strong>Whether the October 8 suspensions will be extended past
          180 days or lifted.</strong> The initial period would run to
          about early April 2027 if 20 CFR 656.31(b) applies from October
          8. No end date or reinstatement process had been published as of
          December 5, 2026.
        </li>
        <li>
          <strong>Whether more employers will be added.</strong> The
          Inspector General and the Vice President have signalled more
          could follow — that is a signal, not a fact. Any new suspension
          will presumably be announced publicly, and without advance
          warning.
        </li>
      </ul>

      <h2 id="related-separate">Related, but Separate: the $100,000 Fee and the PERM Proposal</h2>
      <p>
        Two other stories are easy to confuse with the audit. They are not
        part of it — but readers will ask, so here is the short version.
      </p>
      <p>
        <strong>The $100,000 H-1B fee is blocked and not being
        collected.</strong> Presidential Proclamation 10973 (September 19,
        2025) required a $100,000 payment for certain new H-1B petitions,
        and it was extended on September 18, 2026 through September 21,
        2027. But USCIS is not currently collecting it: a Massachusetts
        federal court vacated the implementing policy on June 8, 2026; the
        First Circuit denied the government&apos;s stay request on July 24,
        2026; and a California court blocked it again on September 30,
        2026, including the extension. A D.C. court had upheld it in
        December 2025; that case is on appeal. Government appeals are
        pending in the First, Ninth, and D.C. Circuits. USCIS&apos;s alert
        on the Form I-129 page — which addresses the Massachusetts order,
        not the September 30 California order — says DHS &quot;will comply
        with the court&apos;s order while DHS considers next steps,&quot;
        and that if the order is later lifted, DHS still plans to collect
        the payment. A separate DHS proposal for a $103,265 fee on
        cap-subject H-1B petitions (proposed August 25, 2026; comments
        closed September 24, 2026) has no final rule and is not in effect.
        The December 4 audit announces <strong>no fee</strong>.
      </p>
      <p>
        <strong>The November 17 PERM proposal is a proposal only.</strong>{" "}
        DOL published a notice of proposed rulemaking, &quot;Modernizing
        the Labor Market Test and Improving Protections for U.S. Workers in
        the PERM Immigrant Visa Program&quot; (91 FR 73916, docket
        ETA-2026-0133), with comments due January 19, 2027. Nothing changes
        unless a final rule issues. Do not present it as part of the audit.
      </p>

      <h2 id="faq">DOL OIG H-1B and PERM Audit: Frequently Asked Questions</h2>
      <h3>What is the DOL OIG H-1B and PERM audit?</h3>
      <p>
        An evaluation opened December 2, 2026, by the Labor
        Department&apos;s Office of Inspector General of the H-1B and
        Permanent Labor Certification programs. It asks whether U.S. workers
        could fairly compete for PERM job vacancies the department certified
        for foreign workers holding H-1B visas. It was announced publicly
        on December 4, 2026. See the{" "}
        <a href="#what-happened" className="text-blue-700 underline underline-offset-2">
          what happened section
        </a>{" "}
        above.
      </p>
      <h3>Does the audit change any H-1B or PERM rule?</h3>
      <p>
        No. No regulation was amended on December 2 or December 4, 2026.
        The PERM overhaul is a separate proposal published November 17,
        2026 (91 FR 73916), with comments due January 19, 2027. It is not
        in effect. See{" "}
        <a href="#what-it-does-not-do" className="text-blue-700 underline underline-offset-2">
          what the audit does not do
        </a>
        .
      </p>
      <h3>Which companies are being audited?</h3>
      <p>
        None were named in the audit documents. The eight employers
        suspended from PERM on October 8, 2026 — Microsoft, Adobe,
        Cognizant, Infosys, Tata Consultancy Services, Wipro, HCL, and
        Capgemini — were named in a separate action, not in the audit. The
        audit evaluates the program; the investigation track is what
        examines companies.
      </p>
      <h3>Does the audit affect my H-1B status or my PERM case?</h3>
      <p>
        Not by itself. The audit does not cancel visas, revoke approved
        petitions, or pause PERM for employers that were not named on
        October 8. If your PERM is with one of the eight suspended firms,
        that suspension — not the audit — is what pauses your case, and you
        should speak to an immigration attorney.
      </p>
      <h3>What did the Inspector General find in Texas?</h3>
      <p>
        In August 2026, OIG field checks in Dallas found a multi-story
        building housing businesses &quot;linked to more than 500 approved
        H-1B applications&quot; where many offices showed &quot;clear signs
        of inactivity: doors locked, lights off.&quot; The release named no
        company and called no filing fraudulent. As the Inspector General
        told Fox News&apos;s <em>The Ingraham Angle</em> on December 4, an
        Irving building of about 36 offices accounted for 498 approved
        H-1B applications and he called the filings &quot;completely
        fraudulent.&quot; The two figures are different statements from
        different dates and should not be merged. See the{" "}
        <a href="#memo-vs-release" className="text-blue-700 underline underline-offset-2">
          memo vs. press release section
        </a>
        .
      </p>
      <h3>What is the difference between the audit and the investigation?</h3>
      <p>
        Auditors test how a program works and publish a report with
        recommendations. Investigators build cases — subpoenas, search
        warrants, referrals for prosecution. The OIG is running both tracks
        at once: the H-1B/PERM fraud investigation opened in July 2026, and
        the evaluation opened December 2, 2026. Only the investigation track
        can produce charges against a company.
      </p>
      <h3>What is the difference between a suspension and a debarment?</h3>
      <p>
        A suspension is a temporary hold on processing PERM applications
        involving a named employer — initially up to 180 days under 20 CFR
        656.31(b) — while an investigation runs. It is not a finding of
        fraud and not a denial. A debarment is a formal exclusion from the
        PERM program for up to 3 years under 20 CFR 656.31(f), or a
        negotiated agreement not to file PERM applications for a set period
        — as with Cloudera&apos;s two-year bar under its October 13
        settlement (announced October 16). A suspension can lead to a debarment; it does not
        automatically.
      </p>
      <h3>When will the audit report come out?</h3>
      <p>
        No date has been announced. OIG posts final reports publicly along
        with the agency&apos;s response to its recommendations. Watch the
        OIG&apos;s audit-projects page and this guide, which will be
        updated when the report lands.
      </p>

      <h2 id="sources">Sources &amp; Methodology</h2>
      <p>
        Official government sources are listed first; practitioner and
        third-party material follows, and media coverage is listed last.
        Every factual claim in this guide traces to one of these sources. Where two sources disagreed —
        most importantly the count of suspended employers, and the Texas
        building figures — the guide reports both and says which it relies
        on.
      </p>
      <h3>Official government sources</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          DOL Office of Inspector General, &quot;DOL OIG Launches
          Aggressive Foreign Labor Visa Fraud Audit—Targeting H-1B and
          PERM Applications&quot; (Dec. 4, 2026) —{" "}
          <a href="https://www.oig.dol.gov/public/Press%20Releases/OIG-Press-Release-120426.htm" className="text-blue-700 underline underline-offset-2">
            oig.dol.gov
          </a>
        </li>
        <li>
          DOL Office of Inspector General, Engagement Memorandum:
          Evaluation of the Employment and Training Administration&apos;s
          H-1B and Permanent Labor Certification Programs, Project No.
          06-P26-002-03-321 (Dec. 2, 2026) —{" "}
          <a href="https://www.oig.dol.gov/public/oaprojects/H1-B%20PERM%20Engagement%20Memorandum%20120226.pdf" className="text-blue-700 underline underline-offset-2">
            oig.dol.gov (PDF)
          </a>
        </li>
        <li>
          DOL Office of Inspector General, Recently Announced Projects —{" "}
          <a href="https://www.oig.dol.gov/auditprojects.htm" className="text-blue-700 underline underline-offset-2">
            oig.dol.gov
          </a>{" "}
          — lists the Dec. 2, 2026 evaluation and the July 14, 2026 PERM
          audit
        </li>
        <li>
          DOL Office of Inspector General, H-1B/PERM investigation launch
          (July 8, 2026) —{" "}
          <a href="https://oig.dol.gov/public/Press%20Releases/OIG-Press-Release-070826.htm" className="text-blue-700 underline underline-offset-2">
            oig.dol.gov
          </a>
        </li>
        <li>
          DOL Office of Inspector General, Dallas on-the-ground H-1B
          crackdown (Aug. 13, 2026) —{" "}
          <a href="https://www.oig.dol.gov/public/Press%20Releases/OIG-Press-Release-081326.htm" className="text-blue-700 underline underline-offset-2">
            oig.dol.gov
          </a>
        </li>
        <li>
          DOL Office of Inspector General, &quot;President Trump Takes
          Historic Action to Combat Foreign Labor Fraud&quot; (Sept. 18,
          2026) —{" "}
          <a href="https://www.oig.dol.gov/public/Press%20Releases/OIG-Press-Release-091826.htm" className="text-blue-700 underline underline-offset-2">
            oig.dol.gov
          </a>
        </li>
        <li>
          DOL, &quot;Department of Labor suspends processing of all
          Cloudera permanent labor certification applications&quot; (May
          12, 2026) —{" "}
          <a href="https://www.dol.gov/index.php/newsroom/releases/eta/eta20260512" className="text-blue-700 underline underline-offset-2">
            dol.gov
          </a>
        </li>
        <li>
          U.S. Department of Justice, &quot;U.S. Departments of Justice
          and Labor Secure Settlement with Cloudera, Enforce Two-Year
          PERM Debarment &amp; Back Pay&quot; (Oct. 16, 2026) —{" "}
          <a href="https://www.justice.gov/opa/pr/us-departments-justice-and-labor-secure-settlement-cloudera-enforce-two-year-perm-debarment" className="text-blue-700 underline underline-offset-2">
            justice.gov
          </a>
        </li>
        <li>
          U.S. Department of Justice, Civil Rights Division, Settlement
          Agreement — Cloudera (effective Oct. 13, 2026) —{" "}
          <a href="https://www.justice.gov/crt/media/1465571/dl" className="text-blue-700 underline underline-offset-2">
            justice.gov (PDF)
          </a>{" "}
          — the email-account detail, the PERM withdrawal requirement,
          the 24-month self-debarment, and the three-year term
        </li>
        <li>
          U.S. Department of Justice / EEOC, &quot;Civil Rights Division
          and Equal Employment Opportunity Commission Secure $5,000,000
          Joint Settlement with Instacart&quot; (Oct. 20, 2026) —{" "}
          <a href="https://www.eeoc.gov/newsroom/civil-rights-division-and-equal-employment-opportunity-commission-secure-5000000-joint" className="text-blue-700 underline underline-offset-2">
            eeoc.gov
          </a>
        </li>
        <li>
          20 CFR 656.10(f) (five-year retention) —{" "}
          <a href="https://www.ecfr.gov/current/title-20/section-656.10" className="text-blue-700 underline underline-offset-2">
            eCFR
          </a>
          ; 20 CFR 656.30(b)(1) (180-day PERM validity) —{" "}
          <a href="https://www.law.cornell.edu/cfr/text/20/656.30" className="text-blue-700 underline underline-offset-2">
            law.cornell.edu
          </a>
          ; 20 CFR 656.31(b) and (f) (suspension and debarment) —{" "}
          <a href="https://www.law.cornell.edu/cfr/text/20/656.31" className="text-blue-700 underline underline-offset-2">
            law.cornell.edu
          </a>
        </li>
        <li>
          DOL, PERM modernization NPRM, 91 FR 73916 (Nov. 17, 2026),
          docket ETA-2026-0133 —{" "}
          <a href="https://www.federalregister.gov/documents/2026/11/17/2026-23370/modernizing-the-labor-market-test-and-improving-protections-for-us-workers-in-the-perm-immigrant" className="text-blue-700 underline underline-offset-2">
            Federal Register
          </a>
        </li>
      </ul>
      <h3>Methodology and practitioner sources</h3>
      <p>
        The October 8 suspensions have no written DOL release, OFLC
        announcement, or Federal Register notice as of December 5, 2026
        (re-checked that day: no written notice had appeared, and no
        suspension had been reported lifted, extended, or added to — the
        latest independent check, Dec. 1, 2026, found the same), so
        that section rests on press-conference statements as reported by
        law firms and the press — principally{" "}
        <a
          href="https://www.willkie.com/publications/2026/10/federal-government-suspends-microsoft-adobe-and-six-it-outsourcing-firms-from-perm"
          className="text-blue-700 underline underline-offset-2"
        >
          Willkie Farr &amp; Gallagher, &quot;Federal Government Suspends
          Microsoft, Adobe, and Six IT Outsourcing Firms From PERM Labor
          Certification&quot; (Oct. 19, 2026)
        </a>{" "}
        and{" "}
        <a
          href="https://www.ashoorilaw.com/blog/dol-perm-suspension/"
          className="text-blue-700 underline underline-offset-2"
        >
          Ashoori Law, &quot;DOL PERM Suspension&quot;
        </a>
        . The &quot;ten companies&quot; error is traced to a law-firm
        alert that is internally inconsistent (title says nine, body says
        ten, next section says eight). The September 8 Cognizant and
        Cloudera suspensions are reported only via secondary coverage of
        the Inspector General&apos;s X posts —{" "}
        <a
          href="https://www.financialexpress.com/immigration/what-does-cognizants-perm-suspension-mean-for-indian-tech-workers-in-the-us/4334912/"
          className="text-blue-700 underline underline-offset-2"
        >
          Financial Express (Sept. 9, 2026)
        </a>{" "}
        and{" "}
        <a
          href="https://www.tryalma.com/learn/cognizant-cloudera-hit-with-perm-and-h-1b-suspension"
          className="text-blue-700 underline underline-offset-2"
        >
          Alma
        </a>{" "}
        — and no written DOL or OIG release confirms an H-1B processing
        suspension for either company. The Fox News interview wording in
        this guide is corroborated by two secondary reports of the
        segment —{" "}
        <a
          href="https://immigration-analytics.com/2026/12/04/h-1b-audit-labor-inspector-general-fox-claims/"
          className="text-blue-700 underline underline-offset-2"
        >
          Immigration Analytics, &quot;H-1B Audit: Labor IG&apos;s Fraud
          Claims vs. the Record&quot; (Dec. 4, 2026)
        </a>{" "}
        and{" "}
        <a
          href="https://updatefoxnews.com/news/2171/labor-department-launches-nationwide-audit-into-h-1b-visa-programs?sec=1"
          className="text-blue-700 underline underline-offset-2"
        >
          VideoFoxNews (a Fox News Clips mirror), &quot;Labor Department
          Launches Nationwide Audit Into H-1B Visa Programs&quot; (Dec. 4,
          2026)
        </a>
        , both quoting the same wording; the Fox video page itself carries
        no transcript, and the clip was not watched first-hand. The
        interview quotes in this guide are therefore attributed to what
        D&apos;Esposito told Fox News&apos;s <em>The Ingraham Angle</em>,
        not presented as independently confirmed facts. The $100,000 fee
        status was verified against USCIS guidance (the{" "}
        <a
          href="https://www.uscis.gov/i-129"
          className="text-blue-700 underline underline-offset-2"
        >
          I-129 page alert
        </a>
        ) and law-firm trackers (Ahluwalia, Samper, Blasingame). The &quot;what it means for you&quot; practical steps
        are law-firm guidance, labelled as such in the text — they are not
        OIG instructions; the only official instruction in the OIG releases
        is to report suspected wrongdoing to the OIG Hotline at (800)
        347-3756. Employers and workers with cases affected by the
        suspensions or the audit should consult an immigration attorney.
        VisaTalentUSA is
        a{" "}
        <a
          href="https://hireskys.com"
          className="text-blue-700 underline underline-offset-2"
        >
          HireSkys
        </a>{" "}
        company.
      </p>
      <h3>Media coverage</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Fox News, <em>The Ingraham Angle</em>, interview with Inspector
          General Anthony P. D&apos;Esposito (Dec. 4, 2026) —{" "}
          <a href="https://www.fox.com/watch/clip/6409242370112/labor-department-launches-nationwide-audit-into-h-1b-visas" className="text-blue-700 underline underline-offset-2">
            fox.com (video, 4m 10s; no transcript)
          </a>
        </li>
      </ul>

      <h2 id="related-guides">Related Guides</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <Link
            href="/blog/perm-overhaul-2026"
            className="font-semibold text-blue-700 hover:underline"
          >
            PERM Overhaul 2026: DOL&apos;s Proposed Rule Explained
          </Link>{" "}
          — the November 17 proposal that would rewrite PERM recruitment,
          and the January 19, 2027 comment deadline.
        </li>
        <li>
          <Link
            href="/blog/perm-processing-time"
            className="font-semibold text-blue-700 hover:underline"
          >
            PERM Processing Time 2026
          </Link>{" "}
          — how long each PERM stage takes, including the DOL audit queue.
        </li>
        <li>
          <Link
            href="/blog/h1b-to-green-card"
            className="font-semibold text-blue-700 hover:underline"
          >
            H-1B to Green Card: The Complete 2026 Guide
          </Link>{" "}
          — the full EB-2/EB-3 path, including PERM, I-140, and adjustment
          of status.
        </li>
        <li>
          <Link
            href="/blog/h1b-lca"
            className="font-semibold text-blue-700 hover:underline"
          >
            H-1B LCA Guide 2026
          </Link>{" "}
          — the Labor Condition Application, and how LCA mismatches become
          compliance problems.
        </li>
        <li>
          <Link
            href="/blog/h1b-100k-fee-status"
            className="font-semibold text-blue-700 hover:underline"
          >
            H-1B $100,000 Fee Status 2026
          </Link>{" "}
          — the fee&apos;s court history, and whether it is being
          collected.
        </li>
        <li>
          <Link
            href="/blog/h1b-visa-cost"
            className="font-semibold text-blue-700 hover:underline"
          >
            H-1B Visa Cost 2026: Complete Fee Breakdown
          </Link>{" "}
          — every government fee on the H-1B path.
        </li>
        <li>
          <Link
            href="/sponsors"
            className="font-semibold text-blue-700 hover:underline"
          >
            H-1B Sponsor Database
          </Link>{" "}
          — LCA filings, certification rates, and median wages for 1,065
          sponsors, from real DOL disclosure data.
        </li>
      </ul>
    </>
  );
}

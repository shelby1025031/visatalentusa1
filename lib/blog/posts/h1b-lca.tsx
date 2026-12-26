import Link from "next/link";

export default function H1BLCAContent() {
  return (
    <>
      <p className="lead">
        Before any H-1B petition reaches USCIS, the employer must first get
        a Labor Condition Application (LCA) certified by the U.S.
        Department of Labor. The LCA is not the visa, and it is not the
        petition — it is the employer&apos;s sworn filing that the job
        pays the required wage, that working conditions will not be
        undercut, that no strike or lockout is underway, and that the
        existing workforce has been told about the filing. This guide is
        the employer playbook for that filing, end to end: choosing the
        occupation and wage, completing ETA Form 9035/9035E in the DOL
        FLAG system, handling every worksite case, running the posting
        notice correctly, surviving a denial, and keeping the file the
        law requires afterward. For what the wage levels mean and how to
        read LCA salary data, see the{" "}
        <Link href="/blog/h1b-salary-database" className="underline text-blue-600">
          H-1B Salary Database Guide
        </Link>{" "}
        — this guide covers the filing itself, not the salary tables.
      </p>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">
          Key facts — the H-1B LCA at a glance
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900">
          <li>
            <strong>Form:</strong> ETA Form 9035/9035E, filed
            electronically through the DOL Foreign Labor Application
            Gateway (FLAG) system.
          </li>
          <li>
            <strong>Review:</strong> DOL reviews within seven working
            days — for completeness and obvious errors only, not for the
            merits of the job or the worker.
          </li>
          <li>
            <strong>Timing:</strong> an LCA must not be submitted more
            than six months before the employment start date.
          </li>
          <li>
            <strong>Validity:</strong> a certified H-1B LCA is valid for
            up to three years — the end date on the LCA controls.
          </li>
          <li>
            <strong>Notice:</strong> workers must be told on or within
            30 days before the LCA is filed; a posted or bulletin-board
            notice stays available for a total of 10 days (individual
            direct notice, such as email, is given once).
          </li>
          <li>
            <strong>Certified does not mean approved:</strong> a
            certified LCA only lets the employer file the petition with
            USCIS. USCIS decides the petition separately.
          </li>
        </ul>
      </div>

      <div className="rounded-lg border border-red-200 bg-red-50 p-5">
        <p className="font-semibold text-red-900">
          Wage floors rise February 9, 2027 — read this first
        </p>
        <p className="mt-2 text-sm text-red-900">
          The Department of Labor&apos;s prevailing-wage final rule
          (<a href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals" target="_blank" rel="noopener noreferrer" className="underline">91 FR 82032</a>, published December 11, 2026) raises every OEWS
          wage level for H-1B, H-1B1, and E-3 LCAs: Level I from about
          the 17th to the <strong>34th percentile</strong>, Level II
          34th to <strong>52nd</strong>, Level III 50th to{" "}
          <strong>70th</strong>, and Level IV 67th to{" "}
          <strong>88th</strong>. The new levels apply to LCAs filed on
          or after <strong>February 9, 2027</strong> (and to prevailing
          wage determination requests submitted on or after that date);
          filings before that date stay under the current levels, and
          already-certified LCAs are not reopened. Every wage step in
          this guide must be read with that date in mind. See our{" "}
          <Link href="/blog/dol-prevailing-wage-rule-2026">
            DOL prevailing wage rule guide
          </Link>{" "}
          for the full rule, and check which level a wage clears with our{" "}
          <Link href="/tools/wage-level" className="underline">
            H-1B wage level checker
          </Link>
          .
        </p>
      </div>

      <h2>What an LCA is, and why it comes first</h2>
      <p>
        A Labor Condition Application is the employer&apos;s application
        to the Department of Labor&apos;s Office of Foreign Labor
        Certification, filed before any H-1B petition. It covers
        specialty-occupation workers and fashion models of distinguished
        merit and ability, and the same form serves the H-1B, H-1B1, and
        E-3 programs. The H-1B process has two doors, in order: first
        DOL certifies the LCA, then USCIS adjudicates Form I-129, the
        petition. USCIS requires evidence of a certified LCA with the
        petition — a petition filed without one cannot proceed.
      </p>
      <p>
        The LCA is an attestation-based filing. That is the single most
        important thing to understand about it. DOL does not approve the
        job, the worker, or the company&apos;s hiring decision. It checks
        that the form is complete and that nothing on it is obviously
        inaccurate, and the employer attests that everything on it is
        true. The burden of proving the truth of the filing sits with the
        employer — which is exactly why a sloppy LCA comes back later as
        a petition problem or a DOL investigation, even though DOL
        certified it in a week.
      </p>

      <h2>The four attestations</h2>
      <p>
        Every LCA carries four sworn promises. They are not boilerplate;
        each one creates a continuing obligation that outlasts the
        filing itself.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Attestation</th>
            <th scope="col">What the employer promises</th>
            <th scope="col">Where it bites later</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Wages</td>
            <td>
              Pay at least the required wage: the higher of the actual
              wage paid to similarly employed workers, or the prevailing
              wage for the occupation in the area of employment.
            </td>
            <td>
              Payroll must match the LCA wage from day one; underpayment
              is a wage violation, not a paperwork slip.
            </td>
          </tr>
          <tr>
            <td>Working conditions</td>
            <td>
              Employing the H-1B worker will not adversely affect the
              working conditions of similarly employed U.S. workers.
            </td>
            <td>
              Hours, shifts, and benefits cannot be quietly worse for
              the H-1B worker or for the workers around them.
            </td>
          </tr>
          <tr>
            <td>No strike or lockout</td>
            <td>
              No strike, lockout, or work stoppage is underway in the
              occupational classification at the worksite when the LCA
              is filed.
            </td>
            <td>
              The employer cannot place an H-1B worker at a worksite
              where such a dispute later arises in the same
              classification.
            </td>
          </tr>
          <tr>
            <td>Notice</td>
            <td>
              The existing workforce has been told about the filing,
              through the union or by posting, as the regulation
              requires.
            </td>
            <td>
              A defective or missing notice is one of the easiest
              violations for DOL to find — and the hardest to fix after
              the fact.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Step 1: get the wage right before you touch the form</h2>
      <p>
        The wage decision comes before the filing, and it is where most
        LCA trouble starts. Two inputs decide it: the occupation and the
        place of work.
      </p>
      <p>
        First, classify the job honestly. The Standard Occupational
        Classification (SOC) code must match the work the employee will
        actually do, not the internal job title and not the most
        convenient code. A software role described as analyst work, or an
        analyst role dressed up as engineering, will produce the wrong
        prevailing wage — and a wage that does not match the real job is
        the classic reason an LCA draws scrutiny later, even if DOL
        certified it.
      </p>
      <p>
        Second, set the required wage. It is the higher of two figures:
        the actual wage the employer pays other workers with similar
        experience and qualifications doing the same job, or the
        prevailing wage for that occupation in the area of intended
        employment — roughly, the metropolitan area or normal commuting
        distance around the worksite. DOL encourages employers to obtain
        a prevailing wage from the National Prevailing Wage Center, but
        it does not require it; employers may also use the OFLC wage
        data for the occupation and area. The wage level (I–IV) that
        comes out of this step is covered in full, with worked examples,
        in the{" "}
        <Link href="/blog/h1b-salary-database" className="underline text-blue-600">
          H-1B Salary Database Guide
        </Link>
. You can sanity-check which level a job&apos;s requirements point
        to with our{" "}
        <Link href="/tools/wage-level" className="underline text-blue-600">
          H-1B wage level tool
        </Link>
        . What matters for the filing is this: the wage on the LCA must
        be at least the required wage, for the right occupation, in the
        right area. Get any of those three wrong and the rest of the
        filing is built on sand.
      </p>
      <p>
        One timing rule belongs here, not later: an LCA must not be
        submitted more than six months before the employment start date.
        Filing early does not buy a head start — it buys a rejection.
      </p>

      <h2>Step 2: file in FLAG, field by field</h2>
      <p>
        LCAs are filed electronically through the FLAG system. The only
        exceptions are employers with physical disabilities or without
        internet access, who must first get special permission from the
        OFLC Administrator to file the paper Form 9035 by mail. For
        everyone else, the workflow is the same six steps, and the order
        matters — the notice step cannot be skipped or done out of
        sequence.
      </p>
      <figure>
        <svg
          role="img"
          viewBox="0 0 720 400"
          width="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>
            The six-step H-1B LCA filing workflow: wage check, posting
            notice, FLAG filing, Public Access File, certification, and
            petition
          </title>
          <rect x="20" y="30" width="200" height="130" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="60" cy="70" r="20" fill="#1d4ed8" />
          <text x="60" y="77" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">1</text>
          <text x="90" y="66" fontSize="16" fontWeight="700" fill="#0f172a">Wage check</text>
          <text x="90" y="90" fontSize="13" fill="#334155">SOC code +</text>
          <text x="90" y="108" fontSize="13" fill="#334155">prevailing wage</text>
          <rect x="260" y="30" width="200" height="130" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="300" cy="70" r="20" fill="#1d4ed8" />
          <text x="300" y="77" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">2</text>
          <text x="330" y="66" fontSize="16" fontWeight="700" fill="#0f172a">Posting notice</text>
          <text x="330" y="90" fontSize="13" fill="#334155">On/within 30 days</text>
          <text x="330" y="108" fontSize="13" fill="#334155">before filing</text>
          <rect x="500" y="30" width="200" height="130" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="540" cy="70" r="20" fill="#1d4ed8" />
          <text x="540" y="77" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">3</text>
          <text x="570" y="66" fontSize="16" fontWeight="700" fill="#0f172a">FLAG filing</text>
          <text x="570" y="90" fontSize="13" fill="#334155">ETA-9035 /</text>
          <text x="570" y="108" fontSize="13" fill="#334155">9035E submitted</text>
          <rect x="500" y="220" width="200" height="130" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="540" cy="260" r="20" fill="#1d4ed8" />
          <text x="540" y="267" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">4</text>
          <text x="570" y="246" fontSize="16" fontWeight="700" fill="#0f172a">Public Access</text>
          <text x="570" y="266" fontSize="16" fontWeight="700" fill="#0f172a">File</text>
          <text x="570" y="290" fontSize="13" fill="#334155">Within 1 working</text>
          <text x="570" y="308" fontSize="13" fill="#334155">day after filing</text>
          <rect x="260" y="220" width="200" height="130" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="300" cy="260" r="20" fill="#1d4ed8" />
          <text x="300" y="267" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">5</text>
          <text x="330" y="256" fontSize="16" fontWeight="700" fill="#0f172a">Certification</text>
          <text x="330" y="280" fontSize="13" fill="#334155">7 working days,</text>
          <text x="330" y="298" fontSize="13" fill="#334155">DOL review</text>
          <rect x="20" y="220" width="200" height="130" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <circle cx="60" cy="260" r="20" fill="#1d4ed8" />
          <text x="60" y="267" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">6</text>
          <text x="90" y="256" fontSize="16" fontWeight="700" fill="#0f172a">Petition</text>
          <text x="90" y="280" fontSize="13" fill="#334155">Form I-129</text>
          <text x="90" y="298" fontSize="13" fill="#334155">to USCIS</text>
          <path d="M 224 95 H 252" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M 252 95 l -10 -5 v 10 z" fill="#1d4ed8" />
          <path d="M 464 95 H 492" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M 492 95 l -10 -5 v 10 z" fill="#1d4ed8" />
          <path d="M 600 164 V 212" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M 600 212 l -5 -10 h 10 z" fill="#1d4ed8" />
          <path d="M 492 285 H 464" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M 464 285 l 10 -5 v 10 z" fill="#1d4ed8" />
          <path d="M 252 285 H 224" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M 224 285 l 10 -5 v 10 z" fill="#1d4ed8" />
        </svg>
        <figcaption>
          The six-step H-1B LCA workflow: wage check, posting notice,
          FLAG filing, Public Access File, certification, and petition.
          Notice is given on or within 30 days before the LCA is filed —
          never after filing — and the Public Access File must be
          available within one working day after filing.
        </figcaption>
      </figure>

      <ol className="list-decimal space-y-2 pl-5">
        <li>
          <strong>Employer information.</strong> The legal employer
          name and address as registered — the petitioner, not the
          client, files the LCA, even for third-party placements.
        </li>
        <li>
          <strong>Occupation and SOC code.</strong> The job title and
          the SOC code that matches the actual duties, plus the
          full-time or part-time basis and the hours or hours range.
        </li>
        <li>
          <strong>Wage.</strong> The offered wage (at least the
          required wage from Step 1), the prevailing wage, and its
          source. A wage below the required wage is a defective filing
          on its face.
        </li>
        <li>
          <strong>Employment period.</strong> The start and end dates
          of intended employment. The LCA cannot be filed more than six
          months before the start date, and the employment period
          cannot run past the LCA&apos;s validity.
        </li>
        <li>
          <strong>Worksites.</strong> Every physical location where
          the work will actually be performed — city, state, and
          county or postal area as the form requires. This is the
          field employers most often under-fill, and it is the subject
          of the next section.
        </li>
        <li>
          <strong>Attestations and submission.</strong> The four
          attestations, the notice confirmation, and the employer&apos;s
          signature. Once submitted, the employer can track status and
          retrieve the certified LCA in FLAG at any time.
        </li>
      </ol>
      <p>
        DOL reviews within seven working days for completeness and
        obvious errors or inaccuracies. Read that sentence twice: the
        review is deliberately narrow. DOL does not verify that the job
        is a specialty occupation, that the worker is qualified, or
        that the wage is genuinely the market rate. A certified LCA is
        proof that the form passed a completeness check — not that the
        underlying case is strong. USCIS makes the substantive decision
        later, and it reads the LCA closely when it does.
      </p>

      <h2>Every worksite case, decided</h2>
      <p>
        The worksite section is where good filings separate from
        expensive ones. The rule underneath all of these cases is one
        sentence: the LCA must cover the area of intended employment
        where the work is actually performed, and the wage must match
        that area.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Case</th>
            <th scope="col">What to file</th>
            <th scope="col">Notice still required?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Single worksite</td>
            <td>One LCA listing that worksite and its wage.</td>
            <td>Yes — at that worksite, before filing.</td>
          </tr>
          <tr>
            <td>Multiple worksites</td>
            <td>
              List every worksite on the LCA, each with its own
              prevailing wage where areas differ.
            </td>
            <td>Yes — at each worksite.</td>
          </tr>
          <tr>
            <td>Remote or home worksite</td>
            <td>
              The home address is a worksite and must be listed, with
              the wage for that area.
            </td>
            <td>
              Yes — electronic notice to employees in the same
              classification satisfies it; a home office does not
              excuse notice.
            </td>
          </tr>
          <tr>
            <td>Third-party client site</td>
            <td>
              List the client site as the worksite. The employer
              files, not the client, and stays responsible for wage
              and conditions.
            </td>
            <td>Yes — at the client site, or electronically to the
            affected classification.</td>
          </tr>
          <tr>
            <td>Move within the same area</td>
            <td>
              No new LCA, if the new site is within the same area of
              intended employment and the job terms are unchanged.
            </td>
            <td>
              Yes, if the site was not contemplated when the LCA was
              filed — electronic or hard-copy notice at the new site on
              or before the worker&apos;s first day there (10 days total,
              or once if given as individual direct notice).
            </td>
          </tr>
          <tr>
            <td>Move outside the area</td>
            <td>
              New LCA for the new area, plus an amended petition
              before the move (see the amendment section).
            </td>
            <td>Yes — full notice for the new filing.</td>
          </tr>
          <tr>
            <td>Short-term placement</td>
            <td>
              No new LCA, within strict day limits (see below) — and
              only for H-1B, not H-1B1 or E-3.
            </td>
            <td>
              No new notice at the short-term site is required by
              § 655.735 — but the notice (and every other requirement)
              for the listed area must already have been fully satisfied.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Short-term placement deserves its own paragraph because it is
        the most misused exception in the program. Under the regulation,
        an employer may place an H-1B worker at a worksite outside the
        LCA&apos;s listed area without a new LCA for up to 30 workdays
        in a one-year period. The limit stretches to 60 workdays only
        where the worker keeps a dedicated workstation at the permanent
        site, spends substantial time there during the year, and lives
        near the permanent site rather than the short-term one. During
        any short-term placement the employer must keep paying at least
        the required wage from the permanent worksite&apos;s LCA and
        must cover the worker&apos;s actual lodging, travel, and meal
        costs for every day of the placement — workdays and non-workdays
        alike. Section 655.735 imposes no separate posting or notice
        duty at the short-term site itself; what it requires instead is
        that the employer has already fully satisfied §§ 655.730–655.734
        (wages, working conditions, no strike or lockout, and notice)
        for the worksites in the area listed on the LCA, and that the
        short-term site is not a worksite with a strike or lockout in
        the same occupational classification. The one-year period is
        the calendar year or the employer&apos;s fiscal year, whichever
        the employer chooses, and a workday is any day the worker
        performs any work in the short-term area. Past the limit, there
        is no grace: no worker may exceed the limit unless the employer
        first files an LCA for that area (with its own prevailing-wage
        determination and worker notice) and obtains certification, or
        the placement must end immediately; an amended petition is also
        generally required before work continues there. And the
        exception cannot be used in an area where the employer already
        holds a certified LCA for the occupation, the worker&apos;s
        initial placement on entering the U.S. cannot be a short-term
        placement, and workers cannot be rotated through an area to
        defeat the option&apos;s purpose.
      </p>

      <h2>Posting notice, in full</h2>
      <p>
        The notice requirement is the fourth attestation, and it is
        also the one employers most often treat as an afterthought.
        Treat it as a filing of its own, with its own deadline, content
        rules, and evidence file.
      </p>
      <h3>Which route applies</h3>
      <table>
        <thead>
          <tr>
            <th scope="col">Route</th>
            <th scope="col">How it works</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Union (bargaining representative exists)</td>
            <td>
              Give notice to the bargaining representative for the
              occupational classification in the area of employment,
              with the number of workers sought, the classification,
              the wages offered, the employment period, and the
              locations.
            </td>
          </tr>
          <tr>
            <td>Hard-copy posting (no union)</td>
            <td>
              Post the notice in at least two conspicuous locations at
              each place of employment where any H-1B worker will be
              employed — whether the employer or someone else owns or
              operates the site. It must be large and visible enough
              for workers in the classification to easily see and read
              it.
            </td>
          </tr>
          <tr>
            <td>Electronic notice (no union)</td>
            <td>
              Use a means ordinarily used to tell employees about job
              vacancies or promotions: an intranet or electronic
              bulletin board, a newsletter, or email. Individual
              direct notice, such as a single email to each affected
              employee, counts once and does not need a 10-day run.
            </td>
          </tr>
        </tbody>
      </table>
      <h3>What the notice must say</h3>
      <p>
        Whether union, hard-copy, or electronic, the notice must state
        that H-1B workers are sought, how many, in which occupational
        classification, at what wages offered, for what employment
        period, and at which locations — plus that the LCA is available
        for public inspection at the employer&apos;s principal place of
        business in the U.S. or at the worksite, and the complaint
        statement: that complaints alleging misrepresentation of
        material facts in the LCA, or failure to comply with its terms,
        may be filed with any office of the Wage and Hour Division of
        the Department of Labor.
      </p>
      <figure>
        <svg
          role="img"
          viewBox="0 0 720 280"
          width="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>
            Posting-notice timeline: notice begins on or within 30 days
            before filing and a posted or bulletin-board notice runs 10
            days in total (individual direct notice is given once); the
            LCA is filed inside that window, and certification and the
            petition follow
          </title>
          <line x1="60" y1="120" x2="660" y2="120" stroke="#94a3b8" strokeWidth="2" />
          <line x1="60" y1="120" x2="300" y2="120" stroke="#1d4ed8" strokeWidth="6" />
          <line x1="300" y1="120" x2="480" y2="120" stroke="#0ea5e9" strokeWidth="6" />
          <circle cx="60" cy="120" r="10" fill="#1d4ed8" />
          <circle cx="300" cy="120" r="10" fill="#0f172a" />
          <circle cx="480" cy="120" r="10" fill="#1d4ed8" />
          <circle cx="640" cy="120" r="10" fill="#0f172a" />
          <text x="60" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">Window opens</text>
          <text x="60" y="90" textAnchor="middle" fontSize="13" fill="#334155">Up to 30 days</text>
          <text x="60" y="108" textAnchor="middle" fontSize="13" fill="#334155">before filing</text>
          <text x="300" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">Notice: 10 days</text>
          <text x="300" y="90" textAnchor="middle" fontSize="13" fill="#334155">Posted or sent,</text>
          <text x="300" y="108" textAnchor="middle" fontSize="13" fill="#334155">proof kept</text>
          <text x="480" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">File LCA</text>
          <text x="480" y="90" textAnchor="middle" fontSize="13" fill="#334155">ETA-9035 /</text>
          <text x="480" y="108" textAnchor="middle" fontSize="13" fill="#334155">9035E in FLAG</text>
          <text x="640" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">Certified</text>
          <text x="640" y="90" textAnchor="middle" fontSize="13" fill="#334155">Then Form I-129</text>
          <text x="640" y="108" textAnchor="middle" fontSize="13" fill="#334155">to USCIS</text>
          <text x="360" y="180" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">New worksite within the same area, not contemplated at filing?</text>
          <text x="360" y="202" textAnchor="middle" fontSize="13" fill="#334155">Give notice at the new site on or before the worker&apos;s first day there (§ 655.734(a)(2)).</text>
          <text x="360" y="224" textAnchor="middle" fontSize="13" fill="#334155">Direct email notice counts once; posted or bulletin-board notice runs 10 days.</text>
          <text x="360" y="246" textAnchor="middle" fontSize="13" fill="#334155">Short-term placement outside the area (§ 655.735) has no such site-notice duty.</text>
        </svg>
        <figcaption>
          Posting-notice timeline: notice is given on or within 30 days
          before the LCA is filed, a posted or bulletin-board notice
          stays available for a total of 10 days (individual direct
          notice is given once), and only after filing does DOL
          certification support the petition. A later worksite within
          the same area that was not contemplated at filing gets its
          own notice on or before the worker&apos;s first day there;
          short-term placement outside the area under § 655.735 carries
          no separate notice duty at the short-term site.
        </figcaption>
      </figure>
      <h3>Timing, proof, and what goes wrong</h3>
      <p>
        The notice must be given on or within 30 days before the LCA is
        filed. A notice posted after filing is late, and a notice posted
        two months early is stale — both fail the attestation. The
        posted or bulletin-board notice runs for 10 days. Keep proof as
        if DOL will ask for it, because DOL does: the dates the notice
        ran, the locations or addresses it was sent to, a copy of the
        notice itself, and — for a union route — evidence the
        representative received it. That proof goes in the Public Access
        File.
      </p>
      <p>
        Two failure modes deserve emphasis. First, a notice at the
        wrong site: notice must go to workers in the occupational
        classification at the place of employment, not to a general
        company bulletin nobody in that classification reads. Second, a
        new worksite added after filing: if a worker is later placed at
        a site within the area of intended employment that the LCA
        never contemplated, notice must be given at the new site, in
        the manner described above, on or before the day the worker
        starts there (§ 655.734(a)(2)). Employers that move workers
        first and post later have already broken the sequence. That
        within-area rule is often confused with short-term placement
        outside the area: § 655.735 requires no new notice at the
        short-term site, but it does require that notice and the other
        LCA requirements for the listed area were already fully
        satisfied.
      </p>

      <h2>Certification, denial, and correction</h2>
      <p>
        Three outcomes are possible, and only one lets the case move
        forward.
      </p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Certified.</strong> DOL found the form complete with
          no obvious inaccuracies. The employer can now file Form I-129
          with USCIS, with the certified LCA as evidence. Certification
          is not an approval of the job or the worker.
        </li>
        <li>
          <strong>Denied or returned for errors.</strong> The form was
          incomplete or contained an obvious inaccuracy. There is no
          appeal that fixes a bad form — the remedy is a corrected
          filing, which restarts the seven-working-day review clock.
          Budget for that restart in any start-date planning.
        </li>
        <li>
          <strong>Certified, then challenged.</strong> A certified LCA
          can still draw a complaint or an investigation if the
          attestations were false — a wage below the required wage, a
          worksite never listed, a notice never given. Certification
          never cures a false attestation.
        </li>
      </ul>
      <p>
        The denial causes practitioners see most often are
        unglamorous, which is good news — they are all preventable:
        a wage below the required wage for the area; a SOC code that
        does not match the actual duties; a worksite county that does
        not match the wage area; a worksite missing from the form
        entirely; an employment period that starts within the
        six-month window problem (filed too early) or runs past what
        the LCA can cover; and a notice step skipped or documented
        nowhere. A denied LCA blocks the petition outright: without a
        certified LCA, there is no I-129 to file.
      </p>

      <h2>Validity and amendment triggers</h2>
      <p>
        A certified H-1B LCA is valid for up to three years — but the
        end date written on the LCA controls, and the employment period
        in the petition cannot run past it. When the job changes, the
        question is always the same: does this change need a new LCA,
        an amended petition, both, or neither?
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Change</th>
            <th scope="col">What is required</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Worksite move outside the area of intended employment</td>
            <td>
              New LCA for the new area, plus an amended or new petition
              filed before the move. This is a material change, and the
              worker can generally begin at the new location once the
              amended petition is filed, without waiting for approval.
            </td>
          </tr>
          <tr>
            <td>Worksite move within the same area</td>
            <td>
              No new LCA and no amendment, if the job terms are
              unchanged — but if the site was not contemplated at
              filing, give electronic or hard-copy notice at the new
              site on or before the worker&apos;s first day there.
            </td>
          </tr>
          <tr>
            <td>Substantial change in duties or occupation</td>
            <td>
              Amended petition, and a new LCA if the occupation or wage
              basis changes. A title change alone, with the same actual
              work, usually is not material — the test is the real
              duties, not the label.
            </td>
          </tr>
          <tr>
            <td>Full-time to part-time, or the reverse</td>
            <td>
              Generally an amended petition, because hours change the
              wage obligation and the terms USCIS approved.
            </td>
          </tr>
          <tr>
            <td>Short-term placement (30/60 workdays)</td>
            <td>
              Neither a new LCA nor an amendment, within the day limits
              and conditions above — and § 655.735 requires no separate
              notice at the short-term site, provided the listed-area
              requirements (including notice) were fully satisfied.
            </td>
          </tr>
          <tr>
            <td>Pay raise within the same job and area</td>
            <td>
              No new LCA is needed to pay more than the LCA wage; the
              LCA sets a floor, not a ceiling.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        The governing rule is that an amended or new petition must be
        filed before a material change takes effect, with a new
        certified LCA where the change requires one. Filing after the
        worker has already moved or already changed roles is the
        failure mode that turns an ordinary update into a compliance
        case. Note the sequence carefully: the new LCA must be certified
        before the amended petition can be filed — the amendment
        depends on the LCA, just as the original petition did.
      </p>

      <h2>LCA vs petition: two decisions, not one</h2>
      <p>
        Confusing the LCA with the petition is the root of most
        misunderstandings about this process. They are decided by
        different agencies, on different questions.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Aspect</th>
            <th scope="col">LCA (DOL)</th>
            <th scope="col">Petition (USCIS)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Question asked</td>
            <td>
              Is the form complete, and are the wage, conditions, and
              notice attestations in order?
            </td>
            <td>
              Is this a specialty occupation, is the worker qualified,
              and is the employment real and as described?
            </td>
          </tr>
          <tr>
            <td>Review depth</td>
            <td>
              Completeness and obvious errors, within seven working
              days.
            </td>
            <td>
              Full adjudication, including evidence and, where needed,
              a request for evidence (RFE).
            </td>
          </tr>
          <tr>
            <td>What it grants</td>
            <td>
              Nothing by itself — no status, no work authorization.
            </td>
            <td>
              If approved, the classification that lets the worker
              work and seek status.
            </td>
          </tr>
          <tr>
            <td>How LCA errors surface</td>
            <td>
              As a complaint or investigation into the attestations.
            </td>
            <td>
              As an RFE or denial when the petition does not match the
              LCA — wage, worksite, or duties that drifted from the
              certified filing.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        The practical consequence: never treat a fast LCA certification
        as a signal that the petition is safe. The fastest LCAs are
        often the ones nobody read carefully — and USCIS reads them
        carefully later.
      </p>

      <h2>After certification: what the employer still owes</h2>
      <p>
        Certification is the middle of the employer&apos;s obligations,
        not the end. Three duties run for the life of the employment.
      </p>
      <h3>Keep the Public Access File</h3>
      <p>
        Under § 655.760(a), the employer must make the filed LCA and its
        supporting documentation available for public examination at the
        employer&apos;s principal place of business in the U.S. or at the
        place of employment <strong>within one working day after the
        LCA is filed with DOL</strong> — not within one working day of
        someone asking. For every LCA, the file must contain:
      </p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          A copy of the certified LCA (Form ETA 9035E or 9035) and its
          cover pages (Form ETA 9035CP); an electronically filed LCA is
          kept as a signed printout of the certified application. Timing
          note: the file itself must be available within one working day
          after the LCA is <em>filed</em>, but the certified copy can only
          join it once DOL certifies — add it as soon as certification
          issues, before the petition goes to USCIS.
        </li>
        <li>Documentation of the wage rate to be paid the H-1B worker.</li>
        <li>
          A full, clear explanation of the system used to set the actual
          wage for workers in the occupation, including any periodic
          increases the system provides.
        </li>
        <li>
          A copy of the documentation used to establish the prevailing
          wage (for public examination, a general description of the
          source and methodology is enough).
        </li>
        <li>
          A copy of the document(s) showing the union/employee
          notification requirements of § 655.734 were satisfied.
        </li>
        <li>
          A summary of the benefits offered to U.S. workers in the same
          occupational classification, a statement of how any
          differentiation in benefits is made where not all employees
          are offered or receive the same benefits, and, where
          applicable, a statement that some or all H-1B workers receive
          &ldquo;home country&rdquo; benefits. The summary need not
          include proprietary information such as the employer&apos;s
          cost of benefits or stock-option or incentive details.
        </li>
      </ul>
      <p>
        Four further items apply only in specific situations
        (§ 655.760(a)(7)–(10)): a successor employer&apos;s sworn
        statement after a change in corporate structure; the list of
        entities in a &ldquo;single employer&rdquo; determination; the
        list of &ldquo;exempt&rdquo; H-1B workers where an H-1B-dependent
        or willful-violator employer employs only exempt workers; and,
        for H-1B-dependent or willful-violator employers, a summary of
        U.S.-worker recruitment methods and time frames.
      </p>
      <p>
        Retention (§ 655.760(c)): keep the required records at the
        principal U.S. place of business or the place of employment for{" "}
        <strong>one year beyond the last date on which any H-1B worker
        is employed under the LCA</strong> — or, if no worker was ever
        employed under it, <strong>one year from the date the LCA
        expired or was withdrawn</strong>. Required payroll records for
        the H-1B workers and other employees in the occupational
        classification are kept for three years from the date each
        record was created (and, if an enforcement action starts, until
        that proceeding is completed). A file assembled after a
        complaint arrives is not a file — build it as the case proceeds.
      </p>
      <h3>Give the worker a copy</h3>
      <p>
        The employer must give a copy of the LCA to each H-1B worker no
        later than the date the worker reports to work. This is a
        small step with an outsized audit footprint: it is one of the
        first things DOL checks, and its absence is easy to prove.
      </p>
      <h3>Live by the attestations</h3>
      <p>
        Pay at least the required wage for every pay period, at every
        worksite on the LCA. Do not place the worker at a worksite
        where a strike or lockout is underway in the same occupational
        classification. Do not let duties, hours, or worksites drift
        from the certified filing without going through the amendment
        analysis above. And remember the complaint route printed on
        every notice: any interested party can bring an LCA complaint
        to the Wage and Hour Division, and a willful violation can
        bring back wages, civil penalties, and debarment from the
        program.
      </p>

      <h2>Common mistakes, fixed</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Mistake</th>
            <th scope="col">Why it hurts</th>
            <th scope="col">Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Wrong SOC code</td>
            <td>Wrong prevailing wage; petition mismatch on duties.</td>
            <td>
              Classify from actual duties, not the internal title;
              re-check the code before every filing.
            </td>
          </tr>
          <tr>
            <td>Wage below the required wage</td>
            <td>Defective on its face; wage liability from day one.</td>
            <td>
              Take the higher of actual wage and prevailing wage for
              the correct area, every time.
            </td>
          </tr>
          <tr>
            <td>Worksite county vs wage area mismatch</td>
            <td>
              The wage belongs to a different area than the work.
            </td>
            <td>
              Match each worksite to its own area and wage before
              submitting.
            </td>
          </tr>
          <tr>
            <td>Missing worksite</td>
            <td>
              Work at an unlisted site is uncovered work.
            </td>
            <td>
              List every physical site, including home offices and
              client sites; use the amendment or short-term rules for
              later moves.
            </td>
          </tr>
          <tr>
            <td>Notice posted late, or nowhere provable</td>
            <td>Failed attestation; complaint-ready evidence gap.</td>
            <td>
              Run notice inside the 30-day window, keep dates,
              locations, and copies in the Public Access File.
            </td>
          </tr>
          <tr>
            <td>Filed more than six months early</td>
            <td>Rejected timing, lost weeks.</td>
            <td>Count back six months from the start date and file
            inside it.</td>
          </tr>
          <tr>
            <td>Public Access File built late or thin</td>
            <td>
              The first thing an investigation asks for is the thing
              you do not have.
            </td>
            <td>
              Open the file when the LCA is filed; add each document
              as it is created.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Frequently asked questions</h2>

      <h3>How long does LCA certification take?</h3>
      <p>
        DOL reviews LCAs within seven working days for completeness and
        obvious errors or inaccuracies. That is a review deadline, not
        a merits decision — and a filing returned for errors restarts
        the clock when the corrected version is submitted.
      </p>

      <h3>How long is a certified LCA valid?</h3>
      <p>
        A certified H-1B LCA is valid for up to three years, but the
        end date written on the LCA controls, and the employment period
        in the petition cannot run past it. A new period of employment
        needs a new LCA.
      </p>

      <h3>What is the difference between the LCA and the H-1B petition?</h3>
      <p>
        The LCA is the employer&apos;s attestation filing with the
        Department of Labor, covering wages, working conditions, no
        strike or lockout, and notice. The petition is Form I-129 filed
        with USCIS, which decides whether the job is a specialty
        occupation and the worker is qualified. The certified LCA must
        come first; the petition cannot be filed without it.
      </p>

      <h3>Does a certified LCA guarantee USCIS approval?</h3>
      <p>
        No. Certification means only that DOL found the form complete
        with no obvious inaccuracies. USCIS adjudicates the petition
        separately and can issue a request for evidence or deny it —
        including where the petition does not match the certified LCA
        on wage, worksite, or duties.
      </p>

      <h3>What must the posting notice say, and how long must it stay up?</h3>
      <p>
        The notice must state that H-1B workers are sought, how many,
        in which classification, at what wages, for what period, and at
        which locations, plus that the LCA is available for public
        inspection and the Wage and Hour Division complaint statement.
        It must be given on or within 30 days before filing. A posted
        or bulletin-board notice runs for 10 days; individual direct
        notice, such as a single email to each affected employee,
        counts once. Union workplaces give notice to the bargaining
        representative instead.
      </p>

      <h3>Do I need a new LCA if the worker moves to a new worksite?</h3>
      <p>
        It depends on the move. Within the same area of intended
        employment, with unchanged job terms, no new LCA is needed —
        but if the site was not contemplated when the LCA was filed,
        electronic or hard-copy notice must be given at the new site on
        or before the worker&apos;s first day there. Outside the area,
        a new LCA plus an amended petition filed before the move are
        required. Short-term placements outside the area need neither,
        but only up to 30 workdays in a year (60 where the worker keeps
        a workstation and ties at the permanent site), with the required
        wage and travel, lodging, and meal costs covered — and
        § 655.735 requires no separate notice at the short-term site,
        provided the listed-area requirements, including notice, were
        already fully satisfied.
      </p>

      <h3>What goes in the Public Access File?</h3>
      <p>
        Under § 655.760(a): the certified LCA and its cover pages
        (Form ETA 9035CP), documentation of the wage rate to be paid,
        a full explanation of the actual-wage system, the prevailing
        wage documentation (a general description of source and
        methodology suffices for public examination), the document(s)
        showing worker notification under § 655.734, and a summary of
        the benefits offered to U.S. workers in the same occupational
        classification, including how any differentiation in benefits
        is made and any &ldquo;home country&rdquo; benefits statement.
        Conditional items for corporate-structure changes, single
        employers, and H-1B-dependent or willful-violator employers are
        listed in § 655.760(a)(7)–(10). The certified copy is added when
        DOL certifies the LCA; the rest of the file cannot wait for that.
        The file must be available for
        public examination at the principal U.S. office or the place of
        employment within one working day after the LCA is filed, and
        the records must be retained for one year beyond the last date
        any H-1B worker is employed under the LCA — or, if none was
        employed under it, one year from the date the LCA expired or was
        withdrawn. Payroll records are retained for three years from
        creation.
      </p>

      <h3>What happens if the LCA is denied?</h3>
      <p>
        The petition cannot proceed without a certified LCA, so a
        denial stops the case at DOL. The fix is a corrected filing
        addressing the error — wage, occupation, worksite, or notice —
        which restarts the seven-working-day review. Common causes are
        a wage below the required wage, a SOC code that does not match
        the duties, and a worksite missing or mismatched to its wage
        area.
      </p>

      <h2>Sources</h2>
      <ul>
        <li>
          <a
            href="https://flag.dol.gov/node/4051"
            className="underline text-blue-600"
          >
            U.S. Department of Labor, Foreign Labor Application Gateway
            — Labor Condition Application (LCA) Specialty Occupations
            with the H-1B, H-1B1 and E-3 Programs
          </a>
        </li>
        <li>
          <a
            href="https://www.dol.gov/agencies/eta/foreign-labor/programs/h-1b"
            className="underline text-blue-600"
          >
            U.S. Department of Labor, Employment and Training
            Administration — H-1B, H-1B1 and E-3 Specialty (Professional)
            Workers
          </a>
        </li>
        <li>
          <a
            href="https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations"
            className="underline text-blue-600"
          >
            USCIS — H-1B Specialty Occupations (petition process: LCA
            certification precedes Form I-129)
          </a>
        </li>
        <li>
          <a
            href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals"
            className="underline text-blue-600"
          >
            Federal Register — Improving Wage Protections for the
            Temporary and Permanent Employment of Certain Foreign
            Nationals in the United States, final rule, 91 FR 82032
            (December 11, 2026; effective February 9, 2027)
          </a>
        </li>
        <li>
          <a
            href="https://www.ecfr.gov/current/title-20/chapter-V/part-655/subpart-H/section-655.734"
            className="underline text-blue-600"
          >
            20 CFR § 655.734 — What is the fourth LCA requirement,
            regarding notice? (eCFR)
          </a>
        </li>
        <li>
          <a
            href="https://www.ecfr.gov/current/title-20/chapter-V/part-655/subpart-H/section-655.735"
            className="underline text-blue-600"
          >
            20 CFR § 655.735 — Special provisions for short-term
            placement of H-1B nonimmigrants outside the area(s) of
            intended employment listed on the LCA (eCFR)
          </a>
        </li>
        <li>
          <a
            href="https://www.ecfr.gov/current/title-20/chapter-V/part-655/subpart-H/section-655.760"
            className="underline text-blue-600"
          >
            20 CFR § 655.760 — What records are to be made available to
            the public, and what records are to be retained? (eCFR)
          </a>
        </li>
        <li>
          <a
            href="https://www.dol.gov/agencies/whd/fact-sheets/62m-h1b-notice"
            className="underline text-blue-600"
          >
            U.S. Department of Labor, Wage and Hour Division, Fact Sheet
            #62M — What are an H-1B employer&apos;s notification
            requirements? (revised August 2009)
          </a>
        </li>
      </ul>

      <p className="text-sm text-slate-500">
        Published November 2, 2026; updated December 26, 2026 for the
        DOL prevailing-wage final rule (91 FR 82032, effective
        February 9, 2027). Regulatory statements checked against the
        official sources above on December 26, 2026.
      </p>

      <h2>Related guides</h2>
      <ul>
          <li><Link href="/blog/h1b-salary-database">H-1B salary database guide</Link></li>
          <li><Link href="/blog/dol-prevailing-wage-rule-2026">DOL prevailing wage rule 2026 (effective February 9, 2027)</Link></li>
          <li><Link href="/blog/h1b-wage-level-salary-2027">H-1B wage level salary 2027</Link></li>
      </ul>

      <p className="text-sm text-slate-500">
        <em>
          VisaTalentUSA is operated by HireSkys (
          <a href="https://www.hireskys.com">www.hireskys.com</a>). This
          guide is general information, not legal advice, and has not been
          reviewed by an attorney. See our{" "}
          <Link href="/editorial-policy">editorial policy</Link> for how we
          source and update guides. Last checked December 26, 2026.
        </em>
      </p>
    </>
  );
}

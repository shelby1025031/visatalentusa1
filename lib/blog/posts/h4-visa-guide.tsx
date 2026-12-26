import Link from "next/link";

export default function H4VisaGuideContent() {
  return (
    <>
      <p className="lead">
        The H-4 visa is the visa for the family of an H-1B worker — the
        spouse and the unmarried children under 21. It lets them live in
        the United States for as long as the H-1B worker keeps valid
        status, but it is not a work visa, it is not independent, and it
        ends the day a child turns 21. This guide covers the whole H-4
        journey in one place: who qualifies, how stamping abroad works
        step by step, how to extend or change to H-4 inside the US, what
        H-4 lets you do and what it does not, and the age-21 playbook
        every family should start early — with every rule tied to its
        official source.
      </p>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">
          Key facts — the H-4 visa at a glance
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900">
          <li>
            <strong>Who:</strong> the lawful spouse and unmarried
            children under 21 of an H-category worker (H-1B, H-1B1, H-2A,
            H-2B, H-3). Parents, siblings, partners, and married children
            do not qualify.
          </li>
          <li>
            <strong>Derivative status:</strong> H-4 lasts no longer than
            the principal worker&apos;s status. If the principal loses
            status, the dependents lose theirs too.
          </li>
          <li>
            <strong>No automatic work rights:</strong> H-4 status alone
            does not authorize employment. Only certain spouses can
            apply for a work permit (EAD) — children never can.
          </li>
          <li>
            <strong>Two routes in:</strong> a visa stamp at a US consulate
            abroad (Form DS-160), or a change/extension of status inside
            the US (Form I-539).
          </li>
          <li>
            <strong>Age-out at 21:</strong> a child&apos;s H-4 eligibility
            ends on their 21st birthday. The move to another status must
            be planned months ahead, not weeks.
          </li>
          <li>
            <strong>2025–2026 changes matter:</strong> third-country
            stamping largely closed in September 2025, H-4 interview
            waiver (&ldquo;dropbox&rdquo;) closed on October 1, 2025 so
            in-person interviews are generally required, and Executive
            Order 14442 added consular screening considerations in
            December 2026. Do not plan around old shortcuts — check
            your consulate&apos;s current instructions.
          </li>
        </ul>
      </div>

      <h2>What is the H-4 visa? Stamp vs status vs I-94, explained</h2>
      <p>
        Three words get mixed up constantly, and the confusion causes
        real mistakes. Keep them separate and most of H-4 becomes clear.
      </p>
      <p>
        The <strong>visa stamp</strong> is the foil placed in your
        passport at a US consulate abroad. It only lets you travel to a
        US port of entry and ask for admission. It is not permission to
        stay, and it is not permission to work.
      </p>
      <p>
        Your <strong>status</strong> is what you hold once you are
        inside the US — H-4 status, granted when you enter or when
        USCIS approves a change or extension of status. Status is what
        lets you live in the US, and it is what ends when the
        principal&apos;s status ends.
      </p>
      <p>
        The <strong>I-94 record</strong> is the official record of your
        admission, held by Customs and Border Protection. It states how
        long you are actually allowed to stay. When people say
        &ldquo;my visa is valid for three years, so I can stay three
        years,&rdquo; they are usually wrong — the I-94 date governs,
        not the stamp&apos;s expiry date. Check your I-94 at{" "}
        <a
          href="https://i94.cbp.dhs.gov/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 underline underline-offset-2"
        >
          i94.cbp.dhs.gov
        </a>{" "}
        after every entry and keep a copy with your immigration
        papers.
      </p>
      <p>
        H-4 exists only as a dependent category. There is no standalone
        H-4: no principal in valid H status, no H-4. That single fact
        explains the extension rule, the grace-period rule, and the
        age-out rule below.
      </p>

      <p>
        The two routes at a glance — abroad you get a stamp, inside the
        US you get a new I-94. Both end at the same H-4 status.
      </p>
      <div>
        <svg
          role="img"
          viewBox="0 0 720 430"
          width="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>
            Two routes to H-4: abroad, DS-160, fee, interview, stamp and
            I-94 check; inside the US, Form I-539, approval, and a new
            I-94
          </title>
          <rect x="20" y="20" width="680" height="34" rx="8" fill="#1d4ed8" />
          <text x="36" y="42" fontSize="14" fontWeight="700" fill="#ffffff">ROUTE 1 — ABROAD: GET THE STAMP AT A CONSULATE</text>
          <rect x="20" y="70" width="155" height="110" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="32" y="100" fontSize="14" fontWeight="700" fill="#0f172a">1. DS-160</text>
          <text x="32" y="122" fontSize="12" fill="#334155">Online form,</text>
          <text x="32" y="140" fontSize="12" fill="#334155">one per person</text>
          <text x="32" y="158" fontSize="12" fill="#334155">incl. each child</text>
          <text x="185" y="130" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1d4ed8">→</text>
          <rect x="195" y="70" width="155" height="110" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="207" y="100" fontSize="14" fontWeight="700" fill="#0f172a">2. MRV fee $205</text>
          <text x="207" y="122" fontSize="12" fill="#334155">H-category fee,</text>
          <text x="207" y="140" fontSize="12" fill="#334155">paid before the</text>
          <text x="207" y="158" fontSize="12" fill="#334155">appointment</text>
          <text x="360" y="130" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1d4ed8">→</text>
          <rect x="370" y="70" width="155" height="110" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="382" y="100" fontSize="14" fontWeight="700" fill="#0f172a">3. Interview</text>
          <text x="382" y="122" fontSize="12" fill="#334155">In-person generally</text>
          <text x="382" y="140" fontSize="12" fill="#334155">required since</text>
          <text x="382" y="158" fontSize="12" fill="#334155">Oct 1, 2025 policy</text>
          <text x="535" y="130" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1d4ed8">→</text>
          <rect x="545" y="70" width="155" height="110" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="557" y="100" fontSize="14" fontWeight="700" fill="#0f172a">4. Stamp + I-94</text>
          <text x="557" y="122" fontSize="12" fill="#334155">Enter the US,</text>
          <text x="557" y="140" fontSize="12" fill="#334155">then check the</text>
          <text x="557" y="158" fontSize="12" fill="#334155">I-94 date online</text>
          <rect x="20" y="208" width="680" height="34" rx="8" fill="#1d4ed8" />
          <text x="36" y="230" fontSize="14" fontWeight="700" fill="#ffffff">ROUTE 2 — INSIDE THE US: NO CONSULATE VISIT</text>
          <rect x="20" y="258" width="210" height="110" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="32" y="288" fontSize="14" fontWeight="700" fill="#0f172a">1. File Form I-539</text>
          <text x="32" y="310" fontSize="12" fill="#334155">Change or extend</text>
          <text x="32" y="328" fontSize="12" fill="#334155">H-4 status, with the</text>
          <text x="32" y="346" fontSize="12" fill="#334155">principal&apos;s papers</text>
          <text x="242" y="318" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1d4ed8">→</text>
          <rect x="255" y="258" width="210" height="110" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="267" y="288" fontSize="14" fontWeight="700" fill="#0f172a">2. USCIS approval</text>
          <text x="267" y="310" fontSize="12" fill="#334155">Stay in the US while</text>
          <text x="267" y="328" fontSize="12" fill="#334155">the case is pending,</text>
          <text x="267" y="346" fontSize="12" fill="#334155">do not travel out</text>
          <text x="477" y="318" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1d4ed8">→</text>
          <rect x="490" y="258" width="210" height="110" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="502" y="288" fontSize="14" fontWeight="700" fill="#0f172a">3. New I-94</text>
          <text x="502" y="310" fontSize="12" fill="#334155">No stamp is issued</text>
          <text x="502" y="328" fontSize="12" fill="#334155">inside the US — a</text>
          <text x="502" y="346" fontSize="12" fill="#334155">stamp is for re-entry</text>
          <rect x="20" y="384" width="680" height="32" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1" />
          <text x="36" y="404" fontSize="13" fill="#92400e">Both routes lead to the same status: H-4 tied to the principal&apos;s H status.</text>
        </svg>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        Figure: the two routes to H-4 — a consular stamp abroad, or a
        Form I-539 change or extension inside the US.
      </p>
      <h2>Who qualifies — and who does not</h2>
      <p>
        Federal regulations limit H-4 to two groups: the lawful spouse
        and the unmarried children under 21 of an H-category worker.
        That is the whole list.
      </p>
      <p>
        A spouse qualifies on the basis of a legally recognized
        marriage to the principal. The marriage certificate is the
        single most scrutinized H-4 document — carry the original, not
        just a copy. If the marriage is under two years old, carry
        supplementary proof as well: wedding photos, a joint bank
        account, a joint lease. Officers check newer marriages more
        closely.
      </p>
      <p>
        A child qualifies if unmarried and under 21. Both conditions
        must hold. A child who marries before 21 loses eligibility, and
        a child who turns 21 loses it on their birthday — there is no
        grace period built into the age rule itself. The age-out
        playbook later in this guide covers what to do before that day
        arrives.
      </p>
      <p>
        Who does not qualify, no matter how close the relationship: a
        parent, a sibling, an unmarried partner, a fiancé, or a child
        who has already turned 21. None of them can get an H-4 stamp or
        H-4 status through the principal. They need their own visa
        category.
      </p>
      <p>
        H-4 is not limited to dependents of H-1B workers specifically.
        The regulation covers spouses and children of any H-category
        nonimmigrant, including H-1B, H-1B1, H-2A, H-2B, and H-3
        workers. In practice, the overwhelming majority of H-4 holders
        are H-1B families.
      </p>

      <h2>H-4 in numbers</h2>
      <p>
        The American Immigration Council&apos;s H-4 fact sheet,
        published October 2026, gives the clearest public picture of the
        category. These are official-adjacent counts worth knowing
        before you read the process sections — they show how big, and
        how India-centered, this audience is.
      </p>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">Figure</th>
              <th scope="col">What it means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>H-4 visas issued, FY2025</td>
              <td>146,158</td>
              <td>Total H-4 visas issued worldwide in the fiscal year.</td>
            </tr>
            <tr>
              <td>Issued in India, FY2025</td>
              <td>113,089 (about 77%)</td>
              <td>More than three in four H-4 visas go to Indian nationals.</td>
            </tr>
            <tr>
              <td>Next largest, FY2025</td>
              <td>Mexico 7,349; China 4,451; Philippines 2,700</td>
              <td>India dominates; no other country is close.</td>
            </tr>
            <tr>
              <td>H-4 EADs approved, FY2025</td>
              <td>25,193 initial; 53,942 renewals</td>
              <td>Work permits are a large but separate track — see the EAD section below.</td>
            </tr>
            <tr>
              <td>Children facing age-out</td>
              <td>About 224,000 &ldquo;Documented Dreamers&rdquo; (2026 estimate)</td>
              <td>Children of legal temporary workers at risk of losing status at 21.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The India number matters for this guide&apos;s audience: most
        H-4 families reading it are Indian families, and most of the
        consular practicalities below — appointment backlogs, document
        scrutiny, marriage proof — bite hardest at Indian consulates.
      </p>

      <h2>What changed for H-4 in 2025–2026 — read this first</h2>
      <p>
        Several policy shifts since 2025 have changed H-4
        practicalities. Older guides — and older advice from friends —
        still describe a world that no longer exists. Here is the
        current picture.
      </p>
      <p>
        <strong>Third-country stamping largely closed (September 6,
        2025).</strong> The State Department directed nonimmigrant
        visa applicants to schedule interviews in their country of
        nationality or residence, and to be able to demonstrate
        residence in the country of application if applying on that
        basis. The old workaround — an Indian H-1B family flying to
        Toronto or Mexico for a faster appointment — is generally no
        longer available: living in the US does not make Canada or
        Mexico your country of residence for this guidance. The
        Department warns that applying outside your country of
        nationality or residence can make qualifying harder, mean a
        significantly longer wait, and that fees paid there are not
        refunded or transferred. Limited exceptions (for example
        diplomatic/official and A, G, C-2, C-3, and NATO applicants)
        do not cover ordinary H-4 stamping.
      </p>
      <p>
        <strong>H-4 dropbox is closed; in-person interviews are
        generally required (October 1, 2025).</strong> Under the
        State Department&apos;s September 18, 2025 interview-waiver
        update, effective October 1, 2025, all nonimmigrant visa
        applicants — including applicants under 14 and over 79 —
        generally require an in-person interview. H-4 is not on the
        exception list: the remaining categories are specified
        diplomatic/official classes (A-1, A-2, most C-3, G-1 to G-4,
        NATO-1 to NATO-6, TECRO E-1), diplomatic- or official-type
        visas, and certain B-1/B-2 or Mexican border-crossing-card
        renewals and H-2A renewals within 12 months of the prior
        visa&apos;s expiration. There is no H-4 interview-waiver
        (&ldquo;dropbox&rdquo;) route to plan around, including for
        renewals and children. Guides still describing H-4 dropbox
        are describing the old rule.
      </p>
      <p>
        <strong>Domestic visa renewal is not a current option.</strong>{" "}
        The State Department&apos;s limited pilot let certain H-1B
        holders renew a visa stamp inside the US in early 2024; that
        pilot has concluded, and it was not a general H-4 route. Do
        not plan on renewing an H-4 stamp inside the US. H-4 stamping
        happens at a consulate abroad; the in-US route is a change or
        extension of <em>status</em> (Form I-539), which is not the
        same thing as a stamp — see the stamp-vs-status explainer
        above.
      </p>
      <p>
        <strong>Online-presence review (December 15, 2025).</strong>{" "}
        The State Department expanded online-presence review to all
        H-1B applicants and their H-4 dependents, and instructs H-1B
        and H-4 applicants to set the privacy settings on all social
        media profiles to &ldquo;public&rdquo; to facilitate that
        vetting. Build that step into stamping preparation; a private
        profile is no longer the default assumption.
      </p>
      <p>
        <strong>Executive Order 14442 screening (December 9,
        2026).</strong> Executive Order 14442, &ldquo;Protecting
        Americans from Foreign Extremism,&rdquo; directs consular
        officers, in adjudicating visa applications generally —
        which includes H-4 stamping — to consider whether the
        applicant has engaged in, incited, or expressed support for
        listed conduct, including sex crimes, human or sex
        trafficking, violence against women or law-enforcement
        officers, false statements to obtain government benefits or
        defraud the government, and hostility to Americans as a
        group. The order itself adds no new H-4 form or fee, and we
        found no State Department or USCIS implementing guidance for
        it as of December 26, 2026 — so expect screening questions
        and online-presence review to matter, check your
        consulate&apos;s instructions, and read our{" "}
        <Link
          href="/blog/h1b-visa-screening-executive-order-2026"
          className="text-blue-700 underline underline-offset-2"
        >
          Executive Order 14442 screening guide
        </Link>{" "}
        for the full text and status.
      </p>
      <p>
        A separate change belongs to the work-permit track, not the visa
        track, but families confuse the two constantly: automatic EAD
        extensions ended for renewals filed on or after October 30,
        2025. That is covered in the EAD section below and in full in
        our{" "}
        <Link
          href="/blog/h4-ead-guide"
          className="text-blue-700 underline underline-offset-2"
        >
          H-4 EAD guide
        </Link>
        .
      </p>

      <h2>Getting the H-4 stamp abroad, step by step</h2>
      <p>
        This is the route for dependents outside the US, or inside the
        US who travel abroad and need a new stamp to return. The
        sequence is the same at every consulate; only wait times and
        local instructions differ.
      </p>
      <p>
        <strong>Step 1 — Complete Form DS-160.</strong> Every applicant
        needs their own DS-160, including children — even infants.
        Fill it online at the State Department&apos;s Consular
        Electronic Application Center, and print the confirmation page.
        Check every answer against the principal&apos;s petition:
        DS-160 inconsistencies are one of the most common triggers for
        extra scrutiny and administrative processing later.
      </p>
      <p>
        <strong>Step 2 — Pay the visa fee, and budget for the Visa
        Integrity Fee.</strong> The H-category Machine Readable Visa
        (MRV) fee is $205 per applicant. It is non-refundable, even
        if the visa is refused. Separately, federal law (8 U.S.C.
        1806) provides for a Visa Integrity Fee of at least $250,
        payable at visa issuance and adjusted for inflation in later
        fiscal years. Collection is unverified: as of December 26,
        2026 it did not appear on the State Department&apos;s
        published fee schedule and we found no official start date,
        so do not treat $205 + $250 as a confirmed price today — but
        budget at least $250 per person in case your post begins
        collecting it, and only ever pay through official consular
        channels. Confirm the current fees on the State
        Department&apos;s fee page and your consulate&apos;s
        instructions before paying.
      </p>
      <p>
        <strong>Step 3 — Book the appointment.</strong> Create a
        profile on your consulate&apos;s scheduling system and book the
        interview (and biometrics, where the post requires it
        separately). Book in your country of nationality or legal
        residence — see the 2025 changes above. Appointment backlogs
        vary wildly by post; Indian consulates have been among the
        most backlogged, so book as early as your travel allows.
      </p>
      <p>
        <strong>Step 4 — Attend the interview.</strong> Bring every
        document in the checklist below, in original plus one copy
        where noted. Interviews for H-4 are usually short and focused
        on two things: the relationship to the principal, and the
        principal&apos;s current employment. The question bank below
        lists what to expect.
      </p>
      <p>
        <strong>Step 5 — Receive the stamp and check your I-94 on
        entry.</strong> If approved, the passport is returned with the
        visa foil, usually within a few business days. On entry to the
        US, check the I-94 record immediately — the I-94 date, not the
        stamp&apos;s expiry, is how long you may stay. If the I-94
        date is shorter than expected, raise it with CBP at the airport
        before leaving, not weeks later.
      </p>

      <h2>Documents checklist — what to carry to the consulate</h2>
      <p>
        Officers check different documents for H-4 than for H-1B. The
        relationship proof and the principal&apos;s employment evidence
        matter more than anything else. Use this as a packing list.
      </p>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <thead>
            <tr>
              <th scope="col">Document</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Passport valid for the intended stay (see note)</td>
              <td>
                General rule: valid six months beyond the intended
                stay. India is on CBP&apos;s Six-Month Club list, so
                an Indian passport need only be valid for the
                intended period of stay — but admission and extensions
                cannot run past passport expiry, so renewing early is
                still prudent. Carry old passports too, if they hold
                prior US visas.
              </td>
            </tr>
            <tr>
              <td>DS-160 confirmation page (one per applicant)</td>
              <td>Separate DS-160 for every applicant, including minors.</td>
            </tr>
            <tr>
              <td>Visa appointment confirmation letter</td>
              <td>Print it; carry a copy as well.</td>
            </tr>
            <tr>
              <td>Marriage certificate (spouse) — original + copy</td>
              <td>The single most scrutinized H-4 document.</td>
            </tr>
            <tr>
              <td>Extra marriage proof if married under 2 years</td>
              <td>Wedding photos, joint bank account, joint lease.</td>
            </tr>
            <tr>
              <td>Birth certificates (children)</td>
              <td>Proves the parent-child relationship and the child&apos;s age.</td>
            </tr>
            <tr>
              <td>Principal&apos;s I-797 approval notice (copy)</td>
              <td>Proves the principal holds valid H status.</td>
            </tr>
            <tr>
              <td>Principal&apos;s recent pay stubs (last 3)</td>
              <td>Proves the principal is actually employed as petitioned.</td>
            </tr>
            <tr>
              <td>Principal&apos;s employment verification letter</td>
              <td>Job title, salary, and current employment confirmation.</td>
            </tr>
            <tr>
              <td>Copy of the principal&apos;s visa stamp</td>
              <td>Or the approval notice, if traveling together for a first stamping.</td>
            </tr>
            <tr>
              <td>Passport bio page copy (principal)</td>
              <td>Consulates sometimes ask for it alongside the I-797.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Bringing too much documentation is rarely a problem. Bringing
        too little — especially a missing marriage certificate or a
        missing I-797 copy — is one of the fastest routes to a
        221(g) document request and a delayed stamp.
      </p>

      <h2>Stamping together or separately — there is no H-4 dropbox</h2>
      <p>
        Families usually stamp in one of two patterns. Each has its
        own practicalities — and neither is a dropbox renewal.
      </p>
      <p>
        <strong>Together with the principal.</strong> The simplest
        pattern: the whole family attends together, and the
        principal&apos;s documents are right there. Officers can verify
        the relationship and the employment in one conversation.
      </p>
      <p>
        <strong>Separately, principal already in the US.</strong> The
        dependent attends alone and carries copies of everything the
        principal would have shown: I-797, pay stubs, employment
        letter, visa stamp. This is the pattern where missing paperwork
        hurts most, because there is no principal in the room to fill
        the gap.
      </p>
      <p>
        <strong>Renewal by interview waiver (&ldquo;dropbox&rdquo;) —
        closed for H-4.</strong>{" "}
        Under the old rules, some H-4 renewals could be issued
        without an interview. That ended for H-4 under the State
        Department&apos;s September 18, 2025 update, effective
        October 1, 2025: H-4 is not among the interview-waiver
        categories, so plan on an in-person interview for a first
        stamp and for a renewal alike, including for children under
        14. If a scheduling site or an older guide suggests H-4
        dropbox, treat it as outdated and follow your
        consulate&apos;s current instructions.
      </p>

      <h2>The interview — questions to expect</h2>
      <p>
        H-4 interviews are usually shorter than H-1B interviews, and
        the questions cluster around the relationship and the
        principal — not around the dependent&apos;s own qualifications.
        Prepare short, consistent answers to these:
      </p>
      <ul>
        <li>How are you related to the principal, and when did you marry?</li>
        <li>Where does your spouse work, and what do they do?</li>
        <li>What is your spouse&apos;s salary?</li>
        <li>Where will you live in the US?</li>
        <li>Are you traveling together or joining later?</li>
        <li>Have you been to the US before, and on which visa?</li>
        <li>Do you plan to work or study in the US?</li>
        <li>For children: who are your parents, and where do they work?</li>
      </ul>
      <p>
        Two honesty notes. First, &ldquo;do you plan to work&rdquo; is
        not a trick question — the correct answer for an H-4 holder
        without an EAD is no, and claiming otherwise can create a
        record that hurts a later EAD application. Second, your answers
        must match the petition and the DS-160 exactly. A salary figure
        that differs from the LCA, or a work location that differs
        from the petition, is how a routine interview turns into
        administrative processing.
      </p>

      <p>
        One legal point shapes the whole interview for H-1B families:
        dual intent is recognized for H-1B and its H-4 family. The
        INA 214(b) presumption of immigrant intent — the
        &ldquo;prove your ties home&rdquo; test applied to visitor and
        student visas — is not applied to the spouse and children of
        an H-1B worker in that way. Under the State
        Department&apos;s Foreign Affairs Manual (9 FAM 402.10), H-4
        family members of an H-1B worker are subject to INA 214(b)
        only if they have not established a bona fide relationship
        to the principal. That is why the interview focuses on the
        relationship and the principal&apos;s status, not on home
        ties or a pending green-card case. The distinction matters:
        H-4 dependents of H-1B1, H-2A, H-2B, or H-3 principals do
        not share that treatment and may have to show a residence
        abroad they do not intend to abandon.
      </p>

      <h2>Changing to or extending H-4 inside the US (Form I-539)</h2>
      <p>
        Dependents already in the US do not need a consulate to get or
        keep H-4 status. They file Form I-539 with USCIS — to change
        from another status to H-4, or to extend H-4 when the
        principal&apos;s H-1B is extended. Each dependent needs their
        own I-539A supplement where applicable, and the filing should
        include proof of the relationship and of the principal&apos;s
        current status.
      </p>
      <p>
        File before the current status expires. A timely filed I-539
        extension lets you remain in an authorized period of stay while
        USCIS decides, even if the old I-94 date passes. It does not
        grant work authorization — that needs a separate EAD
        application, covered below.
      </p>
      <p>
        <strong>One family fee on paper; a fee each online.</strong>{" "}
        Do not confuse the H-1B principal with the I-539 principal
        applicant. On a paper Form I-539, one dependent is the
        principal applicant and the spouse and unmarried children
        under 21 in the same status can be included as co-applicants,
        each on a Form I-539A, for a single filing fee — there is no
        extra I-539 fee per co-applicant. Online filing is different:
        USCIS accepts an online I-539 only from an applicant applying
        alone, without co-applicants, so family members filing online
        file separate applications and pay the online fee for each
        one. On the USCIS fee schedule (Form G-1055, edition
        11/30/26) the general I-539 fee is $470 on paper and $420
        online — so for most families the paper route is both the
        joint route and, once two or more dependents are included,
        the cheaper one. Filing the I-539 alongside the
        principal&apos;s Form I-129 does not merge the fees; each
        form carries its own.
      </p>
      <p>
        <strong>Bundling:</strong> when the principal files an H-1B
        extension, the family&apos;s I-539 applications are often filed
        together with it. Bundling keeps the cases aligned, but it does
        not guarantee aligned decisions — the H-4 cases can lag behind
        the principal&apos;s approval. Do not assume premium
        processing on the principal&apos;s H-1B petition buys a
        premium clock for the H-4 extension: USCIS&apos;s current
        premium-processing availability list for Form I-539 covers
        change-of-status requests to F-1, F-2, M-1, M-2, J-1, and
        J-2, not an H-4 extension, so check current USCIS
        premium-processing eligibility before assuming anything
        about timing.
      </p>
      <p>
        <strong>Travel while an application is pending:</strong> this
        is where families get hurt. Leaving the US while a{" "}
        <em>change</em> of status application is pending generally
        abandons it. Leaving while an <em>extension</em> is pending is
        less absolute, but returning requires a valid H-4 visa stamp —
        which means a consulate trip and a new interview. Do not book
        international travel while an I-539 is pending without checking
        the consequences for that specific filing first.
      </p>

      <h2>Staying in status — and the 60-day grace period</h2>
      <p>
        H-4 status follows the principal. If the principal&apos;s
        employment ends, the principal gets a discretionary grace
        period of up to 60 days (or until the I-94 expires, whichever
        is sooner) to find a new sponsor, change status, or depart —
        and the dependents&apos; clock runs with the principal&apos;s.
        The grace period is not work authorization for anyone in the
        family, and it is not an extension of status. It is time to
        act, nothing more. Our{" "}
        <Link
          href="/blog/h1b-grace-period"
          className="text-blue-700 underline underline-offset-2"
        >
          H-1B grace-period guide
        </Link>{" "}
        covers the principal&apos;s side in full; the family side
        follows the same dates.
      </p>
      <p>
        <strong>That grace period is proposed for elimination — but
        the proposal is not law.</strong> On September 11, 2026, DHS
        published a notice of proposed rulemaking, &ldquo;Eliminating
        the Discretionary 60-Day Grace Period&rdquo; (91 FR 57807),
        proposing to remove the regulation at 8 CFR 214.1(l)(2) for
        classifications including H-1B and their dependents. Comments
        closed on November 10, 2026. As of December 26, 2026 it
        remained a proposal, not a final rule, so the up-to-60-day
        discretionary period described above is still the current
        rule — but families should not build a long-term plan on it
        surviving, and should re-check its status before relying on
        it after a job loss.
      </p>
      <p>
        If the principal changes employers (an H-1B transfer), H-4
        status does not end just because the employer changed. H-4
        attaches to the principal&apos;s H status and the
        relationship, not to a particular company, so dependents
        remain in H-4 status while their own I-94 is still valid and
        the principal maintains H-1B status — no new Form I-539 is
        required solely because of the transfer. What a transfer
        does not do is extend the dependents&apos; I-94: if the new
        petition runs past the family&apos;s I-94 date, an I-539
        extension is still needed before that date to align the
        family with the longer period, and many families file it
        alongside the transfer for exactly that reason. If the
        principal changes to a different visa category altogether,
        the dependents need a matching change — H-4 only attaches to
        H status.
      </p>
      <p>
        Keep a status calendar for the whole family: every I-94 expiry
        date, every petition validity date, and every pending
        filing&apos;s receipt date. Most H-4 status problems are not
        legal puzzles — they are missed dates.
      </p>

      <h2>Work, study, and daily life on H-4</h2>
      <p>
        H-4 is a residence status, not a work status. Within that
        frame, daily life is fairly broad — but the boundaries are
        strict, and crossing them has consequences.
      </p>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <thead>
            <tr>
              <th scope="col">Activity</th>
              <th scope="col">On H-4?</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Live in the US</td>
              <td>Yes</td>
              <td>For as long as the principal keeps valid H status.</td>
            </tr>
            <tr>
              <td>Work for any employer</td>
              <td>Only with an EAD</td>
              <td>See the EAD section below. Without an EAD, no employment at all — not even remote work for a foreign employer.</td>
            </tr>
            <tr>
              <td>Study full-time or part-time</td>
              <td>Yes</td>
              <td>No student visa needed. But no CPT or OPT on H-4 — practical training needs F-1 status.</td>
            </tr>
            <tr>
              <td>Open a bank account, get a driving license</td>
              <td>Yes</td>
              <td>Rules vary by state and bank; carry passport, I-94, and proof of address.</td>
            </tr>
            <tr>
              <td>Social Security Number</td>
              <td>Only with work authorization</td>
              <td>Without an EAD, apply for an ITIN instead for tax filing.</td>
            </tr>
            <tr>
              <td>Travel abroad and return</td>
              <td>With a valid stamp</td>
              <td>Re-entry needs a valid H-4 visa stamp plus the principal in valid status.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        In-state tuition is the one item that varies enough to deserve
        its own check: some states grant it to H-4 dependents, others
        do not, and the rules change. Confirm with the specific
        university before budgeting around it.
      </p>

      <h2>Work authorization — the short version</h2>
      <p>
        This section is deliberately short, because the full subject
        already has its own guide. If you need the work-permit process,
        read our{" "}
        <Link
          href="/blog/h4-ead-guide"
          className="text-blue-700 underline underline-offset-2"
        >
          H-4 EAD guide
        </Link>
        . The summary is:
      </p>
      <ul>
        <li>
          H-4 status alone never authorizes work — not for spouses, not
          for children, not for remote work, not for self-employment.
        </li>
        <li>
          Only certain spouses can apply for an EAD: those whose
          principal has an approved I-140, or whose principal holds
          H-1B status extended beyond six years under AC21.
        </li>
        <li>
          H-4 children cannot get work authorization through this rule
          at any age.
        </li>
        <li>
          Renewals filed on or after October 30, 2025 no longer carry
          an automatic extension: if the card expires before USCIS
          approves the renewal, work must stop until the new card
          arrives.
        </li>
      </ul>
      <p>
        Everything else — the two qualifying paths in detail, the
        I-765 filing steps, the fee, and honest processing times —
        lives in the EAD guide, and this guide links there rather than
        repeating it.
      </p>

      <h2>When a child turns 21 — the age-out playbook</h2>
      <p>
        This is the section families find too late, so read it first if
        you have a teenage child on H-4. The rule is simple and
        unforgiving: H-4 eligibility ends on the 21st birthday. There
        is no extra grace period in the age rule, and the Child Status
        Protection Act (CSPA) — often mentioned in this context — helps
        green-card cases, not H-4 status itself. Do not let anyone tell
        you CSPA &ldquo;freezes&rdquo; H-4 age. It does not.
      </p>
      <p>
        <strong>The CSPA change families miss:</strong> even in the
        green-card case, filing Form I-485 early under the Visa
        Bulletin Dates for Filing chart no longer locks in a
        child&apos;s CSPA age by itself. Under USCIS policy effective
        for adjustment applications filed on or after August 15, 2025,
        a visa becomes available for CSPA age calculation based on
        the <strong>Final Action Dates</strong> chart — the same chart
        the State Department uses — not the Dates for Filing chart
        USCIS may designate for accepting I-485s in a given month.
        USCIS applies the earlier February 14, 2023 policy to
        adjustment applications pending before August 15, 2025. The
        child must still seek to acquire lawful permanent residence
        within one year of visa availability. So a Dates-for-Filing
        filing can still bring EAD and advance-parole benefits, but
        do not count it as freezing CSPA age; run the Final Action
        math with counsel before a child nears 21.
      </p>
      <p>
        Work backwards from the 21st birthday, not forwards from today:
      </p>

      <div>
        <svg
          role="img"
          viewBox="0 0 720 340"
          width="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>
            H-4 age-out timeline: 12 plus months before 21 choose the
            next status, 6 to 12 months before get the I-20, before 21
            file Form I-539 to F-1, at 21 H-4 ends
          </title>
          <line x1="60" y1="84" x2="660" y2="84" stroke="#cbd5e1" strokeWidth="3" />
          <text x="100" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">12+ months</text>
          <text x="100" y="52" textAnchor="middle" fontSize="12" fill="#334155">before 21</text>
          <circle cx="100" cy="84" r="18" fill="#1d4ed8" />
          <text x="100" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">1</text>
          <text x="280" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">6–12 months</text>
          <text x="280" y="52" textAnchor="middle" fontSize="12" fill="#334155">before 21</text>
          <circle cx="280" cy="84" r="18" fill="#1d4ed8" />
          <text x="280" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">2</text>
          <text x="460" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">Before 21</text>
          <text x="460" y="52" textAnchor="middle" fontSize="12" fill="#334155">file on time</text>
          <circle cx="460" cy="84" r="18" fill="#1d4ed8" />
          <text x="460" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">3</text>
          <text x="640" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">21st birthday</text>
          <text x="640" y="52" textAnchor="middle" fontSize="12" fill="#dc2626">H-4 ends</text>
          <circle cx="640" cy="84" r="18" fill="#dc2626" />
          <text x="640" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">4</text>
          <rect x="23" y="120" width="154" height="140" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="35" y="148" fontSize="13" fontWeight="700" fill="#0f172a">Choose the</text>
          <text x="35" y="166" fontSize="13" fontWeight="700" fill="#0f172a">next status</text>
          <text x="35" y="188" fontSize="12" fill="#334155">Usually F-1 for a</text>
          <text x="35" y="206" fontSize="12" fill="#334155">child in school;</text>
          <text x="35" y="224" fontSize="12" fill="#334155">check F-1 work</text>
          <text x="35" y="242" fontSize="12" fill="#334155">limits early</text>
          <rect x="203" y="120" width="154" height="140" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="215" y="148" fontSize="13" fontWeight="700" fill="#0f172a">Get the I-20</text>
          <text x="215" y="166" fontSize="13" fontWeight="700" fill="#0f172a">and apply</text>
          <text x="215" y="188" fontSize="12" fill="#334155">School issues the</text>
          <text x="215" y="206" fontSize="12" fill="#334155">I-20; confirm the</text>
          <text x="215" y="224" fontSize="12" fill="#334155">school timeline</text>
          <rect x="383" y="120" width="154" height="140" rx="12" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
          <text x="395" y="148" fontSize="13" fontWeight="700" fill="#0f172a">File I-539</text>
          <text x="395" y="166" fontSize="13" fontWeight="700" fill="#0f172a">to F-1</text>
          <text x="395" y="188" fontSize="12" fill="#334155">Change of status</text>
          <text x="395" y="206" fontSize="12" fill="#334155">must be filed</text>
          <text x="395" y="224" fontSize="12" fill="#334155">before 21</text>
          <rect x="563" y="120" width="154" height="140" rx="12" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
          <text x="575" y="148" fontSize="13" fontWeight="700" fill="#0f172a">New status</text>
          <text x="575" y="166" fontSize="13" fontWeight="700" fill="#0f172a">must be in place</text>
          <text x="575" y="188" fontSize="12" fill="#334155">No extra grace</text>
          <text x="575" y="206" fontSize="12" fill="#334155">period in the</text>
          <text x="575" y="224" fontSize="12" fill="#334155">age rule itself</text>
          <rect x="20" y="276" width="680" height="44" rx="8" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1" />
          <text x="36" y="303" fontSize="13" fill="#991b1b">CSPA does NOT freeze H-4 age — it helps green-card cases, not H-4 status.</text>
        </svg>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        Figure: the age-out timeline — plan backwards from the 21st
        birthday, and file the change of status before it.
      </p>

      <ul>
        <li>
          <strong>12+ months before 21:</strong> choose the next
          status. For most children in school, that is F-1 student
          status: get the I-20 from the school, understand the
          F-1 work limits (on-campus work, and CPT/OPT only under F-1
          rules), and confirm the school&apos;s timeline.
        </li>
        <li>
          <strong>6–12 months before 21:</strong> file the change of
          status (Form I-539, from H-4 to F-1) with enough lead time
          for USCIS processing. A change filed too late, or denied
          after 21, leaves no H-4 to fall back on. Premium processing
          is an option for this filing — unlike an H-4 extension, a
          Form I-539 seeking a change to F-1 is on USCIS&apos;s
          premium-processing list ($2,075 Form I-907 fee; action
          within 30 business days once prerequisites, including
          biometrics, are met) — but it speeds a decision, it does
          not guarantee approval, and it is no substitute for filing
          well before the birthday. Note also that F-1, unlike H-4
          of an H-1B worker, requires nonimmigrant intent and a
          residence abroad the student does not intend to abandon,
          so a pending family green-card case needs advice before
          this route is chosen.
        </li>
        <li>
          <strong>Before 21, always:</strong> keep the child&apos;s
          status unbroken. Any gap — an expired I-94, a denied filing
          with no backup — can complicate every later application,
          including the green-card case the family may be pursuing.
        </li>
      </ul>
      <p>
        The human scale of this problem is large: the American
        Immigration Council estimated about 224,000 &ldquo;Documented
        Dreamers&rdquo; — children of legal temporary workers, many of
        them H-1B families — facing the prospect of having to leave
        the US if they cannot secure another status by 21. If your
        family is also in a green-card process, coordinate the
        age-out plan with that case&apos;s priority date and attorney
        — the two timelines interact, and the right move depends on
        both.
      </p>

      <h2>Refusal, 221(g), and delays</h2>
      <p>
        A refused H-4 stamp is not always a denied case, and the most
        common confusion in this whole area has a name: 221(g).
      </p>
      <p>
        Section 221(g) of the Immigration and Nationality Act lets a
        consular officer pause a visa case when more evidence is
        needed — missing documents, or additional administrative
        processing such as background checks. The passport is usually
        returned, and the case stays open. That is a hold, not a final
        denial, and most 221(g) cases resolve once the documents arrive
        or the checks finish — commonly within two to six months,
        though some take longer.
      </p>
      <p>
        The confusion comes from the status screen: since March 2020,
        the State Department&apos;s CEAC tracker shows cases under
        administrative processing as &ldquo;Refused.&rdquo; That label
        alarms families, but in a 221(g) case it usually means the
        review is still open, not that the visa is finally denied. The
        letter handed over at the interview — not the CEAC label —
        tells you which situation applies and what, if anything, you
        must submit.
      </p>
      <p>
        If the letter requests documents, you have one year from the
        refusal date to submit them; within that year the case reopens
        without a new DS-160 or a second fee. After it, both are
        required. Do not book a new interview unless the consulate
        tells you to — it can complicate the record. And keep the
        principal&apos;s petition valid through the delay: a long
        221(g) wait can outlast a petition validity period, in which
        case the petitioner may need to extend or refile.
      </p>
      <p>
        A true refusal is different. For the spouse and children of
        an H-1B worker, dual intent is recognized, so a refusal
        should not rest on the INA 214(b) immigrant-intent
        presumption or on weak home ties the way a visitor-visa
        refusal does: under 9 FAM 402.10, H-4 family members of an
        H-1B worker are subject to INA 214(b) only if they have not
        established a bona fide relationship to the principal, and a
        214(b) citation in an H-4 case usually signals that the
        officer was not satisfied about the relationship or the
        principal&apos;s qualifying status. (H-4 dependents of
        H-1B1, H-2A, H-2B, or H-3 principals are not in the same
        position and may have to show a residence abroad.) A 212(a)
        ineligibility is a separate, substantive ground. Either way,
        get the refusal grounds in writing and take advice before
        reapplying — reapplying unchanged usually produces the same
        result.
      </p>

      <h2>Fees and forms at a glance</h2>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Figure / form</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>DS-160 (consular application)</td>
              <td>Online form, one per applicant</td>
              <td>Required for every H-4 stamp, including children.</td>
            </tr>
            <tr>
              <td>MRV visa fee (H-category)</td>
              <td>$205</td>
              <td>Non-refundable. Confirm on the State Department fee page before paying.</td>
            </tr>
            <tr>
              <td>Visa Integrity Fee (at issuance, if collected)</td>
              <td>At least $250 per person in law</td>
              <td>8 U.S.C. 1806, inflation-adjusted after FY2025. Collection unverified as of December 26, 2026 — not on the State Department fee schedule and no official start date found. Budget for it; do not treat it as a confirmed current charge.</td>
            </tr>
            <tr>
              <td>Form I-539 (in-US change/extension)</td>
            <td>$470 paper / $420 online</td>
            <td>General filing fee on USCIS Form G-1055, edition 11/30/26 — confirm before filing. Paper: one fee covers the principal applicant plus co-applicants on Form I-539A. Online: solo applicants only, so each family member filing online pays separately. Accepted form edition as of December 26, 2026 is 08/28/24; USCIS is not accepting the 09/15/26 edition until further notice after the November 16, 2026 court order.</td>
            </tr>
            <tr>
              <td>Form I-765 (EAD, spouses only)</td>
              <td>See the EAD guide</td>
              <td>Standalone fee $520 paper; category (c)(26) is not accepted online, so the $470 online I-765 price does not apply — see the EAD guide.</td>
            </tr>
            <tr>
              <td>Premium processing (Form I-907)</td>
              <td>$2,075 for an I-539 change to F-1</td>
              <td>Available for a Form I-539 change of status to F-1, F-2, M-1, M-2, J-1, or J-2 (30 business days after prerequisites). An H-4 extension is not on USCIS&apos;s current I-539 premium list, and premium on the principal&apos;s H-1B petition does not by itself buy a premium clock for the H-4 case.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Fees and filing addresses change. Confirm every figure on the
        linked official pages in the Sources section before filing —
        a fee paid at the wrong amount is one of the most avoidable
        causes of a rejected filing.
      </p>

      <h2>Mistakes that cause delays or refusals</h2>
      <ul>
        <li>
          <strong>Missing marriage or birth proof.</strong> The
          original marriage certificate (spouse) or birth certificate
          (child) is the foundation of the case. Copies alone, or a
          missing certificate, invite a 221(g) document request.
        </li>
        <li>
          <strong>Answers that do not match the petition.</strong> A
          salary, job title, or work location in the interview or
          DS-160 that differs from the principal&apos;s LCA and
          petition turns a routine case into administrative processing.
        </li>
        <li>
          <strong>Planning around dropbox or third-country
          stamping.</strong> H-4 dropbox closed on October 1, 2025 and
          third-country stamping largely closed in September 2025.
          Plan for an in-person interview in your country of
          nationality or residence.
        </li>
        <li>
          <strong>Traveling while an I-539 is pending.</strong> A
          change-of-status application is generally abandoned by
          departure. Check before booking, every time.
        </li>
        <li>
          <strong>Starting the age-out plan too late.</strong> A
          change to F-1 needs months of lead time. The 21st birthday
          is a deadline, not a reminder.
        </li>
        <li>
          <strong>Working without an EAD.</strong> H-4 status alone
          authorizes no employment — including remote work and
          self-employment. Unauthorized work can damage later
          immigration benefits for the whole family.
        </li>
        <li>
          <strong>Ignoring the I-94.</strong> The stamp gets you in;
          the I-94 decides how long you may stay. Check it after every
          entry.
        </li>
      </ul>

      <h2>Frequently Asked Questions</h2>

      <h3>What is an H-4 visa?</h3>
      <p>
        The H-4 is the dependent visa for the spouse and unmarried
        children under 21 of an H-category worker, most commonly an
        H-1B worker. It lets them live in the US for as long as the
        principal keeps valid status. It is not a work visa and it is
        not independent of the principal&apos;s status.
      </p>

      <h3>Who can apply for an H-4 visa?</h3>
      <p>
        A lawful spouse and unmarried children under 21 of an H-1B,
        H-1B1, H-2A, H-2B, or H-3 worker. Parents, siblings, unmarried
        partners, and children who have turned 21 or married cannot
        qualify, regardless of the relationship.
      </p>

      <h3>Can H-4 visa holders work in the US?</h3>
      <p>
        Not on H-4 status alone. Only certain spouses — those whose
        principal has an approved I-140, or holds H-1B status extended
        beyond six years under AC21 — can apply for an Employment
        Authorization Document (EAD). H-4 children cannot work under
        this rule at any age. See our{" "}
        <Link
          href="/blog/h4-ead-guide"
          className="text-blue-700 underline underline-offset-2"
        >
          H-4 EAD guide
        </Link>{" "}
        for the full process.
      </p>

      <h3>How do I apply for an H-4 visa stamp?</h3>
      <p>
        Complete Form DS-160 (one per applicant, including children),
        pay the $205 H-category visa fee (and budget at least $250
        per person for the Visa Integrity Fee if collection begins —
        it was unverified as of December 26, 2026), book an interview at a
        consulate in your country of nationality or legal residence,
        attend with the documents in the checklist above, and check
        your I-94 record after entry.
      </p>

      <h3>What documents do I need for H-4 stamping?</h3>
      <p>
        Passport valid for the intended stay (India is on the
        Six-Month Club list, so the extra six months are not
        required for Indian passports), DS-160 confirmation, appointment
        letter, the marriage certificate (original + copy) for a
        spouse or birth certificates for children, and the
        principal&apos;s I-797 approval notice, recent pay stubs,
        employment verification letter, and visa stamp copy. Extra
        marriage proof helps if the marriage is under two years old.
        The full checklist is in the documents section above.
      </p>

      <h3>Can I get my H-4 stamp in Canada or Mexico?</h3>
      <p>
        Generally no. Since September 6, 2025, the State Department
        directs nonimmigrant applicants to schedule interviews in
        their country of nationality or residence, and to be able to
        demonstrate residence there if applying on that basis.
        Living in the US does not make Canada or Mexico your country
        of residence for this guidance, and the Department warns
        that applying elsewhere can make qualifying harder, take
        significantly longer, and that fees paid there are not
        refunded or transferred.
      </p>

      <h3>Is dropbox available for H-4 renewals?</h3>
      <p>
        No. Under the State Department&apos;s September 18, 2025
        interview-waiver update, effective October 1, 2025, H-4 is
        not an interview-waiver category, so H-4 applicants —
        including renewals and children under 14 — generally require
        an in-person interview. Plan for the interview; do not plan
        around dropbox.
      </p>

      <h3>How do I extend H-4 status inside the US?</h3>
      <p>
        File Form I-539 with USCIS before the current status expires,
        with proof of the relationship and of the principal&apos;s
        current status. A timely filing lets you remain in an
        authorized period of stay while USCIS decides. It does not
        grant work authorization.
      </p>

      <h3>How long does H-4 processing take?</h3>
      <p>
        Consular stamping usually takes days to a few weeks after the
        interview, but appointment backlogs vary widely by post and
        can add months. In-US I-539 processing is measured in months
        and varies by service center. A 221(g) administrative-processing
        hold commonly resolves within two to six months but has no
        fixed deadline.
      </p>

      <h3>What happens if the H-1B worker loses their job?</h3>
      <p>
        The dependents&apos; clock follows the principal&apos;s. The
        principal gets a discretionary grace period of up to 60 days
        (or until the I-94 expires, whichever is sooner) to find a new
        sponsor, change status, or depart — and the family must act
        within the same window. The grace period is not work
        authorization for anyone. DHS proposed eliminating this
        grace period on September 11, 2026 (91 FR 57807); as of
        December 26, 2026 that was still a proposal, not a final
        rule, so re-check its status before relying on the period.
      </p>

      <h3>What happens when my child turns 21 on H-4?</h3>
      <p>
        H-4 eligibility ends on the 21st birthday. Plan 12+ months
        ahead: for most children in school, the next status is F-1,
        which needs an I-20 and a Form I-539 change-of-status filing
        before the birthday, with enough lead time. Premium
        processing is available for that I-539 change to F-1
        ($2,075; 30 business days after prerequisites), but it does
        not guarantee approval. The Child Status Protection Act helps green-card
        cases — it does not freeze H-4 age. See the age-out playbook
        above.
      </p>

      <h3>What does 221(g) mean for my H-4 case?</h3>
      <p>
        It means the consular officer paused the case for more
        evidence or additional checks. It is a hold, not a final
        denial. The CEAC tracker showing &ldquo;Refused&rdquo; during
        administrative processing is normal since March 2020 and does
        not mean the case is finally denied. If documents were
        requested, you have one year to submit them.
      </p>

      <h3>Can H-4 dependents study in the US?</h3>
      <p>
        Yes — full-time or part-time, without a student visa. But
        there is no CPT or OPT on H-4: practical training requires
        F-1 status. In-state tuition rules vary by state and
        university, so confirm with the specific school.
      </p>

      <h3>Do H-4 holders get a Social Security Number?</h3>
      <p>
        Only with work authorization — that is, only a spouse holding
        a valid H-4 EAD. Without an EAD, apply for an Individual
        Taxpayer Identification Number (ITIN) instead for tax filing.
      </p>

      <h2>Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — H-1B Specialty Occupations
          </a>{" "}
          — H-4 classification: the spouse and unmarried children
          under 21 of an H-1B worker may seek admission in H-4.
        </li>
        <li>
          <a
            href="https://www.uscis.gov/i-539"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — Form I-539, Application to Extend/Change
            Nonimmigrant Status
          </a>{" "}
          — in-US extension and change of status, filing instructions,
          and current fee schedule (Form G-1055).
        </li>
        <li>
          <a
            href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/employment-authorization-for-certain-h-4-dependent-spouses"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — Employment Authorization for Certain H-4 Dependent Spouses
          </a>{" "}
          — H-4 dependents are not automatically employment
          authorized; only certain H-4 spouses may apply for an EAD.
          Full process in our{" "}
          <Link
            href="/blog/h4-ead-guide"
            className="underline text-blue-600"
          >
            H-4 EAD guide
          </Link>
          .
        </li>
        <li>
          <a
            href="https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            US Department of State — Adjudicating Nonimmigrant Visa
            Applicants in Their Country of Residence
          </a>{" "}
          (September 6, 2025) — schedule in your country of
          nationality or residence and be able to demonstrate
          residence there; fees paid elsewhere are not refunded or
          transferred.
        </li>
        <li>
          <a
            href="https://fam.state.gov/FAM/09FAM/09FAM040210.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            US Department of State — 9 FAM 402.10, H Visas
          </a>{" "}
          — consular guidance including dual intent and INA 214(b)
          treatment of H-4 family members of H-1B workers.
        </li>
        <li>
          <a
            href="https://www.uscis.gov/newsroom/alerts/uscis-updates-policy-on-cspa-age-calculation"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — Updates Policy on CSPA Age Calculation
          </a>{" "}
          (August 8, 2025) — Final Action Dates chart governs CSPA age
          for adjustment filings on or after August 15, 2025.
        </li>
        <li>
          <a
            href="https://travel.state.gov/en/newsroom/visas/2025/interview-waiver-update-sept-18-2025.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            US Department of State — Interview Waiver Update
          </a>{" "}
          (September 18, 2025, effective October 1, 2025) — H-4 is not
          on the interview-waiver list.
        </li>
        <li>
          <a
            href="https://travel.state.gov/en/newsroom/visas/2025/announcement-of-expanded-screening-and-vetting-for-h-1b-and-dependent-h-4-visa-applicants.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            US Department of State — Expanded Screening and Vetting for
            H-1B and Dependent H-4 Visa Applicants
          </a>{" "}
          — online-presence review and public social-media profiles
          from December 15, 2025.
        </li>
        <li>
          <a
            href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            US Department of State — Fees for Visa Services
          </a>{" "}
          — petition-based (H) MRV fee $205; no Visa Integrity Fee
          line on the schedule checked December 26, 2026. Confirm the
          current fee before paying.
        </li>
        <li>
          <a
            href="https://uscode.house.gov/us/usc/t8/s1806/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            8 U.S.C. 1806 — Visa Integrity Fee
          </a>{" "}
          — at least $250 at nonimmigrant visa issuance for FY2025,
          inflation-adjusted in later fiscal years; collection start
          unverified as of December 26, 2026.
        </li>
        <li>
          <a
            href="https://www.whitehouse.gov/presidential-actions/2026/12/protecting-americans-from-foreign-extremism/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            Executive Order 14442 — Protecting Americans from Foreign
            Extremism
          </a>{" "}
          (December 9, 2026) — Section 3(a) screening considerations
          for visa adjudication; no implementing guidance found as of
          December 26, 2026.
        </li>
        <li>
          <a
            href="https://travel.state.gov/content/travel/en/News/visas-news/department-of-state-to-process-domestic-visa-renewals-in-limited-pilot-program.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            US Department of State — Domestic Visa Renewals in Limited
            Pilot Program
          </a>{" "}
          — the early-2024 pilot for certain H-1B renewals, now
          concluded and not a current H-4 route.
        </li>
        <li>
          <a
            href="https://www.govinfo.gov/content/pkg/FR-2026-09-11/pdf/2026-18631.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            DHS — Eliminating the Discretionary 60-Day Grace Period,
            91 FR 57807
          </a>{" "}
          (September 11, 2026) — notice of proposed rulemaking;
          comments closed November 10, 2026; proposal, not a final
          rule, as of December 26, 2026.
        </li>
        <li>
          <a
            href="https://www.uscis.gov/i539online"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — Check Your Eligibility to File Form I-539 Online
          </a>{" "}
          — online I-539 is for solo applicants without co-applicants;
          a family filing together on paper pays a single fee, while
          separate online applications each carry a fee. Fee amounts:
          Form G-1055, edition 11/30/26 ($470 paper / $420 online).
        </li>
        <li>
          <a
            href="https://www.uscis.gov/forms/all-forms/how-do-i-request-premium-processing"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — How Do I Request Premium Processing?
          </a>{" "}
          — Form I-539 premium availability covers change of status
          to F-1, F-2, M-1, M-2, J-1, and J-2 (30 business days after
          prerequisites); an H-4 extension is not listed.
        </li>
        <li>
          <a
            href="https://www.cbp.gov/sites/default/files/2025-04/Six-Month%20Passport%20Exemption%20Update%2020250410.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            CBP — Six-Month Passport Exemption Update
          </a>{" "}
          — citizens of listed countries, including India, need a
          passport valid for the intended period of stay rather than
          six months beyond it.
        </li>
        <li>
          <a
            href="https://i94.cbp.dhs.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            CBP — I-94 Arrival/Departure Record (i94.cbp.dhs.gov)
          </a>{" "}
          — check the I-94 date after every entry.
        </li>
        <li>
          <a
            href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/subpart-A"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            8 CFR Part 214, Subpart A (eCFR)
          </a>{" "}
          — including 8 CFR 214.1(l)(2) grace period and 8 CFR
          214.2(h) H-4 eligibility: spouse and unmarried children
          under 21, admitted for the same period as the principal.
        </li>
        <li>
          <a
            href="https://www.americanimmigrationcouncil.org/fact-sheet/h-4-visa-classification/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            American Immigration Council — The H-4 Visa Classification
          </a>{" "}
          (October 9, 2026) — FY2025 visa and EAD counts and the
          Documented Dreamers estimate used in the numbers section.
        </li>
        <li>
          <Link
            href="/blog/h1b-visa-stamping"
            className="underline text-blue-600"
          >
            VisaTalentUSA — H-1B visa stamping guide
          </Link>{" "}
          — consular process background for the principal&apos;s
          stamp.
        </li>
        <li>
          <Link
            href="/blog/h1b-grace-period"
            className="underline text-blue-600"
          >
            VisaTalentUSA — H-1B grace-period guide
          </Link>{" "}
          — the 60-day grace period in full.
        </li>
      </ul>

      <p className="text-sm text-slate-500">
        <em>
          Published: November 3, 2026. Status last checked: December 26, 2026. Fees, filing
          addresses, and processing times change — confirm them on the
          linked USCIS and State Department pages before filing.
        </em>
      </p>

      <div className="rounded-lg bg-slate-50 p-4 text-xs text-slate-500">
        <p>
          <strong>Disclaimer:</strong> This guide is for informational
          purposes only and is not legal or tax advice, and it has not been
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
          <Link href="/blog/h4-ead-guide" className="font-semibold text-blue-700 hover:underline">
            H-4 EAD Guide 2026
          </Link>{" "}
          — who qualifies for the spouse work permit and how renewals work now.
        </li>
        <li>
          <Link href="/blog/h1b-visa-stamping" className="font-semibold text-blue-700 hover:underline">
            H-1B Visa Stamping Guide
          </Link>{" "}
          — the principal&apos;s consular process that H-4 stamping follows.
        </li>
        <li>
          <Link href="/blog/january-2027-visa-bulletin" className="font-semibold text-blue-700 hover:underline">
            January 2027 Visa Bulletin
          </Link>{" "}
          — the current Final Action and Dates for Filing cutoffs behind CSPA planning.
        </li>
      </ul>
    </>
  );
}

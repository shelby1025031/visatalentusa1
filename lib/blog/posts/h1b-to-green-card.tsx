import Link from "next/link";

export default function H1BToGreenCardContent() {
  return (
    <>
      <p className="lead">
        An H-1B visa does not turn into a green card on its own. It can
        lead to one — but only through a separate, employer-driven process
        that usually takes years: a prevailing wage determination, a PERM
        labor certification, an I-140 immigrant petition, and then a wait for your priority date to become current in the Visa Bulletin before you can file Form I-485. When the date is already current, the I-485 can instead be filed together with the I-140, or while the I-140 is still pending. This guide walks through every
        stage in order, with the current fees from the USCIS fee
        schedule (Form G-1055, Edition 11/30/26, checked December 26,
        2026), the real processing times from the Department of Labor,
        the January 2027 Visa Bulletin dates, and the AC21 rules that
        let you stay and work in the United States while you wait.
      </p>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">
          The single most important fact in this guide: for workers born
          in India, the employment-based queue is measured in years, not
          months. In the January 2027 Visa Bulletin (released December 22,
          2026; cutoffs apply January 1, 2027), the EB-2 final action date
          for India is March 1, 2014, and EB-3 is May 22, 2014. Everything in this guide — the stages, the fees, the
          AC21 extensions — exists because of that wait.
        </p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="font-semibold text-slate-900">In this guide</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>
            <a
              href="#does-h1b-lead-to-green-card"
              className="underline text-blue-600"
            >
              Does H-1B lead to a green card?
            </a>
          </li>
          <li>
            <a href="#pathway" className="underline text-blue-600">
              The full pathway, step by step
            </a>
          </li>
          <li>
            <a href="#how-long" className="underline text-blue-600">
              How long does it take?
            </a>
          </li>
          <li>
            <a href="#cost" className="underline text-blue-600">
              What does it cost?
            </a>
          </li>
          <li>
            <a href="#categories" className="underline text-blue-600">
              EB-2 vs EB-3 vs EB-1 vs NIW — which category?
            </a>
          </li>
          <li>
            <a href="#visa-bulletin" className="underline text-blue-600">
              The Visa Bulletin and your priority date
            </a>
          </li>
          <li>
            <a href="#ac21" className="underline text-blue-600">
              AC21: staying in the U.S. while you wait
            </a>
          </li>
          <li>
            <a
              href="#i485-vs-consular"
              className="underline text-blue-600"
            >
              Filing I-485 vs consular processing
            </a>
          </li>
          <li>
            <a href="#work-travel" className="underline text-blue-600">
              Working and traveling while I-485 is pending
            </a>
          </li>
          <li>
            <a
              href="#what-can-go-wrong"
              className="underline text-blue-600"
            >
              What can go wrong
            </a>
          </li>
          <li>
            <a href="#recent-changes" className="underline text-blue-600">
              Do recent changes affect your green card?
            </a>
          </li>
          <li>
            <a href="#checklist" className="underline text-blue-600">
              Your checklist
            </a>
          </li>
          <li>
            <a href="#faqs" className="underline text-blue-600">
              Frequently Asked Questions
            </a>
          </li>
          <li>
            <a href="#sources" className="underline text-blue-600">
              Sources
            </a>
          </li>
        </ul>
      </div>

      <h2 id="does-h1b-lead-to-green-card">
        Does H-1B lead to a green card?
      </h2>
      <p>
        Yes — but the H-1B itself never converts. Holding H-1B status
        does not block you from seeking permanent residence, and it does
        not start the clock either. A green card comes from a separate
        immigrant petition, and in the usual employer-sponsored route
        there are two different petitions from two different agencies:
        the employer first proves to the Department of Labor that no
        qualified U.S. worker is available for the job (the PERM labor
        certification), and then files Form I-140 with USCIS to classify
        you in an employment-based category. When your priority date becomes current, you can file for the green card itself — and if it is already current, the I-485 can be filed together with the I-140, or while the I-140 is still pending (concurrent filing, explained below).
      </p>
      <p>
        There are two exceptions to the employer-driven route. Workers
        with extraordinary ability (EB-1A) and workers whose work is in
        the national interest (EB-2 National Interest Waiver) can
        self-petition — no employer, no job offer, and no PERM. They
        still wait in the Visa Bulletin queue like everyone else. The
        categories are compared in{" "}
        <a href="#categories" className="underline text-blue-600">
          EB-2 vs EB-3 vs EB-1 vs NIW
        </a>{" "}
        below.
      </p>
      <p>
        This guide covers the employment-based route only — the path an
        H-1B worker actually takes. It does not cover family-based green
        cards, asylum, or the diversity visa lottery.
      </p>

      <h2 id="pathway">The full pathway, step by step</h2>
      <p>
        The employer-sponsored route (EB-2 or EB-3) has six stages. Each
        stage has a different filer, a different agency, and a different
        purpose. A failure at any stage before the I-140 is approved means starting over. The priority date is established when the Department of Labor accepts the PERM application for processing — and it is retained for a later petition only once an I-140 is approved, subject to the exceptions in 8 CFR 204.5(e).
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            The six stages of the H-1B to green card pathway
          </caption>
          <thead>
            <tr>
              <th scope="col">Stage</th>
              <th scope="col">What happens</th>
              <th scope="col">Who files</th>
              <th scope="col">Government fee</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Prevailing Wage Determination (PWD)</td>
              <td>
                DOL sets the minimum wage for the occupation in the area
                of employment (Form ETA-9141)
              </td>
              <td>Employer, to DOL</td>
              <td>$0</td>
            </tr>
            <tr>
              <td>2. Recruitment</td>
              <td>
                Employer tests the U.S. labor market — job order,
                newspaper ads, and additional steps
              </td>
              <td>Employer</td>
              <td>$0</td>
            </tr>
            <tr>
              <td>3. PERM labor certification</td>
              <td>
                DOL certifies no qualified U.S. workers are available
                (Form ETA-9089)
              </td>
              <td>Employer, to DOL</td>
              <td>$0</td>
            </tr>
            <tr>
              <td>4. Form I-140</td>
              <td>
                Immigrant petition; an approved I-140 retains the priority date for later petitions
              </td>
              <td>Employer (or worker, for EB-1A / NIW)</td>
              <td>$715 paper / $665 online, plus Asylum Program Fee</td>
            </tr>
            <tr>
              <td>5. Visa Bulletin wait</td>
              <td>
                Wait for the priority date to become current; the wait
                is years long for India and China
              </td>
              <td>—</td>
              <td>$0</td>
            </tr>
            <tr>
              <td>6. Green card</td>
              <td>
                Form I-485 adjustment of status in the U.S., or consular
                processing abroad
              </td>
              <td>Worker (and derivatives)</td>
              <td>$1,440 paper / $1,390 online (I-485)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200">
        <img
          src="/blog/h1b-to-green-card-pathway.svg"
          alt="The six stages from H-1B to green card: prevailing wage determination, recruitment, PERM labor certification, I-140 petition, Visa Bulletin wait, and I-485 adjustment of status"
          className="h-auto w-full"
          width={1200}
          height={630}
        />
      </div>

      <h3>Stage 1 — Prevailing Wage Determination (PWD)</h3>
      <p>
        The employer files Form ETA-9141 with the Department of
        Labor&rsquo;s National Prevailing Wage Center through the FLAG
        system. DOL sets the prevailing wage for the occupation in the
        area of employment, usually from the Occupational Employment and
        Wage Statistics (OEWS) survey, under 20 CFR 656.40. The wage
        offered in recruitment and on the PERM application must be at
        least the prevailing wage. A PWD is valid for at least 90 days
        and no more than one year. There is no government fee for a PWD.
      </p>

      <h3>Stage 2 — Recruitment</h3>
      <p>
        The employer must test the U.S. labor market under 20 CFR
        656.17. For a professional occupation, that means a 30-day job
        order with the state workforce agency, two Sunday newspaper
        advertisements, and three additional recruitment steps chosen
        from the regulation&rsquo;s list. The core steps must take place
        at least 30 days and no more than 180 days before the PERM is
        filed. The point is to establish that there are no able, willing,
        qualified, and available U.S. workers for the job. The employer
        pays the recruitment and attorney costs — 20 CFR 656.12(b) bars
        passing PERM costs to the worker.
      </p>

      <h3>Stage 3 — PERM labor certification</h3>
      <p>
        The employer files Form ETA-9089 through DOL&rsquo;s FLAG system. Electronic filing began June 1, 2023, and DOL&rsquo;s instructions also permit submission by mail (postmarked June 1, 2023 or later). The Department of
        Labor certifies two things under INA 212(a)(5)(A): that no
        qualified U.S. workers are available, and that hiring the foreign
        worker will not adversely affect the wages and working conditions
        of similarly employed U.S. workers. DOL can certify, deny, or
        audit the case — an audit means DOL demands the full recruitment
        file, and it adds many months. There is no government fee for a
        PERM. A certified PERM is valid for 180 days: the I-140 must be
        filed within 180 days of certification, or the PERM expires.
      </p>
      <p>
        <strong>Proposal to watch:</strong> DOL&rsquo;s PERM overhaul
        proposal, &ldquo;Modernizing the Labor Market Test and Improving
        Protections for U.S. Workers in the PERM Immigrant Visa
        Program&rdquo; (
        <a href="https://www.federalregister.gov/documents/2026/11/17/2026-23370/modernizing-the-labor-market-test-and-improving-protections-for-us-workers-in-the-perm-immigrant" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">91 FR 73916</a>
        , published November 17, 2026; comments due January 19, 2027),
        would rewrite PERM recruitment and eliminate Schedule A. It is a
        proposal only — the current rules at 20 CFR part 656 still apply
        as of December 26, 2026. See our{" "}
        <Link href="/blog/perm-overhaul-2026" className="underline text-blue-600">
          PERM overhaul guide
        </Link>
        .
      </p>

      <h3>Stage 4 — Form I-140</h3>
      <p>
        The employer files Form I-140, Immigrant Petition for Alien
        Workers, with USCIS. This is the step that makes the priority date retainable: for PERM-based cases, the priority date was already established when DOL accepted the ETA-9089 for processing (8 CFR 204.5(d)); for cases without a PERM, it is the date USCIS properly receives the I-140. The priority date is your place in the Visa Bulletin queue, and it never moves forward by itself — the queue moves toward it. Once the I-140 is approved, the date can be retained for a later petition under 8 CFR 204.5(e), subject to the exceptions explained in the AC21 section below. Premium
        processing is available and is covered in{" "}
        <a href="#how-long" className="underline text-blue-600">
          How long does it take?
        </a>
        .
      </p>

      <h3>Stage 5 — The Visa Bulletin wait</h3>
      <p>
        Once the I-140 is filed, the priority date is already in the queue — it was set when DOL accepted the PERM. If the date is current under the chart USCIS designates, the I-485 can be filed together with the I-140 or while it is still pending; if it is not current, the wait begins. The State Department publishes the Visa
        Bulletin every month with two charts — Final Action Dates and
        Dates for Filing — and your date must be earlier than the listed
        cutoff. For workers born in India or China, this is the longest
        stage by far: the January 2027 bulletin shows EB-2 India at
        March 1, 2014. The bulletin is explained in full in{" "}
        <a href="#visa-bulletin" className="underline text-blue-600">
          The Visa Bulletin and your priority date
        </a>
        .
      </p>

      <h3>Stage 6 — Form I-485 or consular processing</h3>
      <p>
        Once the priority date is current, the worker applies for the
        green card itself — Form I-485 (adjustment of status) from inside
        the United States, or consular processing through the National
        Visa Center and a U.S. consulate from abroad. While an I-485 is
        pending, the worker can apply for an Employment Authorization
        Document and Advance Parole. The two routes are compared in{" "}
        <a href="#i485-vs-consular" className="underline text-blue-600">
          Filing I-485 vs consular processing
        </a>
        .
      </p>

      <h2 id="how-long">How long does it take?</h2>
      <p>
        There is no single official answer to &ldquo;how long from H-1B
        to green card,&rdquo; because the stages are measured by
        different agencies and the bulletin wait depends on your country
        of birth. What can be stated precisely is how long each stage
        takes right now, from the agencies&rsquo; own figures. The
        table below is current as of November 30, 2026.
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            Current processing times by stage, as of November 30, 2026
          </caption>
          <thead>
            <tr>
              <th scope="col">Stage</th>
              <th scope="col">Current figure</th>
              <th scope="col">Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Prevailing Wage Determination</td>
              <td>
                DOL was processing PERM PWD requests received in August
                2026 (OEWS survey) and July 2026 (non-OEWS)
              </td>
              <td>DOL FLAG, Nov 30, 2026</td>
            </tr>
            <tr>
              <td>PERM analyst review (ETA-9089)</td>
              <td>
                300 calendar days (cases decided in the last 30 days);
                315 days (last 90 days); 360 days (last 180 days)
              </td>
              <td>DOL FLAG, Nov 30, 2026</td>
            </tr>
            <tr>
              <td>Recruitment</td>
              <td>
                30-day state job order plus ads; core steps must fall
                30 to 180 days before the PERM is filed
              </td>
              <td>20 CFR 656.17</td>
            </tr>
            <tr>
              <td>I-140, premium processing</td>
              <td>
                15 business days (EB-1A, EB-1B, PERM-based EB-2 and
                EB-3); 45 business days (EB-1C and NIW)
              </td>
              <td>8 CFR 106.4; 91 FR 1059</td>
            </tr>
            <tr>
              <td>I-140, regular processing</td>
              <td>
                No single figure — times vary by category and service
                center and change monthly
              </td>
              <td>USCIS Case Processing Times tool</td>
            </tr>
            <tr>
              <td>I-485 / EAD / Advance Parole</td>
              <td>
                No fixed official figure — check the USCIS processing
                times tool at filing time
              </td>
              <td>USCIS Case Processing Times tool</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Putting the official stage figures together gives a realistic
        sense of the pre-bulletin stretch: roughly three months in the
        PWD queue, one to three months of recruitment, about ten to
        twelve months of PERM analyst review, and fifteen business days
        for a premium-processed I-140 — around a year and a half of processing before the green card itself can be filed. But that is not a separate wait followed by another wait: the priority-date queue runs from PERM acceptance, so the processing time and the bulletin wait overlap — while the PERM and I-140 are being processed, the queue is already moving. That is arithmetic from the
        agencies&rsquo; own stage figures, not an official total, and a
        PERM audit can add many months on top of it. DOL publishes no
        separate average for audit cases.
      </p>
      <p>
        Two things about premium processing are often misunderstood.
        First, the 15-business-day clock guarantees an{" "}
        <em>action</em> — an approval, a denial, a Request for Evidence,
        or a Notice of Intent to Deny — not an approval. Second, an RFE
        or NOID stops the clock, and a new full period starts when USCIS
        receives the response. Premium processing buys speed, not a
        result. DHS has also proposed changing premium processing
        itself (&ldquo;Amending the Premium Processing Timeframe,&rdquo;{" "}
        <a href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">91 FR 82691</a>
        , December 15, 2026; comments due February 16, 2027): EB-1A and
        EB-1B I-140s would move from 15 to 30 business days (EB-1C and
        NIW would stay at 45), the clock would start only once all
        prerequisites are in, and USCIS could retain the fee without
        acting or notifying the filer in certain investigation, audit,
        prosecution, or civil-action situations. That is a proposal
        only — the current 8 CFR 106.4 timeframes above apply as of
        December 26, 2026. For the bulletin wait itself, no processing time applies
        at all — the wait is set by the Visa Bulletin, covered in{" "}
        <a href="#visa-bulletin" className="underline text-blue-600">
          The Visa Bulletin and your priority date
        </a>
        .
      </p>

      <h2 id="cost">What does it cost?</h2>
      <p>
        Every fee below is from the USCIS Fee Schedule (Form G-1055,
        Edition 11/30/26, checked December 26, 2026; the H-1B/EB core fees in this guide are unchanged in that edition) and the regulation behind it, 8
        CFR 106.2. Paper fees are verified in the eCFR; online fees were
        verified directly on the USCIS fee schedule. PWD and PERM have
        no government fee at all — the employer&rsquo;s cost there is
        recruitment and attorney fees, which the law bars passing to the
        worker.
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            USCIS and government fees for each green card stage
          </caption>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Paper filing</th>
              <th scope="col">Online filing</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Prevailing Wage Determination (ETA-9141)</td>
              <td>$0</td>
              <td>$0</td>
              <td>No government fee</td>
            </tr>
            <tr>
              <td>PERM labor certification (ETA-9089)</td>
              <td>$0</td>
              <td>$0</td>
              <td>No government fee</td>
            </tr>
            <tr>
              <td>Form I-140</td>
              <td>$715</td>
              <td>$665</td>
              <td>Plus Asylum Program Fee below</td>
            </tr>
            <tr>
              <td>Asylum Program Fee (with every I-140)</td>
              <td>$600 / $0 / $300</td>
              <td>$600 / $0 / $300</td>
              <td>
                $600 regular petitioner; $0 nonprofit; $300 small
                employer (25 or fewer full-time equivalent (FTE) employees) or self-petitioner
              </td>
            </tr>
            <tr>
              <td>Form I-485, age 14 and over</td>
              <td>$1,440</td>
              <td>$1,390</td>
              <td>No separate biometrics fee</td>
            </tr>
            <tr>
              <td>Form I-485, child under 14 filing with a parent</td>
              <td>$950</td>
              <td>$900</td>
              <td>Concurrent filing with a parent&rsquo;s I-485</td>
            </tr>
            <tr>
              <td>
                Form I-765 (EAD) with a pending I-485
              </td>
              <td>$260</td>
              <td>$260</td>
              <td>
                Standalone I-765 is $520; $0 only if the I-485 was filed
                July 30, 2007 to April 1, 2024 with the fee paid
              </td>
            </tr>
            <tr>
              <td>
                Form I-131 (Advance Parole) with a pending I-485
              </td>
              <td>$630</td>
              <td>$580</td>
              <td>Part 1, Item 5.A. on Form I-131</td>
            </tr>
            <tr>
              <td>Form I-485 Supplement J (job portability)</td>
              <td>$0</td>
              <td>$0</td>
              <td>No fee, 8 CFR 106.2(a)(23)</td>
            </tr>
            <tr>
              <td>Premium processing (Form I-907, I-140)</td>
              <td>$2,965</td>
              <td>$2,965</td>
              <td>
                Paid separately, in addition to all other fees;
                effective March 1, 2026 (91 FR 1059)
              </td>
            </tr>
            <tr>
              <td>USCIS Immigrant Fee (consular route)</td>
              <td>$235</td>
              <td>$235</td>
              <td>Paid to USCIS after the immigrant visa is issued</td>
            </tr>
            <tr>
              <td>Immigrant visa fee (consular route)</td>
              <td>$345 per person</td>
              <td>—</td>
              <td>
                State Department fee (22 CFR 22.1); not a USCIS fee
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Worked examples — one adult, employer-sponsored</h3>
      <p>
        <strong>Paper filing:</strong> I-140 $715 + Asylum Program Fee
        $600 = $1,315; then I-485 $1,440 + I-765 $260 + I-131 $630 =
        $2,330. Total government fees: <strong>$3,645</strong>. With
        premium processing ($2,965): <strong>$6,610</strong>.
      </p>
      <p>
        <strong>Online filing:</strong> I-140 $665 + Asylum Program Fee
        $600 = $1,265; then I-485 $1,390 + I-765 $260 + I-131 $580 =
        $2,230. Total government fees: <strong>$3,495</strong>. With
        premium processing: <strong>$6,460</strong>.
      </p>
      <p>
        <strong>Self-petitioner (EB-1A or NIW), paper filing:</strong>{" "}
        I-140 $715 + Asylum Program Fee $300 = $1,015; then $2,330 for
        the I-485 stage. Total: <strong>$3,345</strong> before premium
        processing.
      </p>
      <p>
        Attorney fees are separate from every figure above, and there is
        no official range for them — this guide does not quote one. The
        H-1B petition fees from the earlier stages of your immigration
        journey (the I-129 filing fee, the ACWIA fee, the fraud
        prevention fee) are not green-card fees and are not in this
        table; they are covered in our{" "}
        <Link
          href="/blog/h1b-visa-cost"
          className="underline text-blue-600"
        >
          H-1B visa cost guide
        </Link>
        .
      </p>

      <h2 id="categories">EB-2 vs EB-3 vs EB-1 vs NIW — which category?</h2>
      <p>
        The category decides three things: whether a PERM is needed,
        whether you can self-petition, and which Visa Bulletin queue you
        wait in. Most H-1B workers go through EB-2 or EB-3 with their
        employer. EB-1 and the National Interest Waiver skip the PERM
        entirely, but they have much higher eligibility bars.
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            Employment-based green card categories compared
          </caption>
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Who qualifies</th>
              <th scope="col">Who files the I-140</th>
              <th scope="col">PERM needed?</th>
              <th scope="col">Self-petition?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>EB-2 (standard)</td>
              <td>
                Advanced degree (master&rsquo;s or higher, or
                bachelor&rsquo;s plus five years of progressive
                experience) or exceptional ability in the sciences, arts,
                or business (3 of 6 criteria, 8 CFR 204.5(k))
              </td>
              <td>U.S. employer</td>
              <td>Yes</td>
              <td>No</td>
            </tr>
            <tr>
              <td>EB-3</td>
              <td>
                Skilled workers (job needs two or more years of training
                or experience), professionals (bachelor&rsquo;s degree),
                or &ldquo;other workers&rdquo; (unskilled, under two
                years)
              </td>
              <td>U.S. employer</td>
              <td>Generally yes — Schedule A Group I occupations (physical therapists, professional nurses) are pre-certified by DOL and skip PERM recruitment, but a prevailing wage determination is still required: the Schedule A application must include a PWD under 20 CFR 656.40 and 656.41 (20 CFR 656.15(b)(1)), plus notice of filing, and the uncertified ETA-9089 is filed with USCIS with the I-140, not with DOL. DOL&rsquo;s November 17, 2026 proposal (91 FR 73916) would eliminate Schedule A; it remains in force as of December 26, 2026 — see our <Link href="/blog/perm-overhaul-2026" className="underline text-blue-600">PERM overhaul guide</Link></td>
              <td>No</td>
            </tr>
            <tr>
              <td>EB-1A — Extraordinary Ability</td>
              <td>
                Sustained national or international acclaim; a major
                one-time award or 3 of 10 criteria (8 CFR 204.5(h)),
                plus a final merits determination
              </td>
              <td>Worker</td>
              <td>No</td>
              <td>Yes — no job offer, no employer</td>
            </tr>
            <tr>
              <td>EB-1B — Outstanding Professor / Researcher</td>
              <td>
                International recognition; 2 of 6 criteria (8 CFR
                204.5(i)); at least three years of teaching or research
                experience; permanent research or tenure-track offer
              </td>
              <td>
                U.S. employer (university or research institution)
              </td>
              <td>No</td>
              <td>No — job offer required</td>
            </tr>
            <tr>
              <td>EB-1C — Multinational Manager / Executive</td>
              <td>
                Employed abroad at least one year in the last three
                years in a managerial or executive capacity by a
                qualifying related entity; coming to a
                managerial/executive role (8 CFR 204.5(j))
              </td>
              <td>U.S. company in the corporate group</td>
              <td>No</td>
              <td>No — employer-driven</td>
            </tr>
            <tr>
              <td>EB-2 NIW — National Interest Waiver</td>
              <td>
                First qualifies under EB-2, then meets the three{" "}
                <em>Dhanasar</em> prongs: the proposed endeavor has
                substantial merit and national importance; the petitioner
                is well positioned to advance it; and waiving the job
                offer and labor certification benefits the U.S. (
                <em>Matter of Dhanasar</em>, 26 I&amp;N Dec. 884 (AAO
                2016))
              </td>
              <td>Worker</td>
              <td>No — waived</td>
              <td>Yes — no job offer, no employer</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        The point most often missed: <strong>skipping the PERM does not
        skip the Visa Bulletin queue.</strong> An NIW is still an EB-2
        petition, so an Indian-born NIW beneficiary waits in the same
        EB-2 India line (final action date March 1, 2014). The real
        queue advantage is EB-1: in January 2027, EB-1 India stands at
        June 1, 2023, EB-1 China at October 1, 2023, and EB-1 for the
        rest of the world is current. That is why EB-1A and EB-1C are
        worth understanding even if you start in EB-2 or EB-3 — and why
        they are hard to qualify for.
      </p>

      <h2 id="visa-bulletin">The Visa Bulletin and your priority date</h2>
      <p>
        Your <strong>priority date</strong> is your place in line. For
        PERM-based cases it is the date the Department of Labor accepted
        your ETA-9089 for processing; for cases without a PERM it is the
        date USCIS properly received your I-140. The State Department
        publishes the Visa Bulletin every month, and your priority date
        must be <em>earlier than</em> the date listed for your category
        and country of birth. &ldquo;C&rdquo; means current — no wait.
      </p>
      <p>
        There are two charts, and they do different jobs.{" "}
        <strong>Final Action Dates</strong> decide when a visa number is
        actually available — when a green card can be approved or an
        immigrant visa issued. <strong>Dates for Filing</strong> are an
        earlier cutoff that lets applicants assemble documents and file Form I-485 sooner, when USCIS allows it. For consular processing, Final Action Dates govern when the immigrant visa can actually be issued — but Dates for Filing still matter: they tell the National Visa Center when to start collecting the applicant&rsquo;s documents.
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            Final Action Dates, Visa Bulletin for January 2027
          </caption>
          <thead>
            <tr>
              <th scope="col">Category — Final Action Dates</th>
              <th scope="col">Rest of World</th>
              <th scope="col">China (mainland-born)</th>
              <th scope="col">India</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>EB-1</td>
              <td>Current</td>
              <td>Oct 1, 2023</td>
              <td>Jun 1, 2023</td>
            </tr>
            <tr>
              <td>EB-2</td>
              <td>Jan 1, 2026</td>
              <td>Apr 1, 2022</td>
              <td>Mar 1, 2014</td>
            </tr>
            <tr>
              <td>EB-3</td>
              <td>Aug 15, 2024</td>
              <td>Jun 22, 2023</td>
              <td>May 22, 2014</td>
            </tr>
            <tr>
              <td>EB-3 Other Workers</td>
              <td>Jun 1, 2022</td>
              <td>Oct 1, 2019</td>
              <td>May 22, 2014</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            Dates for Filing, Visa Bulletin for January 2027
          </caption>
          <thead>
            <tr>
              <th scope="col">Category — Dates for Filing</th>
              <th scope="col">Rest of World</th>
              <th scope="col">China (mainland-born)</th>
              <th scope="col">India</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>EB-1</td>
              <td>Current</td>
              <td>Jul 1, 2024</td>
              <td>Jul 1, 2024</td>
            </tr>
            <tr>
              <td>EB-2</td>
              <td>Aug 15, 2026</td>
              <td>Jan 1, 2023</td>
              <td>Jan 15, 2015</td>
            </tr>
            <tr>
              <td>EB-3</td>
              <td>Nov 1, 2024</td>
              <td>Apr 1, 2024</td>
              <td>Jan 15, 2015</td>
            </tr>
            <tr>
              <td>EB-3 Other Workers</td>
              <td>Sep 1, 2022</td>
              <td>Oct 1, 2020</td>
              <td>Jan 15, 2015</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>Movement in January 2027 (Final Action Dates, December
        2026 to January 2027):</strong> after a December 2026 bulletin
        in which EB-1, EB-2, and EB-3 final action dates did not move,
        January advanced most — but not every — line in the table above.
        EB-1 India advanced four months to <strong>June 1, 2023</strong>{" "}
        and EB-1 China two months to <strong>October 1, 2023</strong>{" "}
        (rest of world stayed current). EB-2 India advanced four months,
        from November 1, 2013 to <strong>March 1, 2014</strong>; EB-2
        China advanced six months to <strong>April 1, 2022</strong>; and
        EB-2 rest of world advanced nine months to{" "}
        <strong>January 1, 2026</strong>. EB-3 India advanced four
        months, from January 22, 2014 to <strong>May 22, 2014</strong>;
        EB-3 China advanced 17 months to <strong>June 22, 2023</strong>;
        and EB-3 rest of world advanced two months to{" "}
        <strong>August 15, 2024</strong>. EB-3 Other Workers India also
        advanced to <strong>May 22, 2014</strong>, while its China
        (October 1, 2019) and rest-of-world (June 1, 2022) final action
        dates were unchanged. On the separate{" "}
        <strong>Dates for Filing</strong> chart, India&rsquo;s EB-1,
        EB-2, EB-3, and Other Workers cutoffs were unchanged in January
        (EB-2 and EB-3 both January 15, 2015), while rest-of-world EB-2
        advanced to August 15, 2026 and EB-3 to November 1, 2024. EB-3
        India&rsquo;s final action date remains <em>later</em> than
        EB-2 India&rsquo;s, a detail that matters for workers
        considering an EB-2 to EB-3 downgrade (a second I-140 in EB-3
        while keeping the earlier priority date).
      </p>
      <p>
        <strong>Which chart do you use to file I-485 in January
        2027?</strong> USCIS directs employment-based applicants to use
        the <strong>Dates for Filing</strong> chart for January 2027
        (USCIS Adjustment of Status Filing Charts page, confirmed
        December 23, 2026). The bulletin itself states the default is
        Final Action Dates unless USCIS indicates otherwise — confirm
        the current month&apos;s chart on uscis.gov/visabulletininfo
        before filing.
      </p>
      <p>
        <strong>Why the wait is so long for India and China:</strong>{" "}
        the Immigration and Nationality Act sets the employment-based
        worldwide level at 140,000 visas a year (INA 203(b)) and caps any
        one country at 7% of the family and employment preference limits
        (INA 202). Demand from India and China far exceeds that share,
        so the queue stretches for years. The bulletin moves in small
        steps — weeks and months, not years — and it can move backwards
        (retrogress). A pending I-485 is not denied by retrogression; it
        waits, and it cannot be approved until the date advances past
        your priority date again.
      </p>
      <p>
        Track your own date with our{" "}
        <Link
          href="/tools/priority-date-tracker"
          className="underline text-blue-600"
        >
          Priority Date Tracker
        </Link>{" "}
        and read the month-by-month breakdown in our{" "}
        <Link
          href="/blog/january-2027-visa-bulletin"
          className="underline text-blue-600"
        >
          January 2027 Visa Bulletin guide
        </Link>
        .
      </p>

      
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">
          December 2026 updates — wage levels and screening
        </p>
        <p className="mt-2 text-sm text-amber-900">
          <strong>Prevailing-wage final rule:</strong> DOL published the
          final rule on December 11, 2026 (91 FR 82032), effective{" "}
          <strong>February 9, 2027</strong>. Wage-level percentiles rise
          (Level I 17th→34th, II 34th→52nd, III 50th→70th, IV
          67th→88th) for PWD requests submitted on or after that date and
          covered LCAs filed on or after that date; previously approved
          PWDs, PERMs and LCAs are not reopened.{" "}
          <strong>Screening order:</strong> Executive Order 14442
          (“Protecting Americans from Foreign Extremism,” signed December
          9, 2026;{" "}
          <a href="https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25588.htm" target="_blank" rel="noopener noreferrer" className="underline">91 FR 82959</a>
          , December 15, 2026) adds an “animus” consideration for immigrant visas
          (Section 3(b)) and directs USCIS to adjust adjustment-of-status
          guidance under INA sections 103(a)(3) and 245(a) (Section 4).
          As of December 26, 2026, our searches of state.gov and
          uscis.gov found no implementing guidance under the order; see
          our{" "}
          <Link href="/blog/h1b-visa-screening-executive-order-2026" className="underline">
            screening-order guide
          </Link>
          .
        </p>
      </div>

      <h2 id="ac21">AC21: staying in the U.S. while you wait</h2>
      <p>
        The H-1B visa is capped at six years in total (INA 214(g)(4)).
        Without AC21 — the American Competitiveness in the Twenty-First
        Century Act of 2000 — a worker whose priority date is still
        years away would have to leave. AC21 provides the only
        extensions past the six-year limit, and the only way to change
        employers mid-process without starting over. The employer filing
        the H-1B extension does not have to be the employer that filed
        the PERM or I-140.
      </p>

      <h3>One-year extensions — PERM or I-140 pending 365 days</h3>
      <p>
        Under AC21 §106(a) and 8 CFR 214.2(h)(13)(iii)(D), an H-1B
        worker can extend in increments of up to one year when a PERM
        labor certification application or an employment-based I-140 was
        filed <strong>at least 365 days</strong> before the six-year
        limit would hit, and no final decision (denial) has been made.
        The filing does not need to have been pending for the whole 365
        days. This covers EB-1, EB-2, and EB-3 petitions, including
        self-petitioned EB-1A and NIW I-140s.
      </p>
      <p>
        There is a trap in the same rule, 8 CFR
        214.2(h)(13)(iii)(D)(10): once an immigrant visa has been
        available — that is, once your priority date has been current —
        for one year and you have not filed for adjustment of status or
        an immigrant visa, the post-sixth-year extension is no longer
        available, unless USCIS excuses the delay. Do not let a current
        priority date sit unused for a year.
      </p>

      <h3>Three-year extensions — approved I-140, backlogged date</h3>
      <p>
        Under AC21 §104(c) and 8 CFR 214.2(h)(13)(iii)(E), a worker can
        extend in increments of up to three years when they are the
        beneficiary of an <strong>approved</strong> EB-1, EB-2, or EB-3
        I-140 and are eligible for permanent residence <em>except</em>{" "}
        that an immigrant visa is unavailable because of the per-country
        limits — in other words, the priority date is not current. There
        is no 365-day requirement. The extension is renewable
        indefinitely while the I-140 remains approved and the date stays
        backlogged, and visa unavailability is assessed as of the date
        the H-1B petition is filed. For most Indian-born workers with an
        approved I-140, this is the extension that carries them through
        the wait.
      </p>

      <h3>Changing jobs — portability after 180 days</h3>
      <p>
        Under INA 204(j) and 8 CFR 245.25, once a properly filed I-485
        has been <strong>pending 180 days or more</strong>, the applicant
        may move to a new job — same or different employer, or
        self-employment — in the <strong>same or a similar occupational
        classification</strong>, without a new PERM or I-140. The
        underlying I-140 must be approved, or pending and later approved
        (it must have been approvable when filed and remain so until the
        I-485 hit 180 days). The new job must be a genuine, full-time,
        permanent offer the applicant intends to accept. Portability is
        requested on Form I-485 Supplement J, which has no fee — but a
        Supplement J filed before day 180 will be rejected. EB-1A and
        NIW applicants do not need Supplement J, because no job offer
        underlies their cases. &ldquo;Same or similar&rdquo; is judged
        on duties, skills, education and experience, wage, and SOC code.
        The 180 days are calendar days, counted from the proper filing
        of the I-485 until USCIS receives the portability request.
      </p>

      <h3>Keeping your priority date</h3>
      <p>
        Under 8 CFR 204.5(e), an approved EB-1, EB-2, or EB-3
        petition&rsquo;s priority date can be carried to any later EB-1,
        EB-2, or EB-3 petition, and with multiple approved petitions the
        worker keeps the <strong>earliest</strong> date. Retention
        survives employer withdrawal and business closure. It is lost
        only if the approval is revoked for fraud or willful
        misrepresentation of a material fact, a revoked or invalidated
        labor certification, or a material error in the approval.
      </p>
      <p>
        A related but separate rule, 8 CFR 205.1, governs what happens
        to the petition itself when an employer withdraws it. A
        withdrawal <strong>less than 180 days</strong> after I-140
        approval — and before the I-485 has been pending 180 days —
        automatically revokes the petition. A withdrawal{" "}
        <strong>180 or more days</strong> after approval, or after the
        I-485 has been pending 180 days, does <em>not</em> automatically
        revoke it, so the approved petition still supports AC21 H-1B
        extensions and portability. And losing the petition is not the
        same as losing the priority date: the date is retained even after
        an automatic revocation (except for the fraud, labor
        certification, and material-error exceptions), but a new employer must still file a new PERM and I-140 to use it — unless the worker ports to a same or similar job under INA 204(j) after the I-485 has been pending 180 days, which needs no new PERM or I-140.
      </p>

      <h2 id="i485-vs-consular">Filing I-485 vs consular processing</h2>
      <p>
        Once the priority date is current, there are two ways to get the
        green card. Which one applies depends on where you are — and
        only the I-485 route comes with work and travel documents while
        you wait.
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            Adjustment of status vs consular processing compared
          </caption>
          <thead>
            <tr>
              <th scope="col">Aspect</th>
              <th scope="col">Form I-485 (adjustment of status)</th>
              <th scope="col">Consular processing</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Where</td>
              <td>Inside the United States</td>
              <td>Abroad, via the National Visa Center and a U.S. consulate</td>
            </tr>
            <tr>
              <td>Government fees</td>
              <td>
                $1,440 paper / $1,390 online (age 14+); $950 / $900
                (child under 14 with a parent)
              </td>
              <td>
                $345 per person immigrant visa fee + $235 per person
                USCIS Immigrant Fee
              </td>
            </tr>
            <tr>
              <td>Work and travel while waiting</td>
              <td>
                EAD (Form I-765, $260) and Advance Parole (Form I-131,
                $630 paper / $580 online)
              </td>
              <td>None — no EAD or Advance Parole</td>
            </tr>
            <tr>
              <td>Concurrent filing with I-140</td>
              <td>
                Only when the priority date is current under the chart
                USCIS designates that month
              </td>
              <td>Not applicable</td>
            </tr>
            <tr>
              <td>If the I-140 is denied</td>
              <td>A concurrently filed I-485 is denied as well</td>
              <td>No immigrant visa can issue</td>
            </tr>
            <tr>
              <td>End of the process</td>
              <td>Green card approved by USCIS in the U.S.</td>
              <td>
                Immigrant visa issued (normally valid up to 6 months);
                green card produced after the $235 fee is paid
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>Concurrent filing</strong> — filing the I-140 and the
        I-485 together — is only possible when the priority date is
        current under the chart USCIS designates for that month (for
        January 2027, the Dates for Filing chart). For most Indian- and
        Chinese-born EB-2 and EB-3 workers, the date is not current at
        I-140 time, so concurrent filing is usually unavailable until
        years later. It is routinely available for rest-of-world EB-2 and
        EB-3 cases and for EB-1. If a concurrently filed I-140 is denied,
        the I-485 loses its basis and is denied too.
      </p>

      <h2 id="work-travel">Working and traveling while I-485 is pending</h2>
      <p>
        A pending I-485 supports two documents that change daily life
        immediately: an Employment Authorization Document (EAD) and
        Advance Parole. Both are useful, and both carry a catch that is
        easy to get wrong.
      </p>

      <h3>The EAD — work for any employer, with a catch</h3>
      <p>
        A pending I-485 supports a category (c)(9) EAD (Form I-765,
        $260), which authorizes work for <strong>any</strong> employer —
        unlike the H-1B, which ties you to the petitioning employer and
        job. But the EAD is only as durable as the I-485: if the I-485
        is denied, EAD-based work authorization ends with it, and a
        worker who has left H-1B status has no nonimmigrant status to
        fall back on. Merely <em>holding</em> an unused EAD does not end
        H-1B status; <em>using</em> it to work — for a different
        employer, or after re-entering on Advance Parole — does. That
        hold-versus-use distinction is USCIS guidance, not a regulation
        text. The practical advice given consistently is to keep H-1B
        status as a safety net while the I-485 is pending if possible,
        especially before the 180-day portability mark.
      </p>

      <h3>Advance Parole — travel without abandoning your case</h3>
      <p>
        Departing the United States while an I-485 is pending without
        prior Advance Parole is deemed abandonment of the I-485 (8 CFR
        245.2(a)(4)(ii)(A)). Advance Parole (Form I-131, $630 paper /
        $580 online) authorizes return without abandoning the case.
        There is an exception for H-1B and L-1 holders (8 CFR
        245.2(a)(4)(ii)(C)): an applicant in valid H-1B (or H-4, L-1,
        L-2, K-3, or K-4) status who departs and returns on a valid H or
        L visa to resume the same employment does <em>not</em> abandon
        the I-485 and does not need Advance Parole — but needs a valid
        visa stamp for re-entry. Re-entering on Advance Parole instead
        admits the person as a <strong>parolee</strong>, not in H-1B
        status. They may keep working for the same H-1B employer without
        an EAD, and can regain H-1B status through a later
        extension or transfer petition — but if they then work on the EAD
        or change employers on the EAD, H-1B status is lost.
      </p>
      <p>
        One newer fee to understand correctly: the Immigration Parole
        Fee under Pub. L. 119-21 — a statutory $1,000 base amount,
        inflation-adjusted to <strong>$1,050</strong> on the current
        USCIS fee schedule (Form G-1055, Edition 11/30/26) — is
        collected by U.S. Customs and Border Protection (CBP) each time
        a person is paroled at a port of entry, <em>unless</em> CBP
        determines an exception applies. <strong>Exception 7</strong>{" "}
        covers exactly the typical reader of this guide: a person who
        &ldquo;is a lawful applicant for adjustment of status under INA
        245; and is returning to the United States after temporary
        travel abroad&rdquo; (8 U.S.C. 1804(b)(7), as listed on Form
        G-1055). So a pending-I-485 applicant returning on Advance
        Parole after a temporary trip should not owe the $1,050 if CBP
        finds Exception 7 applies — but CBP makes that determination at
        the port of entry, so carry your Advance Parole document and
        I-485 receipt notice, and do not assume the exception covers
        parole granted for other reasons.
      </p>
      <p>
        A further caution from 2026: on August 13, 2026, the Board of
        Immigration Appeals held in <em>Matter of Delcarmen-Lara</em>,
        29 I&N Dec. 830 (Interim Decision #4233), that a departure on Advance Parole is a &ldquo;departure&rdquo; for purposes of the ten-year unlawful presence bar, INA 212(a)(9)(B)(i)(II) — the bar that applies to people with one year or more of unlawful presence who seek admission within ten years of departure. The decision overrules the prior Arrabally rule, and applies prospectively — the Board applied its holding prospectively under the retroactivity test in Matter of Cordero-Garcia, 27 I&N Dec. 652, 658 (BIA 2019), and declined to decide whether the respondent&rsquo;s own January 2024 trip triggered the bar. It does not address the three-year bar in clause (i)(I), so the two bars should not be merged. Anyone with unlawful presence history should get advice before traveling on Advance Parole. The holding and its prospective application are verified against the official decision (U.S. Department of Justice, EOIR, Interim Decision #4233, Section II.B).
      </p>

      <h2 id="what-can-go-wrong">What can go wrong</h2>
      <p>
        Most green-card cases that fail do so at a predictable point.
        Knowing the failure point in advance is what lets you avoid it.
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table>
          <caption className="sr-only">
            Risks at each stage of the green card process
          </caption>
          <thead>
            <tr>
              <th scope="col">Risk</th>
              <th scope="col">What happens</th>
              <th scope="col">What to do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PERM audit</td>
              <td>
                DOL demands the full recruitment file; supervised
                recruitment may follow. No separate DOL average is
                published for audit cases; audits add many months. A
                failed audit means denial.
              </td>
              <td>
                Meticulous recruitment documentation; respond fully and
                on time.
              </td>
            </tr>
            <tr>
              <td>PERM denial</td>
              <td>
                No certified labor certification, so no I-140 can be filed on it. The priority date was set when DOL accepted the ETA-9089, but without an approved I-140 it is not retained — so it is lost in practice.
              </td>
              <td>
                Employer may request reconsideration or review, or
                re-file — restarting the clock.
              </td>
            </tr>
            <tr>
              <td>I-140 denial</td>
              <td>
                Without an approved petition, the priority date established by the PERM is not retained, and there is no I-485 basis — a concurrently filed I-485 is denied as well. AC21 extensions are a separate question: a one-year extension may still be available on a qualifying PERM or I-140 filed 365 or more days ago that has not been finally denied (a denial under appeal or reconsideration may not count as final); the three-year extension requires an approved I-140.
              </td>
              <td>
                Premium processing changes only the speed of the first
                action, not the outcome.
              </td>
            </tr>
            <tr>
              <td>Priority-date retrogression</td>
              <td>
                The Final Action Date moves backwards after filing. A
                pending I-485 is not denied — it waits, and cannot be
                approved until the date advances past the priority date
                again. EAD and Advance Parole remain renewable while it
                pends.
              </td>
              <td>
                Filing under Dates for Filing does not protect against
                retrogression of the Final Action Date.
              </td>
            </tr>
            <tr>
              <td>Changing employers / laid off mid-process</td>
              <td>
                If no I-485 has been pending 180 days: a job change does not by itself end the original case — it can continue if the original employer’s permanent job offer and your intent to accept it remain. If the original employer withdraws the permanent job offer and INA 204(j) portability is unavailable, a new employer generally needs a new PERM and I-140 for the standard employer-sponsored route (a date from an approved I-140 would be retained). If the I-485 has been pending 180 days: portability to a same or similar job via Supplement J, even if the I-140 is still pending, provided it is later approved.
              </td>
              <td>
                File the I-485 as soon as the date allows; do not resign
                before day 180 without advice. A layoff on H-1B also
                triggers the 60-day grace period.
              </td>
            </tr>
            <tr>
              <td>Employer withdraws the I-140</td>
              <td>
                Less than 180 days after approval (and I-485 pending less
                than 180 days): automatic revocation. 180 or more days
                after approval, or after the I-485 has been pending 180
                days: the petition remains approved for AC21 and
                portability purposes.
              </td>
              <td>
                The priority date is retained either way (except for
                fraud, labor certification, and material-error
                revocations) — a new employer files a new PERM and I-140
                to use it.
              </td>
            </tr>
            <tr>
              <td>Traveling abroad while I-485 is pending without Advance Parole</td>
              <td>
                Deemed abandonment of the I-485 — unless the H-1B / L-1
                exception applies (valid status, valid visa, return to
                the same employer). Re-entering on Advance Parole makes
                you a parolee, not an H-1B holder.
              </td>
              <td>
                Get Advance Parole before departing. H-1B holders should
                prefer re-entry on the H-1B visa and keep Advance Parole
                as a backup.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="recent-changes">Do recent changes affect your green card?</h2>
      <p>
        Six recent developments touch the H-1B world: the $100,000
        H-1B payment, the deference proposal, the prevailing-wage final
        rule, the PERM overhaul proposal, the premium-processing
        proposal, and the grace-period elimination proposal. None of
        them changes a green-card step today — but some could make AC21
        extensions harder, raise future PERM wages, or change how PERM
        recruitment and premium processing work.
      </p>

      <h3>The $100,000 H-1B fee — no effect on the green-card path</h3>
      <p>
        Proclamation 10973 (September 19, 2025) imposed a $100,000
        payment as a condition for certain <strong>new</strong> H-1B
        petitions filed on or after September 21, 2025, principally for
        workers abroad; Proclamation 11069 (September 18, 2026) extended
        it to September 21, 2027. It is <strong>blocked by the courts
        and is not being collected</strong>: the District of
        Massachusetts vacated the implementing guidance on June 8, 2026, the
        First Circuit denied a stay on July 24, 2026, and the Northern
        District of California blocked implementation policies on
        September 30, 2026, with appeals pending. As of December 26,
        2026, <strong>both blocking orders must lift before collection
        could resume</strong> — the District of Massachusetts vacatur
        and the Northern District of California injunction/vacatur —
        because each independently blocks the implementing policies. It
        is not a fee on
        PERM, I-140, I-485, extensions, amendments, or change-of-employer
        petitions for workers already in the United States, and it does
        not change any green-card step. The full status is tracked on our{" "}
        <Link
          href="/blog/h1b-100k-fee-status"
          className="underline text-blue-600"
        >
          $100K fee status page
        </Link>
        .
      </p>

      <h3>The deference proposal — the one to watch</h3>
      <p>
        The Department of Homeland Security&rsquo;s proposal to end
        deference on H-1B extensions (91 FR 65119, October 14, 2026,
        docket USCIS-2026-0529) would delete 8 CFR 214.1(c)(5), the rule
        that currently requires USCIS to defer to its prior eligibility
        determination when adjudicating an I-129 involving the same
        parties and the same underlying facts. Comments closed on
        November 13, 2026. It is a <strong>proposal only</strong>: the
        current deference rule remains in force until a final rule
        publishes and takes effect. If finalized, every H-1B extension —
        including AC21 one-year and three-year extensions past the
        six-year limit — would be re-examined from scratch. DHS estimates
        about 208,429 petitions a year would lose deference and about
        6,044 additional RFEs a year would result. The green-card steps
        themselves (PERM, I-140, I-485) are unaffected. Read the full
        analysis in our{" "}
        <Link
          href="/blog/h1b-extension-process-2026-changes"
          className="underline text-blue-600"
        >
          H-1B extension deference guide
        </Link>
        .
      </p>

      <h3>The prevailing-wage final rule — effective February 9, 2027</h3>
      <p>
        The Department of Labor&rsquo;s prevailing-wage final rule,
        &ldquo;Improving Wage Protections for the Temporary and Permanent
        Employment of Certain Foreign Nationals in the United
        States&rdquo; (RIN 1205-AC30), was published December 11, 2026
        (91 FR 82032) and takes effect <strong>February 9, 2027</strong>.
        It raises wage-level percentiles for H-1B, H-1B1, E-3, and PERM:
        Level I from the 17th to the 34th percentile, Level II from the
        34th to the 52nd, Level III from the 50th to the 70th, and Level
        IV from the 67th to the 88th. It applies prospectively — to PWD
        requests submitted on or after February 9, 2027 and covered LCAs
        filed on or after that date; previously approved PWDs, certified
        PERMs and filed LCAs are not reopened. Until then, PWDs are
        issued under the current levels at 20 CFR 656.40.
      </p>

      <h3>The PERM overhaul proposal — comments due January 19, 2027</h3>
      <p>
        DOL&rsquo;s PERM overhaul proposal (RIN 1205-AC29), &ldquo;Modernizing
        the Labor Market Test and Improving Protections for U.S. Workers
        in the PERM Immigrant Visa Program,&rdquo; was published on
        November 17, 2026 (
        <a href="https://www.federalregister.gov/documents/2026/11/17/2026-23370/modernizing-the-labor-market-test-and-improving-protections-for-us-workers-in-the-perm-immigrant" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">91 FR 73916</a>
        ), with comments due <strong>January 19, 2027</strong>. It would
        rewrite PERM recruitment (including a longer recruitment
        period), eliminate Schedule A, and add other employer
        obligations. It is a <strong>proposal only</strong>: as of
        December 26, 2026, the current recruitment rules at 20 CFR
        656.17 and Schedule A at 20 CFR 656.5 still apply. Full
        breakdown in our{" "}
        <Link href="/blog/perm-overhaul-2026" className="underline text-blue-600">
          PERM overhaul guide
        </Link>
        .
      </p>

      <h3>The premium-processing proposal — EB-1 I-140s would slow</h3>
      <p>
        DHS&rsquo;s premium-processing proposal, &ldquo;Amending the
        Premium Processing Timeframe&rdquo; (
        <a href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">91 FR 82691</a>
        , December 15, 2026; comments due{" "}
        <strong>February 16, 2027</strong>), would extend the premium
        timeframe for EB-1A and EB-1B I-140 petitions from 15 to 30
        business days, while EB-1C and NIW petitions would stay at 45
        business days and PERM-based EB-2/EB-3 timeframes would not
        lengthen. It would also delay when the clock starts, expand
        when it stops and restarts, and let USCIS retain the premium fee
        without acting or notifying the filer in certain investigation,
        audit, prosecution, or civil-action situations. It is a{" "}
        <strong>proposal only</strong> — current timeframes and the
        $2,965 fee apply as of December 26, 2026.
      </p>

      <h3>The grace-period elimination proposal — 60 days still in force</h3>
      <p>
        DHS has proposed eliminating the discretionary up-to-60-day
        grace period after H-1B employment ends (&ldquo;Eliminating the
        Discretionary 60-Day Grace Period,&rdquo;{" "}
        <a href="https://www.federalregister.gov/documents/2026/09/11/2026-18631/eliminating-the-discretionary-60-day-grace-period" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">91 FR 57807</a>
        ). Comments closed on <strong>November 10, 2026</strong>, and
        no final rule had been published as of December 26, 2026 — so
        the grace period at 8 CFR 214.1(l)(2) remains in force today.
        If finalized as proposed, a worker whose H-1B employment ends
        could fall out of status the next day instead of having up to
        60 days to find a new sponsor, change status, or depart. See
        our{" "}
        <Link href="/blog/h1b-grace-period" className="underline text-blue-600">
          60-day grace period guide
        </Link>
        .
      </p>

      <h2 id="checklist">Your checklist</h2>
      <p>
        If you are on H-1B today and want a green card, this is the
        order of operations:
      </p>
      <ul>
        <li>
          <strong>Start the conversation with your employer early.</strong>{" "}
          The PERM stage alone takes over a year from PWD to certified
          labor certification. The 365-day clock for AC21 one-year
          extensions starts when the PERM or I-140 is filed, so every
          month of delay is a month of flexibility lost.
        </li>
        <li>
          <strong>Keep H-1B status as long as possible.</strong> Do not
          resign before your I-485 has been pending 180 days without
          advice, and do not use an EAD to change employers before that
          mark — the safety net is worth more than the flexibility.
        </li>
        <li>
          <strong>File the I-485 as soon as the bulletin allows.</strong>{" "}
          Do not let a current priority date sit unused for a year; the
          AC21 one-year-extension trap in 8 CFR
          214.2(h)(13)(iii)(D)(10) can cost you the extension.
        </li>
        <li>
          <strong>Get Advance Parole before any trip abroad</strong>{" "}
          while an I-485 is pending — unless you will re-enter on a
          valid H-1B visa to the same employer — and prefer re-entry on
          your H-1B visa. Carry your I-485 receipt notice: Exception 7
          to the $1,050 Immigration Parole Fee covers a lawful INA 245
          adjustment applicant returning after temporary travel abroad,
          as CBP determines at the port of entry.
        </li>
        <li>
          <strong>Keep copies of every filing</strong> — the PERM, the
          I-140 approval notice, and your priority date. The date
          survives employer changes; the paperwork is what proves it.
        </li>
        <li>
          <strong>Check the bulletin every month</strong> with our{" "}
          <Link
            href="/tools/priority-date-tracker"
            className="underline text-blue-600"
          >
            Priority Date Tracker
          </Link>
          , and check the USCIS processing-times tool before quoting any
          timeline to yourself or your employer.
        </li>
        <li>
          <strong>If your employer ends sponsorship</strong>, know your
          options before you act: an H-1B transfer to a new employer, an
          EB-1A or NIW self-petition, or the 60-day grace period (still
          in force; DHS&rsquo;s elimination proposal at 91 FR 57807 had
          no final rule as of December 26, 2026) — see
          our{" "}
          <Link
            href="/blog/h1b-grace-period"
            className="underline text-blue-600"
          >
            60-day grace period guide
          </Link>
          .
        </li>
        <li>
          <strong>Talk to an immigration attorney</strong> before any
          job change, before traveling with any unlawful-presence
          history, or if your I-140 is withdrawn.
        </li>
      </ul>

      <h2 id="faqs">Frequently Asked Questions</h2>

      <h3>Does H-1B lead to a green card?</h3>
      <p>
        Yes, but the H-1B itself never converts. Your employer must
        sponsor you through PERM labor certification and an I-140
        petition, and then you wait for your priority date to become
        current in the Visa Bulletin before filing Form I-485. Workers
        with extraordinary ability (EB-1A) or a national interest waiver
        (EB-2 NIW) can self-petition instead.
      </p>

      <h3>How long does it take from H-1B to green card?</h3>
      <p>
        There is no single official figure. The PWD, recruitment, PERM and I-140 processing — about three months in the PWD queue, one to three months of recruitment, about ten to twelve months of PERM review, and fifteen business days for a premium-processed I-140 — adds up to roughly a year and a half from the agencies&rsquo; own figures. But that is not a separate wait followed by another wait: the priority-date queue runs from PERM acceptance, so the processing and the queue overlap — while the PERM and I-140 are being processed, the queue is already moving. The bulletin wait then dominates: in January 2027, EB-2 India stands at March 1, 2014 and EB-3 India at May 22, 2014.
      </p>

      <h3>How much does a green card cost from H-1B?</h3>
      <p>
        For one adult, employer-sponsored: $3,645 in government fees by
        paper ($3,495 online) — I-140 with the Asylum Program Fee plus
        I-485, I-765, and I-131. Premium processing adds $2,965. A
        self-petitioner (EB-1A or NIW) pays $3,345 by paper. Attorney
        fees are separate and there is no official range for them.
      </p>

      <h3>Can I apply for a green card without my employer?</h3>
      <p>
        For EB-2 and EB-3, no — the employer must file the PERM and the
        I-140. For EB-1A (extraordinary ability) and EB-2 NIW (national
        interest waiver), yes — you can self-petition with no job offer
        and no PERM. An NIW is still an EB-2 petition, so it waits in
        the EB-2 queue.
      </p>

      <h3>Can I change jobs during the green card process?</h3>
      <p>
        Eligible H-1B workers may change employers through a qualifying new petition — an H-1B transfer — subject to the portability conditions. What changes is whether your green-card case survives. If no I-485 is pending yet, a job change does not by itself end the original case — it can continue if the original employer’s permanent job offer and your intent to accept it remain. But if the original employer withdraws the offer and INA 204(j) portability is unavailable, the new employer starts over with a new PERM and I-140 (an approved I-140&rsquo;s priority date is retained for the new petition). If the I-485 has already been pending 180 days, AC21 portability can apply even while the I-140 is still pending — provided the petition is later approved and was approvable when filed — and lets you move to a same or similar job with any employer (or self-employment) via Form I-485 Supplement J, with no new PERM or I-140.
      </p>

      <h3>What happens if I lose my job during the process?</h3>
      <p>
        On H-1B, the 60-day grace period may apply — up to 60 consecutive days, or until the end of your authorized validity period, whichever is shorter, once per authorized validity period, at DHS&rsquo;s discretion — giving you time to find a new sponsor or another status. DHS has proposed eliminating it (91 FR 57807; comments closed November 10, 2026), but no final rule had been published as of December 26, 2026, so it remains in force. If your I-140 is already approved, your priority date is retained — a new employer files a new PERM and I-140 to use it, unless you port under INA 204(j) after the I-485 has been pending 180 days. If the I-140 is approved and your date is backlogged,
        AC21 three-year H-1B extensions can keep you in status while a
        new employer starts the process.
      </p>

      <h3>Can I travel while my I-485 is pending?</h3>
      <p>
        Only with Advance Parole ($630 paper / $580 online), or under
        the H-1B exception — valid H-1B status, a valid visa, and a
        return to the same employer. Departing without Advance Parole is deemed abandonment of the I-485, unless an applicable exception applies (for example, the H-1B/L-1 exception above). If you travel on Advance
        Parole, note the $1,050 Immigration Parole Fee (Pub. L. 119-21;
        statutory $1,000 base, inflation-adjusted): Exception 7 covers
        a lawful applicant for adjustment of status under INA 245 who
        is returning after temporary travel abroad, so a pending-I-485
        traveler should not owe it if CBP finds the exception applies
        at the port of entry — carry your Advance Parole document and
        I-485 receipt notice.
      </p>

      <h3>
        What is the difference between Final Action Dates and Dates for
        Filing?
      </h3>
      <p>
        Final Action Dates decide when a visa number is actually
        available and a green card can be approved. Dates for Filing are
        an earlier cutoff that lets applicants file Form I-485 sooner
        when USCIS allows it. For January 2027, USCIS directs employment-based applicants to use the Dates for Filing chart. For consular processing, Final Action Dates govern when the visa can be issued — but Dates for Filing govern when the National Visa Center starts collecting documents.
      </p>

      <h3>Can my spouse and children get green cards too?</h3>
      <p>
        Yes — a spouse and unmarried children under 21 can apply as
        derivatives with the principal applicant, each filing their own
        Form I-485 (a child under 14 filing with a parent pays $950 by
        paper or $900 online). They share the principal&rsquo;s priority
        date and category.
      </p>

      <h3>What if my priority date retrogresses after I file I-485?</h3>
      <p>
        Your pending I-485 is not denied — it waits, and it cannot be
        approved until the Final Action Date advances past your priority
        date again. Your EAD and Advance Parole remain renewable while
        the case pends. Filing under Dates for Filing does not protect
        against retrogression of the Final Action Date.
      </p>

      <h3>Does the $100,000 H-1B fee affect my green card?</h3>
      <p>
        No. As of December 26, 2026, the $100,000 payment is not being
        collected: the District of Massachusetts vacated the
        implementing guidance and the Northern District of California
        separately blocked the implementing policies, and both blocking
        orders must lift before collection could resume. It was never a
        fee on PERM, I-140, I-485, H-1B extensions, or
        change-of-employer petitions, and it does not change any
        green-card step.
      </p>

      <h3>Do I need premium processing for the I-140?</h3>
      <p>
        No — it is optional and costs $2,965. It guarantees an action within 15 business days for most covered I-140 classifications — 45 business days for EB-1C and EB-2 NIW — (approval, denial, RFE, or Notice of Intent to Deny), not an approval. It is useful when you need the I-140 approved quickly, which makes the priority date retainable sooner, or to get AC21 one-year extensions moving, but it does not change the outcome or the bulletin wait. Note the December 15, 2026 proposal (91 FR 82691; comments due February 16, 2027) would extend EB-1A and EB-1B premium timeframes to 30 business days — it is not in effect as of December 26, 2026.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a href="https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            U.S. Department of State — Visa Bulletin for January 2027 (Bulletin No. 22, Vol. XI; released December 22, 2026; Final Action Dates and Dates for Filing, EB-1 / EB-2 / EB-3; December 2026 bulletin for movement comparison)
          </a>
        </li>
        <li>
          <a
            href="https://www.uscis.gov/g-1055"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — Fee Schedule (Form G-1055), Edition 11/30/26,
            checked December 26, 2026 (I-140, I-485, I-765, I-131,
            Supplement J, USCIS Immigrant Fee, $1,050 Immigration Parole
            Fee and Exception 7)
          </a>
        </li>
        <li>
          <a
            href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-106/section-106.2"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            eCFR — 8 CFR 106.2, USCIS fee schedule (paper fees,
            I-765 / I-131 with pending I-485, Supplement J no fee)
          </a>
        </li>
        <li>
          <a
            href="https://flag.dol.gov/processingtimes"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            U.S. Department of Labor, FLAG — Processing Times (PERM
            analyst review and PWD queue, as of November 30, 2026)
          </a>
        </li>
        <li>
          <a
            href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.2"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            eCFR — 8 CFR 214.2(h)(13)(iii)(D) and (E), AC21 one-year and
            three-year H-1B extensions
          </a>
        </li>
        <li>
          <a
            href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-204/section-204.5"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            eCFR — 8 CFR 204.5(d) and (e), priority dates and
            retention of priority date
          </a>
        </li>
        <li>
          <a
            href="https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            USCIS — H-1B Specialty Occupations (six-year limit, grace
            period, EAD hold-versus-use guidance)
          </a>
        </li>
        <li>
          <a
            href="https://www.justice.gov/eoir/media/1457741/dl"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            U.S. Department of Justice, Executive Office for Immigration
            Review — Matter of Delcarmen-Lara, 29 I&amp;N Dec. 830 (BIA
            2026), Interim Decision #4233 (ten-year bar holding and
            prospective application, Section II.B)
          </a>
        </li>
        <li>
          <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-106/section-106.4" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            eCFR — 8 CFR 106.4, premium processing (current timeframes;
            $2,965 fee effective March 1, 2026, 91 FR 1059)
          </a>
        </li>
        <li>
          <a href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            Federal Register — premium-processing proposal, 91 FR 82691
            (December 15, 2026; comments due February 16, 2027; EB-1A /
            EB-1B would move to 30 business days)
          </a>
        </li>
        <li>
          <a href="https://www.federalregister.gov/documents/2026/11/17/2026-23370/modernizing-the-labor-market-test-and-improving-protections-for-us-workers-in-the-perm-immigrant" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            Federal Register — PERM overhaul proposal, 91 FR 73916
            (November 17, 2026; comments due January 19, 2027; RIN
            1205-AC29)
          </a>
        </li>
        <li>
          <a href="https://www.federalregister.gov/documents/2026/09/11/2026-18631/eliminating-the-discretionary-60-day-grace-period" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            Federal Register — grace-period elimination proposal, 91 FR
            57807 (comments closed November 10, 2026; no final rule as of
            December 26, 2026)
          </a>
        </li>
        <li>
          <a href="https://www.govinfo.gov/content/pkg/FR-2026-12-15/html/2026-25588.htm" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            Federal Register — Executive Order 14442, 91 FR 82959
            (signed December 9, 2026; published December 15, 2026)
          </a>
        </li>
        <li>
          <a href="https://uscode.house.gov/us/usc/t8/s1804/" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            8 U.S.C. 1804 — Immigration parole fee (statutory $1,000 base;
            Exception 7 for lawful INA 245 adjustment applicants
            returning after temporary travel abroad)
          </a>
        </li>
        <li>
          <a href="https://www.federalregister.gov/d/2026-20941" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            Federal Register — deference proposal, 91 FR 65119 (October
            14, 2026), docket USCIS-2026-0529 (comments closed November
            13, 2026)
          </a>
        </li>
        <li>
          <a href="https://www.govinfo.gov/content/pkg/FR-2026-12-11/html/2026-25225.htm" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            Federal Register — prevailing-wage final rule, 91 FR 82032
            (December 11, 2026), RIN 1205-AC30, effective February 9, 2027
          </a>
        </li>
        <li>
          <a href="https://www.ecfr.gov/current/title-20/chapter-V/part-656" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            eCFR — 20 CFR part 656: 656.5 (Schedule A), 656.12(b)
            (employer pays PERM costs), 656.15(b)(1) (Schedule A PWD
            requirement), 656.17 (recruitment), 656.40 (prevailing wage)
          </a>
        </li>
        <li>
          <a href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-245" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
            eCFR — 8 CFR 245.2(a)(4)(ii) (travel while I-485 pending) and
            245.25 (portability); 8 CFR 205.1 (automatic revocation)
          </a>
          ; INA 203(b) and 202 (140,000 annual limit, 7% per-country
          cap); INA 204(j) (portability); INA 212(a)(5)(A) (labor
          certification).
        </li>
      </ul>
      <p>
        Background referenced in the text: Proclamation 10973 (September
        19, 2025) and Proclamation 11069 (September 18, 2026) on the
        $100,000 H-1B payment; the $100,000 fee&rsquo;s blocked status
        as of December 26, 2026 (District of Massachusetts vacatur and
        Northern District of California injunction/vacatur — both
        blocking orders must lift before collection could resume;
        First Circuit stay denied); the DOL PERM labor-market-test
        proposal (RIN 1205-AC29), 91 FR 73916 (November 17, 2026;
        comments due January 19, 2027); the premium-processing proposal,
        91 FR 82691 (December 15, 2026; comments due February 16, 2027);
        the grace-period elimination proposal, 91 FR 57807 (comments
        closed November 10, 2026; no final rule as of December 26,
        2026); Executive Order 14442, 91 FR 82959 (December 15, 2026);
        the January 2027 chart instruction (Dates for Filing) from the USCIS Adjustment of Status Filing Charts page; the immigrant visa fee
        of $345 (22 CFR 22.1, item 32(b)); and <em>Matter of Delcarmen-Lara</em>, 29 I&N Dec. 830 (BIA 2026), Interim Decision #4233, holding and prospective application verified against the official decision, Section II.B.
      </p>

      <h2 id="data-note">Data note</h2>
      <p className="text-sm text-slate-500">
        <em>
          Our dataset is U.S. Department of Labor LCA disclosure data —
          Labor Condition Application records for H-1B workers. An LCA
          record is not a green-card filing, not an I-140, and not a
          worker&rsquo;s place in the Visa Bulletin queue, and no figure
          in this guide claims how many workers received green cards.
          The fees, processing times, and bulletin dates in this guide
          are from USCIS, the Department of Labor, and the State
          Department, as cited above. Fees are from the USCIS Fee
          Schedule (Form G-1055), Edition 11/30/26, checked December 26, 2026 (H-1B/EB core fees in this guide unchanged in that edition), and the
          eCFR; the online amounts were verified directly on the USCIS
          fee schedule.
        </em>
      </p>

      <p className="text-sm text-slate-500">
        <em>
          Published: November 13, 2026. Status last checked: December
          26, 2026. Visa Bulletin dates change every month and fees can
          change by rulemaking — confirm the current bulletin and the
          current fee schedule before filing.
        </em>
      </p>

      <h2 id="related-guides">Related Guides</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <Link href="/blog/perm-processing-time" className="font-semibold text-blue-700 hover:underline">
            PERM Processing Time 2026
          </Link>{" "}
          — current DOL queues for the labor-certification stage.
        </li>
        <li>
          <Link href="/blog/january-2027-visa-bulletin" className="font-semibold text-blue-700 hover:underline">
            January 2027 Visa Bulletin
          </Link>{" "}
          — the month-by-month cutoff breakdown behind the tables above.
        </li>
        <li>
          <Link href="/blog/h1b-visa-screening-executive-order-2026" className="font-semibold text-blue-700 hover:underline">
            H-1B Visa Screening 2026: Executive Order 14442
          </Link>{" "}
          — the December 2026 screening order and its immigrant-visa test.
        </li>
      </ul>

      <p className="text-sm text-slate-500">
        <em>
          VisaTalentUSA is operated by{" "}
          <a href="https://www.hireskys.com" target="_blank" rel="noopener noreferrer" className="underline">
            HireSkys
          </a>{" "}
          (www.hireskys.com). This guide is general information, not
          legal or tax advice, and has not been reviewed by an attorney.
          See our{" "}
          <Link href="/editorial-policy" className="underline">editorial policy</Link>{" "}
          for how we source and update guides. Published: November 13,
          2026. Status last checked: December 26, 2026.
        </em>
      </p>
    </>
  );
}

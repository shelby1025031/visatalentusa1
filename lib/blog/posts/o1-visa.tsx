import Link from "next/link";

export default function O1VisaContent() {
  return (
    <>
      <p className="lead">
        The O-1 visa is the United States&apos; work visa for people with
        extraordinary ability or achievement who meet the standard for their
        O-1 classification — scientists, researchers, artists, athletes, and
        business leaders. There is{" "}
        <strong>no annual cap, no lottery, no labor certification, and no
        prevailing-wage requirement</strong>, and there is no maximum length
        of stay: an initial approval of up to three years, same-event
        extensions generally up to one year, and up to three years for a
        qualifying new event or activity. In fiscal year 2024, the State
        Department issued{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://travel.state.gov/content/dam/visas/Statistics/AnnualReports/FY2024AnnualReport/Table%20XVB.pdf"
          className="font-semibold text-blue-700 hover:underline"
        >
          <strong>19,457 O-1 visas</strong>
        </a>
        . This guide explains who qualifies,
        what the two classifications cover, what it costs, how long it
        takes, and the potential green-card options for O-1 holders. Figures checked
        December 26, 2026 against USCIS, State Department, and Federal
        Register sources.
      </p>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">
          O-1 Visa: Key Facts (December 26, 2026)
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-900">
          <li>
            <strong>What it is:</strong> a nonimmigrant visa for individuals
            with extraordinary ability (O-1A: sciences, education, business,
            athletics) or extraordinary ability or achievement (O-1B: arts,
            motion picture and television).
          </li>
          <li>
            <strong>No cap, no lottery:</strong> there is no annual numerical
            limit and no registration lottery. A qualifying petitioner can
            file at any time of year.
          </li>
          <li>
            <strong>No LCA, no prevailing wage:</strong> unlike the H-1B, the
            O-1 requires no Labor Condition Application and no prevailing-wage
            determination.
          </li>
          <li>
            <strong>Core requirement:</strong> O-1A requires a qualifying
            major, internationally recognized award, or evidence satisfying
            at least three of eight criteria. O-1B requires a qualifying
            significant national or international award or nomination, or
            evidence satisfying at least three of six criteria. USCIS
            evaluates the applicable classification standard — extraordinary
            ability for O-1A, distinction for O-1B Arts, extraordinary
            achievement for O-1B motion picture and television — and weighs
            the whole record. A qualifying petitioner and the required
            supporting documentation are also necessary.
          </li>
          <li>
            <strong>No self-petition:</strong> an O-1 beneficiary cannot file
            for themselves, but a separate legal entity they own, such as a
            corporation or LLC, can file on their behalf.
          </li>
          <li>
            <strong>Maximum stay:</strong> there is none. Initial approval up
            to 3 years; same-event extensions generally up to 1 year; a
            qualifying new event or activity petition may receive up to 3
            years; no limit on the number of extensions.
          </li>
          <li>
            <strong>Cost from $530:</strong> a first petition costs a regular
            employer $1,655 on paper ($1,055 I-129 fee + $600 Asylum Program
            Fee) or $1,605 online; $830 for a small employer; $530 for a
            nonprofit. Premium processing is $2,965 for an adjudicative
            action within 15 business days — not guaranteed approval or a
            final decision.
          </li>
          <li>
            <strong>Spouse cannot work:</strong> O-3 dependents (spouse and
            unmarried children under 21) may not work in the United States,
            though they may study full-time or part-time.
          </li>
          <li>
            <strong>Green card path:</strong> O-1 to EB-1A (extraordinary
            ability), with no job offer and no labor certification (EB-1A&apos;s
            standard is higher than O-1B&apos;s). Dual intent is permitted —
            see the green card section.
          </li>
          <li>
            <strong>Evidence-policy change:</strong> under USCIS Policy Alert PA-2026-05
            (August 5, 2026), officers may deny a petition without an RFE
            when required initial evidence is missing — file complete
            evidence the first time. See the update section below.
          </li>
        </ul>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="font-semibold">In this guide</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>
            <a href="#what-is-o1" className="font-semibold text-blue-700 hover:underline">
              What the O-1 visa is — and what it is not
            </a>
          </li>
          <li>
            <a href="#o1a-vs-o1b" className="font-semibold text-blue-700 hover:underline">
              O-1A vs O-1B at a glance
            </a>
          </li>
          <li>
            <a href="#who-qualifies" className="font-semibold text-blue-700 hover:underline">
              Who qualifies: extraordinary ability vs extraordinary achievement
            </a>
          </li>
          <li>
            <a href="#o1a-criteria" className="font-semibold text-blue-700 hover:underline">
              O-1A: the 8 criteria, explained
            </a>
          </li>
          <li>
            <a href="#o1b-arts-criteria" className="font-semibold text-blue-700 hover:underline">
              O-1B Arts: the 6 criteria
            </a>
          </li>
          <li>
            <a href="#o1b-mptv" className="font-semibold text-blue-700 hover:underline">
              O-1B Motion Picture &amp; TV: same 6 criteria, stricter rules
            </a>
          </li>
          <li>
            <a href="#who-files" className="font-semibold text-blue-700 hover:underline">
              Who files: employer, agent, or your own company
            </a>
          </li>
          <li>
            <a href="#advisory-opinion" className="font-semibold text-blue-700 hover:underline">
              The advisory opinion: who writes it, when it is waived
            </a>
          </li>
          <li>
            <a href="#how-to-apply" className="font-semibold text-blue-700 hover:underline">
              How to apply: petition, consular processing, or change of status
            </a>
          </li>
          <li>
            <a href="#fees" className="font-semibold text-blue-700 hover:underline">
              O-1 visa cost: government filing fees and example budgets
            </a>
          </li>
          <li>
            <a href="#premium-processing" className="font-semibold text-blue-700 hover:underline">
              Premium processing: $2,965 for 15 business days
            </a>
          </li>
          <li>
            <a href="#validity" className="font-semibold text-blue-700 hover:underline">
              How long you can stay — and the unlimited extensions
            </a>
          </li>
          <li>
            <a href="#o2-o3" className="font-semibold text-blue-700 hover:underline">
              O-2 essential support and O-3 dependents
            </a>
          </li>
          <li>
            <a href="#green-card" className="font-semibold text-blue-700 hover:underline">
              Dual intent and the O-1 to green card path
            </a>
          </li>
          <li>
            <a href="#trouble" className="font-semibold text-blue-700 hover:underline">
              O-1 visa RFEs, denials, and filing mistakes to avoid
            </a>
          </li>
          <li>
            <a href="#o1-vs-h1b-l1" className="font-semibold text-blue-700 hover:underline">
              O-1 vs H-1B vs L-1: which fits your situation
            </a>
          </li>
          <li>
            <a href="#changes-2026" className="font-semibold text-blue-700 hover:underline">
              What is changing
            </a>
          </li>
          <li>
            <a href="#faq" className="font-semibold text-blue-700 hover:underline">
              Frequently asked questions
            </a>
          </li>
          <li>
            <a href="#sources" className="font-semibold text-blue-700 hover:underline">
              Sources &amp; methodology
            </a>
          </li>
        </ul>
      </div>

      <h2 id="what-is-o1">What Is the O-1 Visa — and What It Is Not</h2>
      <p>
        The O-1 is a nonimmigrant work visa for people with extraordinary
        ability or achievement. It covers two groups. O-1A is for individuals
        with extraordinary ability in the sciences, education, business, or
        athletics. USCIS defines that as being one of the small percentage
        who have risen to the very top of the field. O-1B is for individuals
        with extraordinary ability in the arts, shown by distinction, or
        extraordinary achievement in motion picture or television.
      </p>
      <p>
        The O-1 is not a general work visa, and it is not a visa you apply
        for on your own. A U.S. employer, a U.S. agent, or a foreign employer
        through a U.S. agent files the petition (Form I-129) for a specific
        event or activity — a project, a tour, a season, an academic year, a
        business engagement. The beneficiary may work only for the
        employment covered by an approved petition: one petition per
        employer, unless an agent files a single petition covering multiple
        employers or engagements. Work outside an approved petition is not
        authorized. O-1 status does not provide unrestricted work
        authorization. Freelance or project-based engagements must be
        covered by the appropriate approved petition or petitions, including
        a qualifying agent petition where applicable.
      </p>
      <p>
        What makes the O-1 different from the H-1B is the absence of the
        usual machinery. There is no annual numerical limit and no lottery,
        so a qualifying petitioner can file at any time of year. There is no
        Labor Condition Application and no prevailing-wage determination.
        There is no minimum degree, no job posting, and no recruitment
        requirement. The government&apos;s questions are different: does the
        person meet the standard for their O-1 classification, is the
        petitioner real, and is the event real?
      </p>
      <p>
        The O-1 is also not a shortcut to permanent residence. It is not
        among the statutory exceptions to the nonimmigrant intent
        presumption in INA 214(b) — but State Department guidance permits
        dual intent for O-1 applicants, as covered in the green card section
        below. What it is, for the people who qualify, is a flexible
        temporary work status with no maximum stay — see{" "}
        <a href="#validity" className="font-semibold text-blue-700 hover:underline">
          the validity section
        </a>{" "}
        for the full stay and extension rules.
      </p>
      <p>
        The State Department issued 19,457 O-1 visas in fiscal year 2024
        (plus 13,922 O-2 and 6,035 O-3 visas). Those are consular visa stamps
        issued abroad — not petition approvals, which USCIS counts separately.
      </p>

      <h2 id="o1a-vs-o1b">O-1A vs O-1B at a Glance</h2>
      <p>
        O-1A and O-1B share the same petition, the same fees, and the same
        validity rules. The split is about the field and the standard the
        beneficiary must meet.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            O-1A vs O-1B: field, standard, and how to qualify
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Item</th>
              <th scope="col" className="py-2 pr-4">O-1A</th>
              <th scope="col" className="py-2 pr-4">O-1B Arts</th>
              <th scope="col" className="py-2">O-1B Motion Picture / TV</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Fields</th>
              <td className="py-2 pr-4">Sciences, education, business, athletics</td>
              <td className="py-2 pr-4">Arts</td>
              <td className="py-2">Motion picture or television</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Standard</th>
              <td className="py-2 pr-4">Extraordinary ability — one of the small percentage at the very top of the field</td>
              <td className="py-2 pr-4">Extraordinary ability shown by distinction — renowned, leading, or well-known in the field</td>
              <td className="py-2">Extraordinary achievement — outstanding, notable, or leading in the field</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">How to qualify</th>
              <td className="py-2 pr-4">A major, internationally recognized award, or at least 3 of 8 criteria</td>
              <td className="py-2 pr-4">A significant national or international award or nomination, or at least 3 of 6 criteria</td>
              <td className="py-2">A significant national or international award or nomination, or at least 3 of 6 criteria</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Comparable evidence allowed</th>
              <td className="py-2 pr-4">Yes, if a criterion does not readily apply to the occupation</td>
              <td className="py-2 pr-4">Yes, on the same terms as O-1A</td>
              <td className="py-2">No</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Advisory opinion</th>
              <td className="py-2 pr-4">One — from the peer group (which may be a person with expertise in the field) or a labor organization</td>
              <td className="py-2 pr-4">One — from the peer group (which may be a person with expertise in the field) or a labor organization</td>
              <td className="py-2">Two — one from the labor union and one from a management organization</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Initial stay</th>
              <td className="py-2 pr-4">Up to 3 years</td>
              <td className="py-2 pr-4">Up to 3 years</td>
              <td className="py-2">Up to 3 years</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Extensions</th>
              <td className="py-2 pr-4">Same event: up to 1 year at a time; new event: up to 3 years</td>
              <td className="py-2 pr-4">Same event: up to 1 year at a time; new event: up to 3 years</td>
              <td className="py-2">Same event: up to 1 year at a time; new event: up to 3 years</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Green card path</th>
              <td className="py-2 pr-4">EB-1A (extraordinary ability)</td>
              <td className="py-2 pr-4">EB-1A (extraordinary ability — a higher standard than O-1B; EB-2/EB-3 also possible)</td>
              <td className="py-2">EB-1A (extraordinary ability — a higher standard than O-1B; EB-2/EB-3 also possible)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Consultation requirements are subject to applicable exceptions; see{" "}
        <a href="#advisory-opinion" className="font-semibold text-blue-700 hover:underline">
          the advisory-opinion section below
        </a>
        .
      </p>
      <p>
        The classification is decided by the field and the work, not by the
        beneficiary&apos;s preference. A film director files under O-1B
        motion picture and television, not O-1B arts. A researcher files
        under O-1A. Getting the classification right matters because the
        criteria, the advisory opinion, and the comparable-evidence rules all
        follow from it.
      </p>

      <h2 id="who-qualifies">Who Qualifies: Extraordinary Ability vs Extraordinary Achievement</h2>
      <p>
        The O-1 standard is deliberately high. USCIS describes O-1A
        beneficiaries as one of the small percentage who have risen to the
        very top of the field. That is not a figure of speech in the
        adjudication — it is the test. Meeting three criteria gets the
        petition through the first step; the second step — weighing the whole
        record against the classification standard — is explained in the
        criteria sections below.
      </p>
      <p>
        For O-1B arts, the standard is distinction: the person is renowned,
        leading, or well-known in the field of arts. For O-1B motion picture
        and television, the standard is extraordinary achievement: a degree
        of skill and recognition significantly above that ordinarily
        encountered, to the extent the person is recognized as outstanding,
        notable, or leading.
      </p>
      <p>
        The &ldquo;area of extraordinary ability&rdquo; is interpreted
        broadly. It covers a beneficiary&apos;s shared skillsets and
        knowledge across related work — an athlete becoming a coach, a
        professor moving into an industry role, an engineer becoming a
        founder. The field is not frozen at the job title on the last
        pay slip.
      </p>
      <p>
        What the O-1 does not require is equally important. There is no
        degree requirement. There is no minimum salary threshold in the
        statute, though a high salary is itself one of the criteria. There
        is no employer recruitment test and no labor market test. And there
        is no cap — the O-1 cannot run out of visas in a given year the way
        the H-1B can.
      </p>

      <h2 id="o1a-criteria">O-1A: The 8 Criteria, Explained</h2>
      <p>
        An O-1A petitioner must show either that the beneficiary received a
        major, internationally recognized award (such as the Nobel Prize), or
        that the beneficiary satisfies at least three of the eight criteria
        in{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.2"
          className="font-semibold text-blue-700 hover:underline"
        >
          8 CFR 214.2(o)(3)(iii)
        </a>
        . USCIS applies a two-step test (Policy
        Manual, Volume 2, Part M, Chapter 4). Step one: the award or the
        three criteria. Step two: USCIS weighs all the evidence in its
        totality to decide whether the beneficiary has sustained national or
        international acclaim and is one of the small percentage at the very
        top of the field.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            The eight O-1A evidentiary criteria (8 CFR 214.2(o)(3)(iii))
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">#</th>
              <th scope="col" className="py-2 pr-4">Criterion</th>
              <th scope="col" className="py-2">What counts as evidence</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">1</th>
              <td className="py-2 pr-4">Nationally or internationally recognized prizes or awards for excellence</td>
              <td className="py-2">The award itself, plus evidence of its standing in the field — who gives it, how selective it is, who else has won it.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">2</th>
              <td className="py-2 pr-4">Membership in associations that require outstanding achievement, judged by recognized national or international experts</td>
              <td className="py-2">Membership records and the association&apos;s admission rules — the key is that admission itself requires outstanding achievement, not just dues.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">3</th>
              <td className="py-2 pr-4">Published material about the beneficiary in professional or major trade publications or major media</td>
              <td className="py-2">The material must relate to the beneficiary&apos;s work in the field for which classification is sought, and must include its title, date, and author; the publication must be professional, major trade, or major media — not the beneficiary&apos;s own site.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">4</th>
              <td className="py-2 pr-4">Participation as a judge of the work of others in the same or an allied field</td>
              <td className="py-2">Judging on a panel or individually — peer review, grant panels, competition judging, conference program committees.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">5</th>
              <td className="py-2 pr-4">Original scientific, scholarly, or business-related contributions of major significance</td>
              <td className="py-2">The contribution and proof it mattered — citations, adoption, commercial use, or expert letters explaining the significance, not just the fact of the work.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">6</th>
              <td className="py-2 pr-4">Authorship of scholarly articles in the field, in professional journals, or other major media</td>
              <td className="py-2">Published articles in the field, in a professional journal or other major media — the publication must be a professional journal or other major media; the publication&apos;s wider reputation goes to the overall evaluation, not to this criterion itself.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">7</th>
              <td className="py-2 pr-4">Employment in a critical or essential capacity for organizations or establishments that have a distinguished reputation</td>
              <td className="py-2">The role and the organization&apos;s reputation — titles alone do not prove it; the organization&apos;s standing and the role&apos;s importance must be shown.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">8</th>
              <td className="py-2 pr-4">Evidence of high past or prospective salary or other significantly high remuneration, relative to others in the field</td>
              <td className="py-2">Contracts or other reliable evidence, with appropriate comparisons — USCIS may use Bureau of Labor Statistics or CareerOneStop comparators.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If a criterion does not readily apply to the beneficiary&apos;s
        occupation, comparable evidence is allowed — but the petitioner must
        explain why the criterion does not apply and why the comparable
        evidence is relevant, and must still meet at least three separate
        criteria. Comparable evidence can substitute for one or more
        criteria, evaluated individually — it is not a shortcut around the
        three-criterion floor.
      </p>
      <p>
        The practical point is the second step. Evidence may fail to
        satisfy an individual criterion, or may satisfy individual criteria
        without establishing the applicable overall standard: a brief mention
        in a publication is not material &ldquo;about&rdquo; the beneficiary,
        a membership that required only dues does not show outstanding
        achievement, and a single article does not by itself establish
        sustained acclaim. Strong petitions build each criterion with depth,
        explain both the relevance of each item and its significance within
        the complete record, and then tie the whole record together: the
        award, the press, the judging, and the expert letters all pointing
        at the same conclusion.
      </p>

      <h2 id="o1b-arts-criteria">O-1B Arts: The 6 Criteria</h2>
      <p>
        An O-1B arts petitioner must show either a significant national or
        international award or nomination — an Academy Award, Emmy, Grammy,
        or Director&apos;s Guild Award are the regulation&apos;s examples —
        or that the beneficiary satisfies at least three of the six criteria
        below. The same two-step totality test applies, judged against the
        distinction standard.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            The six O-1B Arts evidentiary criteria (8 CFR 214.2(o)(3)(iv))
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">#</th>
              <th scope="col" className="py-2 pr-4">Criterion</th>
              <th scope="col" className="py-2">What counts as evidence</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">1</th>
              <td className="py-2 pr-4">Lead or starring participant in productions or events with a distinguished reputation — past and future</td>
              <td className="py-2">Billing, programs, and contracts showing the starring role, and the production&apos;s reputation.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">2</th>
              <td className="py-2 pr-4">National or international recognition, shown by critical reviews or other published materials by or about the beneficiary</td>
              <td className="py-2">Reviews and features in major newspapers, trade journals, magazines, or other publications.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">3</th>
              <td className="py-2 pr-4">Lead, starring, or critical role — performed and to be performed — for organizations and establishments with a distinguished reputation</td>
              <td className="py-2">Document past, current, and prospective qualifying roles, together with the organization&apos;s distinguished reputation.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">4</th>
              <td className="py-2 pr-4">A record of major commercial or critically acclaimed successes</td>
              <td className="py-2">Indicators such as title, rating, standing in the field, box office receipts, and motion picture or television ratings, and other occupational achievements reported in trade journals, major newspapers, or other publications.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">5</th>
              <td className="py-2 pr-4">Significant recognition from organizations, critics, government agencies, or other recognized experts</td>
              <td className="py-2">Testimonials and letters — which must show the author&apos;s own authority and expertise in the field, not just praise.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">6</th>
              <td className="py-2 pr-4">Evidence of high past or prospective salary or other substantial remuneration, relative to others in the field</td>
              <td className="py-2">Contracts or other reliable evidence, with appropriate comparisons.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Comparable evidence is allowed for O-1B arts on the same terms as
        O-1A: the petitioner must explain why a criterion does not apply and
        why the comparable evidence is relevant, and must still meet three
        separate criteria.
      </p>

      <h2 id="o1b-mptv">O-1B Motion Picture &amp; TV: Same 6 Criteria, Stricter Rules</h2>
      <p>
        O-1B motion picture and television uses the same award-or-nomination
        or three-of-six test as O-1B arts — but with two stricter rules.
        First, <strong>comparable evidence is not allowed</strong>. If
        relying on the criteria-based route rather than a qualifying award
        or nomination, the petitioner must satisfy at least three of the six
        criteria; comparable evidence is not available. Second, the advisory-opinion requirement
        doubles: two opinions are required, one from the appropriate labor
        union and one from a management organization in the
        beneficiary&apos;s field. The same two-step totality test applies,
        judged against the extraordinary-achievement standard.
      </p>
      <p>
        The line between arts and motion picture/television is drawn by the
        medium. Streaming movies, web series, and commercials count as
        motion picture and television. Static web material, self-produced
        vlogs, and social media content generally do not. Hosts and judges of
        reality productions count as motion picture and television;
        contestants do not.
      </p>
      <p>
        That line matters in practice for creators whose work lives online.
        A YouTuber with a self-produced channel is generally not an O-1B
        motion picture beneficiary, however large the audience — the work is
        treated as social media content, not a motion picture or television
        production. The same creator hired as the host of a streamed series
        produced by a network or studio is on the other side of the line.
      </p>

      <h2 id="who-files">Who Files: Employer, Agent, or Your Own Company</h2>
      <p>
        An O petition may be filed by a U.S. employer, a U.S. agent, or a
        foreign employer through a U.S. agent. A U.S. agent may file for
        workers who are traditionally self-employed, workers who use agents
        to arrange short-term employment with numerous employers, or where a
        foreign employer authorizes the agent. An agent may be the actual
        employer, the representative of both the employer and the beneficiary,
        or a person or entity authorized by the employer to act for or in
        place of the employer.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            Who can file an O petition, and what each petitioner must show
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Petitioner type</th>
              <th scope="col" className="py-2 pr-4">Who it fits</th>
              <th scope="col" className="py-2">What it must show</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">U.S. employer</th>
              <td className="py-2 pr-4">A company, university, orchestra, team, or studio hiring the beneficiary directly</td>
              <td className="py-2">The employment relationship and the event or activity</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">U.S. agent as employer</th>
              <td className="py-2 pr-4">An agent who is itself the employer of the beneficiary</td>
              <td className="py-2">The employment relationship and the event or activity</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">U.S. agent for multiple employers</th>
              <td className="py-2 pr-4">Traditionally self-employed workers and short-term engagements with many employers</td>
              <td className="py-2">A complete itinerary with dates, employer names and addresses, and venues; the contracts; an explanation of the terms of employment; and proof the agent is duly authorized by each employer</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Foreign employer through a U.S. agent</th>
              <td className="py-2 pr-4">An employer abroad sending the beneficiary to the United States</td>
              <td className="py-2">The agent&apos;s authorization to act for the foreign employer</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Beneficiary&apos;s own company or LLC</th>
              <td className="py-2 pr-4">A beneficiary who owns a separate U.S. legal entity</td>
              <td className="py-2">That the entity is a separate legal person filing on the beneficiary&apos;s behalf (Policy Alert PA-2025-02, January 8, 2025)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>O-1 beneficiaries may not petition for themselves.</strong>{" "}
        That is the rule — but USCIS clarified in its January 8, 2025
        guidance (Policy Alert PA-2025-02) that a separate legal entity
        owned by the beneficiary, such as a corporation or LLC, may file the
        petition on their behalf. The entity must be genuinely separate: it
        files as the petitioner, and the petition still needs a contract, an
        itinerary where required, and an event. A paper company with no business of its own
        will not carry the petition.
      </p>
      <p>
        Two timing rules govern every filing. A petition may not be filed
        more than one year before the actual need for the beneficiary&apos;s
        services. And USCIS recommends filing at least 45 days before the date
        of employment — earlier is better, because a petition filed too late
        can leave the beneficiary without status in time for the event.
      </p>

      <h2 id="advisory-opinion">The Advisory Opinion: Who Writes It, When It Is Waived</h2>
      <p>
        An O petition generally requires a consultation: a written advisory
        opinion from a peer group (including a labor organization) or a
        person with expertise in the beneficiary&apos;s area — or evidence
        supporting an applicable waiver or exception, as explained below. For O-1A, one opinion is enough — from the appropriate peer group
        (which may be a person with expertise in the field) or a labor
        organization. O-1B arts follows the same rule: one opinion from the
        peer group or a labor organization. An expert letter does not
        bypass the labor organization: if the opinion comes from a peer group
        that is not a labor organization, USCIS forwards the petition to the
        national office of the appropriate labor organization, which has 15
        days to respond (8 CFR 214.2(o)(5)(i)(F)). For O-1B motion
        picture and television, two are required: one from the appropriate
        labor union and one from a management organization in the
        beneficiary&apos;s field. O-2 beneficiaries have their own
        consultation: the opinion comes from the labor organization with
        expertise in the skill area involved in the O-2 support work — and for motion picture and
        television, from both the labor union and a management organization.
      </p>
      <p>
        The opinion should describe the beneficiary&apos;s ability and
        achievements, describe the duties, and say whether the position
        requires extraordinary ability or achievement — or simply state that
        the organization has no objection. An unfavorable opinion must state
        the specific facts behind it.
      </p>
      <p>
        Consultations are advisory only, not binding. A negative opinion is
        not an automatic denial — USCIS decides on the whole record. If the
        labor organization does not respond within its 15 days, USCIS decides
        on the record as it stands.
      </p>
      <p>
        Two main exceptions exist. If no peer group exists in the field, USCIS
        decides on the evidence alone. And for the arts, USCIS may waive the
        consultation requirement if the beneficiary seeks readmission to the
        United States to perform similar services within two years of a
        previous advisory opinion. The petitioner should request the waiver
        and submit a copy of the prior consultation with the petition; once
        USCIS grants the waiver, it forwards a copy of the petition and
        documentation to the national office of the appropriate labor
        organization within five days. In urgent cases, USCIS may also use its
        expeditious-handling procedure for arts, entertainment, and athletics
        petitions: instead of requiring the letter at filing, USCIS contacts
        the labor and/or management organization directly, which has 24 hours
        to respond (8 CFR 214.2(o)(5)(i)(E)).
      </p>

      <h2 id="how-to-apply">How to Apply: Petition, Consular Processing, or Change of Status</h2>
      <p>
        The O-1 application starts with{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/i-129"
          className="font-semibold text-blue-700 hover:underline"
        >
          Form I-129, Petition for a Nonimmigrant Worker
        </a>
        , filed by the petitioner with USCIS. The current edition of the form
        is 09/09/26. From November 9, 2026, USCIS accepts only the 09/09/26
        edition — a petition on the older 02/27/26 edition postmarked or
        filed electronically on or after that date is rejected. For O-1A
        petitions, Part 6 of the form — the certification regarding the
        release of controlled technology or technical data to foreign persons
        — is required. O petitions can be filed online by uploading a
        completed PDF; the guided step-by-step online workflow is for H-1B
        petitions, not O. See USCIS&apos;s{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/online-filing-options"
          className="font-semibold text-blue-700 hover:underline"
        >
          Online Filing Options
        </a>{" "}
        page for the two filing methods.
      </p>
      <p>
        Paper petitions go to a USCIS lockbox facility, not a service
        center. USCIS changed the filing location for Form I-129 on
        December 1, 2026, and provides a 30-day grace period: it will
        accept forms postmarked on or before January 4, 2027, that are
        sent to any prior filing location. Use the address for your
        classification, petitioner state, and delivery method on
        USCIS&apos;s{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/i-129-addresses"
          className="font-semibold text-blue-700 hover:underline"
        >
          Direct Filing Addresses for Form I-129
        </a>{" "}
        page — a petition filed at the wrong location may be rejected.
      </p>
      <p>
        An O petition generally requires the following, subject to the
        applicable exceptions: the classification-specific evidence (the
        award or the criteria), a copy of any written contract between the
        petitioner and the beneficiary (or, if there is no written contract,
        a summary of the terms of the oral agreement), an explanation of the
        nature of the events or activities with the beginning and ending
        dates and an itinerary where required, and the required consultation,
        or evidence supporting an applicable waiver or exception.
      </p>
      <h3 id="checklist">What to prepare before filing</h3>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Identity and status documents:</strong> the
          beneficiary&apos;s passport, any prior U.S. visas, and the current
          Form I-94 admission record for a beneficiary already in the United
          States.
        </li>
        <li>
          <strong>Eligibility evidence:</strong> the award or the evidence
          for at least three criteria, organized criterion by criterion,
          with expert letters that explain the significance of the work.
        </li>
        <li>
          <strong>Contracts:</strong> a copy of the written contract, or a
          summary of the terms of the oral agreement, between the petitioner
          and the beneficiary.
        </li>
        <li>
          <strong>Activity dates and itinerary:</strong> the beginning and
          ending dates of the events or activities, and an itinerary where
          required, showing what work will be done, where, and when.
        </li>
        <li>
          <strong>Consultation or exception documentation:</strong> include
          the required consultation or evidence supporting an applicable
          waiver or exception. For the arts readmission waiver, include the
          request and a copy of the prior consultation.
        </li>
        <li>
          <strong>Translations:</strong> a certified English translation of
          any document not in English.
        </li>
        <li>
          <strong>Filing and payment:</strong> the correct I-129 edition
          (09/09/26), the lockbox filing address for the petition (see the
          lockbox note above), and the full fee payment — the I-129 fee, the
          Asylum Program Fee, and premium processing if requested (see the
          fees section below; for comparison,{" "}
          <Link
            href="/blog/h1b-visa-cost"
            className="font-semibold text-blue-700 hover:underline"
          >
            our H-1B visa cost guide
          </Link>{" "}
          breaks down the H-1B side).
        </li>
      </ul>
      <p>
        The petition must explain the events or activities, with beginning
        and ending dates, and include a copy of any itinerary. The itinerary
        should at minimum say what work will be done, where, and when — and
        there is no exception to the itinerary requirement when an agent
        acts as the employer. Where there are multiple employers, each
        employer must file a separate petition, unless an established agent
        files one petition for them with the full itinerary, contracts, and
        authorizations described above.
      </p>
      <p>
        One petition covers one O-1 beneficiary — no multiple O-1
        beneficiaries on a single petition. Up to 25 O-2 beneficiaries may be
        listed on one petition, for the same O-1 beneficiary, the same
        events, and the same period and location.
      </p>
      <p>
        When preparing Form I-129, the petitioner identifies the requested
        processing route. A beneficiary abroad applies for the O-1 visa stamp
        at a U.S. consulate and enters with it; an eligible beneficiary
        already in the United States may request a change of status to O-1
        with the petition. O-3 dependents are not named on the I-129: a
        spouse or child abroad applies for an O-3 visa separately at a U.S.
        consulate, and an O-3 dependent already in the United States extends
        or changes status by filing Form I-539, with Form I-539A for
        co-applicants. The two routes are set out below.
      </p>
      <h3>Applying abroad: consular processing</h3>
      <p>
        The typical route for applicants who require a visa is below — local
        procedures and applicable exemptions control, so check the
        embassy&apos;s own instructions.
      </p>
      <ol className="list-decimal space-y-1 pl-5">
        <li>
          <strong>The petitioner files Form I-129</strong> with USCIS,
          with the evidence, the written contract or oral-agreement summary,
          an itinerary where required, and the required consultation or
          evidence supporting an applicable waiver or exception.
        </li>
        <li>
          <strong>USCIS approves the petition</strong> and issues the
          approval notice (Form I-797).
        </li>
        <li>
          <strong>The beneficiary completes Form DS-160</strong>, the
          online nonimmigrant visa application.
        </li>
        <li>
          <strong>Pay the $205 consular fee and schedule the embassy
          appointment</strong> at the U.S. embassy or consulate.
        </li>
        <li>
          <strong>Gather the documents:</strong> passport, the DS-160
          confirmation page, the I-797 approval notice, the applicable fee
          receipt, photos meeting the embassy&apos;s requirements, evidence
          of the employment or engagement, and anything on the embassy&apos;s
          own checklist — requirements vary by post.
        </li>
        <li>
          <strong>Attend the interview.</strong> The consulate may need
          additional administrative processing before issuing the visa.
        </li>
        <li>
          <strong>Enter with the visa and check the admission record.</strong>{" "}
          Three dates matter, and they are not the same: the petition
          validity period (on the I-797 approval notice), the visa validity
          period (on the visa stamp), and the authorized stay (on the Form
          I-94 admission record). The I-94&apos;s &ldquo;Admit Until&rdquo;
          date controls how long you may stay. Check your admission record
          after every entry at the CBP I-94 website (
          <a target="_blank" rel="noopener noreferrer"
            href="https://i94.cbp.dhs.gov"
            className="font-semibold text-blue-700 hover:underline"
          >
            i94.cbp.dhs.gov
          </a>
          ).
        </li>
      </ol>
      <p>
        Admission may include up to 10 days before and after the validity
        period, though work is permitted only during the validity period
        itself. The 214(b) presumption applies at the consulate: the
        applicant is presumed to be an immigrant until they establish
        entitlement to O-1 status — see{" "}
        <a href="#green-card" className="font-semibold text-blue-700 hover:underline">
          the dual-intent section
        </a>{" "}
        for how a pending green card case affects the application. A
        beneficiary with a pending I-140 should still expect questions
        about the temporary nature of the trip.
      </p>
      <p>
        Where you apply matters. Under the State Department&apos;s{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html"
          className="font-semibold text-blue-700 hover:underline"
        >
          country-of-residence guidance for nonimmigrant visa applicants
        </a>
        , applicants should schedule their interview at the U.S. embassy or
        consulate in their country of nationality or residence, and must be
        able to demonstrate residence in the country where they apply if
        the place of application is based on residency. Nationals of
        countries where the U.S. government is not conducting routine
        nonimmigrant visa operations must apply at the designated embassy
        or consulate, unless their residence is elsewhere. Applying
        outside your country of nationality or residence, or your
        designated processing post, may make it more difficult to qualify,
        the fees paid will not be refunded and cannot be transferred, and
        you should expect to wait significantly longer for an appointment.
        Consular screening also now sits under{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.whitehouse.gov/presidential-actions/2026/12/protecting-americans-from-foreign-extremism/"
          className="font-semibold text-blue-700 hover:underline"
        >
          Executive Order 14442
        </a>{" "}
        (December 9, 2026), &ldquo;Protecting Americans From Foreign
        Extremism,&rdquo; which directs the Secretary of State to ensure
        that consular officers, when adjudicating visa applications,
        consider whether the applicant has engaged in, incited, or
        expressed support for listed conduct — including sex crimes
        against women or children, human or sex trafficking, violence
        against law enforcement officers or other public officials,
        defrauding the United States Government or taxpayers, and
        hostility to Americans as a group, nationality, or historical
        people.
      </p>
      <h3>Changing status inside the United States</h3>
      <p>
        An eligible beneficiary in the United States may request a change of
        status with the petition — asking USCIS to change the beneficiary&apos;s
        status to O-1 without leaving the United States. Approval of O
        classification alone does not necessarily mean that USCIS also approved
        the requested change of status, and the beneficiary cannot work in the
        new O-1 classification until the change of status is approved. Work
        begins only when the approved O-1 status and authorized employment
        period take effect — not merely whenever an approval arrives. A change
        of status gives status, not a visa stamp: a valid O visa is generally
        needed for return unless an exemption applies, and interview
        requirements depend on the applicable rules. An approved change of
        status can avoid travel for the initial transition; later travel may
        require visa processing. The disadvantage is the travel trap: leave
        the United States while the change of status is pending and the
        request is abandoned. The change-of-status mechanics are explained in{" "}
        <Link
          href="/blog/h1b-change-of-status"
          className="font-semibold text-blue-700 hover:underline"
        >
          our guide to changing status
        </Link>
        .
      </p>
      <p>
        Timing matters for both routes: the one-year and 45-day filing rules
        in the{" "}
        <a href="#who-files" className="font-semibold text-blue-700 hover:underline">
          who-files section above
        </a>{" "}
        still apply. Premium processing can compress the USCIS stage to 15
        business days, but it does not speed up a consular interview.
      </p>

      <h2 id="fees">O-1 visa cost: government filing fees and example budgets</h2>
      <p>
        The filing must include all required fees. The petitioner files the
        petition and the required fees must be paid with it; who bears each
        cost in practice — the petitioner, the beneficiary, or both — is a
        matter for them to agree in advance. The figures below are from
        USCIS&apos;s fee schedule (
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/g-1055"
          className="font-semibold text-blue-700 hover:underline"
        >
          Form G-1055, Edition 11/30/26
        </a>
        , Appendix A: I-129), read directly from the schedule, and from the
        State Department&apos;s{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"
          className="font-semibold text-blue-700 hover:underline"
        >
          Fees for Visa Services
        </a>{" "}
        page. The totals cover government fees only. They do not include
        dependents&apos; separate filings, any visa issuance (reciprocity)
        fee, consultation-letter fees, legal fees, translation costs, or
        travel. Fees change — verify the current schedule before filing.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            O-1 government filing fees (Form G-1055, Edition 11/30/26)
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Fee</th>
              <th scope="col" className="py-2 pr-4">Amount</th>
              <th scope="col" className="py-2">When it applies</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Form I-129 base fee (O classification)</th>
              <td className="py-2 pr-4">$1,055 paper / $1,005 online</td>
              <td className="py-2">Every O petition. O-1 is limited to one beneficiary per petition; O-2 is limited to 25 beneficiaries per petition.</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Form I-129 base fee — small employer or nonprofit</th>
              <td className="py-2 pr-4">$530 paper / $530 online</td>
              <td className="py-2">Petitioners that are small employers (25 or fewer full-time-equivalent employees) or nonprofits</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Asylum Program Fee</th>
              <td className="py-2 pr-4">$600 standard; $300 small employer; $0 nonprofit</td>
              <td className="py-2">On every Form I-129, including O petitions</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Premium processing (Form I-907, optional)</th>
              <td className="py-2 pr-4">$2,965</td>
              <td className="py-2">Adjudicative action within 15 business days for O-1 and O-2 petitions</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Consular visa fee (MRV, petition-based tier)</th>
              <td className="py-2 pr-4">$205 per person</td>
              <td className="py-2">Each O-1, O-2, and O-3 applicant at the consulate</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">
                <a target="_blank" rel="noopener noreferrer"
                  href="https://www.uscis.gov/i539online"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Form I-539
                </a>{" "}
                (extend or change status, dependents)
              </th>
              <td className="py-2 pr-4">$470 paper / $420 online</td>
              <td className="py-2">O-3 dependents already in the United States extending or changing status. Eligible family members may apply together using paper Form I-539, with Form I-539A for each co-applicant, and pay one $470 filing fee. Online applicants file individually and pay $420 per application. Joint applications must satisfy USCIS&apos;s co-applicant requirements.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        A <strong>small employer</strong> is a firm or individual with 25
        or fewer full-time-equivalent employees in the United States,
        including any affiliates and subsidiaries (
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-106/section-106.1"
          className="font-semibold text-blue-700 hover:underline"
        >
          8 CFR 106.1(f)(1)
        </a>
        ). A qualifying <strong>nonprofit</strong> is a not-for-profit
        primary or secondary educational institution, an institution of
        higher education as defined in section 101(a) of the Higher
        Education Act of 1965, an organization exempt under Internal
        Revenue Code section 501(c)(3), or a governmental research
        organization (
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-106/section-106.1"
          className="font-semibold text-blue-700 hover:underline"
        >
          8 CFR 106.1(f)(2)
        </a>
        ). O petitions can be filed online — see the filing methods in the{" "}
        <a href="#how-to-apply" className="font-semibold text-blue-700 hover:underline">
          how-to-apply section
        </a>{" "}
        above and USCIS&apos;s{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/file-online/forms-available-to-file-online"
          className="font-semibold text-blue-700 hover:underline"
        >
          Forms Available to File Online
        </a>{" "}
        page for the full list.
      </p>
      <p>
        A visa issuance (reciprocity) fee may also apply: some nationalities
        pay an additional fee when the visa is issued. Check the State
        Department&apos;s{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country.html"
          className="font-semibold text-blue-700 hover:underline"
        >
          Visa Reciprocity Tables
        </a>{" "}
        for your country — the amount varies and is charged at issuance, not
        with the petition.
      </p>
      <h3>Worked totals — first petition, no premium processing</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            Example budgets for a first O petition, before premium processing and consular fees
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Petitioner type</th>
              <th scope="col" className="py-2 pr-4">I-129 + Asylum Program Fee</th>
              <th scope="col" className="py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Regular employer — paper filing</th>
              <td className="py-2 pr-4">$1,055 + $600</td>
              <td className="py-2">$1,655</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Regular employer — online filing</th>
              <td className="py-2 pr-4">$1,005 + $600</td>
              <td className="py-2">$1,605</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Small employer (25 or fewer FTE)</th>
              <td className="py-2 pr-4">$530 + $300</td>
              <td className="py-2">$830</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Nonprofit</th>
              <td className="py-2 pr-4">$530 + $0</td>
              <td className="py-2">$530</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Add $2,965 if you want premium processing, and $205 per person for
        the consular visa fee. O-3 dependents are not named on the I-129 and
        pay no separate I-129 fee. Each O-3 applicant pays the $205 consular
        fee when applying for a visa stamp abroad, or the I-539 fee above
        when extending or changing status inside the United States.
      </p>
      <p>
        One cost is not in the tables above: the advisory-opinion
        (consultation) letter. Unions and peer groups charge for it separately
        — the{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.wgaeast.org/o-1-visas/"
          className="font-semibold text-blue-700 hover:underline"
        >
          Writers Guild of America East
        </a>{" "}
        charges a $250 flat fee, and{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.juilliard.edu/sites/default/files/OIA_O1-Filing-Tips_Spring2026.pdf"
          className="font-semibold text-blue-700 hover:underline"
        >
          Juilliard&apos;s O-1 filing guidance
        </a>{" "}
        puts labor consultation fees at $100–$500 depending on the field and
        organization. Budget for it on top of the government-fee totals.
      </p>
      <h3>Three fees that do not apply to O-1</h3>
      <p>
        First, the <strong>$500 Fraud Prevention and Detection Fee does not
        apply to O petitions</strong>. The regulation (8 CFR 106.2(c)(5))
        lists it for certain H-1B and L petitions only. Second, the{" "}
        <strong>$4,500 9-11 Response and Biometric Entry-Exit Fee does not
        apply to O petitions</strong> — it is an L-only fee (the H-1B version
        is $4,000; 8 CFR 106.2(c)(8) for H-1B, (c)(9) for L-1), charged to
        covered employers on petitions filed on or before September 30, 2027. Third, the <strong>$100,000 H-1B
        payment</strong> that dominated headlines in 2025 and 2026 is not an
        O-1 petition fee. If a fee table shows any of these three on an O-1
        petition, the table is wrong.
      </p>
      <p>
        One more fee is not in the table above: the <strong>Visa Integrity Fee</strong>,
        created by Congress in 2025 (P.L. 119-21, §100007;{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title8-section1806&num=0&edition=prelim"
          className="font-semibold text-blue-700 hover:underline"
        >
          8 U.S.C. § 1806
        </a>
        ).
        The statute sets the fee for fiscal year 2025 at the greater of $250
        or an amount the Secretary of Homeland Security establishes by rule,
        with annual inflation adjustments from fiscal year 2026. It does not
        appear on the State Department&apos;s fee schedule, checked December 26, 2026, and DHS said in July 2025 that implementation would come
        in a future publication. The statute provides for the fee to be paid
        when the visa is issued, not with the I-129 petition. Verify the
        current implementation and amount on the State Department&apos;s
        Fees for Visa Services page before your interview.
      </p>

      <h2 id="premium-processing">Premium Processing: $2,965 for 15 Business Days</h2>
      <p>
        Form I-907, Request for Premium Processing Service, is available for
        O-1 and O-2 petitions. The fee is{" "}
        <strong>$2,965</strong> for requests postmarked on or after March 1,
        2026 (previously $2,805), and USCIS guarantees an adjudicative action
        within <strong>15 business days</strong> — an approval, a denial, a
        notice of intent to deny, a request for evidence, or the opening of a
        fraud investigation. Premium processing has been available for O
        petitions since June 1, 2001. Availability may change — USCIS
        announces the benefit requests eligible for premium processing on
        its website (
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-106/section-106.4"
          className="font-semibold text-blue-700 hover:underline"
        >
          8 CFR 106.4
        </a>
        ).
      </p>
      <p>
        The premium-processing period generally begins when USCIS receives
        the properly filed request and the required fees. If USCIS issues a
        request for evidence or a notice of intent to deny, the clock stops
        and a new period starts when USCIS receives the response. USCIS
        generally refunds the premium fee if it misses the required action
        deadline — unless it has opened a fraud or misrepresentation
        investigation, in which case it may keep the fee. Premium processing
        guarantees speed, not approval — and it does not change the standard
        the petition must meet.
      </p>
      <p>
        How long does O-1 processing take without premium processing? USCIS
        does not publish a single national figure; premium processing (15
        business days) is the only fixed timeline, and it covers only the
        USCIS stage. For regular processing, check USCIS&apos;s{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://egov.uscis.gov/processing-times/"
          className="font-semibold text-blue-700 hover:underline"
        >
          processing-times tool
        </a>{" "}
        for the I-129 (O) entry at the service center handling your petition.
        The full timeline has four stages: preparing and filing the petition,
        USCIS processing, consular scheduling (if you are abroad), and any
        administrative processing at the consulate. Regular processing times
        vary by service center and by workload, and no single published
        figure covers them.
      </p>

      <h2 id="validity">How Long You Can Stay — and the Unlimited Extensions</h2>
      <p>
        The O-1 has no maximum length of stay — the feature that most sets
        it apart from the H-1B (6 years) and the L-1 (7 years for L-1A, 5 for
        L-1B). The initial approval is for the period necessary to accomplish
        the event or activity, up to three years. Same-event extensions are
        generally up to one year; a qualifying new event or activity petition
        may receive up to three years, with no limit on the number of
        extensions.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            O-1 validity periods, extensions, and the grace period
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Period</th>
              <th scope="col" className="py-2 pr-4">Length</th>
              <th scope="col" className="py-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Initial approval</th>
              <td className="py-2 pr-4">Up to 3 years</td>
              <td className="py-2">For the period necessary to accomplish the event or activity</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Extension — same event or activity</th>
              <td className="py-2 pr-4">Up to 1 year at a time</td>
              <td className="py-2">No limit on the number of extensions</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Extension — new event or activity</th>
              <td className="py-2 pr-4">Up to 3 years</td>
              <td className="py-2">A new petition for the new event</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Admission window</th>
              <td className="py-2 pr-4">Up to 10 days before and after the validity period</td>
              <td className="py-2">Work is permitted only during the validity period itself</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Grace period after employment ends</th>
              <td className="py-2 pr-4">Up to 60 days, or until the validity period ends, whichever is shorter, once during each authorized validity period</td>
              <td className="py-2">No work is permitted during the grace period; USCIS may shorten or eliminate it</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Traded athlete</th>
              <td className="py-2 pr-4">Employment continues for 30 days after the trade; if a new petition is filed within 30 days, work authorization continues until USCIS decides it</td>
              <td className="py-2">If USCIS denies the new petition, employment authorization ceases</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        An &ldquo;event&rdquo; is a scientific project, conference,
        convention, lecture series, tour, exhibit, business project, academic
        year, or engagement — and a job can itself be the activity. An event
        may include short vacations, promotional appearances, and stopovers
        that are incidental or related to it, and a group of related
        activities may also be considered one event; a gap qualifies only if
        it is incidental or related to the event. What breaks it is work outside an
        approved petition — O-1 status does not provide unrestricted work
        authorization, as explained in the{" "}
        <a href="#what-is-o1" className="font-semibold text-blue-700 hover:underline">
          what-is-the-O-1 section
        </a>{" "}
        above.
      </p>
      <p>
        A change of employer needs a new petition: the new employer must file
        a new I-129, and the beneficiary may not work for the new employer
        until that petition is approved. If the original petition was filed
        by an agent, the agent must file an amended petition with evidence
        relating to the new employer. A material change in the terms of
        employment requires an amended I-129. For an artist or entertainer,
        a petitioner may add additional performances or engagements during
        the validity period of the petition without filing an amended
        petition, provided the additional performances or engagements require
        an alien of O-1 caliber (8 CFR 214.2(o)(2)(iv)(D)). That exception
        covers added engagements, not a change of employer. And if employment ends for
        reasons other than the beneficiary&apos;s voluntary resignation, the
        employer and the petitioner, if different, are jointly and severally
        liable for the reasonable cost of return transportation to the
        beneficiary&apos;s last place of residence before entry.
      </p>
      <p>
        If the same employer files a timely extension petition before the
        current stay expires, the beneficiary may keep working for that
        employer for up to 240 days, counted from expiration of the
        previously authorized stay, while the extension is pending (8 CFR
        274a.12(b)(20)). The continued employment authorization ends upon
        notification of the denial. It does not apply to a change of employer
        — a new employer needs an approved petition first.
      </p>

      <h2 id="o2-o3">O-2 Essential Support and O-3 Dependents</h2>
      <p>
        Some O-1 applicants bring family or qualifying support personnel.
        O-2 covers the essential support
        personnel who accompany and assist the O-1 in the artistic or
        athletic performance — coaches, trainers, accompanists, key crew.
        Their assistance must be an integral part of the performance, and
        they must have critical skills and experience with the O-1 that are
        not of a general nature and not possessed by others. For motion
        picture and television, the support person must have skills and
        experience with the O-1 that are not of a general nature and are
        critical — based on a pre-existing, longstanding working relationship
        with the O-1, or because significant production will take place both
        inside and outside the United States and their continuing
        participation is essential to completing it. O-2 is not a general
        assistant category for O-1A scientists or business professionals: it
        exists for artistic and athletic performance support. An O-2 cannot
        work apart from the O-1: the status exists only alongside the
        O-1&apos;s performance.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            O-2 essential support vs O-3 dependents: eligibility, work, and stay
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Item</th>
              <th scope="col" className="py-2 pr-4">O-2</th>
              <th scope="col" className="py-2">O-3</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Who it is for</th>
              <td className="py-2 pr-4">Essential support personnel accompanying the O-1 in an artistic or athletic performance</td>
              <td className="py-2">Spouse and unmarried children under 21 of the O-1 or O-2</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">May work</th>
              <td className="py-2 pr-4">Only as part of the O-1&apos;s performance — cannot work apart from the O-1</td>
              <td className="py-2">No — O-3 status itself does not authorize employment</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Period of stay</th>
              <td className="py-2 pr-4">Same events, same period and location as the O-1 (up to 25 O-2 beneficiaries on one petition)</td>
              <td className="py-2">Same period as the O-1 or O-2 they accompany</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Key test</th>
              <td className="py-2 pr-4">Assistance is an integral part of the performance, with critical skills and experience not of a general nature and not possessed by others</td>
              <td className="py-2">The family relationship and the age limit (under 21, unmarried)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        O-3 dependents already in the United States extend or change status
        by filing{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/i-539"
          className="font-semibold text-blue-700 hover:underline"
        >
          Form I-539
        </a>
        , with Form I-539A for co-applicants. The I-129 approval does not
        itself approve dependents.
      </p>
      <p>
        The O-3 work bar is the sharpest difference from the H-4 and L-2
        dependents on other visas. O-3 status itself does not authorize
        employment. Families planning a long O-1 stay should
        weigh that against the H-1B, where H-4 spouses can work in some
        circumstances, and the L-1, where L-2 spouses are employment
        authorized incident to status. Study, by contrast, is open to O-3
        dependents on a full-time or part-time basis.
      </p>

      <h2 id="green-card">Dual Intent and the O-1 to Green Card Path</h2>
      <p>
        O-1 applicants must qualify for a temporary stay, but may also
        lawfully pursue permanent residence. Although O-1 is not among the
        statutory exceptions to INA 214(b),{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://fam.state.gov/FAM/09FAM/09FAM040213.html"
          className="font-semibold text-blue-700 hover:underline"
        >
          State Department guidance
        </a>{" "}
        permits dual intent and does not require an unabandoned foreign
        residence. An immigrant petition alone does not disqualify an
        applicant.
      </p>
      <p>
        The 214(b) presumption still applies at the consulate: the applicant
        is presumed to be an immigrant until they establish entitlement to
        O-1 status. But a pending labor certification or preference petition
        is not, by itself, a basis for denial. 8 CFR 214.2(o)(13) provides,
        verbatim:
      </p>
      <p className="rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4 text-sm italic">
        &ldquo;The approval of a permanent labor certification or the filing
        of a preference petition for an alien shall not be a basis for
        denying an O-1 petition, a request to extend such a petition, or the
        alien&apos;s application for admission, change of status, or
        extension of stay. The alien may legitimately come to the United
        States for a temporary period as an O-1 nonimmigrant and depart
        voluntarily at the end of his or her authorized stay and, at the same
        time, lawfully seek to become a permanent resident of the United
        States.&rdquo;
      </p>
      <p>
        Together, the regulation and the State Department guidance mean a
        pending green card case is not, by itself, a reason to deny an O-1
        petition, extension, admission, change of status, or visa. That does
        not remove the temporary-stay requirement: the applicant must still
        show they are coming temporarily to continue work in the area of
        extraordinary ability or achievement. The same standards apply to
        O-3s accompanying the O-1 principal. O-2 applicants — and O-3s
        accompanying an O-2 — must still show a residence abroad they do not
        intend to abandon. The consular and change-of-status routes are set
        out in{" "}
        <a href="#how-to-apply" className="font-semibold text-blue-700 hover:underline">
          the application section above
        </a>
        .
      </p>
      <h3>One potential route: O-1 to EB-1A</h3>
      <p>
        One potential green card route for an O-1 holder is EB-1A, the
        first-preference category for extraordinary ability. O-1 evidence may
        be useful in an EB-1A petition, but O-1 approval does not establish
        EB-1A eligibility. USCIS independently evaluates the immigrant
        petition. The distinction is especially important for O-1B
        beneficiaries because the applicable standards differ. EB-1A requires
        a major, internationally recognized award, or three of ten criteria.
        It requires no job offer, no labor certification, and the beneficiary
        may self-petition on Form I-140.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            O-1A vs EB-1A: how the evidentiary criteria compare
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Criterion</th>
              <th scope="col" className="py-2 pr-4">O-1A (8 criteria)</th>
              <th scope="col" className="py-2">EB-1A (10 criteria)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Major award</th>
              <td className="py-2 pr-4">Can satisfy the award-based evidentiary route; other eligibility and petition requirements still apply</td>
              <td className="py-2">Can satisfy the award-based evidentiary route; other eligibility and petition requirements still apply</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Lesser prizes or awards</th>
              <td className="py-2 pr-4">Yes — nationally or internationally recognized prizes</td>
              <td className="py-2">Yes — lesser nationally or internationally recognized prizes</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Association membership</th>
              <td className="py-2 pr-4">Yes — associations requiring outstanding achievement</td>
              <td className="py-2">Yes — associations requiring outstanding achievement</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Published material about the person</th>
              <td className="py-2 pr-4">Yes</td>
              <td className="py-2">Yes</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Judging the work of others</th>
              <td className="py-2 pr-4">Yes</td>
              <td className="py-2">Yes</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Original contributions of major significance</th>
              <td className="py-2 pr-4">Yes</td>
              <td className="py-2">Yes</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Scholarly articles</th>
              <td className="py-2 pr-4">Yes — authorship of scholarly articles</td>
              <td className="py-2">Yes — authorship of scholarly articles</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Leading or critical role</th>
              <td className="py-2 pr-4">Yes — employment in a critical or essential capacity for organizations with a distinguished reputation</td>
              <td className="py-2">Yes — for distinguished organizations</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">High salary or remuneration</th>
              <td className="py-2 pr-4">Yes</td>
              <td className="py-2">Yes</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Display of work at exhibitions or showcases</th>
              <td className="py-2 pr-4">Not an O-1A criterion</td>
              <td className="py-2">Yes — artistic exhibitions or showcases</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Commercial success in the performing arts</th>
              <td className="py-2 pr-4">Not an O-1A criterion</td>
              <td className="py-2">Yes</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Job offer / labor certification</th>
              <td className="py-2 pr-4">Petitioner required; no labor certification</td>
              <td className="py-2">No job offer required; no labor certification; self-petition allowed</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        EB-1A has ten criteria against O-1A&apos;s eight. The two extra are
        display of work at artistic exhibitions or showcases, and commercial
        success in the performing arts. The overlap is the reason the O-1 to
        EB-1A path is a common route — but the standards differ, and O-1
        approval does not guarantee EB-1A approval.
      </p>
      <p>
        Another potential employment-based route is the EB-2 category, for
        advanced-degree holders or people of exceptional ability, which
        generally requires a job offer and a PERM labor certification. The
        EB-2 National Interest Waiver (NIW) requires neither a job offer nor
        a PERM, but it has its own separate eligibility test. Which route
        fits depends on the person&apos;s field, country of birth, and
        timeline under the Visa Bulletin — and on whether the O-1 evidence
        already proves the EB-1A standard. The full EB-2/EB-3 route is
        covered in{" "}
        <Link
          href="/blog/h1b-to-green-card"
          className="font-semibold text-blue-700 hover:underline"
        >
          our guide to the EB-2/EB-3 employment-based process
        </Link>
        .
      </p>

      <h2 id="trouble">O-1 visa RFEs, denials, and filing mistakes to avoid</h2>
      <p>
        Two adjudication rules drive most O-1 RFEs and denials.
      </p>
      <p>
        The first is the two-step test, explained in full in{" "}
        <a href="#o1a-criteria" className="font-semibold text-blue-700 hover:underline">
          the O-1A criteria section
        </a>
        : meeting three criteria is the floor, not the decision. Explain
        how the evidence, considered together, establishes the applicable
        classification standard.
      </p>
      <p>
        The second is new in 2026. Under USCIS Policy Alert PA-2026-05
        (August 5, 2026), officers may deny a petition without a request for
        evidence or a notice of intent to deny when required initial evidence
        is missing or eligibility is not established. The alert replaced the
        June 2021 policy under which officers generally issued an RFE or
        notice of intent to deny before denying for missing initial evidence.
        Since August 2026, an RFE is not guaranteed. The practical rule is
        to file complete initial evidence the first time — each criterion
        relied upon documented, the required consultation or evidence
        supporting an applicable waiver or exception, the written contract
        or oral-agreement summary, and an itinerary where required — because
        the petition may not get a second chance to fix a gap. If USCIS does
        issue an RFE, follow the deadline on your notice — it controls.
      </p>

      <h2 id="o1-vs-h1b-l1">O-1 vs H-1B vs L-1: Which Fits Your Situation</h2>
      <p>
        The O-1, H-1B, and{" "}
        <Link
          href="/blog/l1-visa"
          className="font-semibold text-blue-700 hover:underline"
        >
          L-1
        </Link>{" "}
        overlap — all three are temporary work
        statuses — but they solve different problems. The choice usually
        turns on four questions: is there a cap, is there a labor
        certification, how long can the person stay, and can the person
        pursue a green card.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="py-2 text-left text-sm font-semibold text-slate-700">
            O-1 vs H-1B vs L-1: cap, stay, dual intent, and green card path
          </caption>
          <thead>
            <tr className="border-b-2 border-slate-200 text-left">
              <th scope="col" className="py-2 pr-4">Item</th>
              <th scope="col" className="py-2 pr-4">O-1</th>
              <th scope="col" className="py-2 pr-4">H-1B</th>
              <th scope="col" className="py-2">L-1</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Who it is for</th>
              <td className="py-2 pr-4">People with extraordinary ability or achievement</td>
              <td className="py-2 pr-4">Specialty-occupation workers</td>
              <td className="py-2 pr-4">Intracompany transferees (managers, executives, specialized knowledge)</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Annual cap / lottery</th>
              <td className="py-2 pr-4">No cap, no lottery</td>
              <td className="py-2 pr-4">Capped, allocated by lottery (cap-exempt employers excepted)</td>
              <td className="py-2">No cap, no lottery</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Labor Condition Application (LCA)</th>
              <td className="py-2 pr-4">Not required</td>
              <td className="py-2 pr-4">Required</td>
              <td className="py-2">Not required</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Initial approval</th>
              <td className="py-2 pr-4">Up to 3 years</td>
              <td className="py-2 pr-4">Up to 3 years</td>
              <td className="py-2 pr-4">Up to 3 years (1 year for a new office)</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Extensions</th>
              <td className="py-2 pr-4">Same event: up to 1 year at a time; new event: up to 3 years</td>
              <td className="py-2 pr-4">Up to 3 years at a time</td>
              <td className="py-2">Up to 2 years at a time</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Maximum stay</th>
              <td className="py-2 pr-4">No maximum</td>
              <td className="py-2 pr-4">6 years (longer in limited circumstances, e.g. a pending PERM or I-140)</td>
              <td className="py-2">7 years (L-1A), 5 years (L-1B)</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Dual intent</th>
              <td className="py-2 pr-4">Dual intent permitted (9 FAM 402.13-10; 8 CFR 214.2(o)(13)); temporary stay still required</td>
              <td className="py-2 pr-4">Yes — statutory dual intent</td>
              <td className="py-2">Yes — statutory dual intent</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Green card path</th>
              <td className="py-2 pr-4">EB-1A (no job offer, no PERM — higher standard than O-1B)</td>
              <td className="py-2 pr-4">EB-2 / EB-3 with PERM</td>
              <td className="py-2">EB-1C for L-1A (no PERM); EB-2 / EB-3 for L-1B</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Spouse may work</th>
              <td className="py-2 pr-4">No (O-3 may not work)</td>
              <td className="py-2 pr-4">Sometimes (H-4, in some circumstances)</td>
              <td className="py-2">Yes (L-2, incident to status)</td>
            </tr>
            <tr className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-4 text-left font-semibold">Self-petition</th>
              <td className="py-2 pr-4">No — but the beneficiary&apos;s own company or LLC may file</td>
              <td className="py-2 pr-4">No</td>
              <td className="py-2">No</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The O-1 has no cap, no maximum stay, and no labor certification —
        and a heavier evidence burden, plus no work authorization for the
        spouse. A person who qualifies for both the O-1 and the H-1B should
        weigh the H-1B&apos;s lower evidence burden and the spouse&apos;s
        possible work authorization against the O-1&apos;s lack of a cap and
        a maximum stay. The green-card routes in the table are examples of
        potential routes for each status, not the only ones — eligibility
        depends on the person&apos;s field, country of birth, and timeline.
      </p>

      <h2 id="changes-2026">What Is Changing</h2>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">
          Update — December 26, 2026
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-amber-900">
          <li>
            <strong>Evidence policy (in effect).</strong>{" "}
            USCIS Policy Alert PA-2026-05
            (August 5, 2026), &ldquo;Evidence, Requests for
            Evidence, and Notices of Intent to Deny,&rdquo; covers all benefit
            requests, including O petitions. The live policy is in the{" "}
            <a target="_blank" rel="noopener noreferrer"
              href="https://www.uscis.gov/policy-manual/volume-1-part-e-chapter-6"
              className="font-semibold text-blue-700 hover:underline"
            >
              USCIS Policy Manual, Volume 1, Part E, Chapter 6
            </a>
            . Officers may now deny without an
            RFE or a notice of intent to deny when required initial evidence
            is missing or eligibility is not established. The RFE response
            period is a maximum of 12 weeks — not a standard; officers may
            set a shorter period, and the deadline on your notice controls.
            The extra 14 days previously added for notices mailed abroad has
            been removed (only the regulatory 3 days for mail remains). A
            partial RFE or NOID response is treated as a request for a
            decision on the record. The policy took effect immediately and
            applies to pending and new filings alike.
          </li>
          <li>
            <strong>Deference (proposal, not a rule).</strong> The deference
            notice of proposed rulemaking (
            <a target="_blank" rel="noopener noreferrer"
              href="https://www.govinfo.gov/content/pkg/FR-2026-10-14/pdf/2026-20941.pdf"
              className="font-semibold text-blue-700 hover:underline"
            >
              91 FR 65119
            </a>
            , October 14, 2026,
            docket USCIS-2026-0529) would remove 8 CFR 214.1(c)(5) — the rule
            under which USCIS generally defers to a prior approval on the same
            parties and facts when deciding an I-129 extension. Comments
            closed on November 13, 2026. The proposal covers all I-129
            classifications, including O-1 and O-2. The deference regulation
            remains in force unless and until a final rule takes effect,
            subject to its stated exceptions. Deference
            does not apply where there was a material error in the prior
            approval, a material change in circumstances or eligibility
            requirements, or new material information that adversely affects
            eligibility. See{" "}
            <Link
              href="/blog/h1b-extension-process-2026-changes"
              className="font-semibold text-blue-700 hover:underline"
            >
              our guide to the 2026 H-1B extension process and deference changes
            </Link>{" "}
            for the full background.
          </li>
          <li>
            <strong>Grace period (proposal, not a rule).</strong> DHS has
            proposed removing the discretionary 60-day grace period (
            <a target="_blank" rel="noopener noreferrer"
              href="https://www.govinfo.gov/content/pkg/FR-2026-09-11/html/2026-18631.htm"
              className="font-semibold text-blue-700 hover:underline"
            >
              91 FR 57807
            </a>
            , September 11, 2026, Docket No. USCIS-2026-0364); comments
            closed November 10, 2026. The grace period is still in effect.
            The proposal would remove the grace period at 8 CFR 214.1(l)(2),
            which covers O-1 as well as H-1B. See{" "}
            <Link
              href="/blog/h1b-grace-period"
              className="font-semibold text-blue-700 hover:underline"
            >
              our guide to the 60-day grace period elimination proposal
            </Link>{" "}
            for what the proposal would change.
          </li>
          <li>
            <strong>Premium processing clock (proposal, not a rule).</strong>{" "}
            DHS published &ldquo;Amending the Premium Processing
            Timeframe&rdquo; (
            <a target="_blank" rel="noopener noreferrer"
              href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe"
              className="font-semibold text-blue-700 hover:underline"
            >
              91 FR 82691
            </a>
            , December 15, 2026, FR Doc. 2026-25482, RIN 1615-AD25,
            Docket USCIS-2026-0562). For O petitions the timeframe would stay at
            15 business days, but the clock would start only when USCIS has
            the form, fee and all prerequisites for adjudication, would stop
            for biometrics/interview notices, and USCIS could retain the fee
            without notice in wider investigation cases. Comments are due
            February 16, 2027 (the date printed in the Federal Register);
            nothing is in effect. See our{" "}
            <Link href="/blog/premium-processing-rule-2026" className="font-semibold text-blue-700 hover:underline">
              premium processing rule guide
            </Link>
            .
          </li>
          <li>
            <strong>Fees that did not change for O-1.</strong> The $100,000
            H-1B payment is not an O-1 petition fee. See{" "}
            <Link
              href="/blog/h1b-100k-fee-status"
              className="font-semibold text-blue-700 hover:underline"
            >
              our $100,000 H-1B fee status tracker
            </Link>{" "}
            for the latest on that payment. The Visa Integrity Fee,
            initially set to at least $250 and written into law in 2025, does
            not appear on the State Department&apos;s fee schedule, checked
            December 26, 2026. Neither is an additional fee for filing the O-1 Form I-129 petition. The Visa Integrity Fee concerns visa issuance; check current implementation instructions. The premium
            processing fee did change: $2,965 from March
            1, 2026, up from $2,805. And the G-1055 fee schedule itself is
            now on Edition 11/30/26 — the O petition fees in this guide
            ($1,055 paper / $1,005 online, $530 small employer or nonprofit,
            plus the Asylum Program Fee) are unchanged in that edition.
          </li>
        </ul>
      </div>

      <h2 id="faq">O-1 Visa: Frequently Asked Questions</h2>
      <h3>Can I self-petition for an O-1 visa?</h3>
      <p>
        No. An O-1 beneficiary cannot file the petition for themselves. But
        USCIS clarified in its January 8, 2025 guidance (Policy Alert
        PA-2025-02) that a separate legal entity owned by the beneficiary —
        such as a corporation or LLC — may file the petition on their behalf.
        A U.S. employer or a U.S. agent can also file.
      </p>
      <h3>What are the O-1 government filing fees?</h3>
      <p>
        A first petition costs a regular employer $1,655 on paper ($1,055
        I-129 fee + $600 Asylum Program Fee) or $1,605 online, $830 for a
        small employer (25 or fewer full-time-equivalent employees), and $530
        for a nonprofit. Premium processing adds $2,965 for an adjudicative
        action within 15 business days, and each visa applicant pays a $205
        consular fee. The $500 fraud prevention fee and the $4,500 9-11 fee
        do not apply to O petitions. See{" "}
        <a href="#fees" className="font-semibold text-blue-700 hover:underline">
          the fee table above
        </a>{" "}
        for the full breakdown, including I-539 fees for dependents.
      </p>
      <h3>How long does O-1 processing take?</h3>
      <p>
        With premium processing (Form I-907, $2,965), USCIS must take an
        adjudicative action within 15 business days — an approval, denial,
        notice of intent to deny, request for evidence, or fraud
        investigation. Without premium processing, USCIS does not publish a
        single national figure; check the{" "}
        <a target="_blank" rel="noopener noreferrer"
          href="https://egov.uscis.gov/processing-times/"
          className="font-semibold text-blue-700 hover:underline"
        >
          USCIS processing-times tool
        </a>{" "}
        for the I-129 (O) entry at the service center handling your petition,
        and allow separately for consular scheduling and any administrative
        processing. Premium processing covers only the USCIS stage. See{" "}
        <a href="#how-to-apply" className="font-semibold text-blue-700 hover:underline">
          the application section
        </a>{" "}
        for the consular and change-of-status steps.
      </p>
      <h3>How long can I stay in the U.S. on an O-1 visa?</h3>
      <p>
        The initial approval is up to 3 years, with extensions of up to 1
        year for the same event and up to 3 years for a new event — and no
        maximum length of stay. See{" "}
        <a href="#validity" className="font-semibold text-blue-700 hover:underline">
          the validity section
        </a>{" "}
        for the full table, including the 10-day admission window and the
        60-day grace period.
      </p>
      <h3>Can my spouse work in the U.S. on an O-3 visa?</h3>
      <p>
        No. O-3 dependents — the spouse and unmarried children under 21 of
        the O-1 or O-2 — may not work in the United States. They may study
        full-time or part-time.
      </p>
      <h3>Is the O-1 a dual-intent visa?</h3>
      <p>
        O-1 applicants must qualify for a temporary stay, but may also
        lawfully pursue permanent residence. Although O-1 is not among the
        statutory exceptions to INA 214(b), State Department guidance permits
        dual intent and does not require an unabandoned foreign residence.
        The 214(b) presumption still applies at the consulate. See{" "}
        <a href="#green-card" className="font-semibold text-blue-700 hover:underline">
          the dual-intent section above
        </a>{" "}
        for the full explanation.
      </p>
      <h3>How do my spouse and children apply for O-3 status?</h3>
      <p>
        Spouses and unmarried children under 21 apply for an O-3 visa
        separately at a U.S. consulate abroad ($205 each). If they are
        already in the United States, they extend or change status by filing
        Form I-539, with Form I-539A for co-applicants. Eligible family
        members may apply together using paper Form I-539 and pay one $470
        filing fee; online applicants file individually and pay $420 per
        application. An approved I-129 does not itself approve dependents,
        and O-3 status does not authorize employment.
      </p>
      <h3>O-1A vs O-1B — which one do I need?</h3>
      <p>
        O-1A is for extraordinary ability in the sciences, education,
        business, or athletics — one of the small percentage at the very top
        of the field, shown by a major, internationally recognized award or
        three of eight criteria. O-1B is for the arts (extraordinary ability
        shown by distinction) and for motion picture and television
        (extraordinary achievement), shown by a significant national or
        international award or nomination or three of six criteria. The
        classification follows the field and the work, not your preference.
        See{" "}
        <a href="#o1a-vs-o1b" className="font-semibold text-blue-700 hover:underline">
          the O-1A vs O-1B comparison above
        </a>{" "}
        for the full table.
      </p>
      <h3>Do I need a job offer or an LCA for an O-1?</h3>
      <p>
        You need a U.S. petitioner — an employer, an agent, or your own
        separate company or LLC — and a defined event or activity with a
        contract and an itinerary where required. You do not need a Labor Condition
        Application or a prevailing-wage determination: the O-1 has no LCA
        requirement at all.
      </p>
      <h3>Can I change employers on an O-1?</h3>
      <p>
        Yes, but the new employer must file a new I-129 petition — and you
        may not work for the new employer until it is approved. If the
        original petition was filed by an agent, the agent files an amended
        petition. A material change in the terms of employment also requires
        an amended I-129. For an artist or entertainer, additional
        performances or engagements may be added to the petition without an
        amended petition if they require an alien of O-1 caliber. There is
        no portability to an unrelated employer without a new petition.
      </p>
      <h3>What happens if I lose my O-1 job?</h3>
      <p>
        USCIS does not treat you as out of status solely because employment
        ended, for up to 60 days or until your validity period ends,
        whichever is shorter, once during each authorized validity period —
        but you may not work during that grace period, and USCIS may shorten
        or eliminate it. DHS has proposed removing this grace period (see
        the update section above); it is still in effect. If employment ends
        for reasons other than your voluntary resignation, the employer and
        the petitioner, if different, are liable for the reasonable cost of
        your return transportation to your last place of residence before
        entry.
      </p>

      <h2 id="sources">Sources &amp; Methodology</h2>
      <p>
        Eligibility rules, fees, dates, and visa figures in this guide were
        verified against official U.S. government sources before publication.
        The two consultation-fee examples are non-government sources, labeled
        as such below.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Core authorities:</strong> The USCIS Policy Manual, Volume 2, Part M
          (O nonimmigrants),{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/policy-manual/volume-2-part-m-chapter-3"
          className="font-semibold text-blue-700 hover:underline"
          >
          Chapter 3
          </a>
          ,{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/policy-manual/volume-2-part-m-chapter-4"
          className="font-semibold text-blue-700 hover:underline"
          >
          Chapter 4
          </a>
          ,{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/policy-manual/volume-2-part-m-chapter-7"
          className="font-semibold text-blue-700 hover:underline"
          >
          Chapter 7
          </a>
          , and{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/policy-manual/volume-2-part-m-chapter-9"
          className="font-semibold text-blue-700 hover:underline"
          >
          Chapter 9
          </a>
          ; the USCIS O-1 visa page;
          8 CFR 214.2(o); and Form G-1055, the USCIS fee schedule. Figures in
          this guide are as of December 26, 2026.
        </li>
        <li>
          <strong>Eligibility and criteria:</strong> Definitions, criteria, petitioner rules, advisory opinions,
          validity, and dependent rules are from the USCIS Policy Manual
          (Volume 2, Part M),{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.2"
          className="font-semibold text-blue-700 hover:underline"
          >
          8 CFR 214.2(o)
          </a>
          , and the{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/o-1-visa-individuals-with-extraordinary-ability-or-achievement"
          className="font-semibold text-blue-700 hover:underline"
          >
          USCIS O-1 page
          </a>{" "}
          (all read in full on December 26, 2026).
        </li>
        <li>
          <strong>I-129 O fees:</strong> The I-129 O fee lines ($1,055 paper / $1,005 online; $530 small employer or nonprofit;
          Asylum Program Fee $600 / $300 / $0) were read from Form G-1055,
          Edition 11/30/26, Appendix A: I-129.
        </li>
        <li>
          <strong>I-539 fees and details:</strong> The I-539 fee ($470 paper / $420 online) is from Form
          G-1055, Edition 11/30/26; USCIS&apos;s November 30, 2026 alert
          says that edition adjusts the EB-5 immigration benefit request
          fees and introduces Form I-527. Form I-539
          details are on USCIS&apos;s{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/i-539"
          className="font-semibold text-blue-700 hover:underline"
          >
          Form I-539 page
          </a>
          , and online-filing eligibility is at{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/i539online"
          className="font-semibold text-blue-700 hover:underline"
          >
          uscis.gov/i539online
          </a>
          .
        </li>
        <li>
          <strong>Premium processing:</strong> The premium processing fee ($2,965, effective March 1, 2026) and
          the 15 business day clock are from{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/newsroom/alerts/uscis-to-increase-premium-processing-fees"
          className="font-semibold text-blue-700 hover:underline"
          >
          USCIS&apos;s premium processing fee announcement
          </a>
          , the final rule{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.govinfo.gov/content/pkg/FR-2026-01-12/pdf/2026-00321.pdf"
          className="font-semibold text-blue-700 hover:underline"
          >
          Adjustment to Premium Processing Fees, 91 FR 1059 (January 12, 2026)
          </a>
          , and USCIS&apos;s{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/forms/all-forms/how-do-i-request-premium-processing"
          className="font-semibold text-blue-700 hover:underline"
          >
          &ldquo;How Do I Request Premium Processing?&rdquo; page
          </a>{" "}
          (
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-106/section-106.4"
          className="font-semibold text-blue-700 hover:underline"
          >
          8 CFR 106.4
          </a>
          ).
        </li>
        <li>
          <strong>Consular fee:</strong> The $205 petition-based consular fee is from the State Department&apos;s
          Fees for Visa Services page.
        </li>
        <li>
          <strong>Fees that do not apply:</strong> The $500 fraud prevention fee does not
          apply to O petitions under 8 CFR 106.2(c)(5), and the $4,500 9-11
          fee does not apply under 8 CFR 106.2(c)(8) (H-1B) and (c)(9) (L-1).
        </li>
        <li>
          <strong>Dual intent:</strong> Dual intent for O-1 applicants is State Department
          guidance at{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://fam.state.gov/FAM/09FAM/09FAM040213.html"
          className="font-semibold text-blue-700 hover:underline"
          >
          9 FAM 402.13-10(a)
          </a>{" "}
          and 9 FAM 402.13-5(B), and the
          petition-stage protection is the verbatim text of 8 CFR 214.2(o)(13).
          The O-3 employment bar is 9 FAM 402.13-11(b).
        </li>
        <li>
          <strong>EB-1A criteria:</strong> EB-1A criteria are
          from{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/working-in-the-united-states/permanent-workers/employment-based-immigration-first-preference-eb-1"
          className="font-semibold text-blue-700 hover:underline"
          >
          USCIS&apos;s Employment-Based Immigration: First Preference EB-1 page
          </a>
          .
        </li>
        <li>
          <strong>Visa issuance figures:</strong> This guide does not cite a USCIS petition approval or RFE rate. The
          State Department figures cited in this guide count visas issued, not USCIS
          petition decisions. Visa issuance figures (19,457 O-1, 13,922 O-2,
          6,035 O-3 in fiscal year 2024) are from the State
          Department&apos;s Report of the Visa Office 2024,{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://travel.state.gov/content/dam/visas/Statistics/AnnualReports/FY2024AnnualReport/Table%20XVB.pdf"
          className="font-semibold text-blue-700 hover:underline"
          >
          Table XV(B)
          </a>
          .
        </li>
        <li>
          <strong>Evidence policy:</strong> The August 2026 evidence-policy update is in USCIS Policy Alert PA-2026-05,
          &ldquo;Evidence, Requests for Evidence, and
          Notices of Intent to Deny&rdquo; (August 5, 2026), which revised Volume 1,
          Part E of the USCIS Policy Manual — see the live policy in{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/policy-manual/volume-1-part-e-chapter-6"
          className="font-semibold text-blue-700 hover:underline"
          >
          Volume 1, Part E, Chapter 6
          </a>
          .
        </li>
        <li>
          <strong>Deference proposal:</strong> The deference proposal is{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.govinfo.gov/content/pkg/FR-2026-10-14/pdf/2026-20941.pdf"
          className="font-semibold text-blue-700 hover:underline"
          >
          91 FR 65119
          </a>{" "}
          (October 14, 2026), docket USCIS-2026-0529; comments closed
          November 13, 2026.
        </li>
        <li>
          <strong>Grace-period proposal:</strong> The grace-period proposal is{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.govinfo.gov/content/pkg/FR-2026-09-11/html/2026-18631.htm"
          className="font-semibold text-blue-700 hover:underline"
          >
          91 FR 57807
          </a>{" "}
          (September 11, 2026), Docket No. USCIS-2026-0364; comments closed
          November 10, 2026.
        </li>
        <li>
          <strong>Premium-processing timeframe proposal:</strong> The
          premium-processing timeframe proposal is{" "}
          <a target="_blank" rel="noopener noreferrer"
            href="https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe"
            className="font-semibold text-blue-700 hover:underline"
          >
            91 FR 82691
          </a>{" "}
          (December 15, 2026), FR Doc. 2026-25482, RIN 1615-AD25,
          Docket USCIS-2026-0562; comments are due February 16, 2027,
          and nothing in the proposal is in effect.
        </li>
        <li>
          <strong>240-day rule:</strong> The 240-day continued-employment rule is 8 CFR 274a.12(b)(20).
        </li>
        <li>
          <strong>$100,000 H-1B payment:</strong> The $100,000 H-1B payment is not an O-1 petition fee. It was imposed by Proclamation 10973 and extended by Proclamation 11069; see{" "}
          <Link href="/blog/h1b-100k-fee-status" className="font-semibold text-blue-700 hover:underline">
            our guide to the $100,000 H-1B fee status
          </Link>{" "}
          for the full timeline.
        </li>
        <li>
          <strong>Visa Integrity Fee:</strong> The
          Visa Integrity Fee was enacted by P.L. 119-21
          §100007 (July 4, 2025;{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title8-section1806&num=0&edition=prelim"
          className="font-semibold text-blue-700 hover:underline"
          >
          8 U.S.C. § 1806
          </a>
          ), initially set to at least
          $250 for fiscal year 2025 with annual inflation adjustments
          thereafter, but does not appear on the State Department&apos;s fee
          schedule, checked December 26, 2026; DHS said in July 2025 that
          implementation would come in a future publication.
        </li>
        <li>
          <strong>Filing addresses:</strong> Paper Form I-129 petitions go
          to a USCIS lockbox facility. USCIS changed the Form I-129 filing
          location on December 1, 2026, with a 30-day grace period for
          forms postmarked on or before January 4, 2027, sent to any prior
          filing location — see USCIS&apos;s{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/forms/us-citizenship-and-immigration-services-filing-locations-and-online-filing-options-updates"
          className="font-semibold text-blue-700 hover:underline"
          >
          Filing Locations and Online Filing Options Updates
          </a>{" "}
          page and its{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.uscis.gov/i-129-addresses"
          className="font-semibold text-blue-700 hover:underline"
          >
          Direct Filing Addresses for Form I-129
          </a>{" "}
          page.
        </li>
        <li>
          <strong>Where to apply and consular screening:</strong> The
          country-of-nationality-or-residence instruction, the residence
          requirement, the designated-post rule, and the fee and wait-time
          warnings for applying elsewhere are from the State
          Department&apos;s{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html"
          className="font-semibold text-blue-700 hover:underline"
          >
          Adjudicating Nonimmigrant Visa (NIV) Applicants in Their
          Country of Residence
          </a>{" "}
          guidance. The consular-screening considerations are from{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.whitehouse.gov/presidential-actions/2026/12/protecting-americans-from-foreign-extremism/"
          className="font-semibold text-blue-700 hover:underline"
          >
          Executive Order 14442
          </a>{" "}
          (December 9, 2026), &ldquo;Protecting Americans From Foreign
          Extremism,&rdquo; section 3(a).
        </li>
        <li>
          <strong>Consultation-letter fees (non-government examples):</strong> The Writers Guild of America East charges a $250 flat fee for O-1 advisory opinions, and Juilliard&apos;s O-1 filing guidance puts labor consultation fees at $100–$500 depending on the field and organization — see{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.wgaeast.org/o-1-visas/"
          className="font-semibold text-blue-700 hover:underline"
          >
          WGA East&apos;s O-1 visas page
          </a>{" "}
          and{" "}
          <a target="_blank" rel="noopener noreferrer"
          href="https://www.juilliard.edu/sites/default/files/OIA_O1-Filing-Tips_Spring2026.pdf"
          className="font-semibold text-blue-700 hover:underline"
          >
          Juilliard&apos;s O-1 filing tips (PDF)
          </a>
          . These are practitioner examples, not government figures.
        </li>
      </ul>
      <p>
        Fees and rules change — verify the current fee schedule
        and the USCIS Policy Manual before filing.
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

      <h2 id="related-guides">Related Guides</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <Link
            href="/blog/l1-visa"
            className="font-semibold text-blue-700 hover:underline"
          >
            L-1 Visa 2026: The Complete Guide — L-1A vs L-1B, Fees, and the Green Card Path
          </Link>{" "}
          — the other cap-free work visa, for intracompany transferees, with
          its own fees, approval rates, and the L-1A to EB-1C green card path.
        </li>
        <li>
          <Link
            href="/blog/h1b-to-green-card"
            className="font-semibold text-blue-700 hover:underline"
          >
            H-1B to Green Card: The Complete 2026 Guide
          </Link>{" "}
          — the full EB-2/EB-3 path, including PERM, I-140, and adjustment of
          status, for comparison with the O-1 to EB-1A route above.
        </li>
        <li>
          <Link
            href="/blog/perm-overhaul-2026"
            className="font-semibold text-blue-700 hover:underline"
          >
            PERM Overhaul 2026: DOL&apos;s Proposed Rule Explained — Schedule A, 90-Day Recruitment, 2-Year Layoff Bar
          </Link>{" "}
          — the proposed PERM changes that shape the EB-2 and EB-3 routes,
          which the O-1 to EB-1A path avoids entirely.
        </li>
      </ul>
    </>
  );
}

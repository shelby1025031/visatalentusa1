import Link from "next/link";

export default function H1BLottery2028Content() {
  return (
    <>
      <p className="lead">
        The <strong>H-1B lottery 2028</strong> will use wage-weighted selection
        for the second time — and if you are planning your FY2028 H-1B
        registration (expected March 2027), understanding the new odds math is
        no longer optional. Since the DHS final rule published in December
        2025 (90 FR 60864, effective 27 February 2026) and first applied in
        FY2027, USCIS no longer draws names with equal entries:{" "}
        <strong>Level IV wage filings get 4 lottery entries, Level I gets
        just 1</strong>. This guide breaks down the H-1B lottery 2028 odds by
        wage level, expected registration dates, fees, and the strategies
        that actually move the needle — all grounded in our analysis of
        1,644,807 real Department of Labor LCA records (FY2024–FY2026,
        FY2026 full year).
      </p>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">H-1B Lottery 2028: Key Facts</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-blue-900">
          <li><strong>Selection system:</strong> Wage-weighted (4-3-2-1 entries by wage level)</li>
          <li><strong>DHS-modeled odds:</strong> ~15% (Level I) to ~61% (Level IV), combined-pool model — not an FY2028 forecast</li>
          <li><strong>Registration window:</strong> Expected early March 2027 (TBA by USCIS)</li>
          <li><strong>Registration fee:</strong> $215 per beneficiary</li>
          <li><strong>Annual cap:</strong> 85,000 (65,000 regular + 20,000 master&apos;s)</li>
          <li><strong>$100K fee status:</strong> Agency guidance vacated by the U.S. District Court for the District of Massachusetts (June 8, 2026); First Circuit denied a stay July 24, 2026 — USCIS says it will comply while considering next steps. The underlying proclamation was extended to September 21, 2027, so this can change on appeal</li>
          <li><strong>Wage floors rise February 9, 2027:</strong> DOL final rule (<a href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals" target="_blank" rel="noopener noreferrer" className="underline">91 FR 82032</a>) lifts every OEWS level (I: 17th→34th percentile, II: 34th→52nd, III: 50th→70th, IV: 67th→88th) for LCAs filed on or after that date — before FY2028 registration</li>
          <li><strong>Last updated:</strong> December 26, 2026</li>
        </ul>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm text-slate-600">
          <strong className="text-slate-800">About this guide&apos;s data:</strong> VisaTalentUSA
          analyzed 1,644,807 H-1B Labor Condition Application (LCA) records from the U.S.
          Department of Labor&apos;s public disclosure data (FY2024–FY2026, FY2026 full year;
          sponsor database: 1,680 grouped employers as of December 26, 2026) to compute
          real wage-level distributions. Unlike other H-1B lottery odds calculators that
          use assumed inputs, every statistic here comes from actual filings.{" "}
          <Link href="/methodology" className="text-blue-700 hover:underline">Learn about our methodology →</Link>
        </p>
      </div>

      <p>
        This guide covers the FY2028 cap season specifically — expected
        dates, odds by wage level, and strategy. For the evergreen
        step-by-step process that applies every year, see our{" "}
        <Link href="/blog/h1b-lottery" className="text-blue-700 hover:underline">H-1B Lottery Guide</Link>;
        to estimate your own wage level and odds from your salary, use our{" "}
        <Link href="/tools/lottery-odds" className="text-blue-700 hover:underline">H-1B lottery odds calculator</Link>{" "}
        and check which level an offer clears with our{" "}
        <Link href="/tools/wage-level" className="text-blue-700 hover:underline">H-1B wage level checker</Link>.
      </p>

      <h2>What Is the H-1B Lottery 2028?</h2>
      <p>
        The H-1B lottery 2028 refers to the FY2028 H-1B cap registration season,
        expected to open in <strong>March 2027</strong>. Each year, U.S.
        employers seeking to hire foreign professionals in specialty occupations
        must first register their prospective workers with USCIS. Because demand
        vastly exceeds the 85,000 annual visa cap set by Congress, USCIS uses a
        selection process — commonly called the H-1B lottery — to choose which
        registrations may proceed to full petition filing.
      </p>
      <p>
        For the FY2028 season, the lottery will operate under the{" "}
        <strong>wage-weighted selection rule</strong> finalized by the Department
        of Homeland Security in December 2025 and effective February 27, 2026.
        This was the most significant structural change to H-1B selection in the
        program&apos;s history, replacing the pure random draw that had been in
        place for years.
      </p>

      <h2>How Wage-Weighted H-1B Lottery Selection Works</h2>
      <p>
        Under the new system, each H-1B registration receives a number of
        lottery &ldquo;entries&rdquo; based on the <strong>OEWS wage level</strong> of
        the offered position. Think of it as weighted raffle tickets — more
        tickets mean better odds, but every ticket still has a chance:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Wage Level</th>
            <th scope="col">Lottery Entries</th>
            <th scope="col">DHS-Projected Selection Rate</th>
            <th scope="col">vs. Old Random (~29.6%)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Level I</strong> (entry level)</td>
            <td>1 entry</td>
            <td>~15%</td>
            <td className="text-red-600">~50% worse</td>
          </tr>
          <tr>
            <td><strong>Level II</strong> (qualified)</td>
            <td>2 entries</td>
            <td>~31%</td>
            <td>Roughly even</td>
          </tr>
          <tr>
            <td><strong>Level III</strong> (experienced)</td>
            <td>3 entries</td>
            <td>~46%</td>
            <td className="text-green-700">~55% better</td>
          </tr>
          <tr>
            <td><strong>Level IV</strong> (fully competent)</td>
            <td>4 entries</td>
            <td>~61%</td>
            <td className="text-green-700">~2× better</td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm text-slate-500">
        Source: DHS projections published with the December 2025 final rule
        (<a href="https://www.federalregister.gov/documents/2025/12/29/2025-23853/weighted-selection-process-for-registrants-and-petitioners-seeking-to-file-cap-subject-h-1b" target="_blank" rel="noopener noreferrer" className="underline">90 FR 60864</a>),
        modeled on a past registration pool with the regular
        and advanced-degree caps treated as one combined pool — a model, not
        a forecast for FY2028. USCIS has not published FY2027 selection
        rates by wage level (see the FY2027 section below for the limited
        figures it has shared) — we will update this guide when it does.
      </p>

      <div className="overflow-hidden rounded-lg border border-slate-200">
        <img
          src="/blog/h1b-lottery-odds.svg"
          alt="H-1B lottery infographic: wage levels Level I to IV with 1 to 4 lottery entries and projected odds from 15% to 61%"
          className="h-auto w-full"
          width={1200}
          height={630}
          loading="lazy"
        />
      </div>

      <h3>How Your Wage Level Is Determined</h3>
      <p>
        Your wage level is not chosen by your employer — it is derived from the
        Department of Labor&apos;s{" "}
        <a
          href="https://www.dol.gov/agencies/eta/foreign-labor/wages"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline"
        >
          <strong>Occupational Employment and Wage Statistics (OEWS)</strong>
        </a>{" "}
        for your specific occupation (SOC code) and worksite geographic area. The DOL publishes four prevailing-wage levels
        for every occupation-area combination:
      </p>
      <ul>
        <li><strong>Level I:</strong> Entry-level — basic understanding of the occupation, limited exercise of judgment</li>
        <li><strong>Level II:</strong> Qualified — moderately complex tasks, limited judgment</li>
        <li><strong>Level III:</strong> Experienced — complex tasks, independent judgment</li>
        <li><strong>Level IV:</strong> Fully competent — expert-level, planning and directing work of others</li>
      </ul>
      <p>
        <strong>Practical example:</strong> A $95,000 software developer offer in
        Austin, Texas might clear Level II, while the same $95,000 in San
        Francisco — where prevailing wages run far higher — might only reach
        Level I. <em>Location changes your lottery odds even at identical
        salaries.</em> This geographic effect is one of the least understood
        aspects of the new system. You can test an offer against the levels
        for its occupation and area with our{" "}
        <Link href="/tools/wage-level" className="text-blue-700 hover:underline">
          H-1B wage level checker
        </Link>
        .
      </p>

      <h3>The February 9, 2027 wage-floor shift changes what each level costs</h3>
      <p>
        Wage weighting decides how many entries a level buys; a separate
        Department of Labor final rule decides what each level{" "}
        <em>costs</em>. The prevailing-wage final rule (<a href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">91 FR 82032</a>,
        published December 11, 2026) raises every OEWS wage level —
        Level I from about the 17th to the <strong>34th percentile</strong>,
        Level II 34th to <strong>52nd</strong>, Level III 50th to{" "}
        <strong>70th</strong>, Level IV 67th to <strong>88th</strong> —
        for LCAs filed on or after <strong>February 9, 2027</strong>,
        weeks before expected FY2028 registration. The entry counts
        (4-3-2-1) do not change, but the salary needed to clear each
        level does: an offer that clears Level II under today&apos;s
        percentiles may clear only Level I under the new floors, halving
        its entries. Wage-level planning for FY2028 must use the new
        percentiles, not the ones in older salary tables. See our{" "}
        <Link href="/blog/dol-prevailing-wage-rule-2026">
          DOL prevailing wage rule guide
        </Link>
        .
      </p>

      <h3>Anti-Gaming Rules You Must Know</h3>
      <p>
        DHS anticipated manipulation attempts and built in three critical
        safeguards for the H-1B lottery 2028:
      </p>
      <ul>
        <li>
          <strong>Multiple employers, one beneficiary:</strong> If two or more
          employers register the same person, the <em>lowest</em> wage level
          among all registrations applies to every one of them. You cannot
          stack a Level IV registration on top of a Level I to game the system.
        </li>
        <li>
          <strong>Multiple worksites:</strong> When a position covers multiple
          geographic areas with different prevailing wages, the lowest
          applicable wage level governs.
        </li>
        <li>
          <strong>Post-selection wage cuts:</strong> Reducing the offered wage
          after selection — dropping from the registered level — risks petition
          denial or revocation. Register at the wage you genuinely intend to pay.
        </li>
      </ul>

      <h2>H-1B Lottery 2028: Expected Dates and Timeline</h2>
      <p>
        USCIS typically announces cap-season dates in January or February. Based
        on the FY2027 cycle pattern, here is the projected H-1B lottery 2028
        timeline — <strong>all FY2028 dates are projections</strong> until{" "}
        <a
          href="https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline"
        >
          USCIS confirms them
        </a>
        :
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Milestone</th>
            <th scope="col">FY2027 (Typical Window)</th>
            <th scope="col">FY2028 (Projected)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>USCIS announces dates</td>
            <td>Jan–Feb 2026</td>
            <td>Jan–Feb 2027 (TBA)</td>
          </tr>
          <tr>
            <td>Registration opens</td>
            <td>Early March 2026</td>
            <td>Early March 2027 (TBA)</td>
          </tr>
          <tr>
            <td>Registration closes</td>
            <td>Mid-to-late March 2026</td>
            <td>Mid-to-late March 2027 (TBA)</td>
          </tr>
          <tr>
            <td>Selection notifications</td>
            <td>~March 31, 2026</td>
            <td>Late March 2027 (TBA)</td>
          </tr>
          <tr>
            <td>I-129 petition filing window</td>
            <td>April 1 – June 30, 2026</td>
            <td>April – June 2027 (TBA)</td>
          </tr>
          <tr>
            <td>Earliest employment start</td>
            <td>October 1, 2026</td>
            <td>October 1, 2027</td>
          </tr>
        </tbody>
      </table>

      <h3>H-1B Lottery 2028 Fees: Full Breakdown</h3>
      <p>
        Budget planning matters — H-1B costs have risen sharply. Here is what
        employers should expect for the H-1B lottery 2028 cycle:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Fee</th>
            <th scope="col">Amount</th>
            <th scope="col">Paid When</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Electronic registration</td>
            <td><strong>$215</strong> per beneficiary</td>
            <td>At registration (March 2027)</td>
          </tr>
          <tr>
            <td>Form I-129 base filing</td>
            <td>$460 – $780 (varies)</td>
            <td>With petition (if selected)</td>
          </tr>
          <tr>
            <td>Asylum Program Fee</td>
            <td>$600 (more than 25 full-time equivalent employees) / $300 (small employer, 25 or fewer) / $0 (nonprofit)</td>
            <td>With petition</td>
          </tr>
          <tr>
            <td>ACWIA training fee</td>
            <td>$750 (≤25 employees) / $1,500 (&gt;25)</td>
            <td>With petition</td>
          </tr>
          <tr>
            <td>Fraud prevention fee</td>
            <td>$500</td>
            <td>With petition</td>
          </tr>
          <tr>
            <td>Premium processing (optional)</td>
            <td>$2,965</td>
            <td>With or after petition</td>
          </tr>
          <tr>
            <td>$100,000 supplemental fee</td>
          <td><strong>Guidance vacated; appeal pending</strong></td>
          <td>D. Mass. vacatur June 8, 2026; First Circuit stay denied July 24, 2026</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>About the $100,000 fee:</strong> the September 2025
        proclamation requiring a $100,000 payment with certain new H-1B
        petitions was extended in September 2026 through{" "}
        <strong>September 21, 2027</strong>. Separately, on June 8, 2026
        the U.S. District Court for the District of Massachusetts vacated
        the agency guidance implementing the payment (State of California
        v. Mullin, 1:25-cv-13829); the First Circuit denied the
        government&apos;s stay motion on July 24, 2026, and USCIS states
        it will comply with the order while considering next steps — and
        that if the order is lifted, DHS still plans to collect. Do not
        budget on either outcome being permanent: verify the current
        status before filing, and see our{" "}
        <Link href="/blog/h1b-100k-fee-status">$100K fee status guide</Link>.
      </p>

      <h2>H-1B Lottery 2028 Odds: What the Data Actually Shows</h2>
      <p>
        Here is where this guide differs from every other H-1B lottery odds
        calculator online: <strong>we measured the real wage distribution
        instead of assuming it.</strong>
      </p>
      <p>
        Every existing odds tool — including the popular ones — asks for your
        wage level and then applies DHS&apos;s projected rates against an{" "}
        <em>assumed</em> mix of Level I–IV registrations. But the actual mix
        determines everything: if 60% of registrations cluster at Level I, the
        effective odds differ sharply from a world where filings spread evenly.
      </p>
      <p>
        Our analysis of 1,644,807 LCA records (FY2024–FY2026, FY2026 full
        year) reveals the empirical
        wage-level distribution of real H-1B filings:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">OEWS Wage Level</th>
              <th scope="col">Lottery Entries</th>
              <th scope="col">Share of H-1B LCA Filings, FY2024–FY2026</th>
              <th scope="col">Share, FY2026 Only</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Level I</strong></td><td>1</td><td>19.9% (298,737)</td><td>19.0%</td></tr>
            <tr><td><strong>Level II</strong></td><td>2</td><td>42.1% (631,243)</td><td>40.0%</td></tr>
            <tr><td><strong>Level III</strong></td><td>3</td><td>20.6% (308,678)</td><td>20.2%</td></tr>
            <tr><td><strong>Level IV</strong></td><td>4</td><td>17.5% (262,277)</td><td>20.8%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-500">
        <em>Method: computed by VisaTalentUSA from DOL LCA disclosure
        records, H-1B only, FY2024–FY2026. Shares use only filings that
        state a prevailing-wage level — 1,500,935 of the 1,644,807 records;
        the remaining 143,872 records with a blank or N/A wage level are
        excluded from the denominator (FY2026 denominator: 482,417).
        These are LCA filings, not cap registrations: the pool includes
        cap-exempt, extension, and transfer filings, so it shows how real
        offers distribute across levels, not the exact FY2028 registration
        mix.</em>
      </p>
      <p>Three findings stand out:</p>
      <ul>
        <li>
          <strong>Entry-level concentration is extreme in IT services:</strong> high-volume
          staffing and consulting firms concentrate heavily at Levels I and II —
          meaning the largest single bloc of registrations now holds the fewest
          entries per registration.
        </li>
        <li>
          <strong>Product and finance companies skew high:</strong> major technology
          product firms and quantitative finance employers file disproportionately
          at Levels III and IV, giving their registrations 3–4× the entries of
          a typical Level I filing.
        </li>
        <li>
          <strong>The Level II cliff matters most:</strong> moving a single offer
          from the top of Level I to the bottom of Level II <em>doubles</em> lottery
          entries — the highest marginal odds gain per dollar in the entire system.
        </li>
      </ul>
      <p>
        <strong>What this means for you:</strong> your personal odds depend on two
        things — <em>which level you file at</em> and <em>how crowded that level
        is</em>. A Level II filing in a year when Level I is overcrowded performs
        better than DHS&apos;s headline 31% suggests, because so many competing
        entries hold only 1 ticket each.
      </p>

      <h3>Master&apos;s Cap vs. Regular Cap Under Weighting</h3>
      <p>
        USCIS selects for the 65,000 regular cap first, from all
        registrations including U.S. master&apos;s holders, then runs a
        second selection for the 20,000 advanced-degree exemption from the
        remaining master&apos;s registrations.{" "}
        <strong>Wage weighting applies in both rounds.</strong> The practical
        consequence: a master&apos;s degree helps less than it used to if your
        wage level is low. A Level I master&apos;s registration holds 1 entry
        in each round; a Level III bachelor&apos;s registration holds 3
        entries in the regular-cap round. Education still matters — but wage
        level now matters more. DHS published only combined-pool odds by wage
        level, with no separate official percentage for master&apos;s
        holders, so a master&apos;s holder&apos;s true chance is higher than
        the pooled figure and a non-master&apos;s slightly lower.
      </p>

      <h2>How to Maximize Your H-1B Lottery 2028 Odds: 7 Strategies</h2>

      <h3>1. Negotiate your offer across the next wage-level threshold</h3>
      <p>
        The single highest-leverage move: if your offer sits near the top of
        Level I, ask whether the employer can raise it to clear Level II. The
        salary difference is often a few thousand dollars; the odds difference
        is <strong>doubling your entries</strong> (1 → 2). No other action buys
        this much odds-per-dollar. Have this conversation in <em>January or
        February 2027</em> — before registration, not during it.
      </p>

      <h3>2. Choose your worksite area strategically</h3>
      <p>
        Because prevailing wages vary by geography, the same salary can be Level
        II in one metro and Level I in another. If your role allows any
        worksite flexibility, compare the OEWS wage levels across candidate
        locations. A position based in a lower-cost metro at the same salary
        may clear a higher wage level — legitimately improving your odds.
      </p>

      <h3>3. Target employers with high wage-level filing patterns</h3>
      <p>
        Not all sponsors are equal under weighting. Our{" "}
        <Link href="/#top-sponsors" className="text-blue-700 hover:underline">sponsor database</Link>{" "}
        shows each employer&apos;s wage distribution — look for companies whose
        filings concentrate at Levels III and IV. These employers&apos;
        registrations carry 3–4× the entries of Level I-heavy filers.
      </p>

      <h3>4. Understand the master&apos;s cap interaction</h3>
      <p>
        If you hold a U.S. master&apos;s degree or higher, your registration
        is considered in the regular-cap round and, if not selected, again in
        the advanced-degree round — but weighting applies in both. A Level I
        master&apos;s candidate (1 entry in each round) can easily be
        outweighted by a Level III bachelor&apos;s candidate (3 entries in
        the regular-cap round). Don&apos;t assume the degree
        alone carries you; wage level is now the dominant variable.
      </p>

      <h3>5. Avoid the multiple-registration trap</h3>
      <p>
        Having two legitimate employers register you is allowed — but the{" "}
        <em>lowest</em> wage level across all your registrations applies to all
        of them. A Level IV offer paired with a Level I offer drags both down
        to 1 entry. Coordinate with your employers or choose the stronger
        registration.
      </p>

      <h3>6. For F-1/OPT students: confront the Level I problem early</h3>
      <p>
        Most new-graduate offers land at Level I — now carrying roughly 15%
        odds, about half the old random rate. If you are on OPT or STEM OPT,
        start the wage conversation with your employer <em>months</em> before
        March 2027. Alternatives: cap-exempt employers (universities, nonprofit
        research orgs) skip the lottery entirely and hire year-round.
      </p>

      <h3>7. For employers: treat wage-setting as lottery strategy</h3>
      <p>
        Setting an offer at the top of Level I versus the bottom of Level II
        can double a candidate&apos;s entries for a marginal salary difference.
        Build wage-level analysis into your H-1B planning cycle starting Q4
        2026. Document the wage basis thoroughly — DHS scrutinizes
        post-selection changes.
      </p>

      <h2>H-1B Lottery 2028 Results: What Happened in FY2027</h2>
      <p>
        The FY2027 cap season (March 2026) was the first run under wage-weighted
        selection. Key facts: the registration fee was $215, the cap was
        reached on July 17, 2026, and USCIS did not need a second selection
        round.
      </p>
      <p>
        <strong>The limited FY2027 figures USCIS has shared — read them
        carefully:</strong> in May 2026 USCIS shared a small set of FY2027
        figures in a post on X, as reported by Fragomen and other outlets
        covering the announcement. These figures do not appear in the
        registration data table on USCIS&apos;s H-1B electronic registration
        page, which still ends at FY2026, so treat them as reported agency
        figures, not a published USCIS dataset:
      </p>
      <ul>
        <li>
          <strong>211,600 properly submitted registrations</strong> for
          FY2027, down 38.5% from 343,981 eligible registrations in FY2026.
        </li>
        <li>
          <strong>17.7% of <em>selected</em> registrations were at OEWS
          Level I.</strong> That is the Level I share of those selected —
          it is <em>not</em> a 17.7% selection rate or odds figure for
          Level I registrations.
        </li>
        <li>
          <strong>71.5% of <em>selected</em> beneficiaries held a U.S.
          advanced degree</strong> (master&apos;s or higher), up from 57%
          in FY2026. That is the advanced-degree share of those selected —
          it is <em>not</em> a 71.5% selection rate for advanced-degree
          holders.
        </li>
      </ul>
      <p>
        A later presidential proclamation extending the $100,000 payment
        (Proclamation 11069,{" "}
        <a href="https://www.federalregister.gov/d/2026-19554" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">91 FR 60497</a>, September 2026) put the lowest
        wage level at 17.8% of FY2027 selections and the two highest
        levels at about 46.3% combined, without naming its data source —
        close to, but not identical with, the 17.7% figure above.
      </p>
      <p>
        <strong>What we are still waiting for:</strong> as of December 26,
        2026, USCIS has not published how many FY2027 registrations it
        selected, an overall FY2027 selection rate, or selection rates
        <em> by wage level</em>. That data — when released — will show
        whether reality matched DHS&apos;s projections (15%/31%/46%/61%).
        We will update this section the moment it publishes, because it is
        the single most important empirical test of the new system.
      </p>

      <h2>What If You Are Not Selected in the H-1B Lottery 2028?</h2>
      <p>
        Non-selection is common — even at Level IV, DHS projects ~39% of
        registrations go unselected. Your options:
      </p>
      <ul>
        <li><strong>Try again next year:</strong> many beneficiaries are selected on their second or third attempt; each year is an independent draw.</li>
        <li><strong>Cap-exempt employment:</strong> universities, nonprofit research organizations, and government labs hire H-1B workers year-round with no lottery and no cap.</li>
        <li><strong>O-1 visa:</strong> for individuals with extraordinary ability — no lottery, but a high evidentiary bar.</li>
        <li><strong>L-1 transfer:</strong> if your employer has foreign offices, a year abroad can enable an intracompany transfer.</li>
        <li><strong>Day 1 CPT:</strong> enrolling in programs offering immediate curricular practical training — <em>high risk</em>; USCIS scrutinizes these heavily and it can harm future immigration benefits.</li>
        <li><strong>Remote from abroad:</strong> work remotely while re-entering next year&apos;s lottery.</li>
      </ul>
      <p>
        Discuss every option with a qualified immigration attorney before
        committing — especially Day 1 CPT, which carries real long-term risks.
      </p>

      <h2>H-1B Lottery 2028: Frequently Asked Questions</h2>

      <h3>When is the H-1B lottery 2028 registration?</h3>
      <p>
        USCIS has not announced FY2028 dates yet. Based on the FY2027 pattern,
        expect registration in <strong>early March 2027</strong>, with
        selection notices by late March 2027. USCIS typically announces dates
        in January or February.
      </p>

      <h3>What are my H-1B lottery 2028 chances at Level 2 wage?</h3>
      <p>
        DHS projects roughly <strong>31% selection</strong> for Level II wage
        registrations — about double the Level I rate. Your actual odds depend
        on the overall wage mix of the registration pool, which is why our
        empirical distribution analysis matters.
      </p>

      <h3>Is the H-1B still a lottery in 2028?</h3>
      <p>
        Yes, but a <em>weighted</em> lottery. Selection remains random within
        the entry pool — a Level I registration with 1 entry can absolutely be
        selected. Higher wage levels simply hold more entries (up to 4×), which
        shifts the probabilities without eliminating chance.
      </p>

      <h3>Can two employers register me for the H-1B lottery 2028?</h3>
      <p>
        Yes — multiple legitimate employers may each register you. But the
        anti-gaming rule assigns the <strong>lowest</strong> wage level across
        all your registrations to every one of them, so a weak second
        registration can drag down a strong first one.
      </p>

      <h3>Does a higher salary guarantee H-1B selection?</h3>
      <p>
        No. Even at Level IV, DHS projects ~61% selection — meaning nearly 4 in
        10 Level IV registrations are still not selected. Higher wages
        dramatically improve odds; they guarantee nothing.
      </p>

      <h3>How do I find my OEWS wage level?</h3>
      <p>
        Ask your employer or immigration attorney for your SOC (occupation) code
        and worksite area. Then check the Department of Labor&apos;s OEWS wage
        data for that occupation-area pair — your offered wage determines which
        of the four levels you clear. Our{" "}
        <Link href="/tools/wage-level" className="text-blue-700 hover:underline">
          H-1B wage level checker
        </Link>{" "}
        does this comparison for you.
      </p>

      <h3>Will there be a second H-1B lottery round for FY2028?</h3>
      <p>
        Possibly, if the first selection doesn&apos;t fill the 85,000 cap.
        USCIS did not need a second round for FY2027. Watch
        for announcements in late spring 2027.
      </p>

      <h3>What is the H-1B lottery 2028 registration fee?</h3>
      <p>
        <strong>$215 per beneficiary</strong>, paid by the employer at
        registration. This is separate from petition filing fees due only
        if selected: $460–$780 base, the Asylum Program Fee ($600, or $300
        for a small employer with 25 or fewer full-time equivalent
        employees, or $0 for a nonprofit), the ACWIA training fee
        ($750/$1,500), and the $500 fraud prevention fee.
      </p>

      <h2>Methodology, Sources & About the Author</h2>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="font-semibold text-slate-800">How we computed this guide&apos;s statistics</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li><strong>Dataset:</strong> 1,644,807 H-1B Labor Condition Application records, U.S. Department of Labor public disclosure files, FY2024–FY2026 (FY2026 full year)</li>
          <li><strong>Wage-level mapping:</strong> offered wages matched to OEWS prevailing-wage levels by SOC code and worksite area</li>
          <li><strong>DHS projections:</strong> published with the December 2025 final rule (<a href="https://www.federalregister.gov/documents/2025/12/29/2025-23853/weighted-selection-process-for-registrants-and-petitioners-seeking-to-file-cap-subject-h-1b" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">90 FR 60864</a>, effective February 27, 2026), combined-pool model, not an FY2028 forecast</li>
          <li><strong>FY2027 figures:</strong> 211,600 properly submitted registrations; 17.7% of selected registrations at Level I and 71.5% of selected beneficiaries holding a U.S. advanced degree are shares of those selected, not selection rates — figures USCIS shared in a May 2026 post on X as reported by Fragomen; they are not in the USCIS registration page data table (which ends at FY2026), and USCIS has not published FY2027 selected counts or selection rates by wage level as of December 26, 2026</li>
          <li><strong>Fee figures:</strong> USCIS fee schedule (<a href="https://www.uscis.gov/g-1055" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">Form G-1055</a>) as of December 2026; $100K fee status per USCIS I-129 page alert (D. Mass. vacatur June 8, 2026; First Circuit stay denied July 24, 2026)</li>
          <li><strong>Dates:</strong> FY2027 actuals from USCIS announcements; FY2028 dates projected pending USCIS confirmation</li>
        </ul>
        <p className="mt-3 text-sm text-slate-600">
          <strong className="text-slate-800">Author:</strong>{" "}
          <Link href="/author/muhammad-talha" className="text-blue-700 hover:underline">
            Muhammad Talha
          </Link>{" "}
          — founder of VisaTalentUSA, which builds its H-1B sponsor
          intelligence database from primary DOL disclosure data. Our
          employer pages track filings, salaries, and wage distributions
          for the 1,680 grouped H-1B employers in our sponsor database as
          of December 26, 2026. This guide is updated as USCIS releases
          new information.
        </p>
      </div>
      <p className="text-sm text-slate-500">
        <strong>Sources:</strong>{" "}
        <a
          href="https://www.federalregister.gov/documents/2025/12/29/2025-23853/weighted-selection-process-for-registrants-and-petitioners-seeking-to-file-cap-subject-h-1b"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline"
        >
          DHS final rule on wage-weighted H-1B selection, 90 FR 60864
        </a>{" "}
        (December 29, 2025, effective February 27, 2026);{" "}
        <a
          href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline"
        >
          DOL prevailing-wage final rule, 91 FR 82032
        </a>{" "}
        (December 11, 2026, effective February 9, 2027);{" "}
        <a
          href="https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline"
        >
          USCIS H-1B cap-season guidance
        </a>
        ;{" "}
        <a
          href="https://www.dol.gov/agencies/eta/foreign-labor/performance"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline"
        >
          DOL LCA disclosure data FY2024–FY2026 (FY2026 full year)
        </a>
        ; DOL OEWS wage data;{" "}
        <a
          href="https://www.uscis.gov/g-1055"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline"
        >
          USCIS fee schedule, Form G-1055
        </a>{" "}
        (edition 11/30/26).
      </p>
      <p className="text-sm text-slate-500">
        Last updated: December 26, 2026. We refresh this guide as USCIS announces FY2028
        dates and publishes FY2027 selected counts and selection rates by wage level.
      </p>

      <h2>Related guides</h2>
      <ul>
          <li><Link href="/blog/h1b-lottery">H-1B lottery guide</Link></li>
          <li><Link href="/blog/dol-prevailing-wage-rule-2026">DOL prevailing wage rule 2026 (effective February 9, 2027)</Link></li>
          <li><Link href="/blog/h1b-100k-fee-status">$100K H-1B fee status</Link></li>
      </ul>

      <p className="text-sm text-slate-500">
        <em>
          VisaTalentUSA is operated by HireSkys (
          <a href="https://www.hireskys.com">https://www.hireskys.com</a>).
          This guide is general information, not legal or tax advice, and
          has not been reviewed by an attorney. See our{" "}
          <Link href="/editorial-policy">editorial policy</Link> for how we
          source and update guides. Last checked December 26, 2026.
        </em>
      </p>
    </>
  );
}

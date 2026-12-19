import Link from "next/link";

export default function H1bWageLevelSalary2027Content() {
  return (
    <>
      <p className="lead">
        Your H-1B wage level is about to matter twice as much. Under the
        wage-weighted lottery, a Level I offer gets one entry and a Level
        IV offer gets four — DHS modeled selection chances of about{" "}
        <strong>15.29% at Level I versus 61.16% at Level IV</strong>. And
        if the Department of Labor&apos;s prevailing-wage final rule takes
        effect as scheduled on <strong>February 9, 2027</strong>, every
        level&apos;s salary floor jumps weeks before FY 2028 registration
        is expected: Level I from roughly the 17th to the 34th percentile
        of local pay, Level II from the 34th to about the 52nd, Level III
        from the 50th to about the 70th, and Level IV from the 67th to
        the 88th. The same salary that earns Level II today could earn
        only Level I in March 2027. This is a data study, not a rule
        explainer: we analyzed{" "}
        <strong>
          472,223 certified FY 2026 H-1B Labor Condition Applications with
          a reported wage level
        </strong>{" "}
        to show where real offers sit today, what salary each level
        actually pays by title and state, and how exposed the current
        distribution is if the February 9 floors arrive on schedule.
      </p>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <p className="font-semibold text-amber-900">
          Read this first — what is confirmed and what is not
        </p>
        <p className="mt-2 text-sm text-amber-900">
          The DOL final rule (RIN 1205-AC30,{" "}
          <a
            href="https://www.federalregister.gov/d/2026-25225"
            className="font-semibold underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            91 FR 82032
          </a>
          ) was published December 11, 2026 and is scheduled to take effect{" "}
          <strong>February 9, 2027</strong>, applying to prevailing wage
          requests and LCAs submitted on or after that date. It could
          still be paused by a court — the 2020 attempt to raise these
          same levels was struck down — so every &ldquo;after February
          9&rdquo; statement in this article is conditional. USCIS has{" "}
          <strong>not announced FY 2028 registration dates</strong> as of
          December 19, 2026; March 2027 is an expectation based on prior
          seasons, not an announcement, and USCIS has not separately
          confirmed how the new DOL levels will be described on the
          FY 2028 registration form. For the rule itself, see our{" "}
          <Link
            href="/blog/dol-prevailing-wage-rule-2026"
            className="font-semibold underline"
          >
            DOL prevailing wage rule guide
          </Link>
          ; this article covers the salary data underneath it.
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5">
        <p className="font-semibold text-slate-900">
          Key findings — FY 2026 H-1B wage levels in real filings
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>
            <strong>Most offers sit at the bottom two levels:</strong>{" "}
            58.9% of certified FY 2026 H-1B LCAs with a reported level
            were Level I (18.9%) or Level II (40.0%). Levels III and IV
            together were 41.1%.
          </li>
          <li>
            <strong>Median offered salary by level:</strong> Level I
            $86,154, Level II $112,500, Level III $135,465, Level IV
            $169,100 — a $82,946 gap between the Level I and Level IV
            medians.
          </li>
          <li>
            <strong>Software Developer is the most Level-II-heavy major
            title:</strong> 65.7% of its certified filings with a reported
            level were Level II, and only 4.6% reached Level IV.
          </li>
          <li>
            <strong>Level I share varies sharply by state:</strong> 25.5%
            of Massachusetts filings with a reported level were Level I,
            against 14.1% in Texas.
          </li>
          <li>
            <strong>The exposure:</strong> because new Level I (34th
            percentile) sits where Level II sits today, a large share of
            today&apos;s Level I and II offers would need higher salaries
            just to hold their current level if the rule takes effect —
            the exact share cannot be computed from LCA data alone, and
            this article explains why rather than inventing a number.
          </li>
        </ul>
      </div>

      <h2>What an H-1B wage level actually is</h2>
      <p>
        The wage level is the Department of Labor&apos;s classification of
        where a job&apos;s offered wage falls in the Occupational
        Employment and Wage Statistics (OEWS) wage distribution for that
        occupation and worksite area. Level I is entry-level, Level II
        qualified, Level III experienced, and Level IV fully competent.
        The level is not chosen freely: it follows the job&apos;s duties,
        experience requirements, and the offered wage against the OEWS
        percentiles for the Standard Occupational Classification (SOC)
        code and area. Today the four levels sit at roughly the 17th,
        34th, 50th, and 67th percentiles. If the February 9, 2027 rule
        takes effect as scheduled, they move to the 34th, about the
        52nd, about the 70th, and the 88th.
      </p>
      <p>
        Two different systems now read that one label. DOL uses it to set
        the minimum wage on the LCA. DHS uses it to weight the cap
        lottery: since the FY 2027 season, each registration is entered
        once at Level I, twice at Level II, three times at Level III,
        and four times at Level IV, based on the highest OEWS level the
        offered wage equals or exceeds for the occupation and area. DHS
        modeled the result at 15.29% selection probability for Level I,
        30.58% for Level II, 45.87% for Level III, and 61.16% for Level
        IV, against 29.59% for everyone under the old random draw. Those
        are <strong>modeled estimates from the DHS rule</strong>, built
        from past petitions — not results from a lottery that has run,
        and not a promise for FY 2028.
      </p>

      <h2>H-1B wage level distribution: where FY 2026 offers actually sit</h2>
      <p>
        Our dataset is the DOL LCA disclosure data for FY 2026: 539,670
        H-1B cases, of which 528,265 were Certified or
        Certified-Withdrawn. Of those,{" "}
        <strong>472,223 (89.4%) reported a wage level</strong>; every
        share and median in this section uses that set, and only that
        set. Filings without a reported level are excluded, not assumed
        to be Level I.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left">Wage level</th>
              <th className="text-left">Certified filings</th>
              <th className="text-left">Share</th>
              <th className="text-left">Median offered salary</th>
              <th className="text-left">Median prevailing wage</th>
              <th className="text-left">Modeled lottery chance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Level I</td>
              <td>89,233</td>
              <td>18.9%</td>
              <td>$86,154</td>
              <td>$73,174</td>
              <td>15.29% (1 entry)</td>
            </tr>
            <tr>
              <td>Level II</td>
              <td>189,089</td>
              <td>40.0%</td>
              <td>$112,500</td>
              <td>$101,837</td>
              <td>30.58% (2 entries)</td>
            </tr>
            <tr>
              <td>Level III</td>
              <td>95,433</td>
              <td>20.2%</td>
              <td>$135,465</td>
              <td>$125,008</td>
              <td>45.87% (3 entries)</td>
            </tr>
            <tr>
              <td>Level IV</td>
              <td>98,468</td>
              <td>20.9%</td>
              <td>$169,100</td>
              <td>$151,840</td>
              <td>61.16% (4 entries)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-600">
        Set: certified and certified-withdrawn FY 2026 H-1B LCAs with a
        reported wage level (472,223). Lottery chances are DHS modeled
        estimates, not observed FY 2028 odds.
      </p>

      <p>
        Three things stand out. First,{" "}
        <strong>Level II is the center of the market</strong> — two in
        five certified filings. Second, the salary steps between levels
        are large: the Level II median offer is $26,346 above Level I,
        and Level IV is $33,635 above Level III. Third, employers
        generally offer above the prevailing-wage floor for their level.
        Computed filing by filing — each offer divided by its own
        prevailing wage, then the median of those ratios — the typical
        cushion is about 12% at Level I, but only 2.4% at Level II,
        3.7% at Level III, and 6.9% at Level IV. That thin cushion at
        Level II is exactly what a percentile shift squeezes.
      </p>

      <div
        className="mt-4 overflow-x-auto"
        role="img"
        aria-label="Share of certified FY 2026 H-1B filings by wage level: Level I 18.9 percent, Level II 40.0 percent, Level III 20.2 percent, Level IV 20.9 percent"
      >
        <svg viewBox="0 0 720 190" className="min-w-[640px] w-full">
          <text x="0" y="18" fontSize="15" fontWeight="700">
            Share of certified FY 2026 H-1B filings by wage level
          </text>
          {[
            { label: "Level I", pct: 18.9, color: "#f59e0b" },
            { label: "Level II", pct: 40.0, color: "#2563eb" },
            { label: "Level III", pct: 20.2, color: "#059669" },
            { label: "Level IV", pct: 20.9, color: "#7c3aed" },
          ].map((row, i) => (
            <g key={row.label}>
              <text x="0" y={52 + i * 34} fontSize="13">
                {row.label}
              </text>
              <rect
                x="90"
                y={40 + i * 34}
                width={row.pct * 12}
                height="18"
                fill={row.color}
                rx="3"
              />
              <text x={98 + row.pct * 12} y={54 + i * 34} fontSize="13">
                {row.pct.toFixed(1)}%
              </text>
            </g>
          ))}
          <text x="0" y="184" fontSize="11" fill="#64748b">
            Certified + certified-withdrawn FY 2026 H-1B LCAs with reported
            level (472,223)
          </text>
        </svg>
      </div>

      <h2>Salary by wage level and job title</h2>
      <p>
        A national median hides the title effect. The table below uses
        the same certified-with-reported-level set, grouped by our
        normalized job-title groups. Read it as &ldquo;what employers
        actually offered at each level in FY 2026&rdquo; — not as the
        prevailing wage for your occupation and area, which only the DOL
        wage search for your SOC code and worksite can give you.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left">Job title group</th>
              <th className="text-left">Filings</th>
              <th className="text-left">Level I share</th>
              <th className="text-left">Level II share</th>
              <th className="text-left">Median, Level I</th>
              <th className="text-left">Median, Level II</th>
              <th className="text-left">Median, Level III</th>
              <th className="text-left">Median, Level IV</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Software Engineer</td>
              <td>40,979</td>
              <td>14.8%</td>
              <td>43.3%</td>
              <td>$120,994</td>
              <td>$126,901</td>
              <td>$152,880</td>
              <td>$196,352</td>
            </tr>
            <tr>
              <td>Software Developer</td>
              <td>18,725</td>
              <td>15.7%</td>
              <td>65.7%</td>
              <td>$91,000</td>
              <td>$112,923</td>
              <td>$134,971</td>
              <td>$157,248</td>
            </tr>
            <tr>
              <td>Data Engineer</td>
              <td>8,189</td>
              <td>14.0%</td>
              <td>49.0%</td>
              <td>$99,500</td>
              <td>$112,923</td>
              <td>$138,590</td>
              <td>$165,973</td>
            </tr>
            <tr>
              <td>Data Scientist</td>
              <td>6,412</td>
              <td>15.6%</td>
              <td>39.0%</td>
              <td>$103,512</td>
              <td>$116,000</td>
              <td>$145,000</td>
              <td>$175,000</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The Software Developer row is the warning case. With 65.7% of
        filings at Level II and a Level II median offer of $112,923, this
        title sits precisely on the boundary the February 9 rule moves:
        new Level I is set at the percentile where Level II sits today.
        If the rule takes effect as scheduled, an unchanged $112,923-type
        offer in the same occupation and area would be far more likely to
        classify at the new Level I — one lottery entry instead of two —
        unless the employer raises the wage. Software Engineer offers
        are spread higher (21.6% Level IV), so the same shift bites less
        at the top and more in the middle.
      </p>

      <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-5">
        <p className="font-semibold text-blue-900">
          Check your own H-1B wage level
        </p>
        <p className="mt-2 text-sm text-blue-900">
          Enter your title and salary in our{" "}
          <Link href="/tools/wage-level" className="font-semibold underline">
            H-1B wage level checker
          </Link>{" "}
          to estimate which level your offer meets today and the salary
          distance to the next level up — the step that roughly doubles
          modeled lottery entries. Honest note: the checker still uses
          the pre-February 9 percentile structure (17th/34th/50th/67th),
          so treat its output as a current-rules estimate until the
          February 9, 2027 rule question is settled, and confirm your
          floor in the{" "}
          <a
            href="https://flag.dol.gov/wage-data/wage-search"
            className="font-semibold underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            DOL FLAG wage search
          </a>{" "}
          for your exact SOC code and area.
        </p>
      </div>

      <h2>Wage level 1 H-1B offers by state</h2>
      <p>
        Geography moves the level mix as much as title does, because the
        percentiles are local. Among certified FY 2026 filings with a
        reported level, Massachusetts had the highest Level I share of
        the large states at 25.5%, followed by New York at 23.1% and
        Illinois at 22.0%. Texas was lowest at 14.1%, with 46.2% of its
        filings at Level II. California combined a high median offer
        ($164,564 across levels) with a 17.4% Level I share and the
        highest Level IV share of these states, 25.0%.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left">Worksite state</th>
              <th className="text-left">Filings</th>
              <th className="text-left">Median offered salary</th>
              <th className="text-left">Level I</th>
              <th className="text-left">Level II</th>
              <th className="text-left">Level III</th>
              <th className="text-left">Level IV</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>California</td>
              <td>79,676</td>
              <td>$164,564</td>
              <td>17.4%</td>
              <td>36.7%</td>
              <td>20.9%</td>
              <td>25.0%</td>
            </tr>
            <tr>
              <td>Texas</td>
              <td>74,703</td>
              <td>$115,000</td>
              <td>14.1%</td>
              <td>46.2%</td>
              <td>19.8%</td>
              <td>19.9%</td>
            </tr>
            <tr>
              <td>New York</td>
              <td>40,945</td>
              <td>$141,900</td>
              <td>23.1%</td>
              <td>35.8%</td>
              <td>19.0%</td>
              <td>22.0%</td>
            </tr>
            <tr>
              <td>Washington</td>
              <td>28,628</td>
              <td>$163,600</td>
              <td>17.6%</td>
              <td>42.6%</td>
              <td>19.7%</td>
              <td>20.1%</td>
            </tr>
            <tr>
              <td>New Jersey</td>
              <td>21,928</td>
              <td>$125,528</td>
              <td>17.0%</td>
              <td>44.1%</td>
              <td>21.5%</td>
              <td>17.4%</td>
            </tr>
            <tr>
              <td>Illinois</td>
              <td>20,252</td>
              <td>$108,100</td>
              <td>22.0%</td>
              <td>36.8%</td>
              <td>20.6%</td>
              <td>20.5%</td>
            </tr>
            <tr>
              <td>Massachusetts</td>
              <td>16,754</td>
              <td>$125,000</td>
              <td>25.5%</td>
              <td>35.4%</td>
              <td>19.4%</td>
              <td>19.7%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-600">
        Same set: certified + certified-withdrawn FY 2026 H-1B LCAs with a
        reported wage level, by worksite state.
      </p>

      <h2>What February 9, 2027 would change — and what we cannot compute</h2>
      <p>
        If the rule takes effect as scheduled, the percentile behind
        each level rises by 17 to 21 points. In plain terms: new Level I
        is priced where Level II is priced today, new Level II above
        today&apos;s Level III percentile, and new Level IV at the 88th
        percentile — a salary most current filings do not reach, since
        only 20.9% of FY 2026 certified filings with a reported level
        were Level IV under the easier 67th-percentile definition.
      </p>
      <div className="rounded-lg border border-red-200 bg-red-50 p-5">
        <p className="font-semibold text-red-900">
          The number nobody can honestly give you yet
        </p>
        <p className="mt-2 text-sm text-red-900">
          You will see claims that a precise percentage of current offers
          &ldquo;drop a level&rdquo; under the new floors. That share{" "}
          <strong>cannot be computed from LCA disclosure data alone</strong>
          : reclassifying an offer needs the full OEWS wage distribution
          for its SOC code and area at the new percentiles, which the LCA
          file does not contain. What the data does prove is exposure:
          58.9% of certified filings with a reported level sit at Levels
          I–II, the typical Level II offer sits only 2.4% above its own
          prevailing wage (the median filing-by-filing offer-to-prevailing-wage
          ratio), and the new Level I percentile equals
          today&apos;s Level II percentile. Any exact &ldquo;X% drop&rdquo;
          figure without OEWS microdata behind it is an estimate wearing
          a costume — treat it that way, including from us.
        </p>
      </div>
      <p>
        What employers and candidates can do now is narrower and real:
        check the offered wage against the DOL wage search for the exact
        SOC code and area, see which current level it meets, and ask what
        salary would meet the next level up. Our{" "}
        <Link href="/tools/wage-level" className="font-semibold underline">
          H-1B wage level checker
        </Link>{" "}
        estimates your level and the salary distance to the next one from
        FY 2026 title medians — note that it still uses today&apos;s
        percentile structure (17th/34th/50th/67th), so treat its output
        as a current-rules estimate until the February 9 question is
        settled. For the lottery mechanics themselves, see our{" "}
        <Link href="/blog/h1b-lottery-2028" className="font-semibold underline">
          FY 2028 lottery guide
        </Link>{" "}
        and the{" "}
        <Link href="/tools/lottery-odds" className="font-semibold underline">
          lottery odds tool
        </Link>
        .
      </p>

      <h2>How to use this before registration</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Find your real level, not your title&apos;s average.</strong>{" "}
          The level follows SOC code, area, duties, and offered wage. The
          medians above tell you where the market sits; the DOL wage
          search tells you your floor.
        </li>
        <li>
          <strong>Price the next level before March.</strong> On DHS
          modeled odds, Level I to II roughly doubles selection
          probability (15.29% to 30.58%) and II to III adds about 15
          points. Whether a raise is possible is an employer conversation
          to have in January, not registration week.
        </li>
        <li>
          <strong>Watch two dates, not one.</strong> February 9, 2027 for
          the DOL rule (and any court order pausing it), and the USCIS
          FY 2028 registration announcement, which had not been published
          as of December 19, 2026 and must come at least 30 days before
          registration opens.
        </li>
        <li>
          <strong>Do not file early to dodge the rule on a cap case.</strong>{" "}
          Cap petitions follow selection, so their LCAs will be filed
          after February 9 in the normal course. Filing-timing questions
          for extensions and transfers are different — see the{" "}
          <Link
            href="/blog/dol-prevailing-wage-rule-2026"
            className="font-semibold underline"
          >
            rule guide
          </Link>{" "}
          and take advice on your own case.
        </li>
      </ul>
      <p>
        This article is general information from public DOL disclosure
        data, not legal advice. Wage-level classification for a specific
        job is a legal determination your employer and attorney make
        against the OEWS data for that occupation and area.
      </p>


      <h2>Frequently asked questions</h2>
      <h3>What is an H-1B wage level?</h3>
      <p>
        It is the Department of Labor classification of where a
        job&apos;s offered wage falls in the OEWS wage distribution for
        that occupation and worksite area: Level I entry (about the 17th
        percentile today), Level II qualified (34th), Level III
        experienced (50th), and Level IV fully competent (67th). If the
        DOL final rule takes effect as scheduled on February 9, 2027,
        the levels move to the 34th, about the 52nd, about the 70th, and
        the 88th percentiles.
      </p>
      <h3>What salary is Level II for H-1B in 2027?</h3>
      <p>
        There is no single national number: the level depends on the SOC
        code, worksite area, duties, and offered wage. In certified FY
        2026 filings with a reported level, the median Level II offer
        was $112,500 overall, $126,901 for Software Engineer title-group
        filings and $112,923 for Software Developer. Those are market
        medians, not prevailing wages — check your occupation and area
        in the DOL wage search.
      </p>
      <h3>How does wage level affect H-1B lottery odds?</h3>
      <p>
        Under the DHS wage-weighted selection rule (90 FR 60864,
        effective February 27, 2026), each registration is entered once
        at Level I, twice at Level II, three times at Level III, and
        four times at Level IV. DHS modeled selection chances of 15.29%,
        30.58%, 45.87%, and 61.16% respectively, against 29.59% under
        the old random draw. These are modeled estimates, not observed
        FY 2028 odds.
      </p>
      <h3>What share of H-1B filings are wage level 1?</h3>
      <p>
        In FY 2026, 89,233 of 472,223 certified H-1B LCAs with a
        reported wage level were Level I — 18.9%. Level II was 40.0%,
        Level III 20.2%, and Level IV 20.9%. Filings without a reported
        level (10.6% of certified cases) are excluded from these shares.
      </p>
      <h3>Will my salary drop a wage level on February 9, 2027?</h3>
      <p>
        If the DOL rule takes effect as scheduled, the percentile behind
        each level rises 17–21 points, so an unchanged salary in the
        same occupation and area would generally classify lower than it
        does today — new Level I is priced at today&apos;s Level II
        percentile. The exact share of offers that would drop cannot be
        computed from LCA data alone, because reclassification needs the
        full OEWS distribution for each SOC code and area. A court could
        also pause the rule, as happened to the 2020 attempt.
      </p>
      <h3>When is FY 2028 H-1B registration?</h3>
      <p>
        USCIS had not announced FY 2028 registration dates as of December
        19, 2026. Registration is expected in March 2027 based on prior
        seasons, and USCIS must announce the period at least 30 days
        before it opens and keep it open at least 14 days. Any specific
        March date circulating online is an expectation, not an
        announcement.
      </p>
      <h3>Which job titles are most exposed to the wage-level shift?</h3>
      <p>
        Titles concentrated at Level II. Software Developer filings were
        65.7% Level II in certified FY 2026 LCAs with a reported level,
        with a Level II median offer of $112,923 and only 4.6% at Level
        IV. Data Engineer was 49.0% Level II. Software Engineer was more
        spread out, with 21.6% at Level IV.
      </p>
      <h3>Does the February 2027 rule change existing H-1B approvals?</h3>
      <p>
        No. The final rule applies prospectively to prevailing wage
        requests and LCAs submitted on or after February 9, 2027.
        Approved LCAs and petitions are not reopened. New filings after
        that date — including cap petitions after FY 2028 selection,
        extensions, amendments, and transfers — would use the new levels
        if the rule is in effect.
      </p>
      <h3>How can I check my own wage level?</h3>
      <p>
        Your level is stated on the LCA, and the DOL wage search shows
        prevailing wages by occupation and area. Our wage level checker
        estimates your level and the salary distance to the next level
        from FY 2026 title medians, using today&apos;s percentile
        structure — treat it as a current-rules estimate until the
        February 9, 2027 question is settled.
      </p>

      <h2>Sources and method</h2>
      <p>
        Filing counts, level shares, and medians are VisaTalentUSA
        analysis of DOL LCA disclosure data for FY 2026 (539,670 H-1B
        cases; 528,265 Certified or Certified-Withdrawn; 472,223 with a
        reported wage level). Shares use only filings with a reported
        level. Salaries are annualized offered wages as disclosed.
        Regulatory facts: DOL prevailing-wage final rule, RIN 1205-AC30,{" "}
        <a
          href="https://www.federalregister.gov/d/2026-25225"
          className="font-semibold underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          91 FR 82032
        </a>{" "}
        (FR Doc. 2026-25225), published December 11, 2026, effective
        February 9, 2027; DHS weighted-selection final rule,{" "}
        <a
          href="https://www.federalregister.gov/d/2025-23853"
          className="font-semibold underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          90 FR 60864
        </a>{" "}
        (December 29, 2025), effective February 27, 2026, including its
        modeled selection probabilities. Prevailing wages by occupation
        and area:{" "}
        <a
          href="https://flag.dol.gov/wage-data/wage-search"
          className="font-semibold underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          DOL FLAG wage search
        </a>
        . FY 2028 registration dates had
        not been announced by USCIS as of December 19, 2026. Explore the
        underlying employer and title data in our{" "}
        <Link href="/blog/h1b-salary-database" className="font-semibold underline">
          H-1B salary database guide
        </Link>
        .
      </p>
    </>
  );
}

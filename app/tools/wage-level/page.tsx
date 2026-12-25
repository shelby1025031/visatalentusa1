import type { Metadata } from "next";
import Link from "next/link";
import { getTitles } from "@/lib/data";
import WageLevelChecker from "./WageLevelChecker";

export const metadata: Metadata = {
  title: "H-1B Wage Level Checker",
  description:
    "Free H-1B wage level checker: enter your job title and salary to estimate your DOL wage level (I–IV) from FY2026 DOL LCA filing data by job title — under both the current percentiles and the higher 34th/52nd/70th/88th percentiles DOL set for filings from 9 February 2027. See what your level means for wage-weighted lottery odds.",
  keywords: [
    "h1b wage level",
    "h1b wage level checker",
    "h1b wage level calculator",
    "dol wage level h1b",
    "h1b prevailing wage level",
    "what is my h1b wage level",
  ],
  alternates: { canonical: "https://visatalentusa.com/tools/wage-level" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "VisaTalentUSA — H-1B Sponsor Database" }],
    title: "H-1B Wage Level Checker | VisaTalentUSA",
    description:
      "Estimate your H-1B wage level (I–IV) from real DOL filing data. See lottery implications, what-if salary scenarios, and official vs estimated levels.",
    url: "https://visatalentusa.com/tools/wage-level",
    type: "website",
    siteName: "VisaTalentUSA",
  },
  twitter: {
    card: "summary_large_image",
    title: "H-1B Wage Level Checker",
    description:
      "Estimate your DOL wage level from FY2026 H-1B filing data by job title. Free tool.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FAQS = [
  {
    q: "What is an H-1B wage level?",
    a: "The H-1B wage level (I, II, III, or IV) is the Department of Labor's classification of where a job's offered wage falls within the prevailing wage range for that occupation and worksite area. Level I is entry-level, Level IV is fully competent/expert. Under the wage-weighted H-1B lottery, higher wage levels receive more lottery entries — Level IV gets 4 entries versus 1 for Level I.",
  },
  {
    q: "How does DOL determine the official H-1B wage level?",
    a: "The official determination uses the DOL's Occupational Employment and Wage Statistics (OEWS) survey data for the specific occupation (SOC code) and metropolitan/statistical worksite area. Levels I–IV currently sit at roughly the 17th, 34th, 50th, and 67th percentiles of that local wage distribution. Under DOL's final rule published 11 December 2026, they move to the 34th, about the 52nd, about the 70th, and the 88th percentiles for prevailing-wage requests and LCAs filed on or after 9 February 2027 — if the rule takes effect as scheduled; litigation could delay or block it. Your employer or attorney looks the official figure up in the DOL wage library; it is not something you can self-certify.",
  },
  {
    q: "What changes on 9 February 2027?",
    a: "That is the effective date of DOL's prevailing-wage final rule (RIN 1205-AC30, FR Doc. 2026-25225). For prevailing-wage requests and LCAs filed on or after 9 February 2027, the wage levels move from roughly the 17th/34th/50th/67th percentiles of the local wage distribution to the 34th, about the 52nd, about the 70th, and the 88th — so the same salary can land one level lower than it does today. Filings made before that date keep the current percentiles. The rule could still be delayed or blocked by litigation, which is why this checker shows both regimes side by side instead of switching silently.",
  },
  {
    q: "Is this checker the official DOL wage level determination?",
    a: "No. This tool estimates your level by comparing your salary against actual H-1B LCA filing salaries for your job title nationwide — it cannot replicate the official SOC-code-plus-worksite-area calculation. Treat the result as an informed estimate for planning, and always rely on the official DOL prevailing wage data for any real filing.",
  },
  {
    q: "Why does my H-1B wage level matter for the lottery?",
    a: "Under the wage-weighted selection system, each registration is entered into the lottery a number of times based on its wage level: Level I gets 1 entry (~15% modeled odds), Level II gets 2 (~31%), Level III gets 3 (~46%), and Level IV gets 4 (~61%), per DHS modeled projections — estimates, not guarantees. Moving from Level II to Level III roughly adds 15 percentage points of selection probability.",
  },
  {
    q: "What salary do I need to reach the next wage level?",
    a: "Use the what-if slider above — drag it and watch the gauge. The tool shows exactly how much more per year would move your offer into the next band, based on real filing data for your title. Keep in mind the official thresholds differ by occupation and location.",
  },
  {
    q: "Can my employer just pick a higher wage level to get more lottery entries?",
    a: "No — the wage level must match the actual job requirements (duties, experience, education). Inflating the level to game the lottery is misclassification and can trigger DOL enforcement, back-wage liability, and petition problems. The level follows the job, not the other way around.",
  },
  {
    q: "Where does the salary data in this tool come from?",
    a: "The job-title medians and filing counts come from the U.S. Department of Labor's Labor Condition Application (LCA) disclosure data for FY2026 (title data is FY2026 only, not a multi-year pool). The level boundaries and the 25th/75th percentile figures are modeled from each title's median — boundaries as fixed fractions of the median, 25th/75th as 0.85x and 1.15x the median — not computed percentiles of the underlying filings. We label modeled figures as modeled wherever they appear.",
  },
  {
    q: "What's the difference between wage level and prevailing wage?",
    a: "Each wage level (I–IV) has its own prevailing wage for a given occupation and area, set at a percentile of the local OEWS wage distribution (currently roughly the 17th/34th/50th/67th). The employer must pay at least the prevailing wage for the level that matches the job, so that level's wage is the floor for the job — not a single floor with levels measured above it.",
  },
];

export default async function WageLevelPage() {
  const titles = await getTitles();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "H-1B Wage Level Checker",
        description:
          "Free interactive tool: enter your job title and salary to estimate your H-1B wage level (I–IV) from FY2026 DOL LCA filing data by job title, with a visual gauge, what-if slider, and wage-weighted lottery implications.",
        url: "https://visatalentusa.com/tools/wage-level",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: {
          "@type": "Organization",
          name: "VisaTalentUSA",
          url: "https://visatalentusa.com/",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://visatalentusa.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tools",
            item: "https://visatalentusa.com/tools/wage-level",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "H-1B Wage Level Checker",
            item: "https://visatalentusa.com/tools/wage-level",
          },
        ],
      },
      {
        "@type": "HowTo",
        name: "How to check your H-1B wage level",
        step: [
          {
            "@type": "HowToStep",
            name: "Enter your job title",
            text: "Type your job title — for example 'Software Engineer' or 'Data Analyst'. The tool matches it against job titles from FY2026 DOL LCA disclosure data.",
          },
          {
            "@type": "HowToStep",
            name: "Enter your offered salary",
            text: "Type your annual offered salary, or drag the what-if slider to explore scenarios. The gauge shows exactly where your salary falls across all four wage levels.",
          },
          {
            "@type": "HowToStep",
            name: "Read your estimated level and lottery impact",
            text: "See your estimated Level I–IV, what it means for experience expectations, how many lottery entries it earns under wage-weighted selection, and how much more salary would reach the next level.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-blue-700 underline underline-offset-2">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">H-1B Wage Level Checker</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
        H-1B Wage Level Checker
      </h1>
      <div className="mt-4 space-y-3 text-slate-600">
        <p className="text-lg">
          What is your <strong>H-1B wage level</strong> — I, II, III, or IV?
          Enter your job title and salary below to get an{" "}
          <strong>instant estimate</strong> from{" "}
          <strong>FY2026 DOL filing data for your job title</strong>, see
          exactly where you fall
          on the wage scale, and learn what your level means for the{" "}
          <strong>wage-weighted lottery</strong>.
        </p>
      </div>

      <div className="mt-8">
        <WageLevelChecker titles={titles} />
      </div>

      {/* ---- How to use ---- */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900">
          How to Use the H-1B Wage Level Checker
        </h2>
        <div className="mt-6 space-y-4">
          {[
            {
              n: 1,
              t: "Enter your job title",
              d: "Start typing — the checker suggests verified job titles drawn from official Department of Labor records. Pick the closest match to the role on your offer letter.",
            },
            {
              n: 2,
              t: "Enter your offered salary",
              d: "Type the annual base salary from your offer (before bonus). This is the number DOL compares against the prevailing wage — not total compensation.",
            },
            {
              n: 3,
              t: "Drag the what-if slider",
              d: "Curious what a raise would do? Drag the slider and watch the gauge move in real time. The tool tells you exactly how much more per year reaches the next wage level.",
            },
            {
              n: 4,
              t: "Read your level and lottery impact",
              d: "Your estimated Level I–IV appears with experience expectations, lottery entries (1×–4×), and modeled selection odds — under the current percentiles and, with one tap, under the higher percentiles DOL set for filings from 9 February 2027. Click through to the lottery odds calculator for the full picture.",
            },
          ].map((s) => (
            <div
              key={s.n}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <p className="font-semibold text-slate-900">
                <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">
                  {s.n}
                </span>
                {s.t}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Who should use ---- */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900">
          Who Should Use the H-1B Wage Level Checker
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            {
              t: "H-1B job seekers",
              d: "Know your likely wage level before you negotiate — a higher level means more lottery entries and a stronger petition.",
            },
            {
              t: "F-1 / OPT students",
              d: "Compare offers the smart way: two identical salaries can sit in different wage levels depending on the job title.",
            },
            {
              t: "HR & hiring managers",
              d: "Sanity-check offered salaries against real market data for the title before filing the LCA.",
            },
            {
              t: "Immigration attorneys",
              d: "A quick, data-backed reference when discussing wage-level strategy with clients — with the official-determination caveat built in.",
            },
          ].map((c) => (
            <div
              key={c.t}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <p className="font-bold text-slate-900">{c.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {c.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Understanding wage levels ---- */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900">
          Understanding H-1B Wage Levels (I–IV)
        </h2>
        <p className="mt-4 leading-relaxed text-slate-600">
          The Department of Labor divides every occupation&apos;s wage range
          into four levels. The level reflects the{" "}
          <strong>complexity of the job duties</strong> and the{" "}
          <strong>experience required</strong> — and since the wage-weighted
          selection rule, it also directly controls your{" "}
          <strong>lottery entries</strong>.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="border border-slate-200 px-4 py-2.5">
                  H-1B wage level
                </th>
                <th className="border border-slate-200 px-4 py-2.5">
                  Typical experience
                </th>
                <th className="border border-slate-200 px-4 py-2.5">
                  Percentile before 9 Feb 2027
                </th>
                <th className="border border-slate-200 px-4 py-2.5">
                  Percentile from 9 Feb 2027*
                </th>
                <th className="border border-slate-200 px-4 py-2.5">
                  Lottery entries
                </th>
                <th className="border border-slate-200 px-4 py-2.5">
                  Modeled odds
                </th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <td className="border border-slate-200 px-4 py-2.5 font-semibold">
                  Level I — Entry
                </td>
                <td className="border border-slate-200 px-4 py-2.5">
                  0–2 years, closely supervised
                </td>
                <td className="border border-slate-200 px-4 py-2.5">~17th</td>
                <td className="border border-slate-200 px-4 py-2.5">34th</td>
                <td className="border border-slate-200 px-4 py-2.5">1×</td>
                <td className="border border-slate-200 px-4 py-2.5">~15%</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-4 py-2.5 font-semibold">
                  Level II — Qualified
                </td>
                <td className="border border-slate-200 px-4 py-2.5">
                  2–4 years, moderate judgment
                </td>
                <td className="border border-slate-200 px-4 py-2.5">~34th</td>
                <td className="border border-slate-200 px-4 py-2.5">~52nd</td>
                <td className="border border-slate-200 px-4 py-2.5">2×</td>
                <td className="border border-slate-200 px-4 py-2.5">~31%</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-4 py-2.5 font-semibold">
                  Level III — Experienced
                </td>
                <td className="border border-slate-200 px-4 py-2.5">
                  4–6+ years, independent work
                </td>
                <td className="border border-slate-200 px-4 py-2.5">~50th</td>
                <td className="border border-slate-200 px-4 py-2.5">~70th</td>
                <td className="border border-slate-200 px-4 py-2.5">3×</td>
                <td className="border border-slate-200 px-4 py-2.5">~46%</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-4 py-2.5 font-semibold">
                  Level IV — Fully competent
                </td>
                <td className="border border-slate-200 px-4 py-2.5">
                  6+ years, expert-level
                </td>
                <td className="border border-slate-200 px-4 py-2.5">~67th</td>
                <td className="border border-slate-200 px-4 py-2.5">88th</td>
                <td className="border border-slate-200 px-4 py-2.5">4×</td>
                <td className="border border-slate-200 px-4 py-2.5">~61%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          *From 9 February 2027, if DOL&apos;s final rule takes effect as
          scheduled — it applies to prevailing-wage requests and LCAs filed
          on or after that date, and litigation could delay or block it.
          Odds are DHS modeled projections for wage-weighted selection, also
          used in our{" "}
          <Link
            href="/tools/lottery-odds"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-900"
          >
            lottery odds calculator
          </Link>
          .
        </p>

        <h3 className="mt-8 text-xl font-bold text-slate-900">
          How DOL Determines Your Official H-1B Wage Level
        </h3>
        <p className="mt-3 leading-relaxed text-slate-600">
          The official determination is precise and location-specific. DOL
          takes the Occupational Employment and Wage Statistics (OEWS) survey
          for your exact occupation code (SOC) in your worksite&apos;s
          metropolitan area, then maps the offered wage onto that local
          distribution — currently approximately the 17th, 34th, 50th, and
          67th percentiles, rising to the 34th, about the 52nd, about the
          70th, and the 88th for requests and LCAs filed on or after
          9 February 2027 if DOL&apos;s final rule takes effect as
          scheduled. Two identical salaries in San Jose and Omaha can land
          in completely different wage levels. That is why this checker is an{" "}
          <strong>estimate</strong>: it uses national filing data for your
          title, which is excellent for planning but cannot replace the
          official SOC-plus-area lookup your employer must perform.
        </p>

        <h3 className="mt-8 text-xl font-bold text-slate-900">
          Why Your H-1B Wage Level Matters More Than Ever
        </h3>
        <p className="mt-3 leading-relaxed text-slate-600">
          Before wage-weighted selection, the wage level mostly affected
          whether DOL would certify the LCA. Now it also controls your
          lottery chances directly: a Level IV registration is entered four
          times, a Level I only once. In practice, that means{" "}
          <strong>negotiating from Level II to Level III can matter more than
          most candidates realize</strong> — roughly 15 percentage points of
          modeled selection probability, according to DHS projections. Use the
          what-if slider above to see exactly what that jump costs for your
          title.
        </p>
      </section>

      {/* ---- FAQs ---- */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900">
          H-1B Wage Level FAQs
        </h2>
        <div className="mt-6 space-y-4">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <summary className="cursor-pointer font-semibold text-slate-900">
                {f.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ---- Related tools ---- */}
      <section className="mt-14 rounded-xl bg-slate-50 p-6">
        <h2 className="text-xl font-bold text-slate-900">Related tools</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <Link
              href="/tools/lottery-odds"
              className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
            >
              H-1B Lottery Odds Calculator
            </Link>
            <p className="mt-1 text-slate-600">
              Turn your wage level into selection odds with wage-weighted
              projections, with the master&apos;s second selection round explained.
            </p>
          </li>
          <li>
            <Link
              href="/tools/sponsor-match"
              className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
            >
              H-1B Sponsor Match Finder
            </Link>
            <p className="mt-1 text-slate-600">
              Find the companies filing the most H-1B visas for your job
              title — with real median salaries to benchmark your offer.
            </p>
          </li>
          <li>
            <Link
              href="/blog/h1b-wage-level-salary-2027"
              className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
            >
              H-1B Wage Level Salary 2027 — what each level actually pays
            </Link>
            <p className="mt-1 text-slate-600">
              Real FY2026 filing data: Level I median $86,154 vs Level IV
              $169,100, and what the 9 February 2027 percentile shift means
              for your salary and lottery odds.
            </p>
          </li>
        </ul>
      </section>

      <p className="mt-10 text-xs leading-relaxed text-slate-500">
        Methodology: each job title&apos;s median offered wage and filing
        count come from DOL LCA disclosure data for FY2026 (title data is
        FY2026 only). Wage-level boundaries are modeled as fixed fractions
        of that median, and the 25th/75th figures as 0.85× / 1.15× the
        median — modeled estimates, not computed percentiles. The
        from-9-February-2027 view shifts those boundaries by
        the percentile ratios in the FY2026 certified LCA prevailing-wage
        distribution. Percentiles: current ~17th/34th/50th/67th; DOL final
        rule (FR Doc. 2026-25225, published 11 December 2026) 34th/~52nd/
        ~70th/88th for filings on or after 9 February 2027, if it takes
        effect as scheduled. This is an informational estimate, not legal advice and
        not the official DOL prevailing-wage determination. VisaTalentUSA is an
        independent research project, not affiliated with DOL or USCIS.
      </p>
    </div>
  );
}

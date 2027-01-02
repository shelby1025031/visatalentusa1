export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  tags: string[];
  faqs?: { question: string; answer: string }[];
}

export const blogPosts: BlogPostMeta[] = [
  {
    slug: "h1b-lottery-2028",
    title: "H-1B Lottery 2028: Odds, Dates & Wage-Weighted Guide",
    excerpt:
      "Complete H-1B lottery 2028 guide: wage-weighted selection odds by level (15% to 61%), expected registration dates, fees, and proven strategies to maximize your chances — backed by 1,644,807 real DOL LCA records (FY2024–FY2026, FY2026 full year).",
    datePublished: "2026-10-10T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 18,
    tags: ["H-1B Lottery", "Guides", "H-1B Odds", "H-1B Guides"],
    faqs: [
      {
        question: "When is the H-1B lottery 2028 registration?",
        answer: "USCIS has not announced FY2028 dates yet. Based on the FY2027 pattern, expect registration in early March 2027, with selection notices by late March 2027. USCIS typically announces dates in January or February.",
      },
      {
        question: "What are my H-1B lottery 2028 chances at Level 2 wage?",
        answer: "DHS modeled roughly 31% selection for Level II wage registrations — about double the Level I rate — in its combined-pool model published with the December 2025 final rule (90 FR 60864). That is a model, not an FY2028 forecast; your actual odds depend on the overall wage mix of the registration pool.",
      },
      {
        question: "Is the H-1B still a lottery in 2028?",
        answer: "Yes, but a weighted lottery. Selection remains random within the entry pool — a Level I registration with 1 entry can absolutely be selected. Higher wage levels simply hold more entries (up to 4x), which shifts the probabilities without eliminating chance.",
      },
      {
        question: "Can two employers register me for the H-1B lottery 2028?",
        answer: "Yes — multiple legitimate employers may each register you. But the anti-gaming rule assigns the lowest wage level across all your registrations to every one of them, so a weak second registration can drag down a strong first one.",
      },
      {
        question: "Does a higher salary guarantee H-1B selection?",
        answer: "No. Even at Level IV, DHS projects ~61% selection — meaning nearly 4 in 10 Level IV registrations are still not selected. Higher wages dramatically improve odds; they guarantee nothing.",
      },
      {
        question: "How do I find my OEWS wage level?",
        answer: "Ask your employer or immigration attorney for your SOC (occupation) code and worksite area. Then check the Department of Labor's OEWS wage data for that occupation-area pair — your offered wage determines which of the four levels you clear.",
      },
      {
        question: "Will there be a second H-1B lottery round for FY2028?",
        answer: "Possibly, if the first selection doesn't fill the 85,000 cap. USCIS did not need a second round for FY2027. Watch for announcements in late spring 2027.",
      },
      {
        question: "What is the H-1B lottery 2028 registration fee?",
        answer: "$215 per beneficiary, paid by the employer at registration. This is separate from petition filing fees due only if selected: $460–$780 base, the Asylum Program Fee ($600, or $300 for a small employer with 25 or fewer full-time equivalent employees, or $0 for a nonprofit), the ACWIA training fee ($750/$1,500), and the $500 fraud prevention fee.",
      },
    ],
  },
  {
    slug: "h1b-lottery",
    title: "H-1B Lottery Guide: Process, Results & Odds",
    excerpt:
      "Complete H-1B lottery guide: how wage-weighted H-1B selection works (4-3-2-1 entries by wage level since FY2027), registration process, when results are announced, real selection odds, fees, and proven strategies — backed by 1,644,807 real DOL LCA records (FY2024–FY2026, FY2026 full year).",
    datePublished: "2026-10-11T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 15,
    tags: ["H-1B Lottery", "Guides", "H-1B Odds", "H-1B Guides"],
    faqs: [
      {
        question: "What is the H-1B lottery?",
        answer: "The H-1B lottery is USCIS's wage-weighted selection process for choosing which H-1B visa petitions to accept each fiscal year. Employers first submit electronic registrations ($215 each) in March; since FY2027 each registration receives 4, 3, 2, or 1 entries by wage level (Level IV to Level I) under the DHS final rule (90 FR 60864, effective 27 February 2026), and USCIS selects up to the 85,000 annual cap (65,000 regular cap first, then the 20,000 U.S. master's exemption from remaining master's registrations). Only selected employers file full petitions.",
      },
      {
        question: "When are H-1B lottery results announced?",
        answer: "USCIS typically notifies selected registrants by March 31 through the online registration system. If the initial selection doesn't fill the cap, additional selection rounds may occur in summer.",
      },
      {
        question: "What are the odds of winning the H-1B lottery?",
        answer: "Overall selection was ~35.3% of unique beneficiaries in FY2026 (118,660 selected from about 336,153 unique beneficiaries; 343,981 eligible registrations), before wage weighting. Since FY2027 your personal odds depend mainly on wage level: DHS modeled roughly 15% at Level I, 31% at Level II, 46% at Level III, and 61% at Level IV (combined-pool model, not a forecast). A U.S. master's degree also helps, because your registration is considered in both the regular-cap and advanced-degree rounds.",
      },
      {
        question: "How much does the H-1B lottery cost?",
        answer: "The registration fee is $215 per beneficiary, paid by the employer. If selected, petition filing costs $460–$780 plus $750–$1,500 training fee, $500 fraud fee, and the Asylum Program Fee ($600, $300 for small employers, $0 for nonprofits). Employer-side petition costs cannot be shifted to the worker in a way that cuts pay below the required wage; premium processing ($2,965) is the exception — the worker may pay it only when faster processing is principally for the worker's own benefit.",
      },
      {
        question: "Can I enter the H-1B lottery without an employer?",
        answer: "No. Only U.S. employers can submit H-1B registrations — there is no self-petitioning. However, cap-exempt employers (universities, research nonprofits) can sponsor H-1B workers year-round without the lottery.",
      },
      {
        question: "How can I improve my H-1B lottery chances?",
        answer: "Negotiate a higher wage level (crossing Level I to Level II doubles your entries; Level IV holds 4), earn a U.S. master's degree (considered in both selection rounds), target cap-exempt employers, get multiple legitimate employer registrations, and choose sponsors with strong LCA certification and petition records.",
      },
    ],
  },
  {
    slug: "h1b-visa-stamping",
    title: "H-1B Visa Stamping 2026: Process, Documents & Interview Guide",
    excerpt:
      "Complete H-1B visa stamping guide for 2026: the step-by-step process, full document checklist, interview questions, 221(g) recovery playbook, and timeline planner. Dropbox (interview waiver) is closed for H-1B and H-4 — an in-person interview is generally required, including for renewals. Updated December 26, 2026: petition-based waits in India run 1–7 months by post (December 18, 2026 edition), first-time H/L interviews are principally centralized in Hyderabad, and the $250 Visa Integrity Fee is budgeted with collection unverified.",
    datePublished: "2026-10-13T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 20,
    tags: ["H-1B Visa", "Guides", "Visa Stamping", "H-1B Stamping", "H-1B Guides"],
    faqs: [
      {
        question: "How long does H-1B visa stamping take in India?",
        answer: "Separate the two clocks. Pre-travel, petition-based next-available waits run 1–7 months across India's five posts (State Department, December 18, 2026 edition). In-country, from VAC biometrics to passport return, plan for 2–4 weeks in normal season and 4–6 weeks in December–January. A 221(g) can add 1–8+ weeks.",
      },
      {
        question: "How do I find H-1B visa stamping slots in India?",
        answer: "Start from the Embassy visas page and the official portal (ustraveldocs.com/in, with account support via usvisascheduling.com). First-time H/L interviews are principally centralized in Hyderabad; renewals can generally use any of the five posts. Petition-based next-available waits run 1–7 months by post (December 18, 2026 edition), so book as early as your travel plans allow — that pre-travel booking wait is separate from the 2–4 week in-country VAC-to-passport-return duration. There is no Dropbox alternative for H-1B or H-4 — the in-person interview slot is the appointment to secure. See our H-1B visa slots in India guide for current wait times by post.",
      },
      {
        question: "Can I get H-1B stamping without an interview in 2026?",
        answer: "Generally no. Dropbox (the interview waiver) is closed for H-1B and H-4. Under the State Department Interview Waiver Update of September 18, 2025, effective October 1, 2025, all nonimmigrant visa applicants — including those under 14 and over 79 — generally require an in-person interview, except diplomatic/official categories (A-1, A-2, C-3 with limits, G-1 to G-4, NATO-1 to NATO-6, TECRO E-1), B-1/B-2 and Border Crossing Card/Foil renewals within 12 months, and H-2A renewals within 12 months, under stated conditions. H-1B and H-4 renewals are not excepted.",
      },
      {
        question: "What does a 221(g) mean for H-1B stamping?",
        answer: "A 221(g) is a temporary refusal pending further review — not a denial. Submit exactly what the officer's slip requests, notify your employer and attorney immediately, and track your case on CEAC. Document-based 221(g)s often resolve in 1–3 weeks; security reviews can take 60+ days.",
      },
      {
        question: "Is it safe to travel to India for H-1B stamping now?",
        answer: "Stamping remains routine for straightforward cases, but 2026 brings tighter screening: expanded social-media vetting, a closed interview waiver for H-1B and H-4 (in-person interview generally required), and a 1-reschedule limit. It is risky if you have prior refusals, a recent employer change with thin documentation, or a non-refundable return flight days after your interview.",
      },
      {
        question: "How much does H-1B visa stamping cost?",
        answer: "The MRV application fee is $205 (non-refundable). A reciprocity issuance fee may apply depending on nationality. VAC/courier charges run about $20–30. Your employer pays H-1B petition costs by law — stamping fees are typically yours.",
      },
      {
        question: "Can I do H-1B stamping in Canada or Mexico?",
        answer: "Third-country applications are discouraged but not prohibited; Canada/Mexico posts accept limited TCN applicants. Only consider this for straightforward renewal cases — if you hit a 221(g) abroad, you will be stuck outside both the U.S. and India while it resolves.",
      },
      {
        question: "Do I need H-1B stamping if I never leave the U.S.?",
        answer: "No. The visa stamp is only for re-entry. If you remain in the U.S. in valid H-1B status, your I-797 approval is sufficient. You need stamping only when you travel abroad and need to come back.",
      },
    ],
  },
  {
    slug: "h1b-extension-process-2026-changes",
    title: "H-1B Extension Deference Ending: What Changes (Oct 2026)",
    excerpt:
      "DHS has proposed ending deference to prior H-1B approvals on extensions; as of December 26, 2026 it remains a proposal. What changes in the extension process, the EAD auto-extension final rule, the December 2026 filing updates, and which employers face the most re-scrutiny — backed by full-year FY2026 DOL data.",
    datePublished: "2026-10-14T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 14,
    tags: ["H-1B Extension", "Policy News", "H-1B Guides"],
    faqs: [
      {
        question: "Has USCIS already ended deference on H-1B extensions?",
        answer: "No. As of December 26, 2026, DHS has only proposed removing the deference regulation (docket USCIS-2026-0529); no final rule has been published. The current policy remains in effect until a final rule is published.",
      },
      {
        question: "How does the H-1B extension process work right now?",
        answer: "Your employer files Form I-129 before your status expires (up to 6 months early). Under current deference policy, if nothing material changed, the officer gives weight to your prior approval — processing is typically faster with fewer RFEs than initial petitions.",
      },
      {
        question: "What is an RFE and why does it matter for H-1B extensions?",
        answer: "A Request for Evidence asks for more documentation before USCIS decides. DHS projects ~6,044 extra RFEs per year if deference ends, and RFE cases average 76 days vs 12 days without one.",
      },
      {
        question: "When is the comment deadline for the proposed deference rule?",
        answer: "November 13, 2026 — 30 days from the October 14 Federal Register publication (docket USCIS-2026-0529).",
      },
      {
        question: "What happened to H-4 EAD automatic renewals?",
        answer: "Automatic extensions ended for renewal applications filed on or after October 30, 2025, across previously eligible categories including H-4 (c)(26); a final rule adopted that change without change on October 14, 2026. H-4 spouses must hold a valid, unexpired EAD to work. DHS estimates 20,000–33,000 EADs across categories could lapse in an 18-month window.",
      },
      {
        question: "Which employers will feel the H-1B extension change most?",
        answer: "Employers with the largest H-1B workforces — Amazon (25,214 FY2026 H-1B LCA filings, full year), Google, Cognizant, Apple, and EY lead by filing volume. IT services firms faced the heaviest scrutiny during the last no-deference period (2017–2021).",
      },
      {
        question: "Should I file my H-1B extension earlier than planned?",
        answer: "Filing up to 6 months before expiry is already allowed and prudent — it builds buffer against any slowdown. But don't file a rushed, weaker petition just to beat a rule that isn't final yet. Talk to your immigration attorney.",
      },
      {
        question: "Does the proposal affect my already-filed H-1B extension?",
        answer: "No. Even if finalized, the rule would apply prospectively from its effective date. Extensions filed under the current rule are governed by the current rule.",
      },
    ],
  },
  {
    slug: "perm-processing-time",
    title: "PERM Processing Time 2026: DOL Timeline Guide",
    excerpt:
      "How long does PERM take now? DOL averages 300 days for analyst review (Nov 30, 2026), PWD at August 2026 OEWS filings. Stage-by-stage PERM timeline with current DOL data, audit and reconsideration queues, the Feb 9, 2027 wage rule, and AC21 planning.",
    datePublished: "2026-10-15T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 16,
    tags: ["PERM", "Green Card", "Guides"],
    faqs: [
      {
        question: "How long is PERM approval taking now?",
        answer: "As of DOL's November 30, 2026 data, analyst review averages 300 calendar days (about 10 months) for determinations issued in the last 30 days. Adding PWD (about 3–5 months) and recruitment (2–3 months), plan for roughly 15–18 months end-to-end without an audit.",
      },
      {
        question: "Who can skip PERM entirely?",
        answer: "EB-1 categories (extraordinary ability, outstanding professors and researchers, multinational executives and managers) do not require a labor certification, and EB-2 National Interest Waiver (NIW) cases can self-petition without PERM or an employer sponsor. PERM is the standard path for EB-2 and EB-3 employer-sponsored cases outside those routes.",
      },
      {
        question: "Is PERM approval getting faster?",
        answer: "Yes. DOL's rolling averages fell from 360 days (last 180 days) to 315 (last 90) to 300 (last 30) as of November 30, 2026, down from a 336-day monthly average in August 2026. The bottleneck has shifted to the prevailing-wage queue.",
      },
      {
        question: "Is there premium processing for PERM?",
        answer: "No. Unlike USCIS petitions such as the H-1B, DOL offers no premium or expedited processing for PERM labor certifications at any price. Cases are worked broadly in filing order within each separate queue — analyst review, audit, supervised recruitment, and reconsideration move at different speeds.",
      },
      {
        question: "What happens if my PERM is audited?",
        answer: "The employer receives an audit letter (usually with a 30-day response deadline) and the case moves to DOL's separate audit review queue. DOL does not publish an audit average — audited cases are excluded from the 300-day figure — so plan on several additional months.",
      },
      {
        question: "How will I know if my PERM is approved?",
        answer: "DOL issues the certified Form ETA-9089 to the employer or attorney. You can track progress via the DOL FLAG case status search using your G- case number.",
      },
      {
        question: "What is next after PERM approval?",
        answer: "The employer files Form I-140 with USCIS, attaching the certified ETA-9089 — which must be filed within 180 days of certification. After I-140 approval, the applicant waits for their priority date to become current in the Visa Bulletin, then files Form I-485 or completes consular processing.",
      },
    ],
  },
  {
    slug: "i140-processing-time",
    title: "I-140 Processing Time 2026: USCIS Timeline Guide",
    excerpt:
      "How long does I-140 take in 2026? USCIS median is 3.6 months in FY 2026 (fastest since 2021), updated December 26, 2026. Complete I-140 processing time guide by EB category, premium processing costs and timelines, historical trends, and what to do while you wait.",
    datePublished: "2026-10-17T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 12,
    tags: ["I-140", "Green Card", "Guides"],
    faqs: [
      {
        question: "How long is I-140 processing taking in 2026?",
        answer: "USCIS decided half of all regular I-140 petitions in 3.6 months in FY 2026 (full year, through September 30) — the fastest median since 2021, down from 7.9 months in FY 2025. Individual timelines vary by EB category and service center, ranging from 4.5 to 22.5 months.",
      },
      {
        question: "How much is premium processing for I-140?",
        answer: "Premium processing for Form I-140 costs $2,965 as of 2026 (Form I-907). It guarantees USCIS action within 15 business days for most categories, or 45 business days for EB-1C and EB-2 NIW. It does not increase approval odds.",
      },
      {
        question: "Which EB category has the fastest I-140 processing?",
        answer: "EB-1A and EB-1B tend toward the shorter end of the 4.5–22.5 month range at well-performing service centers, since officers evaluate credentials against defined regulatory criteria. EB-2 NIW is more variable (up to 20 months) due to the subjective three-prong Dhanasar assessment.",
      },
      {
        question: "Does premium processing increase I-140 approval chances?",
        answer: "No. USCIS applies identical legal standards with or without premium processing. It only accelerates the decision timeline. A weak petition gets denied faster, not approved.",
      },
      {
        question: "What is the I-140 processing time for EB-2 NIW?",
        answer: "EB-2 National Interest Waiver petitions take up to 20 months under standard processing at some service centers. Premium processing is available with a 45 business-day guarantee.",
      },
      {
        question: "What comes before I-140?",
        answer: "For EB-2 and EB-3 cases, PERM labor certification comes first — plan on roughly 15–18 months end to end including prevailing wage determination, recruitment, and DOL analyst review (300 days over the last 30 days reported as of November 30, 2026). See our PERM processing time guide for current DOL timelines.",
      },
      {
        question: "What happens after I-140 approval?",
        answer: "Your priority date is the PERM or I-140 filing date; approval secures its retention (with a 180-day withdrawal rule). You then wait for it to become current in the monthly Visa Bulletin, then file Form I-485 (if in the U.S.) or complete consular processing abroad. For India/China EB-2/EB-3, the Visa Bulletin wait — not I-140 processing — is the real bottleneck.",
      },
    ],
  },
  {
    slug: "uscis-filing-deadline-rule-2026",
    title: "USCIS Filing Deadline Rule Changes Oct 23, 2026",
    excerpt:
      "USCIS Policy Alert PA-2026-15 took effect October 23, 2026: the weekend next-business-day cushion survives for day-counted paper deadlines (RFE/NOID responses, I-290B appeals) but ends for date-based cutoffs — H-1B extensions due by an I-94 expiry and filings due before a 21st birthday. Full guide with worked examples.",
    datePublished: "2026-10-22T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 13,
    tags: ["Policy News", "USCIS", "Guides"],
    faqs: [
      {
        question: "What is USCIS Policy Alert PA-2026-15?",
        answer: "PA-2026-15, issued September 23, 2026, updates the USCIS Policy Manual (Volume 1, Part B, Chapter 6, Section E) to clarify how the regulatory definition of 'day' in 8 CFR 1.2 applies to filing deadlines. It takes effect October 23, 2026, for paper filings USCIS receives on or after that date.",
      },
      {
        question: "What actually changed on October 23, 2026?",
        answer: "The next-business-day extension no longer applies to deadlines tied to a substantive eligibility date — such as filing before a 21st birthday or filing an H-1B extension of stay before an I-94 expiry date. It still applies to deadlines stated in days (RFE/NOID responses, I-290B appeal and motion periods) for paper filings.",
      },
      {
        question: "My H-1B I-94 expires on a Saturday. When must my extension be filed?",
        answer: "USCIS must receive the extension before your current stay expires — for a paper filing, in practice by Friday, the last business day before the Saturday expiry. A package received on Monday is late under PA-2026-15, and USCIS generally will not approve an extension of stay filed after the prior status expired, apart from a narrow extraordinary-circumstances exception.",
      },
      {
        question: "Do RFE and NOID deadlines still extend past weekends?",
        answer: "Yes — for paper responses. If the last day of the response period stated in your notice falls on a Saturday, Sunday, or federal holiday, a paper response received by the end of the next business day is timely. NOID responses are capped at a maximum of 30 days by regulation, and the exact period printed in your notice always controls.",
      },
      {
        question: "Does the rule apply to online filings?",
        answer: "No. USCIS treats an electronic filing as received at the moment it is submitted, so online filings never receive a weekend or holiday extension — under the old guidance or the new one.",
      },
      {
        question: "Does PA-2026-15 apply to filings USCIS received before October 23, 2026?",
        answer: "No. It applies to paper filings received on or after October 23, 2026. Filings received earlier are governed by the prior 2023 guidance, which did extend the weekend rule to birthday- and period-based deadlines.",
      },
      {
        question: "What if a filing is due before my child turns 21 and the birthday is on a weekend?",
        answer: "The filing must be received before the birthday — by the preceding business day at the latest. Eligibility cutoffs do not move for weekends or holidays under the new guidance. This is the reverse of the 2023–2026 rule, so double-check any older advice you received.",
      },
      {
        question: "Is PA-2026-15 a new law or regulation?",
        answer: "No. It is agency guidance interpreting the existing regulation at 8 CFR 1.2. It reverses USCIS's March 2023 guidance and returns to the pre-2023 reading of the definition of 'day,' citing the Supreme Court's 2025 decision in Monsalvo Velasquez v. Bondi.",
      },
    ],
  },
  {
    slug: "november-2026-visa-bulletin",
    title: "November 2026 Visa Bulletin: India EB-2 Stuck at 2013, Rest of World Reaches 2025",
    excerpt:
      "November 2026 Visa Bulletin explained step by step: India EB-2 frozen at November 1, 2013 for a second month while the rest of the world advanced to April 1, 2025; India EB-3 moved to January 22, 2014; USCIS will use the Dates for Filing chart; plus the premium processing proposed rule published December 15, 2026.",
    datePublished: "2026-10-24T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 12,
    tags: ["Visa Bulletin", "Green Card", "EB-2", "Priority Dates"],
    faqs: [
      {
        question: "What is India EB-2's final action date in the November 2026 Visa Bulletin?",
        answer: "November 1, 2013 — unchanged from October 2026, the second straight month with no movement. Only EB-2 India applicants with a priority date earlier than November 1, 2013 can have their green card approved.",
      },
      {
        question: "When will the EB-2 India date move forward?",
        answer: "No official source publishes a schedule. The date moves only as old cases clear the queue within India's 7% per-country cap. India EB-2 then advanced in the January 2027 bulletin to March 1, 2014; check the latest bulletin for the current date — any site claiming a specific future date is guessing.",
      },
      {
        question: "What is the difference between Final Action Dates and Dates for Filing?",
        answer: "Final Action Dates control when a green card can actually be approved and a visa number assigned. Dates for Filing control when you may submit your I-485 adjustment-of-status application early — but only in months when USCIS says that chart may be used. In November 2026, USCIS directed employment-based applicants to use the Dates for Filing chart.",
      },
      {
        question: "Which chart do I use to file my I-485 in November 2026?",
        answer: "The Dates for Filing chart. For example, an EB-2 India applicant with a priority date before January 15, 2015 can file their I-485 in November — even though approval still requires the Final Action Date (November 1, 2013) to pass their priority date.",
      },
      {
        question: "My EB-2 India priority date is December 2014. What can I do in November 2026?",
        answer: "You can file your I-485, because December 2014 is earlier than the Dates for Filing cutoff of January 15, 2015. Filing can unlock an Employment Authorization Document (EAD) and advance parole while you wait. Your green card cannot be approved until the Final Action Date passes December 2014.",
      },
      {
        question: "Does the Visa Bulletin affect the H-1B lottery?",
        answer: "No. The Visa Bulletin governs immigrant visas (green cards). The H-1B lottery is a separate USCIS process for temporary work status. The bulletin matters once you are in the green card queue, not for lottery selection.",
      },
      {
        question: "Will the premium processing rule change deadlines now?",
        answer: "No. The proposed rule 'Amending the Premium Processing Timeframe' (RIN 1615-AD25) was published December 15, 2026 as a proposal only, with a 60-day comment period running through February 16, 2027. Current 15/30/45-business-day clocks stand until a final rule takes effect.",
      },
      {
        question: "When will the December 2026 Visa Bulletin come out?",
        answer: "Visa Bulletins are typically released in the second week of the month for the following month, so expect the December 2026 bulletin in mid-November 2026. We will update this guide and the Priority Date Tracker when it lands.",
      },
    ],
  },
  {
    slug: "h1b-100k-fee-status",
    title: "H-1B 100K Fee Status: Is the $100,000 Fee Active Now?",
    excerpt:
      "Live status of the $100,000 H-1B fee: blocked by two federal courts and not being collected as of December 26, 2026 — full timeline from Proclamation 10973 through the December 2026 appeal briefing, plus the separate $103,265 DHS proposal explained.",
    datePublished: "2026-10-25T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 14,
    tags: ["H-1B Fee", "H-1B News", "Court Rulings", "Policy News", "H-1B"],
    faqs: [
      {
        question: "Is the $100,000 H-1B fee active now?",
        answer: "No. As of December 26, 2026, two federal court orders block its enforcement — the June 8, 2026 Massachusetts vacatur and the September 30, 2026 California injunction — and USCIS is not collecting the payment. The government's October 9, 2026 appeal to the Ninth Circuit does not change that, because an appeal alone does not lift an injunction.",
      },
      {
        question: "Who would have to pay the $100,000 fee if it came back?",
        answer: "Under the USCIS guidance of October 20, 2025: employers filing new H-1B petitions for beneficiaries outside the United States without a valid H-1B visa; petitions requesting consular, port-of-entry, or pre-flight notification; and change-of-status, amendment, or extension petitions where USCIS denies the requested benefit and approves the case for consular processing instead.",
      },
      {
        question: "Does the fee apply to renewals, extensions, or F-1 to H-1B change of status?",
        answer: "No — not under the USCIS guidance. Approved change of status, amendment, extension, or change of employer for someone inside the United States was outside the fee's scope, and that includes the usual F-1 (OPT) to H-1B change of status. The fee only attached if the requested benefit was denied and the case went to consular processing.",
      },
      {
        question: "What is the $103,265 H-1B fee? Is it the same thing?",
        answer: "No. It is a separate DHS proposal published in the Federal Register on August 25, 2026 (Docket USCIS-2026-0298) that would charge $103,265 on every cap-subject H-1B petition, on top of existing fees. It is not in effect, its comment period closed September 24, 2026, and no final rule has been issued. It also explicitly excludes cap-exempt employers, which the proclamation payment never did.",
      },
      {
        question: "Can the $100,000 fee come back?",
        answer: "Yes, but only if both blocking orders cease to apply. Collection can resume only when the Massachusetts vacatur and the California injunction have both been lifted or reversed — lifting one alone leaves the other blocking collection. USCIS has said DHS still intends to collect the payment if the orders are lifted. That is why this page says BLOCKED rather than cancelled, and why employers should keep it as a contingent cost.",
      },
      {
        question: "Did the September 2026 extension bring the fee back?",
        answer: "No. Proclamation 11069 (September 18, 2026) extended the restriction on paper through September 21, 2027, but the September 30, 2026 California order expressly covers implementation under both the original proclamation and the extension. The extension changed the paper expiry date, not the enforcement reality.",
      },
      {
        question: "How many employers actually paid the $100,000?",
        answer: "Over 700 petitions, according to Proclamation 11069 itself, which states the payment had been made for over 700 petitions since the original proclamation took effect on September 21, 2025.",
      },
      {
        question: "What should employers do right now?",
        answer: "Do not pay the $100,000 today, but do not treat it as gone either: keep it as a contingent cost, confirm any covered filing with immigration counsel, watch the appeals (collection needs both blocking orders gone, not just one), and keep the separate $103,265 proposal in its own budget line.",
      },
    ],
  },
  {
    slug: "h4-ead-guide",
    title: "H-4 EAD Guide 2026: Who Qualifies, How to Apply, Fee & Renewal Rules",
    excerpt:
      "Complete H-4 EAD guide for H-1B spouses, checked December 26, 2026: the two eligibility paths (approved I-140 or AC21 extension), step-by-step Form I-765 application, the $520 paper fee, labeled processing-time snapshot, denial risk for incomplete evidence under Policy Alert PA-2026-05, and renewal now that automatic extensions are gone — sourced to USCIS.",
    datePublished: "2026-10-27T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 16,
    tags: ["H-4 EAD", "H-1B Spouses", "Guides", "H-4 Visa", "H-1B Guides"],
    faqs: [
      {
        question: "What is an H-4 EAD?",
        answer: "A work permit (Form I-766 card) for certain H-4 spouses of H-1B workers. H-4 status alone does not authorize work, and H-4 children are never eligible. It allows unrestricted work — any employer, multiple jobs, or self-employment.",
      },
      {
        question: "Who qualifies for an H-4 EAD?",
        answer: "H-4 spouses whose H-1B spouse is the principal beneficiary of an approved Form I-140, or has been granted H-1B status beyond six years under AC21 sections 106(a) and (b). A pending I-140 alone does not qualify, and priority-date currency does not matter for the approved-I-140 path.",
      },
      {
        question: "How much does the H-4 EAD cost?",
        answer: "$520 for a paper Form I-765 filing. As of December 26, 2026 (Form G-1055, Edition 11/30/26), category (c)(26) is not accepted online, so the $470 online price does not apply to H-4 EAD. The $410 figure still seen online is the pre-April-2024 fee — confirm the current fee on the USCIS G-1055 fee schedule before filing.",
      },
      {
        question: "How long does H-4 EAD processing take?",
        answer: "It varies sharply by filing type. The USCIS processing-times snapshot read in October 2026 for Form I-765 category (c)(26) at Service Center Operations (SCOPS) — the time within which 80% of cases were completed — was about 6.5 months when filed with a Form I-539 H-4 extension and about 17.5 months for a standalone I-765. Check egov.uscis.gov/processing-times for the current figure.",
      },
      {
        question: "Can I keep working while my H-4 EAD renewal is pending?",
        answer: "Not for renewals filed on or after October 30, 2025. A DHS final rule (October 14, 2026, 91 FR 65306; RIN 1615-AD05) permanently ended the automatic extension for those renewals — work authorization ends the day after the card expires and resumes only when the new card is approved. Renewals filed before October 30, 2025 keep up to 540 days.",
      },
      {
        question: "Is premium processing available for the H-4 EAD?",
        answer: "No. USCIS does not offer premium processing for Form I-765 in category (c)(26), and premium processing on the H-1B petition does not cover the H-4 extension or the EAD.",
      },
      {
        question: "Can H-4 children get an EAD?",
        answer: "No. Only H-4 spouses are eligible under category (c)(26); H-4 children can never receive work authorization through this category.",
      },
      {
        question: "Is the H-4 EAD program ending?",
        answer: "No. The rule at 8 CFR 274a.12(c)(26) remains in effect, and the Supreme Court declined review of the challenge to it on October 14, 2025. What ended is the automatic renewal extension, not the program. A separate proposal to eliminate the 60-day grace period is pending and does not rescind the H-4 EAD.",
      },
    ],
  },
  {
    slug: "h1b-salary-database",
    title: "H-1B Salary Database Guide 2026: How to Search, Read & Compare Real LCA Salaries",
    excerpt:
      "How to read any H-1B salary database properly: what an LCA wage really is, what wage levels I–IV mean, step-by-step searches by company, job title and state, and how to compare two offers — all from real DOL LCA records, with worked examples from Amazon and Software Engineer.",
    datePublished: "2026-10-28T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 14,
    tags: ["H-1B Salary Database", "H-1B Salaries", "Guides", "H-1B Guides"],
    faqs: [
      {
        question: "Is the salary data in H-1B databases real?",
        answer: "Yes, when the database cites the Department of Labor. Every figure in this guide comes from DOL Labor Condition Application disclosure data — 1,644,807 H-1B records across FY2024–FY2026 (FY2026 full year). If a salary site cannot name its source, treat its numbers as marketing, not data.",
      },
      {
        question: "What is the difference between LCA wage and actual salary?",
        answer: "The LCA wage is the offered wage attested on the Labor Condition Application at filing time — at least the prevailing wage and at least the actual wage paid to similarly employed workers. Actual salary can be higher because bonuses, equity, raises after filing, and role changes are not in the LCA record. Use the database median as a market benchmark, not a prediction of your payslip.",
      },
      {
        question: "What do wage levels I–IV mean?",
        answer: "Prevailing-wage levels set by the job's requirements: Level I is entry-level work, Level II is qualified work, Level III is experienced work, and Level IV is fully competent, expert-level work. Higher levels carry higher prevailing wages and, under the wage-weighted lottery rule, more selection entries. Compare salaries within the same level when you can.",
      },
      {
        question: "How do I find salaries for my job title?",
        answer: "Use the Sponsor Match Finder: type your title and read the snapshot — total full-year FY2026 filings, median offered salary, and LCA certification rate — plus the ranked list of top sponsoring employers for that exact title. For Software Engineer, that snapshot is 50,632 filings and a $151,000 median.",
      },
      {
        question: "How do I find salaries at a specific company?",
        answer: "Open the company's sponsor profile from the list of 1,680 grouped H-1B sponsors (as of December 26, 2026). Amazon's profile, for example, shows 25,214 full-year FY2026 filings, a $162,600 median offered salary, a 99.94% LCA certification rate, and breakdowns by top titles and worksite states.",
      },
      {
        question: "Can I compare two job offers with this data?",
        answer: "Yes, if you compare the same metric in the same year: employer medians against employer medians, or title medians against title medians, all full-year FY2026. An offer above the matching median is strong; an offer well below it is a citable negotiation point. Never compare a title median with an employer median, or a partial-year figure with a full-year figure.",
      },
      {
        question: "Is the median salary a guaranteed salary?",
        answer: "No. The median is the middle offered wage across filings for that employer or title — half the filings are above it, half below. Your own offer depends on your wage level, worksite, experience, and negotiation. Treat the median as the market level, not as a promise.",
      },
      {
        question: "What does the DOL LCA certification rate mean?",
        answer: "Certified LCA cases divided by filed cases, where certified includes both Certified and Certified - Withdrawn. It measures DOL paperwork certification — a compliance-quality signal. It is not the USCIS H-1B petition approval rate, and a high rate does not guarantee any individual petition will be approved.",
      },
    ],
  },
  {
    slug: "h1b-grace-period",
    title: "H-1B Grace Period After Layoff: The 60-Day Rule, Day-by-Day Plan & the 2026 Elimination Proposal",
    excerpt:
      "Laid off on H-1B? You have up to 60 consecutive calendar days — or until your I-94 ends, whichever is shorter — under 8 CFR 214.1(l)(2). The exact rule, when the clock starts, the four paths (new employer, B-2, dependent status, departure), H-4 EAD during the grace period, and the DHS proposal to eliminate it — still only a proposal as of December 26, 2026, so the grace period remains in effect.",
    datePublished: "2026-10-30T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 16,
    tags: ["H-1B Grace Period", "H-1B Layoff", "Guides", "H-1B Guides"],
    faqs: [
      {
        question: "How long is the H-1B grace period after a layoff?",
        answer: "Up to 60 consecutive calendar days, or until your authorized validity period (I-94) ends, whichever is shorter — under 8 CFR 214.1(l)(2). It is discretionary, applies once per authorized validity period, and does not itself authorize work.",
      },
      {
        question: "When does the 60-day grace period start?",
        answer: "The day after termination of employment, typically determined by the last day for which a salary or wage is paid. Severance paid after your last working day does not automatically move the clock; if you remain an active, paid employee on garden leave or a notice period, the date is fact-dependent.",
      },
      {
        question: "Does severance pay extend the H-1B grace period?",
        answer: "Not automatically. USCIS applies the \"last day salary or wage is paid\" test, and severance is generally compensation for job loss, not payment for services rendered. Lump-sum severance or PTO paid after your last working day does not by itself push the start date later.",
      },
      {
        question: "Can I work during the 60-day grace period?",
        answer: "No — the grace period preserves status, not work authorization. The exception is a separate authorization: an eligible H-1B worker may begin work for a new employer immediately after USCIS receives a nonfrivolous I-129 petition (portability). A valid dependent EAD or a compelling circumstances EAD are other separate bases.",
      },
      {
        question: "Can I change employers during the grace period, and when can I start work?",
        answer: "Yes. Your new employer files Form I-129 with a certified LCA before your grace period ends. If you are eligible for portability, you may begin work immediately after USCIS receives the nonfrivolous petition — the legal trigger is receipt by USCIS, not approval and not the receipt notice (though many attorneys advise waiting for the notice as a safety practice). If the petition is denied, portability work authorization ends.",
      },
      {
        question: "What happens if I don't find a job within 60 days?",
        answer: "It depends on whether you filed something in time. A timely, nonfrivolous filing pending past Day 60 keeps you in a period of authorized stay. With no qualifying filing, you are out of status after the grace period ends and should depart by the deadline to avoid unlawful-presence accrual.",
      },
      {
        question: "What happens on day 61?",
        answer: "Day 61 is not an automatic 3-year bar. With a timely filing pending, you remain in authorized stay; unlawful presence is tolled while it is pending and restarts the day after a denial. With no filing, you are out of status and accruing risk; the 3-year and 10-year bars attach on departure after more than 180 days or one year or more of unlawful presence, respectively.",
      },
      {
        question: "Can I travel outside the US during the grace period?",
        answer: "You can depart, but departure ends the grace period immediately and it cannot be recaptured on re-entry. Re-entry requires a new status basis and CBP admission, which is discretionary. Do not travel on the assumption that your old status will still be waiting when you return.",
      },
      {
        question: "Can my H-4 spouse keep working on H-4 EAD during the grace period?",
        answer: "Yes — USCIS states directly that an H-4 spouse's EAD or employment authorization incident to status remains valid during the maximum 60-day grace period. But when the grace period ends without a new basis, derivative H-4 status ends with it, and the EAD becomes invalid for work even if the card's printed expiry date is later.",
      },
      {
        question: "Can I change to B-2, H-4, or F-1 status during the grace period?",
        answer: "Yes, by filing Form I-539 before the grace period ends. A timely, nonfrivolous filing gives you a period of authorized stay while it is pending, but the new status itself requires approval. B-2 does not permit work; H-4 work requires a separate approved H-4 EAD. If you later move from B-2 back to H-1B, you cannot start work on the I-129 receipt notice — portability is only for people in valid H-1B status, so the change of status must be approved and effective first.",
      },
      {
        question: "Is the grace period automatic, or can USCIS deny or shorten it?",
        answer: "It is discretionary — the regulation says DHS may eliminate or shorten it as a matter of discretion, and USCIS decides when adjudicating your later filing. There is no form to apply for it. Ask for a favorable exercise of discretion in your later filing's cover letter.",
      },
      {
        question: "Can I use the grace period more than once?",
        answer: "Once per authorized validity period. A new employer and a new validity period can give rise to a fresh grace period on a later termination. Returning to the same employer on the same petition does not reset it.",
      },
      {
        question: "Does the grace period apply if I quit instead of being laid off?",
        answer: "Yes. USCIS confirms the grace period may apply to both voluntary and involuntary cessation of employment. Resignation counts the same way a layoff does — the clock still runs from the day after employment ends.",
      },
      {
        question: "What is the difference between the 60-day and 10-day grace periods?",
        answer: "The 60-day period (8 CFR 214.1(l)(2)) applies when employment ends before the validity period ends — a layoff, resignation, or termination. The 10-day period (8 CFR 214.1(l)(1)) attaches to the edges of a completed validity period: up to 10 days before it begins and 10 days after it ends. The 10-day period does not cover a mid-petition layoff, and it cannot be stacked onto the 60 days.",
      },
      {
        question: "Has the 60-day grace period been eliminated in 2026?",
        answer: "No. DHS has only proposed eliminating it (91 FR 57807, September 11, 2026, docket USCIS-2026-0364, comments due November 10, 2026). The current rule in 8 CFR 214.1(l)(2) remains in effect until a final rule is published with its own effective date.",
      },
    ],
  },
  {
    slug: "h1b-lca",
    title: "H-1B LCA Guide 2026: The Employer Filing Playbook, From Wage Check to Certified LCA",
    excerpt:
      "End-to-end employer guide to the Labor Condition Application: choosing the SOC code and wage, filing ETA Form 9035/9035E in FLAG, every worksite case, the posting notice in full, denial and correction, validity and amendment triggers, and the Public Access File — updated for the February 9, 2027 wage floors (91 FR 82032), without repeating the salary guide's wage-level tables.",
    datePublished: "2026-11-02T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 22,
    tags: ["H-1B LCA", "H-1B Guides", "Guides"],
    faqs: [
      {
        question: "How long does LCA certification take?",
        answer: "DOL reviews LCAs within seven working days for completeness and obvious errors or inaccuracies. That is a review deadline, not a merits decision — and a filing returned for errors restarts the clock when the corrected version is submitted.",
      },
      {
        question: "How long is a certified LCA valid?",
        answer: "A certified H-1B LCA is valid for up to three years, but the end date written on the LCA controls, and the employment period in the petition cannot run past it. A new period of employment needs a new LCA.",
      },
      {
        question: "What is the difference between the LCA and the H-1B petition?",
        answer: "The LCA is the employer's attestation filing with the Department of Labor, covering wages, working conditions, no strike or lockout, and notice. The petition is Form I-129 filed with USCIS, which decides whether the job is a specialty occupation and the worker is qualified. The certified LCA must come first; the petition cannot be filed without it.",
      },
      {
        question: "Does a certified LCA guarantee USCIS approval?",
        answer: "No. Certification means only that DOL found the form complete with no obvious inaccuracies. USCIS adjudicates the petition separately and can issue a request for evidence or deny it — including where the petition does not match the certified LCA on wage, worksite, or duties.",
      },
      {
        question: "What must the posting notice say, and how long must it stay up?",
        answer: "The notice must state that H-1B workers are sought, how many, in which classification, at what wages, for what period, and at which locations, plus that the LCA is available for public inspection and the Wage and Hour Division complaint statement. It must be given on or within 30 days before filing. A posted or bulletin-board notice runs for 10 days; individual direct notice, such as a single email to each affected employee, counts once. Union workplaces give notice to the bargaining representative instead.",
      },
      {
        question: "Do I need a new LCA if the worker moves to a new worksite?",
        answer: "It depends on the move. Within the same area of intended employment, with unchanged job terms, no new LCA is needed — but post the existing LCA notice at the new site. Outside the area, a new LCA plus an amended petition filed before the move are required. Short-term placements outside the area need neither, but only up to 30 workdays in a year (60 where the worker keeps a workstation and ties at the permanent site), with the required wage and travel and lodging costs covered.",
      },
      {
        question: "What goes in the Public Access File?",
        answer: "Under 20 CFR 655.760(a): the certified LCA and its cover pages (added when DOL certifies; the rest of the file cannot wait for that), documentation of the wage rate to be paid, a full explanation of the actual-wage system, the prevailing wage documentation, the document(s) showing worker notification under 655.734, and a summary of benefits offered to U.S. workers in the same occupational classification. The file must be available for public examination at the principal U.S. office or the place of employment within one working day after the LCA is filed, and retained for one year beyond the last date any H-1B worker is employed under the LCA — or, if none was employed under it, one year from the date the LCA expired or was withdrawn. Payroll records are retained for three years from creation.",
      },
      {
        question: "What happens if the LCA is denied?",
        answer: "The petition cannot proceed without a certified LCA, so a denial stops the case at DOL. The fix is a corrected filing addressing the error — wage, occupation, worksite, or notice — which restarts the seven-working-day review. Common causes are a wage below the required wage, a SOC code that does not match the duties, and a worksite missing or mismatched to its wage area.",
      },
    ],
  },
  {
    slug: "h4-visa-guide",
    title: "H-4 Visa Guide 2026: Stamping, Status, Work Rules, and the Age-21 Playbook",
    excerpt:
      "Complete H-4 visa guide for H-1B spouses and children: who qualifies, the stamp-vs-status-vs-I-94 distinction, step-by-step consular stamping and Form I-539 extensions, the October 2025 interview-waiver closure and December 2026 screening order, work and study rules, the age-21 playbook, and 221(g) delays — sourced to USCIS and the State Department.",
    datePublished: "2026-11-03T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 24,
    tags: ["H-4 Visa", "H-1B Guides", "Guides"],
    faqs: [
      {
        question: "What is an H-4 visa?",
        answer: "The H-4 is the dependent visa for the spouse and unmarried children under 21 of an H-category worker, most commonly an H-1B worker. It lets them live in the US for as long as the principal keeps valid status. It is not a work visa and it is not independent of the principal's status.",
      },
      {
        question: "Who can apply for an H-4 visa?",
        answer: "A lawful spouse and unmarried children under 21 of an H-1B, H-1B1, H-2A, H-2B, or H-3 worker. Parents, siblings, unmarried partners, and children who have turned 21 or married cannot qualify, regardless of the relationship.",
      },
      {
        question: "Can H-4 visa holders work in the US?",
        answer: "Not on H-4 status alone. Only certain spouses — those whose principal has an approved I-140, or holds H-1B status extended beyond six years under AC21 — can apply for an Employment Authorization Document (EAD). H-4 children cannot work under this rule at any age. See our H-4 EAD guide for the full process.",
      },
      {
        question: "How do I apply for an H-4 visa stamp?",
        answer: "Complete Form DS-160 (one per applicant, including children), pay the $205 H-category visa fee, book an interview at a consulate in your country of nationality or legal residence, attend with the documents in the checklist above, and check your I-94 record after entry.",
      },
      {
        question: "What documents do I need for H-4 stamping?",
        answer: "Passport valid for the intended stay (India is on the Six-Month Club list; otherwise generally six months beyond the stay), DS-160 confirmation, appointment letter, the marriage certificate (original + copy) for a spouse or birth certificates for children, and the principal's I-797 approval notice, recent pay stubs, employment verification letter, and visa stamp copy. Extra marriage proof helps if the marriage is under two years old. The full checklist is in the documents section above.",
      },
      {
        question: "Is dropbox available for H-4 renewals?",
        answer: "No. Under the State Department update effective October 1, 2025, H-4 is not on the interview-waiver list, so H-4 applicants generally need an in-person interview, including renewals. Plan for an interview appointment.",
      },
      {
        question: "How do I extend H-4 status inside the US?",
        answer: "File Form I-539 with USCIS before the current status expires, with proof of the relationship and of the principal's current status. A timely filing lets you remain in an authorized period of stay while USCIS decides. It does not grant work authorization.",
      },
      {
        question: "What happens when my child turns 21 on H-4?",
        answer: "H-4 eligibility ends on the 21st birthday. Plan 12+ months ahead: for most children in school, the next status is F-1, which needs an I-20 and a change-of-status filing with enough lead time. The Child Status Protection Act helps green-card cases — it does not freeze H-4 age. See the age-out playbook above.",
      },
    ],
  },
  {
    slug: "h1b-visa-cost",
    title: "H-1B Visa Cost 2026: How Much Does It Really Cost to Sponsor an H-1B Worker?",
    excerpt:
      "H-1B visa cost, broken down by employer type: every USCIS fee from Form G-1055 (edition 11/30/26), who pays what by law, transfer, extension and amendment totals, dependent costs, and the 2026 fee changes that are in effect, blocked, or only proposed.",
    datePublished: "2026-11-05T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 37,
    tags: ["H-1B Visa Cost", "H-1B Guides", "Guides"],
    faqs: [
      {
        question: "How much does an H-1B visa cost in total?",
        answer: "For a regular employer, a new cap-subject petition costs $3,545 online ($3,595 on paper), or $6,510 with premium processing. A small for-profit employer pays $2,225 (a small nonprofit that owes ACWIA pays $1,925 for a new cap-subject petition), and a university or ACWIA-exempt nonprofit filing a cap-exempt petition pays $960. Those are USCIS fees only — attorney fees are separate.",
      },
      {
        question: "Who pays H-1B fees — the employer or the employee?",
        answer: "The employer files the petition and pays the petition fees. The worker can never pay any part of the ACWIA training fee or the $500 fraud fee, in any form. Other petition costs are the employer's business expenses and cannot be shifted to the worker if they would push pay below the required wage. The worker normally pays only personal costs, such as the $205 consular fee and dependents' applications.",
      },
      {
        question: "How much does an H-1B transfer cost?",
        answer: "A regular employer pays $3,330 online ($3,380 on paper), or $6,295 with premium processing. A small for-profit employer pays $2,010 (a small nonprofit pays $1,710) and an ACWIA-exempt nonprofit pays $960. There is no $215 registration fee on a transfer, because a previously counted worker has already been counted against the cap. If the worker's only H-1B employment was cap-exempt and never counted, the cap may still apply.",
      },
      {
        question: "How much does an H-1B extension cost?",
        answer: "A first extension for a regular employer costs $2,830 online; a second or later extension costs $1,330, because the ACWIA fee drops off after the first extension. A small for-profit employer pays $1,510 for a first extension and $760 for a second or later one (a small nonprofit pays $1,210 for a first extension). A covered employer adds $4,000 to either.",
      },
      {
        question: "Is the $100,000 H-1B fee still in effect?",
        answer: "No. As of December 26, 2026, it is blocked by a Massachusetts court's vacatur of the implementing guidance (June 8, 2026) and a California preliminary injunction (September 30, 2026), and it is not being collected. The government has appealed, and USCIS says it still plans to collect the payment if the orders are lifted.",
      },
      {
        question: "Is the $103,265 H-1B fee in effect?",
        answer: "No. It is a proposed rule published August 25, 2026 (91 FR 54817, Docket USCIS-2026-0298). Comments closed September 24, 2026, and no final rule or effective date has been published. Nothing is owed. It would apply to cap-subject petitions only, not to cap-exempt petitions — and, on the best available secondary reading, not to a transfer by a worker who was already counted against the cap. A never-counted worker moving to a cap-subject employer would be filing a cap-subject petition, so the fee would apply to them if the rule is finalized as proposed.",
      },
      {
        question: "How much is premium processing in 2026, and what does it guarantee?",
        answer: "Premium processing costs $2,965 since March 1, 2026, up from $2,805. It guarantees a USCIS action — approval, denial, RFE, or NOID — within 15 business days, not an approval. An RFE or NOID stops the clock, and a new 15-business-day period starts on the response. The fee is refunded only if USCIS takes no qualifying action in time.",
      },
      {
        question: "How much does an H-4 visa cost?",
        answer: "At a consulate abroad, $205 per dependent — the MRV fee, with no reciprocity fee for Indian or Chinese nationals. Inside the US, one $470 paper Form I-539 covers a whole family on Form I-539A forms; filing online costs $420 per person, because online I-539 accepts a single applicant only. An H-4 EAD for a qualifying spouse costs $520 on paper; category (c)(26) cannot be filed online.",
      },
    ],
  },
  {
    slug: "h1b-change-of-status",
    title: "H-1B Change of Status in 2026: F-1 to H-1B, Cap-Gap, and How to File",
    excerpt:
      "H-1B change of status, start to finish: who can change status to H-1B and who cannot, the F-1 to H-1B journey, cap-gap to April 1, every 2026 fee with the arithmetic, processing times, the travel rule, H-4 dependents, what happens if the request is denied, and the 2026 changes that are in effect, blocked, or only proposed.",
    datePublished: "2026-11-06T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 38,
    tags: ["H-1B Change of Status", "H-1B Guides", "Guides"],
    faqs: [
      {
        question: "What is H-1B change of status?",
        answer:
          "Change of status is a change of nonimmigrant classification for a person already lawfully in the United States, without leaving the country. For H-1B, the worker's employer files Form I-129 asking USCIS to change the worker's status, and if USCIS approves it, the new status takes effect on the start date on the approval notice. It is governed by section 248 of the Immigration and Nationality Act and 8 CFR Part 248.",
      },
      {
        question: "Can I change status from F-1 to H-1B without leaving the US?",
        answer:
          "Yes — it is the most common change of status to H-1B. Your employer registers you in the March lottery, and if you are selected, files Form I-129 with a certified LCA requesting a change of status. If approved, your status changes to H-1B on the validity start date printed on the approval notice — October 1 is the earliest start date for cap-subject cases, not an automatic effective date for every approval. Work authorization begins when the change of status takes effect, as shown on the notice, not merely because the petition was approved. Cap-gap extends your F-1 status — and your OPT work authorization, if OPT was valid when the petition was filed — until April 1 of the fiscal year requested, or the approved petition's validity start date, whichever is earlier.",
      },
      {
        question: "What is cap-gap, and how long does it last?",
        answer:
          "Cap-gap is the automatic extension of an F-1 student's status while a cap-subject H-1B petition is pending, so the student does not fall out of status between OPT expiry and October 1. Since January 17, 2025 it runs until April 1 of the fiscal year requested, or the approved petition's start date, whichever is earlier. If OPT was valid when the petition was filed, work authorization extends too; if the student was already in the 60-day grace period, status extends but work authorization does not.",
      },
      {
        question: "Does the H-1B fee apply to change of status?",
        answer:
          "Yes. The regular USCIS fees apply in full to a change-of-status petition — it is the same I-129 petition, filed by the employer, with the same $215 registration, I-129 base fee, Asylum Program Fee, fraud fee and ACWIA fee. There is no separate change-of-status fee and no discount. The $100,000 proclamation payment does not apply to a change of status USCIS grants for a worker inside the US, and it is not currently being collected at all. The proposed $103,265 fee, if finalized, would apply to cap-subject change-of-status petitions.",
      },
      {
        question: "How long does H-1B change of status take?",
        answer:
          "The calendar for a cap-subject F-1 to H-1B case is about seven months from March registration to the October 1 start date, and the start date cannot be moved earlier even if USCIS approves the petition in April or May. USCIS adjudication of the I-129 itself has no fixed timeline; premium processing guarantees an action within 15 business days for $2,965. As of December 26, 2026, check the USCIS Case Processing Times tool for the current figure; it previously showed 10 months for Form I-129, H-1B change of status in the US, at Service Center Operations (SCOPS) — 80% of cases completed within 10 months.",
      },
      {
        question: "Can I travel while my change of status is pending?",
        answer:
          "No — do not travel. Leaving the United States while the change-of-status request is pending abandons the request. The petition can still be approved, but only for consular notification, which means leaving, getting a visa stamp, and re-entering. Departure before adjudication can also make the $100,000 proclamation payment apply. After the petition and the change of status are both approved, travel and readmission in F-1 status before October 1 is generally allowed.",
      },
      {
        question: "What happens if my change of status is denied?",
        answer:
          "If the change of status is denied but the petition is approved, the petition is approved for consular notification only — you do not get H-1B status from it, and you must depart, get an H-1B visa, and re-enter. You keep any prior status you still hold, and if cap-gap applied, a 60-day grace period runs from the denial — unless the denial was for a status violation, misrepresentation or fraud, in which case there is no grace period. There is no appeal from a denied change of status request. If both the petition and the request are denied, your options are a still-valid prior status, the 60-day grace period, a timely Form I-539 to another status, a new petition, or departure.",
      },
      {
        question: "Do my dependents need separate applications?",
        answer:
          "Yes. A spouse and unmarried children under 21 change to H-4 status on their own Form I-539 — they are not covered by the worker's I-129 alone. The fee is $470 on paper for the whole family, or $420 per person online. File the I-539s packaged together with the I-129 so USCIS adjudicates them together. Only the spouse may apply for H-4 work authorization, and only with an approved I-140 or AC21 beyond-six-year H-1B status.",
      },
      {
        question: "What is the H-1B registration fee, and is it refunded if I am not selected?",
        answer:
          "The registration fee is $215 per beneficiary, paid by the employer in the March registration window for cap-subject petitions. It is never refunded — not if the beneficiary is not selected, and not if duplicate registrations are invalidated. It is charged only once, at registration; a selected beneficiary's petition does not carry a second registration fee.",
      },
      {
        question: "Does the $100,000 fee apply to change of status?",
        answer:
          "No, not to a change of status USCIS grants for a worker inside the United States. It does apply if USCIS finds the worker ineligible for change of status, or if the worker departs before adjudication. And in practice it is not being collected at all as of December 26, 2026, because a Massachusetts court vacated the implementing guidance and a California court enjoined enforcement under both proclamations, while the government appeals; collection could resume only if both blocking orders are lifted. The proclamations run to September 21, 2027, so the status can change.",
      },
      {
        question: "Can a B-1/B-2 visitor change status to H-1B?",
        answer:
          "The regulation does not bar it — B-1/B-2 is not in the barred categories of 8 CFR 248.2. But a visitor who acts inconsistently with visitor status shortly after entering faces the preconceived-intent problem: State Department guidance says conduct inconsistent with visitor status within 90 days of entry can support a presumption of willful misrepresentation. It is guidance for consular officers, not a USCIS rule. Filing the change-of-status application alone is not enough to trigger the presumption — what matters is conduct inconsistent with visitor status and what the person actually told officers at entry.",
      },
      {
        question: "What is the difference between change of status and consular processing?",
        answer:
          "Change of status happens inside the US: the employer files Form I-129, USCIS approves it with a new I-94 attached, and status changes on the start date without travel — and cap-gap covers the wait for F-1 students. Consular processing happens abroad: the petition is approved for consular notification, the worker gets a visa stamp at a US embassy or consulate, and is admitted in H-1B status. There is no cap-gap on the consular route, and the worker cannot work until admitted.",
      },
    ],
  },
  {
    slug: "h1b-visa-slots-india",
    title: "H-1B Visa Slots in India 2026: Current Wait Times, Why Appointments Vanished, and What to Do",
    excerpt:
      "H-1B visa slots in India are scarce, but the picture is more complicated than the headlines: the official forecast says 1 to 7 months by consulate (December 18, 2026 edition), while the live booking calendar often shows nothing at all. This guide covers the current wait times, the dated timeline of why slots vanished, how booking works now, emergency appointments, and what to do — and what not to do — while you wait.",
    datePublished: "2026-11-07T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 26,
    tags: ["H-1B Visa Slots", "H-1B Stamping", "India", "H-1B Visa", "Visa Stamping", "H-1B Guides"],
    faqs: [
      {
        question: "Are H-1B visa slots available in India right now?",
        answer:
          "The official forecast (December 18, 2026 edition) says the next petition-based appointment is 1 to 7 months away by post, but the live booking calendar often shows no bookable H-1B interview date. There is no official H-1B-only wait time. Book any date you can, then reschedule into cancellations — but remember you get one free reschedule, so check the rescheduling allowance shown in your account before changing an appointment.",
      },
      {
        question: "When will H-1B visa slots open in India?",
        answer:
          "Nobody knows, and no reopening date had been announced in sources reviewed as of December 26, 2026. The State Department says posts release additional slots regularly, but no weekday pattern has been found and releases are irregular. Check the official portal yourself, at different times of day.",
      },
      {
        question: "How do I check H-1B visa slot availability in India?",
        answer:
          "Two places: the State Department's Global Visa Wait Times table, which gives the official forecast by post, and the official booking portal reached from the embassy or consulate's own visa page. Treat tracker sites and slot-alert apps only as a prompt to check the official portal, and never share your login with one.",
      },
      {
        question: "Can I book my H-1B interview at any consulate in India?",
        answer:
          "For renewals, generally yes — applicants may attend any post regardless of home city, so check all five posts for availability. First-time H and L interviews are principally centralized in Hyderabad, so a first-timer has less choice of post. Book through the portal's family and dependent option if family members are traveling with you, and schedule according to the capacity available.",
      },
      {
        question: "Is Dropbox available for H-1B visa stamping in India?",
        answer:
          "No. Dropbox is the interview-waiver process, and it ended for H-1B and H-4 effective September 2, 2025. H-1B renewals now generally need an in-person interview, regardless of prior visa history or how recently the last visa expired.",
      },
      {
        question: "Can I get my H-1B stamped in another country?",
        answer:
          "Since September 6, 2025, applicants are told to schedule in their country of nationality or residence. Applying elsewhere may mean it is harder to qualify, significantly longer waits, and fees that are not refunded or transferred. Existing third-country appointments were generally not cancelled.",
      },
      {
        question: "How do I request an emergency appointment?",
        answer:
          "First complete the DS-160, pay the fee, and schedule the first available regular interview. Only then submit an expedited request through the portal, and do not cancel the existing appointment while you wait. Funerals, medical emergencies, urgent business travel and school start dates may support an expedited request, subject to local criteria; weddings, graduations, conferences and tourism do not. A separate Mission India Emergency Request process exists for appointments cancelled in December 2025, with a rebooking window after approval — law-firm summaries describe it as 10 days.",
      },
      {
        question: "How much is the H-1B visa fee in India?",
        answer:
          "The MRV fee is $205, paid in rupees at the consular exchange rate — at the rate in effect on May 25, 2026 (Rs 98 to the dollar), that worked out to Rs 20,090, but treat it as a dated example, not a guaranteed current amount. Indian nationals pay a $0 reciprocity fee. The receipt is valid 365 days to schedule an interview. The $250 Visa Integrity Fee is provided for by statute at issuance — budget for it, but confirm at your post, because collection in India was not independently confirmed.",
      },
      {
        question: "What if my appointment was cancelled?",
        answer:
          "In the December 2025 mass cancellations, interviews were moved to March–April 2026, then to October 2026, then to 2027, while biometrics appointments continued on their original dates. Do not appear on the old date. The Mission India Emergency Request process gives a rebooking window after approval — law-firm summaries describe it as 10 days — and slots may still not be available inside that window. Follow the deadline stated in your approval notice.",
      },
      {
        question: "Do I need to keep my social media public?",
        answer:
          "Yes. Since December 15, 2025, all H-1B applicants and H-4 dependents must set all social-media profiles to public for the online-presence review, and list the handles used in the last five years on the DS-160. Officers do not ask for passwords.",
      },
      {
        question: "Will the $100,000 fee apply to me?",
        answer:
          "Only for certain new petitions: those filed on or after September 21, 2025 for beneficiaries outside the US without a valid H-1B visa, or requesting consular notification. It does not apply where USCIS grants the requested change of status, extension or amendment in the US, and later visa stamping alone does not re-trigger it. Leaving the US while a change-of-status petition is pending converts it to consular notification, which can trigger the fee. In practice it is not being collected at all as of November 2026, because of court orders — but the proclamation runs to September 21, 2027 and appeals are pending.",
      },
      {
        question: "How long is the MRV fee receipt valid?",
        answer:
          "365 days from payment to schedule an interview. The interview itself may fall later if it is booked inside that window. If no interview is scheduled within a year, the receipt expires and the fee must be paid again.",
      },
    ],
  },
  {
    slug: "stem-opt",
    title: "STEM OPT Guide 2026: The 24-Month Extension, How to Apply, and What's Actually Changing",
    excerpt:
      "STEM OPT is still 24 months — no rule has cut it to one year. This guide covers who qualifies, the I-983 training plan, how to file Form I-765, the 150-day unemployment clock, travel, cap-gap, and the 2026 fee proposal and court cases that are actually changing things.",
    datePublished: "2026-11-08T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 32,
    tags: ["STEM OPT", "OPT", "F-1 Visa"],
    faqs: [
      {
        question: "Is STEM OPT now just one year instead of two?",
        answer:
          "No. STEM OPT is still a 24-month extension, and we found no rule, proposal or bill to cut it to 12 months as of December 26, 2026. The section above explains where the rumor came from — a DHS review letter, a misread fee proposal, and confusion with 12-month non-STEM OPT.",
      },
      {
        question: "How long is STEM OPT?",
        answer:
          "24 months, on top of 12 months of initial post-completion OPT — 36 months of work authorization in total for a STEM graduate who qualifies. It replaced the old 17-month STEM OPT extension in May 2016.",
      },
      {
        question: "Who qualifies for STEM OPT?",
        answer:
          "An F-1 student in a valid period of post-completion OPT who holds a bachelor's, master's or doctoral degree in a field on the DHS STEM list, from an accredited and SEVP-certified school, working at least 20 hours a week in a job directly related to the degree, for an E-Verify employer. Students on OPT from a non-STEM degree may qualify using a previous STEM degree from a U.S. institution, if it was conferred within 10 years of the DSO recommendation and they have not already used a STEM OPT extension on it.",
      },
      {
        question: "When can I apply for STEM OPT?",
        answer:
          "Up to 90 days before your current OPT employment authorization expires, and within 60 days of the date your DSO enters the recommendation into SEVIS. USCIS must receive your Form I-765 no later than your current post-completion OPT end date. You cannot apply during the 60-day grace period after OPT ends.",
      },
      {
        question: "How much does STEM OPT cost?",
        answer:
          "Form I-765 costs $470 if you file online and $520 if you file on paper, from the USCIS Fee Schedule. Premium processing (Form I-907) is an optional $1,780, and USCIS must take adjudicative action within 30 business days — it does not guarantee approval or EAD delivery within that period. The proposed $70,000 OPT fee is covered in the question below.",
      },
      {
        question: "What is the I-983 training plan?",
        answer:
          "A formal training plan you complete with your employer before your DSO can recommend the extension. It states your learning objectives, how the training will achieve them, how your performance will be evaluated, and your employer's attestations. You complete Section 1 and sign the student certification in Section 2, and your employer completes Section 3 and signs the certifications in Sections 4 and 6; Section 5, the training plan itself, is completed by you and your employer together. Your DSO reviews it for completeness but does not approve it. The full breakdown, including the 12- and 24-month evaluations and the new-employer rule, is in the I-983 Training Plan section above.",
      },
      {
        question: "Can I be self-employed on STEM OPT?",
        answer:
          "No. You cannot be self-employed on STEM OPT, and you cannot work on a volunteer or unpaid basis. The employer signing the I-983 must be a separate entity that employs you and provides the training. You can work for a start-up or small business if all the requirements are met.",
      },
      {
        question: "How many days of unemployment am I allowed on STEM OPT?",
        answer:
          "150 days in total across your whole OPT period — 90 days on initial OPT plus 60 more on STEM OPT, counted cumulatively. If you used 40 days before your first job, you have 110 left, not 150. Exceeding the limit violates your F-1 status.",
      },
      {
        question: "Can I travel on STEM OPT?",
        answer:
          "Yes, with your EAD in hand, an I-20 endorsed for travel and signed by your DSO, a valid passport and a valid F-1 visa. Universities advise the travel signature is valid for six months on OPT or STEM OPT. Avoid traveling while your I-765 is pending, and never travel while a change-of-status petition is pending — that abandons the change of status.",
      },
      {
        question: "Can I get a second STEM OPT extension?",
        answer:
          "Yes, if you earn another qualifying STEM degree at a higher educational level and are in a valid period of post-completion OPT based on that degree. Each extension needs a fresh I-983, a fresh DSO recommendation and a fresh Form I-765. A second degree at the same level does not qualify.",
      },
      {
        question:
          "What happens to my STEM OPT if my H-1B petition is picked in the lottery?",
        answer:
          "If your employer files a timely cap-subject H-1B petition requesting a change of status while you are on OPT or STEM OPT, cap-gap automatically extends your F-1 status and your work authorization until April 1 of the fiscal year, or the validity start date of the approved petition, whichever is earlier. No new EAD is issued — your proof is an updated I-20 with a cap-gap notation. Do not travel abroad before the change-of-status petition is approved.",
      },
      {
        question: "Does the proposed $70,000 OPT fee apply to me now?",
        answer:
          "No. It is only a proposal, published October 8, 2026, with comments due November 9, 2026 — there is no final rule, no effective date, and nothing is owed today. If it ever takes effect, the school would pay it before recommending you, not you. The full proposal is in the 2026 rules tracker above.",
      },
    ],
  },
  {
    slug: "duration-of-status",
    title: "Duration of Status (D/S) Guide 2026: What It Is, the Vacated Rule, and What to Do Now",
    excerpt:
      "Duration of status is still in effect — a federal court vacated the DHS rule that would have replaced it with fixed admission periods on November 16, 2026. This guide explains what D/S means on your I-94, how to stay in status, grace periods, unlawful presence, and the full litigation timeline.",
    datePublished: "2026-11-10T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 39,
    tags: ["Duration of Status", "F-1 Visa", "J-1 Visa"],
    faqs: [
      {
        question: "What is duration of status?",
        answer:
          "Duration of status, or D/S, is an admission for F-1 students, J-1 exchange visitors and their dependents, and I media representatives, in which Form I-94 shows 'D/S' instead of a fixed departure date. Your authorized stay lasts as long as you maintain the conditions of your status — full-time study for F-1, the approved exchange program for J-1 — rather than until a calendar date.",
      },
      {
        question: "Is duration of status still in effect?",
        answer:
          "Yes. DHS published a final rule on July 17, 2026 (91 FR 44976) that would replace D/S with fixed admission periods of up to four years, but Judge Saylor of the District of Massachusetts first blocked it nationwide on September 14, 2026, one day before it was due to take effect — and on November 16, 2026, he vacated the rule in its entirety. D/S is still the law as of December 26, 2026.",
      },
      {
        question: "What does D/S mean on my I-94?",
        answer:
          "It means you were admitted for the duration of your status, with no fixed end date. Check it after every entry on the CBP I-94 website. If your F-1 or J-1 record shows a calendar date instead of D/S, tell your DSO or Responsible Officer immediately — a date on an F-1 or J-1 record is a mistake that needs correcting.",
      },
      {
        question: "How long can I stay in the United States on duration of status?",
        answer:
          "As long as you maintain your status. There is no fixed limit while D/S applies: you stay through your program, any authorized practical training, and the grace period that follows. Your stay ends when your status ends — when you finish your program and the grace period runs out, when your SEVIS record is terminated, or when you stop maintaining status.",
      },
      {
        question: "What is the 60-day grace period for F-1 students?",
        answer:
          "After you complete your program and any authorized OPT, you have 60 days to depart, transfer to another school, or apply for a change of status. You may not work during the grace period. After an authorized early withdrawal the period is 15 days. After a status violation there is no grace period at all. J-1 exchange visitors get 30 days. Do not confuse the F-1 grace period with the H-1B 60-day grace period — they are different rules for different people.",
      },
      {
        question: "What happens if I fall out of status?",
        answer:
          "For F-1 students: your DSO can terminate your SEVIS record, and the termination takes effect immediately, with no grace period. Your options are reinstatement through Form I-539, departure and re-entry on a new I-20, or a change to another status if you qualify. Reinstatement generally must be filed within five months of the violation, and you must show the violation was beyond your control, that you have no record of repeated or willful violations, and that you have not worked without authorization. For J-1 exchange visitors, reinstatement is a separate process: your sponsor's Responsible Officer corrects minor or technical infractions, and for substantive violations the sponsor must apply to the Department of State under 22 CFR 62.45. Some violations cannot be reinstated, including unauthorized employment.",
      },
      {
        question: "When do I start accruing unlawful presence?",
        answer:
          "Under the formal-finding rule, a D/S nonimmigrant begins accruing unlawful presence only the day after USCIS denies the benefit request in which it found a status violation, or the day after an immigration judge's order. That rule comes from the 2009 USCIS guidance, is written into the Adjudicator's Field Manual and the USCIS Policy Manual, and is backed by the permanent nationwide injunction in Guilford College v. Wolf. One sentence on a general USCIS webpage reads differently — it says D/S nonimmigrants 'generally begin accruing unlawful presence the day after their status ends.' The general webpage wording should be read alongside the detailed USCIS guidance discussed above; it should not, by itself, be treated as evidence of a policy change. Get advice before departing, because departure is what triggers the 3-year and 10-year bars.",
      },
      {
        question: "What is the 3-year and 10-year bar?",
        answer:
          "Under INA 212(a)(9)(B), accruing more than 180 days but less than one year of unlawful presence in a single stay and then departing triggers a 3-year bar on returning to the United States. Accruing one year or more and departing triggers a 10-year bar. The bars are triggered by departure, not by accrual alone, which is why leaving the country without advice can turn a fixable problem into a years-long absence.",
      },
      {
        question: "What would the vacated rule have changed for students?",
        answer:
          "It would have replaced D/S with a fixed admission of up to four years, required Form I-539 extensions with USCIS to stay longer, cut the F-1 grace period from 60 days to 30 days, required post-completion OPT to start within 30 days of the program end date, restricted graduate program changes and transfers, capped language training at 24 months, and admitted I-visa media representatives for up to 240 days. Students already in D/S would have kept it until the later of their EAD expiry or program end date, capped at November 14, 2030 for F-1 and October 15, 2030 for J-1. The rule was vacated on November 16, 2026, so none of this took effect — the transition dates above no longer apply.",
      },
      {
        question: "What did the court decide, and what happens next?",
        answer:
          "On November 16, 2026, Judge Saylor granted the plaintiffs' summary judgment and vacated the rule in its entirety under the APA — arbitrary, capricious, an abuse of discretion. Duration of status remains the law nationwide. The government has until January 15, 2027 (by our count) to appeal the final judgment to the First Circuit; only a stay granted on appeal could bring the rule back into effect while the case runs. DHS could also try a new rulemaking. As of December 26, 2026, no appeal had been filed and neither DHS nor USCIS had published a statement about the vacatur.",
      },
      {
        question: "Do I need to file Form I-539 to extend my F-1 or J-1 status now?",
        answer:
          "No. The rule was vacated, so F-1 and J-1 students extend their stay through their school or program — a new or extended I-20 or DS-2019 — not through USCIS. Form I-539 is used for reinstatement after a violation, and for changes to another status. If you do file an I-539 or I-765 for another reason, use the 08/28/24 edition of the I-539 and the 08/21/25 edition of the I-765; the 09/15/26 editions built for the vacated rule are not accepted.",
      },
      {
        question: "How does duration of status connect to H-1B?",
        answer:
          "D/S is the first step in the F-1 to H-1B pipeline: study, then up to 12 months of OPT, then 24 months of STEM OPT for a qualifying degree, then an H-1B petition. If an employer files a timely cap-subject H-1B petition requesting a change of status while you are on OPT, cap-gap automatically extends your F-1 status and work authorization until April 1 of the fiscal year, or the validity start date of the approved petition, whichever is earlier. Do not travel abroad while a change-of-status petition is pending — that abandons the change of status.",
      },
    ],
  },
  {
    slug: "ibm-ends-h1b-sponsorship",
    title: "IBM Ends H-1B and Green Card Sponsorship for Most IBM Consulting Roles",
    excerpt:
      "IBM is ending H-1B and green card sponsorship for most roles in IBM Consulting, its largest division — here is what staff were told, who is covered, what IBM's own sponsorship numbers show, and what affected workers can do before the reported December 31, 2026 company deadline.",
    datePublished: "2026-11-11T00:00:00+00:00",
    dateModified: "2026-11-23T00:00:00+00:00",
    readingMinutes: 16,
    tags: ["IBM", "H-1B Sponsorship", "H-1B Transfer", "H-1B Guides", "H-1B"],
    faqs: [
      {
        question: "Is IBM ending H-1B sponsorship completely?",
        answer:
          "No. IBM is discontinuing visa and green card sponsorship for a majority of roles in IBM Consulting, its largest division. The announcement, as reported by Bloomberg and confirmed by Reuters, covers IBM Consulting only — not IBM as a whole.",
      },
      {
        question: "What were affected IBM Consulting workers told?",
        answer:
          "According to an internal document shared with managers and seen by Bloomberg, affected workers can continue working with IBM outside the United States, or they must leave the company by the end of the year, December 31, 2026.",
      },
      {
        question: "How many IBM workers are affected?",
        answer:
          "IBM has not disclosed the number of affected workers. No verified count exists, and any specific figure circulating without an IBM source should be treated as unverified.",
      },
      {
        question: "Why is IBM ending sponsorship for most consulting roles?",
        answer:
          "IBM said skill availability and client needs have evolved. The company said IBM Consulting used U.S. high-skilled visa programs to address skill shortages, but that its participation in those programs has been declining for years.",
      },
      {
        question: "Was IBM's sponsorship already falling before the announcement?",
        answer:
          "Yes. IBM recorded 1,236 LCA records in our dataset in FY2026 through Q3, down 49.8% from 2,460 LCA records in the same period of FY2025. For the full years, IBM recorded 2,895 LCA records in FY2025 and 3,231 in FY2024. These are LCA records in our dataset, drawn from U.S. Department of Labor disclosure data.",
      },
      {
        question: "What is IBM's LCA certification rate?",
        answer:
          "In FY2026 through Q3, 1,232 of IBM's 1,236 LCA records in our dataset were certified and none were denied, an LCA certification rate of 99.68%. In FY2025 the LCA certification rate was 99.38%, with 2,877 of 2,895 records certified.",
      },
      {
        question: "Can an affected worker transfer their H-1B to a new employer?",
        answer:
          "Yes, if a new employer files for them and the worker is eligible. Under H-1B portability, an eligible worker may begin employment after the new employer properly files a nonfrivolous Form I-129 petition, or on the requested start date, whichever is later — approval is not required first. If employment ends before a transfer is filed, the 60-day grace period under 8 CFR 214.1(l)(2) is still in effect today, although the Department of Homeland Security has proposed eliminating it and comments on that proposal closed on November 10, 2026.",
      },
      {
        question: "Is the $100,000 H-1B fee part of this?",
        answer:
          "The one-time $100,000 fee on new H-1B petitions, announced in Proclamation 10973 on September 19, 2025, is blocked by court order and is not being collected. IBM did not cite the fee in its stated reasons; it pointed to evolving skill availability and client needs.",
      },
    ],
  },
  {
    slug: "h1b-to-green-card",
    title: "H-1B to Green Card: The Complete Pathway Guide (2026)",
    excerpt:
      "The full H-1B to green card pathway — PERM, I-140, priority dates, I-485, fees, timelines, and AC21 rules — with January 2027 Visa Bulletin dates and USCIS fees (Form G-1055, Edition 11/30/26) verified from official sources, checked December 26, 2026.",
    datePublished: "2026-11-13T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 36,
    tags: ["H-1B to Green Card", "Green Card", "H-1B Guides"],
    faqs: [
      {
        question: "Does H-1B lead to a green card?",
        answer: "Yes, but the H-1B itself never converts. Your employer must sponsor you through PERM labor certification and an I-140 petition, and then you wait for your priority date to become current in the Visa Bulletin before filing Form I-485. Workers with extraordinary ability (EB-1A) or a national interest waiver (EB-2 NIW) can self-petition instead.",
      },
      {
        question: "How long does it take from H-1B to green card?",
        answer: "There is no single official figure. The PWD, recruitment, PERM and I-140 processing — about three months in the PWD queue, one to three months of recruitment, about ten to twelve months of PERM review, and fifteen business days for a premium-processed I-140 — adds up to roughly a year and a half from the agencies' own figures. But that is not a separate wait followed by another wait: the priority-date queue runs from PERM acceptance, so the processing and the queue overlap — while the PERM and I-140 are being processed, the queue is already moving. The bulletin wait then dominates: in January 2027, EB-2 India Final Action stands at March 1, 2014 and EB-3 India at May 22, 2014.",
      },
      {
        question: "How much does a green card cost from H-1B?",
        answer: "For one adult, employer-sponsored: $3,645 in government fees by paper ($3,495 online) — I-140 with the Asylum Program Fee plus I-485, I-765, and I-131. Premium processing adds $2,965. A self-petitioner (EB-1A or NIW) pays $3,345 by paper. Attorney fees are separate and there is no official range for them.",
      },
      {
        question: "Can I apply for a green card without my employer?",
        answer: "For EB-2 and EB-3, no — the employer must file the PERM and the I-140. For EB-1A (extraordinary ability) and EB-2 NIW (national interest waiver), yes — you can self-petition with no job offer and no PERM. An NIW is still an EB-2 petition, so it waits in the EB-2 queue.",
      },
      {
        question: "Can I change jobs during the green card process?",
        answer: "Eligible H-1B workers may change employers through a qualifying new petition — an H-1B transfer — subject to the portability conditions. What changes is whether your green-card case survives. If no I-485 is pending yet, a job change does not by itself end the original case — it can continue if the original employer's permanent job offer and your intent to accept it remain. But if the original employer withdraws the offer and INA 204(j) portability is unavailable, the new employer starts over with a new PERM and I-140 (an approved I-140's priority date is retained for the new petition). If the I-485 has already been pending 180 days, AC21 portability can apply even while the I-140 is still pending — provided the petition is later approved and was approvable when filed — and lets you move to a same or similar job with any employer (or self-employment) via Form I-485 Supplement J, with no new PERM or I-140.",
      },
      {
        question: "What happens if I lose my job during the process?",
        answer: "On H-1B, the 60-day grace period may apply — up to 60 consecutive days, or until the end of your authorized validity period, whichever is shorter, once per authorized validity period, at DHS's discretion — giving you time to find a new sponsor or another status. If your I-140 is already approved, your priority date is retained — a new employer files a new PERM and I-140 to use it, unless you port under INA 204(j) after the I-485 has been pending 180 days. If the I-140 is approved and your date is backlogged, AC21 three-year H-1B extensions can keep you in status while a new employer starts the process. DHS has proposed eliminating the 60-day grace period (91 FR 57807; comments closed November 10, 2026), but no final rule had been published as of December 26, 2026, so it remains in force.",
      },
      {
        question: "Can I travel while my I-485 is pending?",
        answer: "Only with Advance Parole ($630 paper / $580 online), or under the H-1B exception — valid H-1B status, a valid visa, and a return to the same employer. Departing without Advance Parole is deemed abandonment of the I-485, unless an applicable exception applies (for example, the H-1B/L-1 exception above). Note the $1,050 Immigration Parole Fee (statutory $1,000 base, inflation-adjusted): Exception 7 covers a lawful applicant for adjustment of status under INA 245 who is returning after temporary travel abroad, so a pending-I-485 traveler should not owe it if CBP finds the exception applies at the port of entry — carry your Advance Parole document and I-485 receipt notice.",
      },
      {
        question: "What is the difference between Final Action Dates and Dates for Filing?",
        answer: "Final Action Dates decide when a visa number is actually available and a green card can be approved. Dates for Filing are an earlier cutoff that lets applicants file Form I-485 sooner when USCIS allows it. For January 2027, USCIS directs applicants to use the Dates for Filing chart. For consular processing, Final Action Dates govern when the visa can be issued — but Dates for Filing govern when the National Visa Center starts collecting documents.",
      },
      {
        question: "Can my spouse and children get green cards too?",
        answer: "Yes — a spouse and unmarried children under 21 can apply as derivatives with the principal applicant, each filing their own Form I-485 (a child under 14 filing with a parent pays $950 by paper or $900 online). They share the principal's priority date and category.",
      },
      {
        question: "What if my priority date retrogresses after I file I-485?",
        answer: "Your pending I-485 is not denied — it waits, and it cannot be approved until the Final Action Date advances past your priority date again. Your EAD and Advance Parole remain renewable while the case pends. Filing under Dates for Filing does not protect against retrogression of the Final Action Date.",
      },
      {
        question: "Does the $100,000 H-1B fee affect my green card?",
        answer: "No. As of December 26, 2026, the $100,000 payment is not being collected: the District of Massachusetts vacated the implementing guidance and the Northern District of California separately blocked the implementing policies, and both blocking orders must lift before collection could resume. It was never a fee on PERM, I-140, I-485, H-1B extensions, or change-of-employer petitions, and it does not change any green-card step.",
      },
      {
        question: "Do I need premium processing for the I-140?",
        answer: "No — it is optional and costs $2,965. It guarantees an action within 15 business days for most covered I-140 classifications — 45 business days for EB-1C and EB-2 NIW — (approval, denial, RFE, or Notice of Intent to Deny), not an approval. It is useful when you need the I-140 approved quickly, which makes the priority date retainable sooner, or to get AC21 one-year extensions moving, but it does not change the outcome or the bulletin wait. Note the December 15, 2026 proposal (91 FR 82691; comments due February 16, 2027) would extend EB-1A and EB-1B premium timeframes to 30 business days — it is not in effect as of December 26, 2026.",
      },
    ],
  },

    {
      slug: "green-card-renewal",
      title: "Green Card Renewal 2026: Form I-90 Fees, Timeline & Steps",
      excerpt:
        "Green card renewal with Form I-90: the $415 online / $465 paper fee, the 6-month filing window, the 36-month receipt extension, step-by-step filing, processing times, and how to prove your status while you wait — checked against USCIS sources as of December 26, 2026.",
      datePublished: "2026-11-16T00:00:00+00:00",
      dateModified: "2026-12-26T00:00:00+00:00",
      readingMinutes: 30,
      tags: ["Green Card Renewal", "Green Card", "Guides"],
      faqs: [
        {
          question: "How much does it cost to renew a green card in 2026?",
          answer:
            "$415 if you file online, $465 if you file on paper — biometrics included, with no separate biometrics fee. Three cases pay $0: a card that was never received, a card with incorrect information caused by a DHS error, and a child who turned 14 whose card expires after their 16th birthday, if the application is filed within 30 days of the 14th birthday. The fee has not changed since April 1, 2024. A fee waiver is available on Form I-912 for those who qualify — paper filing is the safe route, and USCIS recently listed a PDF-upload option for I-912, so confirm the accepted method on the day you file.",
        },
        {
          question: "When should I file Form I-90?",
          answer:
            "Within six months of the expiration date printed on your card. If your card has already expired, you can still file at any time — there is no deadline and no late penalty for the filing itself. Do not file more than six months early under the expiry reason: the application may be denied and the fee is not refunded.",
        },
        {
          question: "How long does green card renewal take?",
          answer:
            "USCIS's processing-times tool currently shows 80% of 10-year renewals completed within 10.5 months, and 80% of initial issuances and replacements within 6 months. A limited tracked sample (85 cases on Casetracker.io) shows a median of about 7.1 months — a median across a small sample, not comparable to the USCIS 80th-percentile figures. There is no premium processing for Form I-90, and USCIS republishes its figures regularly, so check the tool on the day you file.",
        },
        {
          question: "Does the I-797C receipt extend my green card?",
          answer:
            "Yes — for a renewal filing. A properly filed I-90 receipt notice for renewing an expiring or expired card automatically extends your card for 36 months from the expiration date printed on it, when shown together with the expired card. The extension applies to a renewal filing, not to every I-90 replacement receipt. The extension took effect September 10, 2024 — before that it was 24 months. If the 36 months run out while your case is still pending, request an ADIT stamp through the USCIS Contact Center.",
        },
        {
          question: "Can I work and travel while my renewal is pending?",
          answer:
            "Yes, with the expired card together with the I-797C receipt notice. The combination is an acceptable List A document for Form I-9 employment verification and is accepted for re-entry after temporary travel abroad, for the 36-month extension period. Carry the original receipt notice when you travel, and confirm your airline's boarding policy in advance.",
        },
        {
          question: "I have a 2-year conditional green card — do I file I-90?",
          answer:
            "No, not to renew it. A marriage-based conditional card's conditions are removed with Form I-751, and an EB-5 conditional card's with Form I-829. A joint I-751 filing must be made in the 90 days before the card's 2nd anniversary; a waiver of the joint filing requirement may be filed before, during, or after the 90-day window, at any time until a final order of removal is issued. If the petitioning spouse or stepparent died, the conditional resident files individually — an individual filing request, not a waiver. An I-90 filed in that 90-day joint-filing window is denied. Form I-90 is for conditional residents only as a replacement for a lost, stolen, damaged or incorrect card that is not expiring within 90 days.",
        },
        {
          question: "What if my green card is lost or stolen while I'm abroad?",
          answer:
            "If you were temporarily abroad for less than one year, file Form I-131A, Application for Travel Document (Carrier Documentation), in person at a U.S. Embassy or Consulate — the fee is $575 — to get carrier documentation back to the United States. If your card is merely expired (a 10-year card) and you have been abroad less than one year, you may not need Form I-131A at all, but check with the airline first.",
        },
        {
          question: "What happens if my I-90 is denied?",
          answer:
            "You cannot appeal an I-90 denial. You can file a motion to reopen (new facts) or a motion to reconsider (USCIS applied the law incorrectly) on Form I-290B within 30 days of the decision (33 days if it was mailed); the fee is $800. Or you can file a new I-90 if you can establish eligibility, with a new fee. Follow the options and deadline in your denial notice itself.",
        },
      ],
    },

    {
      slug: "perm-overhaul-2026",
      title: "PERM Overhaul 2026: DOL's Proposed Rule Explained — Schedule A, 90-Day Recruitment, 2-Year Layoff Bar",
      excerpt:
        "DOL's November 17, 2026 proposal is the first comprehensive PERM rewrite since 2005: Schedule A would be eliminated, 90-day minimum recruitment, a 2-year layoff bar, and a recruitment report with every application. Full guide with verified Federal Register details, the January 19, 2027 comment deadline, and what to do now.",
      datePublished: "2026-11-17T00:00:00+00:00",
      dateModified: "2026-12-26T00:00:00+00:00",
      readingMinutes: 23,
      tags: ["PERM", "Green Card", "Policy News"],
      faqs: [
        {
          question: "Is the PERM overhaul in effect now?",
          answer:
            "No. The November 17, 2026 publication is a notice of proposed rulemaking. The current PERM rules — including the Schedule A shortcut — still apply. DOL must accept comments until January 19, 2027, review them, and publish a final rule before anything changes.",
        },
        {
          question: "When is the comment deadline for the PERM proposed rule?",
          answer:
            "January 19, 2027. Sixty days after the November 17 publication is January 16, a Saturday, and January 18 is Martin Luther King Jr. Day, so the Federal Register rolled the deadline to the next business day, Tuesday, January 19. Comments go to regulations.gov under docket ETA-2026-0133.",
        },
        {
          question: "What happens to Schedule A nurses and physical therapists?",
          answer:
            "If the rule is finalized as proposed, they lose the shortcut and go through the full PERM process — prevailing wage determination, 90-day recruitment, and DOL certification — before the I-140. The shortcut still applies today. The proposal's transition text would process applications submitted before February 16, 2027 under the old rules, but that date is as drafted and may shift — and the proposal does not address Schedule A cases already filed with USCIS, so no outcome for those cases should be assumed.",
        },
        {
          question: "What is the 90-day recruitment rule?",
          answer:
            "Under the proposal, the 90-day rule covers the SWA job order, employer website, and job search website ads — plus social media ads where the employer customarily uses social media for that occupation. Each of those must run at least 90 calendar days, or longer if that is the employer's customary practice. The job-fair/campus/placement-office step is different: at least one job fair, on-campus recruitment event, or college, university, or trade-school placement office is required while the SWA job order is active, but the event itself has no 90-day requirement. Recruitment under the covered steps must finish 30 to 60 days before filing.",
        },
        {
          question: "What is the 2-year layoff bar?",
          answer:
            "An employer that laid off a U.S. worker in the same or similar occupation in the area of intended employment of the place(s) of employment within two years before filing would be prohibited from filing a PERM application at all — up from today's six-month notification rule. The bar runs through I-140 approval, and a layoff during that window triggers a five-business-day notice to DOL and an offer of the job to the laid-off worker. \"Layoff\" is defined in the proposal as an involuntary separation without cause or prejudice, so a genuine for-cause termination is not a layoff — but no further exceptions are stated for separations that do meet the definition.",
        },
        {
          question: "I have a PERM pending — does this proposal affect my case?",
          answer:
            "No, not while it is only a proposal. And under the transition as drafted, applications submitted before February 16, 2027 would be processed under the old rules. One gap the proposal does not address: Schedule A cases already filed with USCIS as uncertified ETA-9089s with I-140s. The document says nothing about them, so neither outcome should be assumed.",
        },
        {
          question: "Does the rule raise prevailing wages?",
          answer:
            "No. Wage levels and the OEWS-based methodology are unchanged by this proposal. It only changes PWD processing — electronic filing, the PWD before recruitment, no redetermination step. The wage-levels increase is a separate DOL proposal (RIN 1205-AC30) still under review.",
        },
        {
          question: "When would the new PERM rules take effect?",
          answer:
            "Only after DOL publishes a final rule, which comes after the comment period closes on January 19, 2027. The proposal's transition text uses February 16, 2027 as the cutoff between old and new rules, but that date is anchored to the NPRM's publication and will presumably shift when the final rule publishes.",
        },
      ],
    },
    {
      slug: "l1-visa",
      title: "L-1 Visa 2026: The Complete Guide — L-1A vs L-1B, Fees, and the Green Card Path",
      excerpt:
        "The complete L-1 visa guide for 2026: L-1A vs L-1B eligibility, blanket petitions, new-office transfers, every government fee from $1,195, premium processing, full-year FY 2026 USCIS approval and RFE rates (L-1A 91.8%, L-1B 91.7%), and the L-1A to EB-1C green card path — all verified against USCIS and State Department sources.",
      datePublished: "2026-11-21T00:00:00+00:00",
      dateModified: "2026-12-26T00:00:00+00:00",
      readingMinutes: 36,
      tags: ["L-1 Visa", "Work Visas", "Green Card"],
      faqs: [
        {
          question: "What is the L-1 visa?",
          answer:
            "The L-1 is a nonimmigrant work visa for intracompany transferees — employees of a multinational company who transfer from a foreign office to a related U.S. office. L-1A covers managers and executives (up to 7 years); L-1B covers specialized-knowledge workers (up to 5 years). There is no annual cap, no lottery, no labor certification, and no prevailing-wage requirement.",
        },
        {
          question: "What is the difference between L-1A and L-1B?",
          answer:
            "L-1A is for managers and executives, with a 7-year maximum stay and a green card path through EB-1C with no PERM. L-1B is for workers with specialized knowledge of the company's products, services, or processes, with a 5-year maximum stay and a green card path through EB-2 or EB-3 with PERM. Both need one continuous year abroad in the last three years and the same qualifying corporate relationship.",
        },
        {
          question: "How long can I stay in the U.S. on an L-1 visa?",
          answer:
            "Up to 7 years on L-1A and 5 years on L-1B. The first approval is up to 3 years (1 year for a new office), with extensions of up to 2 years at a time. Time in H and L status combines toward the same maximum. After the maximum, you must spend one year abroad before a new L or H petition can be approved.",
        },
        {
          question: "How much does the L-1 visa cost?",
          answer:
            "A first petition costs a regular employer $2,485 in USCIS fees ($1,385 I-129 + $600 Asylum Program Fee + $500 fraud prevention fee), $1,495 for a small employer, and $1,195 for a nonprofit. Covered employers add $4,500. Premium processing is $2,965 extra for an adjudicative action within 15 business days — not guaranteed approval or a final decision — and each visa applicant pays a $205 consular fee.",
        },
        {
          question: "Is there a lottery or annual cap for the L-1 visa?",
          answer:
            "No. The L-1 has no annual numerical limit and no registration lottery. A qualifying employer can file at any time of year. This is one of the biggest differences from the H-1B, which is capped at 85,000 a year and allocated by lottery.",
        },
        {
          question: "Can my spouse work in the U.S. on an L-2 visa?",
          answer:
            "Yes. Since November 12, 2021, L-2 spouses are employment-authorized incident to status — they can work for any employer without a separate work permit. An EAD is optional, mainly as proof of work authorization. L-2 children can attend school but cannot work.",
        },
        {
          question: "Can the L-1 visa lead to a green card?",
          answer:
            "Yes. For L-1A, EB-1C is a first-preference category for multinational managers and executives, with no PERM labor certification — though final timing still depends on the Visa Bulletin for the beneficiary's country of birth. The U.S. employer must have been doing business for at least one year, and the role must be a permanent managerial or executive position. L-1B holders generally go through EB-2 or EB-3 with PERM. The L-1 is dual intent, so pursuing a green card does not hurt your status.",
        },
        {
          question: "What is the L-1 visa approval rate?",
          answer:
            "In fiscal year 2026 (October 1, 2025 to September 30, 2026; USCIS Q4 dataset published December 16, 2026), USCIS approved 91.8% of decided L-1A petitions (24,775 of 26,974) and 91.7% of decided L-1B petitions (13,306 of 14,514). About one in four L-1A petitions (24.5%) and more than one in four L-1B petitions (28.7%, the highest RFE rate of any classification) received a request for evidence; 71.6% of L-1A and 74.7% of L-1B petitions that drew an RFE were still approved. At the consulate, 96.1% of L-1 visa applications were issued in fiscal year 2024.",
        },
        {
          question: "What is a blanket L petition?",
          answer:
            "A blanket L petition is a single USCIS approval covering a whole company group. To qualify, the petitioner must do commercial trade or services, have a U.S. office doing business for at least one year, have three or more branches, subsidiaries, or affiliates, and meet one size test: 10+ approved L petitions in the last 12 months, $25M+ in U.S. sales, or 1,000+ U.S. employees. Each transfer then goes through the consulate on Form I-129S, with no individual USCIS petition.",
        },
        {
          question: "How long does L-1 processing take?",
          answer:
            "Regular processing has no fixed timeline and routinely takes several months, depending on the service center. Premium processing (Form I-907, $2,965) guarantees an adjudicative action within 15 business days for L-1A, L-1B, and blanket L petitions — an approval, denial, RFE, or notice of intent to deny. An RFE stops and restarts the clock. Blanket cases can be faster overall because the consulate adjudicates the I-129S directly.",
        },
      ],
    },
{
    slug: "o1-visa",
    title: "O-1 Visa 2026: The Complete Guide — Requirements, Fees, and the Green Card Path",
    excerpt:
      "The complete O-1 visa guide for 2026: O-1A vs O-1B eligibility and the 8 and 6 criteria, who can file, the advisory opinion, every government fee from $530 with worked totals, premium processing, and the O-1 to EB-1A green card path — all verified against USCIS, the State Department, and the Federal Register.",
    datePublished: "2026-11-23T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 45,
    tags: ["O-1 Visa", "Work Visas", "Green Card"],
    faqs: [
      {
        question: "Can I self-petition for an O-1 visa?",
        answer:
          "No. An O-1 beneficiary cannot file the petition for themselves. But USCIS clarified in its January 8, 2025 guidance (Policy Alert PA-2025-02) that a separate legal entity owned by the beneficiary — such as a corporation or LLC — may file the petition on their behalf. A U.S. employer or a U.S. agent can also file.",
      },
      {
        question: "What are the O-1 government filing fees?",
        answer:
          "A first petition costs a regular employer $1,655 on paper ($1,055 I-129 fee + $600 Asylum Program Fee) or $1,605 online, $830 for a small employer (25 or fewer full-time-equivalent employees), and $530 for a nonprofit. Premium processing adds $2,965 for an adjudicative action within 15 business days, and each visa applicant pays a $205 consular fee. The $500 fraud prevention fee and the $4,500 9-11 fee do not apply to O petitions. See the fee table in the guide for the full breakdown, including I-539 fees for dependents.",
      },
      {
        question: "How long does O-1 processing take?",
        answer:
          "With premium processing (Form I-907, $2,965), USCIS must take an adjudicative action within 15 business days — an approval, denial, notice of intent to deny, request for evidence, or fraud investigation. Without premium processing, USCIS does not publish a single national figure; check the USCIS processing-times tool for the I-129 (O) entry at the service center handling your petition, and allow separately for consular scheduling and any administrative processing. Premium processing covers only the USCIS stage. See the application section of the guide for the consular and change-of-status steps.",
      },
      {
        question: "How long can I stay in the U.S. on an O-1 visa?",
        answer:
          "The initial approval is up to 3 years, with extensions of up to 1 year for the same event and up to 3 years for a new event — and no maximum length of stay. See the validity section for the full table, including the 10-day admission window and the 60-day grace period.",
      },
      {
        question: "Can my spouse work in the U.S. on an O-3 visa?",
        answer:
          "No. O-3 dependents — the spouse and unmarried children under 21 of the O-1 or O-2 — may not work in the United States. They may study full-time or part-time.",
      },
      {
        question: "Is the O-1 a dual-intent visa?",
        answer:
          "O-1 applicants must qualify for a temporary stay, but may also lawfully pursue permanent residence. Although O-1 is not among the statutory exceptions to INA 214(b), State Department guidance permits dual intent and does not require an unabandoned foreign residence. The 214(b) presumption still applies at the consulate. See the dual-intent section of the guide for the full explanation.",
      },
      {
        question: "How do my spouse and children apply for O-3 status?",
        answer:
          "Spouses and unmarried children under 21 apply for an O-3 visa separately at a U.S. consulate abroad ($205 each). If they are already in the United States, they extend or change status by filing Form I-539, with Form I-539A for co-applicants. Eligible family members may apply together using paper Form I-539 and pay one $470 filing fee; online applicants file individually and pay $420 per application. An approved I-129 does not itself approve dependents, and O-3 status does not authorize employment.",
      },
      {
        question: "O-1A vs O-1B — which one do I need?",
        answer:
          "O-1A is for extraordinary ability in the sciences, education, business, or athletics — one of the small percentage at the very top of the field, shown by a major, internationally recognized award or three of eight criteria. O-1B is for the arts (extraordinary ability shown by distinction) and for motion picture and television (extraordinary achievement), shown by a significant national or international award or nomination or three of six criteria. The classification follows the field and the work, not your preference. See the O-1A vs O-1B comparison in the guide for the full table.",
      },
      {
        question: "Do I need a job offer or an LCA for an O-1?",
        answer:
          "You need a U.S. petitioner — an employer, an agent, or your own separate company or LLC — and a defined event or activity with a contract and an itinerary where required. You do not need a Labor Condition Application or a prevailing-wage determination: the O-1 has no LCA requirement at all.",
      },
      {
        question: "Can I change employers on an O-1?",
        answer:
          "Yes, but the new employer must file a new I-129 petition — and you may not work for the new employer until it is approved. If the original petition was filed by an agent, the agent files an amended petition. A material change in the terms of employment also requires an amended I-129. For an artist or entertainer, additional performances or engagements may be added to the petition without an amended petition if they require an alien of O-1 caliber. There is no portability to an unrelated employer without a new petition.",
      },
      {
        question: "What happens if I lose my O-1 job?",
        answer:
          "USCIS does not treat you as out of status solely because employment ended, for up to 60 days or until your validity period ends, whichever is shorter, once during each authorized validity period — but you may not work during that grace period, and USCIS may shorten or eliminate it. DHS has proposed removing this grace period; it is still in effect. If employment ends for reasons other than your voluntary resignation, the employer and the petitioner, if different, are liable for the reasonable cost of your return transportation to your last place of residence before entry.",
      },
    ],
  },
  {
    slug: "e3-visa",
    title: "E-3 Visa 2026: The Complete Guide — Requirements, Fees, Cap, and the Green Card Path",
    excerpt:
      "The complete E-3 visa guide for 2026: who qualifies, the 10,500 annual cap that has never been reached, the $315 consular fee and $1,615 I-129 total, the LCA and prevailing-wage rules, premium processing, unlimited 2-year renewals, in-person interview rules (no Dropbox for E-3 since October 1, 2025), E-3D spouse work rights, and the green-card path — all verified against USCIS, State Department, and Department of Labor sources.",
    datePublished: "2026-11-26T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 45,
    tags: ["E-3 Visa", "Work Visas", "Green Card"],
    faqs: [
      {
        question: "What is the E-3 visa?",
        answer:
          "The E-3 is a nonimmigrant work visa for Australian nationals coming to the United States to work in a specialty occupation — a job that requires a bachelor's degree or its equivalent in a specific field. Congress created it in 2005. It requires a U.S. employer, a certified Labor Condition Application, and a prevailing-wage salary, but it has no lottery, a 10,500 annual cap that has never been reached, and renewals with no maximum stay.",
      },
      {
        question: "Who can apply for an E-3 visa?",
        answer:
          "You must be a national of Australia, hold a legitimate U.S. job offer in a specialty occupation, and possess the necessary academic or other qualifying credentials — a bachelor's degree or its equivalent in the specific specialty. Your employer must first obtain a certified Labor Condition Application from the Department of Labor. Your spouse and children do not need to be Australian to hold E-3D dependent status.",
      },
      {
        question: "Is there a lottery or annual cap for the E-3 visa?",
        answer:
          "There is no lottery. There is an annual cap of 10,500 principal E-3 visas, but it has never been reached — the issuance figures are in the cap section of the guide. Extensions with the same employer and all dependents are exempt from the cap. You can apply at any time of year.",
      },
      {
        question: "How much does the E-3 visa cost?",
        answer:
          "The consular visa fee is $315 per applicant (E category). The in-U.S. route's USCIS fees depend on the employer type — the worked totals are in the fees section of the guide. Premium processing is $2,965 extra for an adjudicative action within 15 business days. There is no $500 fraud prevention fee and no ACWIA fee on E-3 petitions.",
      },
      {
        question: "How long can I stay in the U.S. on an E-3 visa?",
        answer:
          "There is no maximum stay. Initial admission is up to 2 years, with extensions in increments of up to 2 years each and no maximum number of extensions. Each 2-year block requires a fresh Labor Condition Application. If your employment ends, USCIS may consider you to be maintaining E-3 status for up to 60 days during the petition validity period.",
      },
      {
        question: "Can my spouse work in the U.S. on an E-3D visa?",
        answer:
          "Yes. Since January 30, 2022, E-3D spouses are employment-authorized incident to status — they can work for any employer without a separate work permit. An EAD is optional, mainly as proof of work authorization. E-3D children under 21 may not work.",
      },
      {
        question: "Can an E-3 visa lead to a green card?",
        answer:
          "The E-3 is not a dual-intent visa — you must intend to depart when your E-3 status expires. But an E-3 application may not be denied solely because you have an approved PERM labor certification or a filed or approved immigrant petition. The practical green-card route is PERM followed by EB-2 or EB-3, while you keep renewing the E-3 in 2-year increments.",
      },
      {
        question: "What is the difference between the E-3 and the H-1B?",
        answer:
          "The E-3 is only for Australian nationals; the H-1B is open to any nationality. The E-3 has no lottery and a cap that has never been reached; the H-1B is capped at 85,000 and allocated by lottery. The E-3 has no maximum stay; the H-1B is limited to 6 years. The E-3D spouse can work from day one without an EAD; the H-4 spouse generally needs an EAD tied to an approved I-140. The H-1B is dual-intent; the E-3 is not. Both require an LCA and a prevailing-wage salary, and both charge $2,965 for premium processing.",
      },
      {
        question: "Do I need a job offer to apply for an E-3 visa?",
        answer:
          "Yes. The E-3 is employer-sponsored. You need a legitimate job offer from a U.S. employer in a specialty occupation, and the employer must first obtain a certified Labor Condition Application from the Department of Labor. There is no self-petition and no way to enter on E-3 status and then look for work.",
      },
      {
        question: "Can I change employers on an E-3 visa?",
        answer:
          "Yes. Your new employer must obtain a certified Labor Condition Application for the position and file a new Form I-129 petition, and the petition must be approved before you are authorized to work for the new employer — there is no H-1B-style portability. Alternatively, you can leave the United States and apply for a new E-3 visa at a consulate with the new employer's LCA and support letter. Changing employers counts against the 10,500 cap again, though the cap has never been reached.",
      },
    ],
  },
  {
    slug: "h1b-rfe-guide",
    title: "H-1B RFE Guide 2026: How to Respond, Deadlines & Rates",
    excerpt:
      "In fiscal year 2026 (FY2026 Q4 workbook), USCIS issued an RFE on 9.2% of H-1B petitions decided, and 82.7% of petitions that drew one were still approved — but since August 5, 2026, USCIS may deny without an RFE at all.",
    datePublished: "2026-12-01T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 29,
    tags: ["H-1B RFE", "Guides", "USCIS", "H-1B Guides"],
    faqs: [
      {
        question: "What is an H-1B RFE?",
        answer:
          "A Request for Evidence is a written notice from USCIS saying the record does not yet show eligibility for the H-1B petition, and listing the additional evidence it wants to see. It must identify the requirement not met, explain why the evidence falls short, and give examples of evidence that could fill the gap. It is not a denial.",
      },
      {
        question: "Does an RFE mean my H-1B will be denied?",
        answer:
          "No. In fiscal year 2026, 82.7% of H-1B petitions that drew an RFE were approved (FY2026 Q4 workbook; calculated from USCIS counts). But the odds are worse than without an RFE — petitions with no RFE were approved about 98.5% of the time — and 54.3% of H-1B denials in fiscal year 2026 followed an RFE (FY2026 Q4 workbook; calculated).",
      },
      {
        question: "How long do I have to respond to an H-1B RFE?",
        answer:
          "The deadline printed on the RFE controls, up to a legal maximum of 12 weeks (84 days). Mailed RFEs get 3 extra days. No extensions are possible. Since August 2026, some RFEs have carried response windows of about 30 days instead of 84, so read your own notice — do not assume the maximum applies.",
      },
      {
        question: "What is the H-1B RFE rate in 2026?",
        answer:
          "9.2% of H-1B petitions decided in fiscal year 2026 (October 1, 2025 – September 30, 2026; FY2026 Q4 workbook, published December 16, 2026) drew an RFE — 37,605 of 407,171 completions, and the quarterly rate did jump to 10.9% in FY2026 Q4 (calculated). The rate was 8.5% in fiscal year 2025 and 8.2% in fiscal year 2024, far below the fiscal year 2019 peak of 40.1%.",
      },
      {
        question: "Can USCIS deny my petition without issuing an RFE?",
        answer:
          "Yes. Since August 5, 2026 (Policy Alert PA-2026-05), USCIS may deny a benefit request without first issuing an RFE or a Notice of Intent to Deny when the record does not establish eligibility. The policy applies to all benefit requests, including Form I-129, and to cases already pending on August 5, 2026.",
      },
      {
        question: "Can I work while an RFE is pending?",
        answer:
          "An RFE does not itself stop work authorization. If your extension was timely filed, you may continue working for up to 240 days while it is pending under 8 CFR 274a.12(b)(20). If you are working on AC21 portability for a new employer, that authorization continues.",
      },
      {
        question: "Can I travel while an RFE is pending?",
        answer:
          "It is risky. Leaving the United States while an extension of stay is pending generally abandons the extension-of-stay request, and a pending RFE does not pause that. Avoid international travel while an extension is pending if you can, and never travel on a pending RFE response without your attorney's advice.",
      },
      {
        question: "What happens if I miss the RFE deadline?",
        answer:
          "The petition may be summarily denied as abandoned, denied based on the record, or denied for both reasons. There are no extensions — the regulation states that additional time 'may not be granted.' A denial for abandonment cannot be appealed, though a motion to reopen is possible.",
      },
      {
        question: "How much does responding to an RFE cost?",
        answer:
          "USCIS charges no fee for the RFE response itself. The costs are the attorney's fees for preparing the response and the cost of evidence such as credential evaluations and expert opinion letters, which vary by case. Premium processing ($2,965) is optional: it buys a 15-business-day adjudicative action after the response, not an approval.",
      },
      {
        question: "What is the difference between an RFE and a NOID?",
        answer:
          "An RFE says the record is incomplete and gives you up to 12 weeks to complete it. A Notice of Intent to Deny says USCIS intends to deny the petition unless you persuade it otherwise, and gives you a maximum of 30 days.",
      },
    ],
  },
  {
    slug: "dol-oig-h1b-perm-audit",
    title: "DOL OIG H-1B and PERM Audit 2026: What the Nationwide Audit Means for Employers and Workers",
    excerpt:
      "On December 4, 2026, the Labor Department's Inspector General announced a nationwide audit of the H-1B and PERM programs. The audit asks whether U.S. workers could fairly compete for PERM jobs certified for H-1B holders — but the memo behind it is far more cautious than the press release. Full timeline, the suspended employers including Kroger (December 10, 2026), the Cloudera and Instacart settlements, and what employers and workers should do now.",
    datePublished: "2026-12-05T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 30,
    tags: ["H-1B", "PERM", "Policy News"],
    faqs: [
      {
        question: "What is the DOL OIG H-1B and PERM audit?",
        answer:
          "An evaluation opened December 2, 2026, by the Labor Department's Office of Inspector General of the H-1B and Permanent Labor Certification programs. It asks whether U.S. workers could fairly compete for PERM job vacancies the department certified for foreign workers holding H-1B visas. It was announced publicly on December 4, 2026.",
      },
      {
        question: "Does the audit change any H-1B or PERM rule?",
        answer:
          "No. No regulation was amended on December 2 or December 4, 2026. The PERM overhaul is a separate proposal published November 17, 2026 (91 FR 73916), with comments due January 19, 2027. It is not in effect.",
      },
      {
        question: "Which companies are being audited?",
        answer:
          "None were named in the audit documents. The eight employers suspended from PERM on October 8, 2026 — Microsoft, Adobe, Cognizant, Infosys, Tata Consultancy Services, Wipro, HCL, and Capgemini — were named in a separate action, not in the audit. The audit evaluates the program; the investigation track is what examines companies.",
      },
      {
        question: "Does the audit affect my H-1B status or my PERM case?",
        answer:
          "Not by itself. The audit does not cancel visas, revoke approved petitions, or pause PERM for employers that were not named on October 8. If your PERM is with one of the eight suspended firms, that suspension — not the audit — is what pauses your case, and you should speak to an immigration attorney.",
      },
      {
        question: "What did the Inspector General find in Texas?",
        answer:
          "In August 2026, OIG field checks in Dallas found a multi-story building housing businesses 'linked to more than 500 approved H-1B applications' where many offices showed 'clear signs of inactivity: doors locked, lights off.' The release named no company and called no filing fraudulent. As the Inspector General told Fox News's The Ingraham Angle on December 4, an Irving building of about 36 offices accounted for 498 approved H-1B applications and he called the filings 'completely fraudulent.' The two figures are different statements from different dates and should not be merged.",
      },
      {
        question: "What is the difference between the audit and the investigation?",
        answer:
          "Auditors test how a program works and publish a report with recommendations. Investigators build cases — subpoenas, search warrants, referrals for prosecution. The OIG is running both tracks at once: the H-1B/PERM fraud investigation opened in July 2026, and the evaluation opened December 2, 2026. Only the investigation track can produce charges against a company.",
      },
      {
        question: "What is the difference between a suspension and a debarment?",
        answer:
          "A suspension is a temporary hold on processing PERM applications involving a named employer — initially up to 180 days under 20 CFR 656.31(b) — while an investigation runs. It is not a finding of fraud and not a denial. A debarment is a formal exclusion from the PERM program for up to 3 years under 20 CFR 656.31(f), or a negotiated agreement not to file PERM applications for a set period, as with Cloudera's two-year bar under its October 13 settlement (announced October 16).",
      },
      {
        question: "When will the audit report come out?",
        answer:
          "No date has been announced. OIG posts final reports publicly along with the agency's response to its recommendations. Watch the OIG's audit-projects page and this guide, which will be updated when the report lands.",
      },
    ],
  },
  {
    slug: "dol-prevailing-wage-rule-2026",
    title: "DOL Prevailing Wage Rule 2026: H-1B Pay Floors Published — Effective February 9, 2027",
    excerpt:
      "The DOL prevailing-wage final rule (RIN 1205-AC30) was published in the Federal Register on December 11, 2026 and takes effect February 9, 2027. It adopts the March 2026 proposal's percentile levels: Level I rises from the 17th to the 34th percentile and the average certified wage by about $14,000 a year — but only filings submitted on or after February 9, 2027 get the new levels.",
    datePublished: "2026-12-10T00:00:00+00:00",
    dateModified: "2026-12-30T00:00:00+00:00",
    readingMinutes: 13,
    tags: ["Prevailing Wage", "H-1B Salaries", "PERM"],
    faqs: [
      {
        question: "What is the DOL prevailing wage rule?",
        answer:
          "A Department of Labor final rule (RIN 1205-AC30) titled 'Improving Wage Protections for the Temporary and Permanent Employment of Certain Foreign Nationals in the United States.' It would raise all four prevailing-wage levels — the minimum wages employers must pay — for H-1B, H-1B1, E-3, and PERM cases.",
      },
      {
        question: "Has the prevailing wage rule taken effect?",
        answer:
          "Not yet. The final rule was published in the Federal Register on December 11, 2026 (FR Doc. 2026-25225) and takes effect February 9, 2027. Until then, the current wage levels — in place since 2005 — still govern every LCA and prevailing wage determination. Only filings submitted on or after February 9, 2027 get the new levels.",
      },
      {
        question: "What wage levels would the proposal set?",
        answer:
          "Under the final rule, published December 11, 2026 (FR Doc. 2026-25225): Level I (entry) from roughly the 17th to the 34th percentile, Level II from the 34th to the 52nd, Level III from the 50th to the 70th, and Level IV from the 67th to the 88th percentile of OEWS wages for the occupation and area. The final rule adopted the March 27, 2026 proposal's (91 FR 15454) percentile levels, so these are the final figures.",
      },
      {
        question: "How much would salaries have to rise?",
        answer:
          "DOL estimated the final rule would raise wages by about $14,000 per worker per year on average — a different figure from the roughly $10,191 gap DOL reported between average offered wages and average prevailing wages in its analysis. Level I would rise by about 33% on DOL's estimate. The exact increase varies by occupation and area — check your own occupation in DOL's wage search at flag.dol.gov.",
      },
      {
        question: "Does the rule affect workers already on H-1B?",
        answer:
          "Not retroactively. The final rule applies only to new filings: prevailing wage determination requests submitted to the OFLC National Prevailing Wage Center (NPWC) on or after February 9, 2027, and LCAs filed on or after that date, get the new levels. The rule does not separately address a prevailing wage request submitted before February 9, 2027 that is still pending on that date, so that case is unresolved until OFLC guidance says otherwise. Approved LCAs, determinations, and labor certifications are not reopened. However, if your employer files an H-1B extension, amendment, or change-of-employer (transfer) petition on or after the effective date, the new LCA required for that filing would be subject to the new wage levels.",
      },
      {
        question: "Does the rule affect PERM green card cases?",
        answer:
          "Yes. It covers PERM labor certification for EB-2 and EB-3 green cards as well as H-1B. In fiscal year 2024, 57.6% of PERM filings were for H-1B workers, so many of the same workers face a higher floor on both the H-1B and the green card side.",
      },
      {
        question: "When will the rule take effect?",
        answer:
          "February 9, 2027 — 60 days after the rule's December 11, 2026 publication in the Federal Register. That is the Congressional Review Act's minimum window for a major rule, and it lands ahead of the spring 2027 (FY 2028) H-1B cap season.",
      },
      {
        question: "What is OIRA review?",
        answer:
          "The White House Office of Information and Regulatory Affairs reviews significant federal rules before they can be published. Clearing OIRA is the last executive-branch step before a final rule appears in the Federal Register. It is not publication, and the rule has no legal effect until it is published with an effective date.",
      },
      {
        question: "Could the final rule be different from the March proposal?",
        answer:
          "No — not this time. The final rule adopted the March proposal's percentile levels, so the percentiles are the proposal's percentiles. DOL says the regulatory text is unmodified from the proposal; its transition statement covers requests and LCAs filed on or after February 9, 2027 and bars reopening previously approved cases, but does not separately address a request filed before that date and still pending then. Court challenges are still expected after publication, and a court could pause the rule before its effective date.",
      },
      {
        question: "What should I do now?",
        answer:
          "Workers: check your wage level — it is stated on your LCA, and DOL's wage search at flag.dol.gov shows the prevailing wage for your occupation and area. Employers: model the final rule's levels against your Level I and II population and speak to immigration counsel about filing timing. This guide is general information, not legal advice.",
      },
    ],
  },

  {
    slug: "h1b-visa-screening-executive-order-2026",
    title: "H-1B Visa Screening 2026: Trump's 'Foreign Extremism' Order Adds New Consular Checks",
    excerpt:
      "The December 9, 2026 order 'Protecting Americans from Foreign Extremism' tells consular officers to weigh eight conduct-and-belief categories in every visa adjudication — including H-1B and H-4 stamping. It names no countries, suspends nothing, and sets no guidance deadline. What it says, what it does not do, and how to prepare.",
    datePublished: "2026-12-12T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 10,
    tags: ["Visa Stamping", "H-1B Visa", "H-1B Stamping", "H-1B News"],
    faqs: [
      {
        question: "Does Executive Order 14442 apply to H-1B workers?",
        answer:
          "Indirectly, yes. The order never mentions H-1B, but Section 3(a) covers adjudication of visa applications generally, so an H-1B or H-4 worker applying for a visa stamp at a U.S. consulate is screened under its eight considerations. A worker already inside the United States in H-1B status who does not travel does not face a consular adjudication, and as of December 26, 2026 the order had not changed USCIS petition, extension, or cap processing; Section 4 only directs USCIS to adjust guidance under INA sections 103(a)(3) and 245(a), with no deadline and no guidance found as of that date.",
      },
      {
        question: "Is it risky to travel abroad for H-1B visa stamping now?",
        answer:
          "Travel for stamping now carries the added screening described above, on top of the online-presence review that has applied to H-1B and H-4 applicants since December 15, 2025. The order does not suspend H-1B visas or mandate refusal on any single factor — officers must consider the eight categories — but a consular officer who cannot yet decide eligibility can hold the case in administrative processing under INA section 221(g), with no statutory deadline. Build buffer time into travel plans, tell your employer the return date may move, and get case-specific advice from immigration counsel before traveling if anything in your history touches the eight categories.",
      },
      {
        question: "Will consular officers review my social media under this order?",
        answer:
          "The order itself does not mention social media. Separately, since December 15, 2025 the State Department has conducted an online-presence review of all H-1B and H-4 visa applicants and instructs them to set social media profiles to public during processing, and Form DS-160 requires disclosure of social media identifiers used in the past five years. Several Section 3(a) categories — expressed support, beliefs about government financial support, and hostility toward Americans — are the kind of thing that can appear in public posts, so applicants should assume public posts may be read, without deleting or hiding material, which can create a separate misrepresentation problem.",
      },
      {
        question: "When will State Department or USCIS guidance on the order be published?",
        answer:
          "The order sets no implementation deadline for either agency. As of December 26, 2026, our searches of state.gov and uscis.gov found no implementing guidance from the State Department or USCIS under Executive Order 14442, and law-firm alerts through December 21-22, 2026 likewise reported guidance still unpublished. That is a not-found-as-of-this-date finding, not a promise about when, or whether, guidance will issue; this guide will be updated when it publishes.",
      },
      {
        question: "Does the order revoke existing H-1B visas or ban travel?",
        answer:
          "No. The order suspends entry for no nationality and no visa category, names no countries, and does not revoke visas already issued. It governs how consular officers adjudicate new visa applications and directs future USCIS guidance. That is not a guarantee for any individual visa: under INA section 221(i) a consular officer may revoke an issued visa at any time in their discretion, and CBP decides admissibility at the port of entry.",
      },
    ],
  },
  {
    slug: "h1b-enforcement-accountability-act-2026",
    title: "H-1B Bill Would End H-4 Work Permits and Job Portability: What H.R. 11265 Actually Says",
    excerpt:
      "H.R. 11265, introduced December 8, 2026, would end H-4 spouse work permits (renewals and existing permits included), repeal H-1B job portability, and raise the exempt-worker threshold to $153,000 while scrapping the master's route. It is a bill, not law, with very little time left in this Congress. What the text says, and what DOL data shows about the threshold.",
    datePublished: "2026-12-13T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 11,
    tags: ["H-4 EAD", "H-1B Spouses", "H-4 Visa", "H-1B Grace Period"],
    faqs: [
      {
        question: "What is the H-1B Enforcement and Accountability Act of 2026?",
        answer:
          "H.R. 11265, a bill introduced in the House on December 8, 2026 by Rep. Beth Van Duyne of Texas and referred to the House Judiciary Committee. It would end H-4 spouse work permits, repeal H-1B job portability, raise the exempt-worker salary threshold from $60,000 to $153,000 while eliminating the master's degree route, and sharply increase employer penalties. It is a bill, not law — nothing in it is in effect.",
      },
      {
        question: "Would the bill end existing H-4 work permits?",
        answer:
          "Yes, as written. Section 9 bars DHS from granting, renewing, or extending work authorization for the spouse of any H principal, applies to applications already pending, and terminates existing permits at expiry or one year after enactment, whichever comes first. H-4 status itself would remain; only the right to work would end.",
      },
      {
        question: "What happens to H-1B portability under the bill?",
        answer:
          "Section 6 repeals INA section 214(n) entirely, so an H-1B worker changing employers could not start the new job until USCIS approved the new petition. Petitions filed before enactment would be grandfathered and keep portability. The separate 60-day grace period regulation would not automatically disappear.",
      },
      {
        question: "Is $153,000 a new minimum salary for all H-1B workers?",
        answer:
          "No. It redefines an 'exempt' worker, which matters only at H-1B-dependent and willful-violator employers that owe extra non-displacement and recruitment attestations for non-exempt workers. Today a worker is exempt at $60,000 or with a related master's degree; the bill requires at least $153,000 (inflation-adjusted every four years) and eliminates the master's route. Prevailing wage rules are unchanged.",
      },
      {
        question: "How many H-1B filings pay under $153,000?",
        answer:
          "In Department of Labor disclosure data for full-year FY2026, 332,478 of 492,934 certified H-1B filings with a reported wage — 67.45% — offered under $153,000, against only 2.01% under the current $60,000 line. The median offered wage across those certified filings is $128,003. Across Cognizant, Infosys, TCS, Wipro, and HCL combined, 95.21% of certified filings are under $153,000.",
      },
      {
        question: "What penalties does the bill create?",
        answer:
          "Willful violations rise from $5,000 to $100,000 per violation with debarment of at least five years; willful displacement from $35,000 to $250,000 with at least ten years. Document-fraud penalties rise to $1,000-$10,000 per document ($20,000-$50,000 for repeat offenders), DOL gets 30 days instead of 7 to review LCAs and can investigate without a complaint, and petition bans extend to shell and successor companies.",
      },
      {
        question: "How likely is the bill to pass?",
        answer:
          "Very unlikely in this Congress. It sits in the House Judiciary Committee with five cosponsors, all Republicans, no hearing scheduled, and the 119th Congress ends January 3, 2027 — unfinished bills die and must be reintroduced. The Senate would also need 60 votes. Similar efforts have failed before: the 2017-2021 attempt to rescind the H-4 EAD rule never produced a proposed rule, and a bipartisan 2017 threshold bill cleared committee but never reached the floor.",
      },
      {
        question: "Does anything change for H-1B and H-4 families today?",
        answer:
          "No. H-4 spouses who qualify can still apply for and renew work permits, portability still lets a worker start a new job on filing, and the exempt threshold is still $60,000 or a related master's degree. The bill is a statement of direction from one faction of the House, not a change in law.",
      },
    ],
  },
  {
    slug: "premium-processing-rule-2026",
    title: "Proposed Premium Processing Rule (2026): EB-1A & EB-1B Clocks Would Double, H-1B Clock Would Start Later — and USCIS Could Keep Your Fee",
    excerpt:
      "DHS's December 15, 2026 proposed rule would double EB-1A and EB-1B premium processing to 30 business days, start every premium clock only when all prerequisites are in, stop it for biometrics and interview notices, and let USCIS keep the $2,965 fee silently in far wider investigation cases — even with no findings. H-1B stays at 15 business days. It is a proposal, not in effect, with comments due February 16, 2027: what the text says.",
    datePublished: "2026-12-15T00:00:00+00:00",
    dateModified: "2026-12-26T00:00:00+00:00",
    readingMinutes: 10,
    tags: ["Premium Processing", "I-140", "H-1B RFE", "H-1B Visa Cost"],
    faqs: [
      {
        question: "Is H-1B premium processing becoming 30 business days?",
        answer:
          "No. Under DHS's December 15, 2026 proposed rule, the H-1B premium timeframe stays at 15 business days. Only EB-1A (extraordinary ability) and EB-1B (outstanding professors and researchers) I-140 petitions would move from 15 to 30 business days. What would change for H-1B is when the clock starts, what stops it, and when the fee is refunded.",
      },
      {
        question: "Is the premium processing rule in effect now?",
        answer:
          "No. It is a notice of proposed rulemaking (RIN 1615-AD25, Docket USCIS-2026-0562) published December 15, 2026, with a 60-day comment period running through February 16, 2027. The proposal states no effective date and no treatment for already-pending requests. A final rule, if DHS issues one after reviewing comments, would set both.",
      },
      {
        question: "When would the premium processing clock start under the proposal?",
        answer:
          "Only when USCIS has received all prerequisites for adjudication, the prescribed forms, and the fees — for every premium classification. Today that prerequisites condition applies only to newer categories such as EB-1C, EB-2 NIW, and F/M/J change of status; H-1B clocks start on form-and-fee receipt. Prerequisites means items clearly required at filing for the request to be complete, not enough evidence to prove eligibility.",
      },
      {
        question: "What stops the premium clock under the proposal?",
        answer:
          "An approval, denial, notice of intent to deny, or request for evidence — as today — plus two new actions: ordering a biometrics appointment notice or an interview notice. After an RFE/NOID response, biometrics submission, or interview completion, a new full timeframe would begin. Action would count on the date the officer records the decision or order, not the date the notice is mailed, though response deadlines still run from issuance.",
      },
      {
        question: "Could USCIS keep my premium processing fee?",
        answer:
          "Under the proposal, in far more cases than today. USCIS could retain the fee, miss the timeframe, and not notify the requester where a case touches fraud, criminal-activity, public-safety, national-security, or integrity investigations or audits, another federal agency's pause request, or a related U.S. civil action. No formal charges would be required, and the fee could be kept even if the investigation finds nothing and whatever the final decision. DHS data puts flagged cases at 0.08% of premium I-129 filings and 0.58% of premium I-140 filings in FY2021-FY2025.",
      },
      {
        question: "Does the proposal change premium processing fees?",
        answer:
          "No. Fees are unchanged by this proposal: $2,965 for most Form I-129 classifications including H-1B and for Form I-140, $2,075 for certain Form I-539 filings, and $1,780 for Form I-765 OPT categories and H-2B/R-1 petitions, effective since March 1, 2026.",
      },
      {
        question: "How can I comment on the proposed rule?",
        answer:
          "Only through Regulations.gov under Docket No. USCIS-2026-0562, during the 60-day comment period running through February 16, 2027, in English or with an English translation. DHS will not consider comments sent by mail, courier, hand delivery, or digital media, or emailed or mailed to agency officials, and submissions are posted publicly without change, including any personal information provided.",
      },
      {
        question: "What should H-1B employers do now?",
        answer:
          "Nothing changes today, so current filings proceed under current clocks. If the rule is finalized, plan buffer beyond the headline 15 business days: prerequisites wait, possible biometrics or interview stops with a fresh full clock, and possible RFE resets could add up to about 15 business days in certain cases by DHS's own estimate. Filing complete with every clearly-required item upfront would become more valuable, because an upfront gap would delay the clock itself.",
      },
    ],
  },
  {
    slug: "h1b-wage-level-salary-2027",
    title: "H-1B Wage Level Salary 2027: What Each Level Pays in Real FY 2026 Filings — and the February 9 Shift",
    excerpt:
      "Data study of 472,223 certified FY 2026 H-1B LCAs with a reported wage level: 58.9% sit at Level I-II, median offers run $86,154 (Level I) to $169,100 (Level IV), and Software Developer is 65.7% Level II. The LCA pool includes extensions, transfers, and cap-exempt filings, not cap registrations only. What the February 9, 2027 prevailing-wage floors would change if they take effect as scheduled — and our modeled Demotion Index estimate: 79.5% of OEWS-governed filings below the new floor (range 74.5–83.3%).",
    datePublished: "2026-12-19T00:00:00+00:00",
    dateModified: "2026-12-30T00:00:00+00:00",
    readingMinutes: 11,
    tags: ["Prevailing Wage", "H-1B Salaries", "H-1B Lottery", "H-1B Odds"],
    faqs: [
      {
        question: "What is an H-1B wage level?",
        answer:
          "It is the Department of Labor classification of where a job's offered wage falls in the OEWS wage distribution for that occupation and worksite area: Level I entry (about the 17th percentile today), Level II qualified (34th), Level III experienced (50th), and Level IV fully competent (67th). If the DOL final rule takes effect as scheduled on February 9, 2027, the levels move to the 34th, about the 52nd, about the 70th, and the 88th percentiles.",
      },
      {
        question: "What salary is Level II for H-1B in 2027?",
        answer:
          "There is no single national number: the level depends on the SOC code, worksite area, duties, and offered wage. In certified FY 2026 filings with a reported level, the median Level II offer was $112,500 overall, $126,901 for Software Engineer title-group filings and $112,923 for Software Developer. Those are market medians, not prevailing wages — check your occupation and area in the DOL wage search.",
      },
      {
        question: "How does wage level affect H-1B lottery odds?",
        answer:
          "Under the DHS wage-weighted selection rule (90 FR 60864, effective February 27, 2026), each registration is entered once at Level I, twice at Level II, three times at Level III, and four times at Level IV. DHS modeled selection chances of 15.29%, 30.58%, 45.87%, and 61.16% respectively, against 29.59% under the old random draw. These are DHS modeled estimates, not official selection rates — USCIS has not published FY 2027 selection rates by wage level.",
      },
      {
        question: "What share of H-1B filings are wage level 1?",
        answer:
          "In FY 2026, 89,233 of 472,223 certified H-1B LCAs with a reported wage level were Level I — 18.9%. Level II was 40.0%, Level III 20.2%, and Level IV 20.9%. Filings without a reported level (10.6% of certified cases) are excluded from these shares. The pool includes extensions, amendments, transfers, and cap-exempt filings, so it is broader and more experienced than a cap-registration cohort.",
      },
      {
        question: "Will my salary drop a wage level on February 9, 2027?",
        answer:
          "If the DOL rule takes effect as scheduled, the percentile behind each level rises 17-21 points, so an unchanged salary in the same occupation and area would generally classify lower than it does today — new Level I is priced at today's Level II percentile. Our modeled Demotion Index estimates 79.5% of OEWS-governed FY2026 filings (range 74.5-83.3%) sit below their February 9, 2027 floor, a modeled estimate from public BLS percentiles to be refreshed with the official DOL FLAG tables on February 9, 2027. A court could also pause the rule, as happened to the 2020 attempt.",
      },
      {
        question: "When is FY 2028 H-1B registration?",
        answer:
          "USCIS had not announced FY 2028 registration dates as of December 26, 2026. Registration is expected in March 2027 based on prior seasons; under 8 CFR 214.2(h)(8)(iii)(A)(3), USCIS must announce the period at least 30 days before it opens and keep it open at least 14 days. Any specific March date circulating online is an expectation, not an announcement.",
      },
      {
        question: "Which job titles are most exposed to the wage-level shift?",
        answer:
          "Titles concentrated at Level II. Software Developer filings were 65.7% Level II in certified FY 2026 LCAs with a reported level, with a Level II median offer of $112,923 and only 4.6% at Level IV. Data Engineer was 49.0% Level II. Software Engineer was more spread out, with 21.6% at Level IV.",
      },
      {
        question: "Does the February 2027 rule change existing H-1B approvals?",
        answer:
          "No. The final rule applies prospectively to prevailing wage requests and LCAs submitted on or after February 9, 2027. Approved LCAs and petitions are not reopened. New filings after that date — including cap petitions after FY 2028 selection, extensions, amendments, and transfers — would use the new levels if the rule is in effect.",
      },
      {
        question: "How can I check my own wage level?",
        answer:
          "Your level is stated on the LCA, and the DOL wage search shows prevailing wages by occupation and area. Our wage level checker estimates your level and the salary distance to the next level from FY 2026 title medians, using today's percentile structure — treat it as a current-rules estimate until the February 9, 2027 question is settled.",
      },
    ],
  },
{
  slug: "h1b-child-tax-credit-irs-final-rule-2026",
  title: "H-1B Child Tax Credit: IRS Rule Ends Refunded Portion (2026)",
  excerpt:
    "IRS final rule TD 10064 ends the refunded child tax credit for H-1B-only families from tax year 2026. Who still qualifies, joint-return exception, Schedule 3-A. Two lawsuits filed December 22-23, 2026 seek to block it; no stay as of December 26, 2026.",
  datePublished: "2026-12-22T00:00:00+00:00",
  dateModified: "2026-12-26T00:00:00+00:00",
  readingMinutes: 7,
  tags: ["Policy News", "Green Card", "H-1B Guides", "H-4 Visa"],
  faqs: [
    {
      question: "Can H-1B workers still claim the child tax credit in 2026?",
      answer:
        "Yes, in part. Under Treasury/IRS final regulations TD 10064 (December 21, 2026), an H-1B filer can still use the child tax credit and the other three covered credits to reduce income tax owed to zero. What stops is the refunded portion — the aggregate credit amount above tax liability — unless the filer, or one spouse on a joint return, is a U.S. citizen, U.S. national, or qualified alien such as a green card holder on the filing date.",
    },
    {
      question: "Is an H-1B worker a qualified alien under PRWORA?",
      answer:
        "No. Qualified alien is a closed statutory list in 8 U.S.C. 1641(b): lawful permanent residents, asylees, refugees, people paroled for at least one year, people granted withholding of removal, Cuban and Haitian entrants, certain Compact of Free Association residents, and certain abuse survivors. H-1B, H-4, L-1, F-1, TN, and E-3 status are not on the list, and U.S. tax residency does not change that.",
    },
    {
      question: "Does a pending green card application (I-485) qualify?",
      answer:
        "No. A pending adjustment of status application, an approved I-140, an approved PERM, and an employment authorization document do not make someone a qualified alien. Only actual lawful permanent residence counts. Status is tested on the date the return first claiming the credit is filed, so a green card approved before filing preserves the refunded portion. Approval after filing does not — Example 4 in each regulation section bars recovery through an amended return, because status is fixed when the credit is first claimed. Filing on extension (Form 4868, extension to file, not to pay) may be worth discussing with a tax professional if approval is close.",
    },
    {
      question: "My child is a U.S. citizen. Does that preserve the refund?",
      answer:
        "No. Eligibility for the refunded portion turns on the filer's status — or, on a joint return, at least one spouse being a citizen, national, or qualified alien. The child's citizenship and SSN still matter for claiming the child tax credit itself, but they do not satisfy the PRWORA test for the refunded portion.",
    },
    {
      question: "Which credits does the IRS final rule cover?",
      answer:
        "Four: the child tax credit including the additional child tax credit (section 24), the earned income credit (section 32), the American opportunity credit (section 25A), and the adoption credit (section 23). The premium tax credit for health insurance is not covered by this rule, and the Saver's Match was left to a separate rulemaking.",
    },
    {
      question: "When does the rule apply?",
      answer:
        "The final regulations were placed on public inspection December 21, 2026, are scheduled for Federal Register publication December 23, 2026, apply to tax years ending on or after publication — so tax year 2026 returns filed January to April 2027 are first affected — and formally take effect 60 days after publication.",
    },
    {
      question: "What is Schedule 3-A?",
      answer:
        "A new schedule attached to Form 1040, Federal Public Benefit. Part I calculates the refunded portion of the four credits; Part II asks whether you or your spouse is a U.S. citizen, U.S. national, or qualified alien, declared under penalty of perjury. A filer who does not claim a refunded portion can skip the status question. It is separate from Schedule 3. The IRS draft is dated June 24, 2026; use the final version for filing.",
    },
    {
      question: "Will my withholding refund also be blocked?",
      answer:
        "No. Excess tax withheld from pay is still refunded in full. The bar applies only to the portion of the four covered credits that exceeds income tax liability, calculated on the credits combined. That excess also cannot be credited against other tax debts or offset against non-tax federal debts for a non-qualified filer.",
    },
  ],
},
{
  slug: "january-2027-visa-bulletin",
  title: "January 2027 Visa Bulletin: India EB-2/EB-3 Advance 4 Months",
  excerpt:
    "January 2027 Visa Bulletin: India EB-2 advances to March 1, 2014 and EB-3 to May 22, 2014, rest-of-world EB-2 jumps to January 1, 2026, no retrogression. But do not wait for January to file — USCIS authorized Dates for Filing for December 2026, so EB-2 India priority dates before January 15, 2015 should file by December 31; USCIS confirmed on December 23, 2026 that January 2027 filings also use the Dates for Filing chart.",
  datePublished: "2026-12-23T00:00:00+00:00",
  dateModified: "2026-12-24T00:00:00+00:00",
  readingMinutes: 11,
  tags: ["Visa Bulletin", "Green Card", "EB-2", "Priority Dates"],
  faqs: [
    {
      question: "What is India EB-2's final action date in January 2027?",
      answer:
        "March 1, 2014 — advanced four months from November 1, 2013, where it had sat for three straight bulletins. Only EB-2 India applicants with a priority date earlier than March 1, 2014 can have a green card approved in January 2027.",
    },
    {
      question: "What is India EB-3's final action date in January 2027?",
      answer:
        "May 22, 2014 — advanced four months from January 22, 2014. EB-3 India remains a little under three months ahead of EB-2 India.",
    },
    {
      question: "Did any date retrogress in the January 2027 Visa Bulletin?",
      answer:
        "No employment-based final action date moved backward. The bulletin does warn that retrogression may be necessary in the upcoming months, because dates were advanced while immigrant visa issuance is slow.",
    },
    {
      question: "Which chart do I use to file my I-485 in January 2027?",
      answer:
        "As of December 23, 2026, USCIS had not announced which chart January adjustment-of-status applicants must use. Until USCIS posts otherwise at uscis.gov/visabulletininfo, the bulletin default is the Final Action Dates chart. USCIS authorized Dates for Filing for December 2026, so anyone already eligible under December filing cutoffs should file by December 31; USCIS decides each month, so check before filing in January.",
    },
    {
      question: "My EB-2 India priority date is December 2014. Should I wait for January 2027?",
      answer:
        "No — file in December 2026. Your green card cannot be approved yet, because December 2014 is later than the March 1, 2014 final action cutoff. But you are earlier than the January 15, 2015 Dates for Filing cutoff, and USCIS authorized the Dates for Filing chart for December 2026 employment-based filings, so you can file your I-485 by December 31, 2026, with Form I-693 medical included, instead of waiting for the January chart announcement.",
    },
    {
      question: "What is the difference between Final Action Dates and Dates for Filing?",
      answer:
        "Final Action Dates control when a green card can actually be approved and a visa number assigned. Dates for Filing control when you may submit your I-485 adjustment-of-status application early — only in months when USCIS says that chart may be used. Being able to file is not the same as being approved.",
    },
    {
      question: "Does the Visa Bulletin affect the H-1B lottery?",
      answer:
        "No. The Visa Bulletin governs immigrant visas (green cards). The H-1B lottery is a separate USCIS process for temporary work status. The bulletin matters once you are in the green card queue, not for lottery selection.",
    },
    {
      question: "When will the February 2027 Visa Bulletin come out?",
      answer:
        "Visa Bulletins are usually released in the middle of the month before they take effect, so expect the February 2027 bulletin in mid-January 2027.",
    },
  ],
},
  {
    slug: "h1b-obamacare-subsidies-ended-2027",
    title: "H-1B Obamacare Subsidies Ended Jan 1, 2027",
    excerpt:
      "From January 1, 2027, H-1B and H-4 family members can no longer get ACA Marketplace premium tax credits or cost-sharing savings under Public Law 119-21 section 71301. Green card holders, Cuban/Haitian entrants and COFA migrants still qualify; everyone else lawfully present pays full price. Employer coverage is untouched. General Open Enrollment runs to January 31, 2027 for February 1 coverage, but the separate notified-consumer special enrollment window is not a way back to subsidies for H-1B families — who each deadline is for, and what to check now.",
    datePublished: "2027-01-02T00:00:00+00:00",
    dateModified: "2027-01-02T00:00:00+00:00",
    readingMinutes: 16,
    tags: ["Health Insurance", "H-4 Visa", "H-1B Guides"],
    faqs: [
      {
        question: "Can H-1B and H-4 family members still buy Obamacare coverage in 2027?",
        answer:
          "Yes. CMS states that lawfully present noncitizens outside the three eligible categories remain eligible to enroll in a qualified health plan through the Marketplace, if otherwise eligible. What ended on January 1, 2027 is the money: no premium tax credit (including advance payments) and no income-based cost-sharing reductions for their coverage, so the plan is full price.",
      },
      {
        question: "Who still gets Marketplace subsidies from January 1, 2027?",
        answer:
          "U.S. citizens and nationals under the normal rules, and among noncitizens only lawful permanent residents (green card holders), Cuban and Haitian entrants, and Compact of Free Association migrants — each still subject to income rules: generally 100%–400% of the federal poverty line for the premium tax credit (the 400% cliff that returned for 2026), and a narrower 100%–250% on a Silver plan for income-based cost-sharing reductions.",
      },
      {
        question: "Does this affect insurance through my employer?",
        answer:
          "No. Section 71301 of Public Law 119-21 limits Marketplace premium tax credits and cost-sharing reductions. It does not change employer-sponsored coverage. In fact, the IRS rules already denied the premium tax credit for months when a person could enroll in affordable, minimum-value employer coverage — tested on the employee-only premium for the worker and on family-coverage cost for a spouse or dependent — so many H-1B employees with an employer offer had no Marketplace credit to lose. Being offered COBRA after a layoff does not by itself block the credit; enrolling in COBRA does. For 2027 plan years the affordability percentage is 10.22% of household income (IRS Rev. Proc. 2026-26), and losing a subsidy alone does not guarantee mid-year employer-plan enrollment — confirm HIPAA special enrollment and Section 125 election-change rights with HR before dropping Marketplace coverage.",
      },
      {
        question: "What are the two January 31, 2027 deadlines?",
        answer:
          "General Open Enrollment on HealthCare.gov runs through January 31, 2027 for everyone, including H-1B and H-4 families paying full price, with coverage generally starting February 1. Separately, there is an exceptional circumstances special enrollment period on the federal platform (FFE and SBE-FP states — the HealthCare.gov states; standalone State-based Marketplaces set their own mechanics), December 16, 2026 through January 31, 2027, for noncitizen consumers who lost APTC in auto re-enrollment because of the new rules and did not update their application by December 15, 2026 (the original January 1 plan-selection cutoff in CMS's November 25 memo, before the December extension moved January 1 selection to December 22, 2026). CMS says only consumers it notifies are eligible. It is aimed at people who are still eligible — green card holders, Cuban/Haitian entrants, COFA migrants — not at restoring credits for H-1B or H-4 status.",
      },
      {
        question: "We have a U.S. citizen child. Does the whole family lose savings?",
        answer:
          "Eligibility is person by person. The limit applies to the coverage of a noncitizen outside the three categories; a U.S. citizen child or spouse is not barred by it, though normal income and other rules still apply. Expect a split eligibility result in a mixed-status household and rely on the updated 2027 application's determination rather than splitting last year's credit by hand. A citizen child may also qualify for Medicaid or CHIP under state income and residency rules, and any APTC received must be reconciled on Form 8962 using Form 1095-A — from tax year 2026 there is no cap on repaying excess APTC.",
      },
      {
        question: "Our green cards are pending. Does a pending I-485 count?",
        answer:
          "No. The category is lawful permanent residents — people who have actually been granted permanent residence. An approved I-140, a pending I-485, or an employment authorization document does not put an H-1B or H-4 family member on the list. Savings under the normal rules become possible once permanent residence is granted.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

export function getRelatedPosts(slug: string, count = 3): BlogPostMeta[] {
  const current = getBlogPost(slug);
  const currentTags = new Set(
    (current?.tags ?? []).map((t) => t.toLowerCase())
  );
  const scored = blogPosts
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      shared: p.tags.filter((t) => currentTags.has(t.toLowerCase())).length,
    }));
  scored.sort((a, b) => {
    if (b.shared !== a.shared) return b.shared - a.shared;
    return b.post.datePublished.localeCompare(a.post.datePublished);
  });
  return scored.slice(0, count).map((s) => s.post);
}

export interface AuthorInfo {
  name: string;
  slug: string;
  role: string;
  image: string;
  path: string;
  bioShort: string;
  bioLong: string[];
  sameAs: string[];
}

export const AUTHOR: AuthorInfo = {
  name: "Muhammad Talha",
  slug: "muhammad-talha",
  role: "Founder, HireSkys",
  image: "/muhammad-talha.jpg",
  path: "/author/muhammad-talha",
  bioShort:
    "Founder of HireSkys. Muhammad Talha built VisaTalentUSA on official U.S. Department of Labor H-1B disclosure data — so international professionals can find real visa sponsors, real salaries, and honest lottery odds instead of rumors.",
  bioLong: [
    "Muhammad Talha is the founder of HireSkys, the remote-jobs platform behind VisaTalentUSA. He built VisaTalentUSA to turn the U.S. Department of Labor's public H-1B disclosure files — millions of Labor Condition Application records — into a searchable database anyone can use.",
    "His work focuses on the data behind U.S. work visas: which employers actually sponsor H-1B workers, what they pay, how wage levels affect the lottery, and how policy changes — the wage-weighted selection rule, the $100,000 fee — show up in real filing behavior. Every guide on this site is written from that filing data and checked against official USCIS and Department of Labor sources.",
  ],
  sameAs: ["https://www.hireskys.com"],
};

/**
 * Blog content store.
 *
 * Each post is structured per brief §7.2 — H1 → H2 → H3, FAQ at end,
 * Quick Answer (rendered automatically at the top via the [slug] route),
 * 800–1,500 words, internal links to 3+ relevant pages.
 *
 * In Phase 5+ this data ships with the bundle. When Sanity lands in a
 * follow-up, swap the `getPosts()` reader for a Sanity client call —
 * the post shape is purposefully CMS-friendly.
 */

export interface BlogSection {
  /** Section heading rendered as <h2>. */
  heading: string;
  /** Plain-text paragraphs for this section. */
  paragraphs: string[];
  /** Optional bullet list rendered after paragraphs. */
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Short subtitle / dek shown under the H1 */
  dek: string;
  /** 2–3 sentence "Quick Answer" — AI engines lift this verbatim. */
  quickAnswer: string;
  /** Featured image path under /public */
  image: string;
  category: "FCE / FMC" | "WSIB" | "MVA" | "Apex Vault" | "Senior Care" | "Corporate";
  tags: string[];
  datePublished: string; // ISO 8601
  dateModified?: string;
  /** Slug of the team member who authored the post (optional). */
  authorSlug?: string;
  authorName?: string;
  readingMinutes: number;
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  /** Slugs (relative paths) for "Related" cross-links at the bottom of the post. */
  relatedHrefs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-a-functional-capacity-evaluation-ontario-guide",
    title: "What Is a Functional Capacity Evaluation? A Complete Ontario Guide",
    dek: "Everything Ontario patients, case managers, and lawyers should know about FCEs — what they measure, when they're needed, and how to get one.",
    quickAnswer:
      "A Functional Capacity Evaluation (FCE) is a standardized, objective assessment of a person's ability to perform work-related physical tasks. It measures strength, range of motion, lifting and carrying capacity, balance, and endurance using validated protocols, and produces a written report accepted by WSIB, insurers, employers, and Ontario courts.",
    image: "/assets/therapy-shoulder.jpg",
    category: "FCE / FMC",
    tags: ["FCE", "WSIB", "MVA", "Disability"],
    datePublished: "2026-04-15",
    dateModified: "2026-04-27",
    authorName: "Apex Rehab Clinical Team",
    readingMinutes: 8,
    sections: [
      {
        heading: "What an FCE measures",
        paragraphs: [
          "An FCE captures a structured, multi-domain picture of physical capacity. The assessor follows a published, validated protocol so that the same patient assessed in two different clinics would receive comparable results — the foundation of medico-legal defensibility.",
          "At Apex Rehab the standard FCE battery covers strength testing (hand-grip dynamometry, lifting from floor, knuckle, and shoulder height), range of motion, sustained postural tolerance, balance and gait, and aerobic endurance. We also document validity and effort indicators throughout — these matter when the report is reviewed by an adjudicator who needs to know the data is reliable.",
        ],
        bullets: [
          "Strength: grip, lifting, carrying, push/pull",
          "Range of motion: cervical, lumbar, upper limb, lower limb",
          "Postural tolerance: sitting, standing, kneeling, squatting",
          "Balance and gait — quantitative and qualitative",
          "Aerobic capacity and recovery",
          "Pain response and validity / effort measures",
        ],
      },
      {
        heading: "When is an FCE used in Ontario?",
        paragraphs: [
          "Ontario referrals fall into four broad buckets. Workplace injury claims under WSIB — case managers fund FCEs to support return-to-work and benefit decisions. Long-term disability files — own-occupation to any-occupation transitions, fibromyalgia and chronic pain assessments. Motor vehicle accident files — including catastrophic impairment determinations under the SABS framework. And medico-legal litigation — both plaintiff and defence retain assessors for personal injury matters.",
          "Self-pay use is also growing — patients planning a return to demanding work after surgery, athletes documenting recovery, and corporate clients running pre-employment screens for safety-sensitive roles all use FCEs as objective baselines.",
        ],
      },
      {
        heading: "How long does an FCE take?",
        paragraphs: [
          "A full Ontario FCE takes 4–6 hours and is sometimes split across two days for patients with significant pain or fatigue limitations. The shorter Functional Movement Capacity (FMC) snapshot completes in under two hours and is ideal for wellness, athletic, and corporate baseline contexts where medico-legal weight isn't required. Use our FCE-vs-FMC decision tool if you're not sure which fits your file.",
        ],
      },
      {
        heading: "Coverage and billing",
        paragraphs: [
          "WSIB funds FCEs directly when the case manager opens the referral. We invoice WSIB with the claim number — no out-of-pocket cost to the worker. MVA insurers fund FCEs under the OCF-18 treatment plan structure once approved. LTD carriers pay directly under most major Canadian extended-health policies. Self-pay options start at $895 for the full FCE, with FMC snapshots from $295.",
        ],
      },
      {
        heading: "What you get back",
        paragraphs: [
          "The deliverable is a written report — typically 15–25 pages depending on file complexity — addressing the referrer's specific questions. It includes objective data tables, validity and effort scoring, normative comparisons, and a clinical opinion section that adjudicators can act on. Standard turnaround is 5 business days; rush 72-hour turnaround is available for litigation deadlines.",
          "At Apex Rehab every FCE is also archived in the Apex Vault Passport — so when the same patient is reassessed 12 or 24 months later, the new report compares directly against the original baseline. That's a meaningful advantage for active LTD files and long-running WSIB claims.",
        ],
      },
      {
        heading: "How to get an FCE in Mississauga or Brampton",
        paragraphs: [
          "Case managers, lawyers, IME companies, and physicians can submit a referral through our For Referrers portal. Self-referrals are accepted directly. A short intake call confirms the file's specific questions, the validity and capacity domains the report needs to cover, and turnaround requirements. Schedule typically opens within 10 business days of the referral, with rush slots reserved for litigation deadlines.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a referral to get an FCE?",
        a: "No, you don't legally need a referral — patients can self-refer. However, WSIB, MVA insurers, and LTD carriers usually require a case-manager-initiated referral so the assessment can be billed directly to them.",
      },
      {
        q: "Will an FCE hurt?",
        a: "An FCE pushes you to your safe maximum, not beyond it. Validity measures are built into the protocol so that pain-limiting effort is documented rather than penalized. Most patients describe the day as tiring rather than painful.",
      },
      {
        q: "Can the report be used in court?",
        a: "Yes. The Apex Rehab FCE is built for medico-legal defensibility — validity and effort measures, normative comparisons, expert-witness-grade opinion. Our assessors are available for clarification and, where warranted, testimony.",
      },
      {
        q: "What's the difference between FCE and FMC?",
        a: "An FCE (4–6 hours) is the full medico-legal-grade evaluation. An FMC (under 2 hours) is a faster baseline snapshot used for wellness, athletic, and corporate contexts where medico-legal weight isn't required.",
      },
      {
        q: "Can I be re-assessed later?",
        a: "Yes. Every Apex Rehab FCE is archived in the Apex Vault Passport. Reassessments compare directly against your prior baseline rather than starting from zero.",
      },
    ],
    relatedHrefs: [
      "/services/functional-capacity-evaluation",
      "/services/functional-movement-capacity",
      "/apex-vault",
      "/referrers/disability-case-managers",
      "/referrers/personal-injury-lawyers",
      "/mississauga-functional-capacity-evaluation",
    ],
  },
  {
    slug: "wsib-vs-extended-health-physiotherapy-ontario",
    title: "WSIB vs Extended Health: Which Covers Physiotherapy in Ontario?",
    dek: "How to figure out — fast — whether your physio visit gets billed to WSIB, your benefits plan, or out of pocket.",
    quickAnswer:
      "WSIB covers physiotherapy when the injury is workplace-related and a claim has been filed and accepted. Extended health benefits (EHB) cover physiotherapy for injuries and conditions that are not work-related, up to your plan's annual limit. If your injury is workplace-related you must use WSIB first — extended benefits will not cover what WSIB has accepted.",
    image: "/assets/service-wsib.jpg",
    category: "WSIB",
    tags: ["WSIB", "Extended Health", "Physiotherapy"],
    datePublished: "2026-04-08",
    dateModified: "2026-04-27",
    authorName: "Apex Rehab Clinical Team",
    readingMinutes: 7,
    sections: [
      {
        heading: "When WSIB applies",
        paragraphs: [
          "WSIB is Ontario's workplace injury insurance. If your injury occurred at work or arose out of work — including repetitive-strain conditions and recognized occupational illnesses — and your employer is a Schedule 1 or Schedule 2 employer, you go through WSIB. The clinic invoices WSIB directly with your claim number; you pay nothing out of pocket for accepted treatments.",
          "Extended health plans typically have an exclusion for workplace injuries. Even if your benefits cover physio, your insurer will deny the claim if WSIB applies. Always make sure the WSIB claim is open before you book on extended benefits.",
        ],
      },
      {
        heading: "When extended health benefits apply",
        paragraphs: [
          "EHBs cover non-work-related injuries and conditions. Soccer injury on the weekend? Extended health. Chronic neck pain from a desk you set up at home? Extended health. Most major Canadian carriers — Sun Life, Manulife, Canada Life, GreenShield, Blue Cross, Desjardins — offer direct billing to Apex Rehab so you don't pay upfront. Check our insurance checker tool to confirm direct-billing for your insurer.",
          "Coverage limits vary by plan. Common patterns: $500–$2,000 per year per person; sometimes per-visit caps; sometimes a percentage paid (e.g., 80%). Your benefits administrator can confirm the exact terms.",
        ],
      },
      {
        heading: "Can I use WSIB and EHB together?",
        paragraphs: [
          "Generally not for the same injury. WSIB has primary jurisdiction for workplace injuries; EHB will not pay what WSIB covers. Where they can stack: extended visits beyond the WSIB-funded scope (rare), or unrelated non-WSIB conditions treated on the same day.",
        ],
      },
      {
        heading: "What about MVA?",
        paragraphs: [
          "Motor vehicle accident injuries are funded under the SABS framework by the at-fault driver's insurer (or your own under no-fault rules), not WSIB or extended health. We submit the OCF-18 treatment plan to your auto insurer; once approved, treatment is fully funded. If you exhaust the SABS schedule, extended health may be available as a top-up.",
        ],
      },
      {
        heading: "Practical checklist",
        paragraphs: ["Before you book physiotherapy, run through this short checklist:"],
        bullets: [
          "Was the injury work-related? If yes — file a WSIB claim and use WSIB.",
          "Was the injury caused by an MVA? If yes — open an MVA claim with your auto insurer; we'll submit the OCF-18.",
          "Otherwise — use extended health. Check your plan's annual cap and direct-billing eligibility (use our checker).",
          "Always bring claim numbers, group/policy numbers, and certificate IDs to your first visit.",
        ],
      },
      {
        heading: "Apex Rehab's role",
        paragraphs: [
          "We bill WSIB directly with your claim number, submit OCF-18 to MVA insurers, and offer direct billing to most major extended-health carriers. If you're unsure which channel applies, call us at 647-259-7137 or use the insurance checker on the For Referrers page — we'll figure it out together before you book.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my employer have to know I'm using WSIB?",
        a: "Yes — WSIB requires the employer to be involved in the claim and the return-to-work plan. Your employer cannot retaliate against you for filing a legitimate claim; that's protected by Ontario's Occupational Health and Safety Act.",
      },
      {
        q: "What if my WSIB claim is denied?",
        a: "You can appeal the decision through WSIB's internal appeal process and ultimately to the Workplace Safety and Insurance Appeals Tribunal (WSIAT). In the meantime, extended health may cover treatment, but it depends on your plan's wording.",
      },
      {
        q: "Can I use my benefits if my employer doesn't have WSIB coverage?",
        a: "If your employer is not a Schedule 1 or 2 employer (rare in Ontario), the injury may not fall under WSIB. In that case extended benefits typically apply. Check with your benefits administrator and confirm with us before booking.",
      },
      {
        q: "How fast can WSIB approve treatment?",
        a: "Usually within a few business days for accepted claims. We start the rehabilitation plan after the claim number is confirmed; in many cases that's same-week.",
      },
      {
        q: "What if my benefits run out mid-rehab?",
        a: "We have several options: convert to self-pay, top up with HSA dollars if your plan offers them, or transition to a Tele-Rehab maintenance program at lower cost. Ask the front desk to map out a plan.",
      },
    ],
    relatedHrefs: [
      "/services/wsib-rehabilitation",
      "/services/motor-vehicle-accident-rehabilitation",
      "/services/physiotherapy",
      "/referrers/wsib-case-managers",
      "/brampton-wsib-rehabilitation",
      "/contact",
    ],
  },
  {
    slug: "navigating-mva-claim-ontario-step-by-step",
    title: "How to Navigate an MVA Claim in Ontario: A Step-by-Step Guide",
    dek: "From the day of the accident to OCF-18 approval — the practical checklist nobody hands you.",
    quickAnswer:
      "After a motor vehicle accident in Ontario, you have the right to physiotherapy and rehabilitation funded by the at-fault driver's auto insurer (or your own under no-fault rules) under the Statutory Accident Benefits Schedule (SABS). The first step is to file an OCF-1 application within 30 days, then your treating clinic submits an OCF-18 treatment plan. Once approved, treatment is fully funded.",
    image: "/assets/service-mva.jpg",
    category: "MVA",
    tags: ["MVA", "OCF-18", "SABS", "Insurance"],
    datePublished: "2026-04-01",
    dateModified: "2026-04-27",
    authorName: "Apex Rehab Clinical Team",
    readingMinutes: 9,
    sections: [
      {
        heading: "Step 1: Get checked, even if you feel fine",
        paragraphs: [
          "Whiplash and soft-tissue injuries can take 24–72 hours to declare themselves. See your family physician or visit a walk-in clinic within a few days, even if you feel okay at the scene. The clinical record from that visit becomes the foundation of your insurance claim.",
        ],
      },
      {
        heading: "Step 2: File the OCF-1 within 30 days",
        paragraphs: [
          "Ontario's Statutory Accident Benefits Schedule (SABS) requires you to file an Application for Accident Benefits (OCF-1) with the at-fault driver's auto insurer (or your own, under no-fault rules) within 30 days of the accident. Late filing can result in denial. Most insurers accept the form by email or fax; your insurance broker can help you submit it.",
        ],
      },
      {
        heading: "Step 3: Pick a treating clinic and start the OCF-18 process",
        paragraphs: [
          "Once the OCF-1 is filed, choose a physiotherapy or multi-disciplinary clinic to lead your rehabilitation. Apex Rehab routinely takes MVA referrals across Mississauga and Brampton. The clinic conducts an initial assessment and submits an OCF-18 (Treatment & Assessment Plan) to your insurer. The OCF-18 specifies the planned therapy, expected duration, and cost.",
          "Most insurers respond within 11 business days. Approved plans are billed directly to the insurer — you pay nothing out of pocket. Denials can be appealed; we work with your lawyer or with the License Appeal Tribunal (LAT) when needed.",
        ],
      },
      {
        heading: "Step 4: Document everything",
        paragraphs: [
          "Keep a daily log of pain levels, sleep, activities you can't do, and missed work. This becomes critical evidence later. Photograph injuries periodically. Save every receipt. If you're working with a personal injury lawyer, they'll guide you on what to document; if not, our intake form does.",
        ],
      },
      {
        heading: "Step 5: Stick with the rehab plan",
        paragraphs: [
          "Insurers monitor compliance. Missing appointments without good reason gives the insurer grounds to deny ongoing benefits. If you can't make a session, reschedule — don't no-show. Tele-Rehab is an option for sessions where mobility is limited, and our clinic has flexible evening and Saturday hours to fit your schedule.",
        ],
      },
      {
        heading: "Step 6: Know when to escalate",
        paragraphs: [
          "Two flags mean it's time to involve a personal injury lawyer if you haven't already: (1) the insurer denies your OCF-18 or cuts off benefits; (2) the medical evidence suggests catastrophic impairment, which unlocks much higher benefits caps. Our For Personal Injury Lawyers portal connects to the local PI bar for files that need legal representation.",
        ],
      },
      {
        heading: "Step 7: Long-term — Apex Vault and CAT determinations",
        paragraphs: [
          "Serious MVA injuries can take 18–24 months to plateau. Apex Vault Passport archives every assessment so that 12-month and 24-month reviews compare directly against your initial baseline. For potential catastrophic-impairment files, this longitudinal data is one of the most powerful tools your lawyer has.",
        ],
      },
    ],
    faqs: [
      {
        q: "What if I was at fault for the accident?",
        a: "Ontario operates under no-fault rules for accident benefits. You apply to your own auto insurer for treatment funding regardless of who was at fault. Tort (fault-based) claims for pain and suffering are separate.",
      },
      {
        q: "Can I see any clinic, or only certain ones?",
        a: "You can see any licensed clinic that accepts MVA files. Apex Rehab is set up for the OCF-18 workflow and handles direct billing to all major Ontario auto insurers.",
      },
      {
        q: "How long do MVA benefits last?",
        a: "It depends on the injury category under SABS. Minor injuries are capped at $3,500 of treatment under the Minor Injury Guideline. Non-minor injuries access higher caps; catastrophic injuries access millions in lifetime benefits. The OCF-18 process navigates these caps.",
      },
      {
        q: "Do I need a lawyer for an MVA claim?",
        a: "Not for straightforward minor-injury files. For non-minor or catastrophic files, especially when liability is contested or benefits are denied, a personal injury lawyer is strongly recommended.",
      },
      {
        q: "What if I miss the 30-day OCF-1 window?",
        a: "Late filings are sometimes accepted with a written explanation. Don't assume your file is dead — contact a personal injury lawyer immediately to assess whether the late-filing exception applies.",
      },
    ],
    relatedHrefs: [
      "/services/motor-vehicle-accident-rehabilitation",
      "/services/physiotherapy",
      "/services/medico-legal-assessments",
      "/referrers/personal-injury-lawyers",
      "/apex-vault",
      "/contact",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3) {
  return blogPosts.filter((p) => p.slug !== slug).slice(0, limit);
}

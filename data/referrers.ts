export type ReferrerRole =
  | "case-manager"
  | "lawyer"
  | "ime"
  | "employer"
  | "senior-care"
  | "physician"
  | "other";

export interface Referrer {
  slug: string;
  role: ReferrerRole;
  title: string;
  shortLabel: string;
  heroHeadline: string;
  heroIntro: string;
  painPoints: string[];
  deliverables: { title: string; body: string }[];
  typicalReferrals: string[];
  turnaround: string;
  billing: string;
  ctaLabel: string;
  downloadLabel: string;
  image: string;
  metaDescription: string;
}

const imgDisability = "/assets/service-wsib.jpg";
const imgWsib = "/assets/service-wsib.jpg";
const imgLawyers = "/assets/service-mva.jpg";
const imgIme = "/assets/service-mva.jpg";
const imgEmployers = "/assets/program-corporate-workshop.jpg";
const imgSeniorCare = "/assets/program-senior-balance.jpg";

export const referrers: Referrer[] = [
  {
    slug: "disability-case-managers",
    role: "case-manager",
    title: "Disability Case Managers",
    shortLabel: "Case Managers",
    heroHeadline: "Defensible FCE reports. Predictable turnaround. Direct billing.",
    heroIntro:
      "Apex Rehab delivers the objective functional assessments disability case managers need to adjudicate long-term disability files with confidence — FCE and FMC reports in 5 business days, archived in the Apex Vault for re-examination.",
    painPoints: [
      "Vague, subjective reports that won't survive a file review",
      "Turnaround times that break carrier SLAs",
      "Clinicians who won't write in the language of disability adjudication",
      "No longitudinal record — every new assessment starts from zero",
    ],
    deliverables: [
      { title: "Validated FCE or FMC", body: "Standardized, objective functional battery with effort and validity measures built in." },
      { title: "Adjudicator-ready report", body: "Written in the language of LTD policy wording — capacity, restrictions, prognosis, suitability for any occupation." },
      { title: "Longitudinal Vault record", body: "Re-examinations compare directly against baseline. No more starting over at 24-month any-occupation reviews." },
      { title: "Direct billing", body: "We invoice the carrier directly — no claim numbers to reconcile on your end." },
    ],
    typicalReferrals: [
      "Own-occupation to any-occupation transition reviews",
      "Chronic pain and fibromyalgia capacity assessments",
      "Psychiatric / cognitive claims needing functional overlay",
      "Return-to-work planning for active LTD files",
    ],
    turnaround: "5 business days standard · 72-hour rush available",
    billing: "Direct-bill to carrier (most major Canadian LTD insurers accepted)",
    ctaLabel: "Refer a File",
    downloadLabel: "Download Sample LTD FCE Report",
    image: imgDisability,
    metaDescription:
      "Defensible Functional Capacity Evaluations for disability case managers — 5-day turnaround, direct billing, and Apex Vault archival for re-examination.",
  },
  {
    slug: "wsib-case-managers",
    role: "case-manager",
    title: "WSIB Case Managers",
    shortLabel: "WSIB",
    heroHeadline: "WSIB-ready RTW and FCE reports from a Mississauga clinic that knows the system.",
    heroIntro:
      "Apex Rehab is built for WSIB case-managed files — we deliver Return to Work programs, FCE assessments, ergonomic assessments, and functional progress updates that align with WSIB case management workflows and adjudication language.",
    painPoints: [
      "Clinics that don't understand WSIB reporting conventions",
      "Delayed or incomplete RTW recommendations",
      "No objective benchmarking for progressive return",
      "Insufficient documentation of work-capacity milestones",
    ],
    deliverables: [
      { title: "Graded RTW program", body: "Structured 6–12 week programs with FCE baseline, work-hardening, and a documented return schedule." },
      { title: "WSIB-format reports", body: "RTW, FCE, and interim progress reports written in WSIB case management language and file structure." },
      { title: "Ergonomic assessments", body: "On-site or virtual workstation reviews with risk-rated remediation plans." },
      { title: "Direct invoicing", body: "We submit directly to WSIB with claim number — no intermediary billing from the worker." },
    ],
    typicalReferrals: [
      "Early-intervention RTW programs",
      "Labour Market Re-Entry (LMR) supporting assessments",
      "Functional Capacity Evaluations for benefits decisions",
      "Ergonomic assessments for modified-duties planning",
    ],
    turnaround: "5 business days standard · 72-hour rush available",
    billing: "Direct-bill to WSIB with claim number",
    ctaLabel: "Refer a WSIB File",
    downloadLabel: "Download Sample WSIB RTW Report",
    image: imgWsib,
    metaDescription:
      "WSIB Return to Work programs, FCEs, and ergonomic assessments from a Mississauga & Brampton clinic aligned with WSIB case management workflows.",
  },
  {
    slug: "personal-injury-lawyers",
    role: "lawyer",
    title: "Personal Injury Lawyers",
    shortLabel: "PI Lawyers",
    heroHeadline: "Medico-legal-grade assessments. Defensible under cross-examination.",
    heroIntro:
      "Apex Rehab provides personal injury counsel with objective, defensible functional assessments that hold up in cross-examination. Every report is built on validated testing, documented effort and validity measures, and Vault-archived datasets that can be re-examined months or years later.",
    painPoints: [
      "Reports that rely on subjective pain reports rather than objective data",
      "No validity or effort measures documented — cross-exam exposure",
      "Clinicians unwilling to testify or be cross-examined",
      "No way to demonstrate change over time",
    ],
    deliverables: [
      { title: "Medico-legal FCE", body: "Full 4–6 hour battery with validity, effort, and consistency measures documented in the report." },
      { title: "Catastrophic impairment support", body: "AMA Guides-aligned whole-person impairment and functional overlay for CAT determinations." },
      { title: "Expert opinion", body: "Clear, defensible opinion framed in the language of the legal or insurance context, addressing your specific file questions." },
      { title: "Re-examination capability", body: "Every dataset archived in the Apex Vault — if the file returns in 18 months, the baseline is already there." },
    ],
    typicalReferrals: [
      "Plaintiff and defence medico-legal assessments",
      "Catastrophic impairment determinations (MVA)",
      "Chronic pain and functional overlay files",
      "Return-to-work capacity for loss-of-income calculations",
    ],
    turnaround: "5 business days standard · 72-hour rush for litigation deadlines",
    billing: "Invoice to law firm or litigation trust account",
    ctaLabel: "Request Assessment",
    downloadLabel: "Download Sample Medico-Legal FCE",
    image: imgLawyers,
    metaDescription:
      "Medico-legal-grade Functional Capacity Evaluations for Ontario personal injury counsel — defensible, objective, Vault-archived for re-examination.",
  },
  {
    slug: "ime-companies",
    role: "ime",
    title: "IME Scheduling Companies",
    shortLabel: "IME",
    heroHeadline: "A predictable, high-quality assessment partner for your assessor network.",
    heroIntro:
      "Apex Rehab is a dedicated assessment partner for Ontario's IME scheduling market. Consistent turnaround, standardized report templates, validated testing protocols, and clinicians comfortable with the IME workflow. Add us to your rotating assessor list and files move.",
    painPoints: [
      "Assessor no-shows and late reports",
      "Inconsistent report quality across your network",
      "Clinics that can't accept both plaintiff and defence files",
      "No room for surge or rush files",
    ],
    deliverables: [
      { title: "Predictable scheduling", body: "Standing availability for IME files, including rush slots for litigation deadlines." },
      { title: "Standardized reporting", body: "Consistent template aligned with IME industry expectations — the same structure file after file." },
      { title: "Both sides of the aisle", body: "We accept plaintiff and defence-referred files with no conflict." },
      { title: "Volume pricing", body: "Preferred rates and dedicated account management for partner IME companies." },
    ],
    typicalReferrals: [
      "LTD, MVA, and WSIB IME files",
      "Catastrophic impairment assessments",
      "Functional overlay for psychological claims",
      "Re-examination and file-review requests",
    ],
    turnaround: "5 business days standard · 72-hour rush · guaranteed SLA for partner IMEs",
    billing: "Net-30 invoice to IME company",
    ctaLabel: "Partner With Us",
    downloadLabel: "Download Sample IME Report",
    image: imgIme,
    metaDescription:
      "Dedicated IME assessment partner in Mississauga & Brampton — predictable scheduling, standardized reporting, plaintiff and defence accepted.",
  },
  {
    slug: "employers-hr",
    role: "employer",
    title: "Employers & HR Departments",
    shortLabel: "Employers",
    heroHeadline: "Protect your workforce. Reduce WSIB exposure. Bring people back to work.",
    heroIntro:
      "Apex Rehab partners with Ontario employers on ergonomic assessments, pre-employment functional screens, early-intervention rehabilitation, and structured Return to Work programs — reducing WSIB exposure, lost-time days, and re-injury.",
    painPoints: [
      "Rising WSIB premiums and lost-time claims",
      "Workers returning too early (re-injury) or too late (claim duration)",
      "No objective data to support accommodation decisions",
      "Ergonomic risk discovered only after an injury",
    ],
    deliverables: [
      { title: "Ergonomic assessments", body: "On-site or virtual workstation reviews with risk-rated, prioritized remediation plans." },
      { title: "Pre-employment functional screen", body: "Validated physical-capacity screen matched to the job's physical demands — identifies risk before hire." },
      { title: "Early-intervention program", body: "Rapid-access rehabilitation for early soft-tissue complaints before they become WSIB claims." },
      { title: "Structured RTW programs", body: "FCE-anchored 6–12 week return-to-work programs with employer-facing progress reporting." },
    ],
    typicalReferrals: [
      "Annual ergonomic risk assessments for desk-based workforces",
      "Industrial workstation and lift-analysis reviews",
      "Pre-employment FMC for safety-sensitive roles",
      "Post-injury early-intervention rehabilitation",
    ],
    turnaround: "10 business days for workforce programs · 5 business days for individual assessments",
    billing: "Direct invoice to employer · volume agreements available",
    ctaLabel: "Book Workplace Assessment",
    downloadLabel: "Download Ergonomic Program Overview",
    image: imgEmployers,
    metaDescription:
      "Ergonomic assessments, pre-employment functional screens, and structured Return to Work programs for Ontario employers — reduce WSIB exposure and lost-time days.",
  },
  {
    slug: "senior-care-facilities",
    role: "senior-care",
    title: "Senior Care Facilities & LTC",
    shortLabel: "Senior Care",
    heroHeadline: "Fall-risk and gait assessments for retirement homes, LTC facilities, and home-care programs.",
    heroIntro:
      "Apex Rehab partners with retirement residences, long-term-care facilities, and home-care programs on validated fall-risk screening, quantitative gait analysis, and targeted intervention planning. Family-facing and staff-facing reports, plus annual re-assessment through the Apex Vault.",
    painPoints: [
      "Subjective 'looks steady' balance assessments with no data behind them",
      "Fall incidents with no documented prior risk assessment",
      "Family members asking 'why didn't you catch this earlier?'",
      "No longitudinal tracking of functional decline",
    ],
    deliverables: [
      { title: "Validated fall-risk screening", body: "Timed Up-and-Go, Berg Balance, Tinetti — scored, documented, and benchmarked." },
      { title: "Quantitative gait analysis", body: "Step length, cadence, symmetry, variability — objective data beyond clinician observation." },
      { title: "Home-environment review", body: "Where home-based, a structured review of lighting, flooring, bathroom, and stairs." },
      { title: "Annual Vault re-assessment", body: "Every resident's baseline archived; annual re-tests show decline or improvement instantly." },
    ],
    typicalReferrals: [
      "New-resident fall-risk baseline screening",
      "Post-fall mandatory re-assessment",
      "Annual functional-status review for LTC chart",
      "Family-requested independent assessment",
    ],
    turnaround: "On-site visits scheduled within 10 business days · 5-day report turnaround",
    billing: "Direct invoice to facility · home-care funded visits arranged separately",
    ctaLabel: "Schedule a Fall Risk Assessment",
    downloadLabel: "Download Senior Care Program Overview",
    image: imgSeniorCare,
    metaDescription:
      "Validated fall-risk and gait assessments for retirement homes, LTC facilities, and home-care programs across Mississauga & Brampton.",
  },
];

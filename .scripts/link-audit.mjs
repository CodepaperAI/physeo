// Link audit: visit every internal nav target, verify HTTP 200,
// and for the /programs tabs verify the expected panel is the active one.

const BASE = process.env.BASE_URL ?? "http://localhost:3003";

const navLinks = [
  "/",
  "/about",
  "/services",
  "/apex-vault",
  "/programs",
  "/referrers",
  "/team",
  "/blog",
  "/contact",
  "/book",
  "/book-appointment",
  "/privacy",
  "/terms",
  "/accessibility",
];

const serviceSlugs = [
  "physiotherapy", "chiropractic-care", "massage-therapy", "acupuncture",
  "naturopathic-medicine", "chiropody", "tele-rehab-services", "non-rmt-massage",
  "personalized-wellness", "osteopathy",
  "functional-capacity-evaluation", "functional-movement-capacity",
  "3d-movement-analysis", "ergonomic-assessment", "exopod-therapy",
  "grip-strength-assessment", "hrv-biometric-profiling", "fall-risk-gait-analysis",
  "motor-vehicle-accident-rehabilitation", "slip-and-fall-rehabilitation",
  "wsib-rehabilitation", "return-to-work", "return-to-sport", "medico-legal-assessments",
];

const referrerSlugs = [
  "disability-case-managers", "wsib-case-managers", "personal-injury-lawyers",
  "ime-companies", "employers-hr", "senior-care-facilities",
];

const programTabs = [
  { tab: "corporate", expectHeadline: "Reduce WSIB exposure" },
  { tab: "senior",    expectHeadline: "Fall prevention" },
  { tab: "rtw",       expectHeadline: "Structured, FCE-anchored" },
  { tab: "rts",       expectHeadline: "Biometric-anchored clearance" },
];

const localSeo = [
  "/mississauga-physiotherapy",
  "/brampton-physiotherapy",
  "/mississauga-functional-capacity-evaluation",
  "/brampton-wsib-rehabilitation",
];

const blogSlugs = [
  "what-is-a-functional-capacity-evaluation-ontario-guide",
  "wsib-vs-extended-health-physiotherapy-ontario",
  "navigating-mva-claim-ontario-step-by-step",
];

const teamSlugs = [
  "dr-mownigan-naganathan", "dr-karandish", "tapan-patel",
  "rajal-shah", "heer-barot", "dhruti-patel",
];

const expected301 = ["/services/exopod-services", "/corporate-health", "/seniorcare-tele-rehab"];

let ok = 0;
let bad = 0;
const failures = [];

async function checkStatus(url, expect = 200) {
  const res = await fetch(BASE + url, { redirect: "manual" });
  const got = res.status;
  if (got !== expect) {
    failures.push(`STATUS ${url}  expected ${expect}, got ${got}`);
    bad++;
  } else {
    ok++;
  }
}

async function checkContains(url, needle, label) {
  const res = await fetch(BASE + url);
  const html = await res.text();
  if (!html.includes(needle)) {
    failures.push(`MISSING-CONTENT ${label} ${url} — needle not found: "${needle.slice(0, 60)}…"`);
    bad++;
  } else {
    ok++;
  }
}

console.log("Top-level nav…");
for (const p of navLinks) await checkStatus(p);

console.log("Services…");
for (const s of serviceSlugs) await checkStatus(`/services/${s}`);

console.log("Referrers…");
for (const s of referrerSlugs) await checkStatus(`/referrers/${s}`);

console.log("Local SEO…");
for (const p of localSeo) await checkStatus(p);

console.log("Blog…");
for (const s of blogSlugs) await checkStatus(`/blog/${s}`);

console.log("Team…");
for (const s of teamSlugs) await checkStatus(`/team/${s}`);

console.log("Redirects…");
for (const p of expected301) await checkStatus(p, 308);

console.log("Programs tab pre-selection…");
for (const p of programTabs) {
  await checkStatus(`/programs?tab=${p.tab}`);
  await checkContains(`/programs?tab=${p.tab}`, p.expectHeadline, `programs?tab=${p.tab}`);
}

console.log("Special endpoints…");
for (const p of ["/sitemap.xml", "/sitemap-ai.xml", "/robots.txt", "/llms.txt"]) {
  await checkStatus(p);
}

console.log("");
console.log(`✅ ${ok} checks passed`);
console.log(`❌ ${bad} checks failed`);
if (failures.length) {
  console.log("\nFailures:");
  for (const f of failures) console.log(" - " + f);
  process.exit(1);
}

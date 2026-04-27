// Drive a real browser:
// 1. Open home
// 2. Hover the "Programs" nav button to open the dropdown
// 3. Wait for the dropdown panel to mount
// 4. Click each of the 4 sub-items
// 5. Verify the URL changes AND the right tab panel is visible after each click
//
// Also test direct deep-links and the legacy /corporate-health redirect.

import { chromium } from "@playwright/test";

const BASE = process.env.BASE_URL ?? "http://localhost:3003";

const expectations = [
  { item: "Corporate Health",         expectUrl: "/programs?tab=corporate", panel: "Reduce WSIB exposure", screenshot: "p-click-01-corporate.png" },
  { item: "Senior Care & TeleRehab",  expectUrl: "/programs?tab=senior",    panel: "Fall prevention",       screenshot: "p-click-02-senior.png" },
  { item: "Return to Work (RTW)",     expectUrl: "/programs?tab=rtw",       panel: "Structured, FCE-anchored", screenshot: "p-click-03-rtw.png" },
  { item: "Return to Sport (RTS)",    expectUrl: "/programs?tab=rts",       panel: "Biometric-anchored clearance", screenshot: "p-click-04-rts.png" },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await ctx.clearCookies();

// Suppress overlays that would intercept clicks during the test:
//   - cookie-consent banner (bottom-right, doesn't block but adds noise)
//   - exit-intent popup (full-screen overlay; triggers when the mouse passes the
//     viewport top edge, which Playwright's hover() can do unintentionally)
await ctx.addInitScript(() => {
  try {
    localStorage.setItem("apex-cookie-consent", "denied");
    localStorage.setItem("apex-exit-intent-shown", String(Date.now()));
  } catch {}
});

let pass = 0;
let fail = 0;
const errors = [];

for (const e of expectations) {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });

  // Hover Programs to mount the dropdown — there is exactly one Programs nav-link
  // (the footer has "Programs" too but it has no chevron, so we target the
  // navbar one by selecting the link with the trailing chevron icon).
  const programsTrigger = page
    .locator('nav a[href="/programs"]')
    .filter({ hasText: "Programs" })
    .first();
  await programsTrigger.hover();

  // Wait for the dropdown sub-item to appear in the DOM and stabilise.
  const subItem = page
    .locator(`a[href*="/programs?tab="]:has-text("${e.item}")`)
    .first();
  await subItem.waitFor({ state: "visible", timeout: 5000 });

  const href = await subItem.getAttribute("href");
  console.log(`   → about to click ${e.item}, href=${href}`);

  await Promise.all([
    page.waitForURL(/\/programs\?tab=/, { timeout: 8000 }).catch(() => {}),
    subItem.click(),
  ]);

  const url = new URL(page.url()).pathname + new URL(page.url()).search;
  const sawUrl = url === e.expectUrl;
  const html = await page.content();
  const sawPanel = html.includes(e.panel);

  await page.screenshot({ path: `.scripts/${e.screenshot}`, fullPage: false });

  if (sawUrl && sawPanel) {
    pass++;
    console.log(`✅ ${e.item} → ${url} (panel "${e.panel}" visible)`);
  } else {
    fail++;
    errors.push(`❌ ${e.item}: url=${url} (want ${e.expectUrl}) panel=${sawPanel}`);
  }
}

// Legacy redirects — direct navigation
console.log("\nLegacy redirects (browser-followed)…");
const legacy = [
  { from: "/corporate-health",     toEndsWith: "/programs?tab=corporate" },
  { from: "/seniorcare-tele-rehab", toEndsWith: "/programs?tab=senior" },
  { from: "/services/exopod-services", toEndsWith: "/services/exopod-therapy" },
];
for (const l of legacy) {
  await page.goto(BASE + l.from, { waitUntil: "networkidle" });
  const final = new URL(page.url()).pathname + new URL(page.url()).search;
  if (final === l.toEndsWith) {
    pass++;
    console.log(`✅ ${l.from} → ${final}`);
  } else {
    fail++;
    errors.push(`❌ ${l.from}: ended at ${final} (want ${l.toEndsWith})`);
  }
}

// Footer cross-page links — sample a few
console.log("\nFooter links from home…");
await page.goto(BASE + "/", { waitUntil: "networkidle" });
const footerSamples = [
  { name: "Privacy Policy", path: "/privacy" },
  { name: "Terms of Service", path: "/terms" },
  { name: "Accessibility", path: "/accessibility" },
];
for (const f of footerSamples) {
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(300);
  const link = page.locator(`footer a:has-text("${f.name}")`).first();
  await link.waitFor({ state: "visible" });
  await Promise.all([
    page.waitForURL(new RegExp(`${f.path}$`), { timeout: 8000 }).catch(() => {}),
    link.click(),
  ]);
  const final = new URL(page.url()).pathname;
  if (final === f.path) {
    pass++;
    console.log(`✅ footer → ${f.name} → ${final}`);
  } else {
    fail++;
    errors.push(`❌ footer ${f.name}: ${final}`);
  }
}

await browser.close();

console.log(`\n${pass} pass, ${fail} fail`);
if (errors.length) {
  for (const er of errors) console.log(er);
  process.exit(1);
}

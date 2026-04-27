import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3003";
const targets = [
  { url: "/privacy", name: "p5-01-privacy.png", scrollTo: 200 },
  { url: "/accessibility", name: "p5-02-accessibility.png", scrollTo: 200 },
  { url: "/book?service=functional-capacity-evaluation", name: "p5-03-book.png", scrollTo: 0 },
  { url: "/apex-vault", name: "p5-04-vault-tools.png", scrollTo: 4900 },
  { url: "/referrers", name: "p5-05-referrers-tools.png", scrollTo: 1800 },
  { url: "/", name: "p5-06-cookie-banner.png", scrollTo: 0, clearStorage: true },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
for (const t of targets) {
  if (t.clearStorage) {
    await ctx.clearCookies();
    await page.goto(base + "/", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => localStorage.clear());
  }
  await page.goto(base + t.url, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  if (typeof t.scrollTo === "number" && t.scrollTo > 0) {
    await page.evaluate((y) => window.scrollTo(0, y), t.scrollTo);
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: `.scripts/${t.name}`, fullPage: false });
  console.log("Saved", t.name);
}

// Mobile WhatsApp button check
const mobile = await browser.newContext({ viewport: { width: 414, height: 800 } });
const mp = await mobile.newPage();
await mp.goto(base + "/", { waitUntil: "networkidle" });
await mp.waitForTimeout(1000);
await mp.screenshot({ path: ".scripts/p5-07-mobile-whatsapp.png", fullPage: false });
console.log("Saved p5-07-mobile-whatsapp.png");

await browser.close();

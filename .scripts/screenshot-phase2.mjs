import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3003";
const targets = [
  { url: "/apex-vault", name: "p2-01-vault-hero.png", scrollTo: 0 },
  { url: "/apex-vault", name: "p2-02-vault-midpage.png", scrollTo: 2400 },
  { url: "/apex-vault", name: "p2-03-vault-pricing.png", scrollTo: 4200 },
  { url: "/services", name: "p2-04-services-tabs.png", scrollTo: 400 },
  { url: "/services/functional-capacity-evaluation", name: "p2-05-fce-detail.png", scrollTo: 0 },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
for (const t of targets) {
  await page.goto(base + t.url, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  if (typeof t.scrollTo === "number" && t.scrollTo > 0) {
    await page.evaluate((y) => window.scrollTo(0, y), t.scrollTo);
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: `.scripts/${t.name}`, fullPage: false });
  console.log("Saved", t.name);
}
await browser.close();

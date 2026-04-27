import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3003";
const targets = [
  { url: "/mississauga-physiotherapy", name: "p4-01-miss-physio.png", scrollTo: 200 },
  { url: "/mississauga-physiotherapy", name: "p4-02-miss-physio-map.png", scrollTo: 2400 },
  { url: "/brampton-wsib-rehabilitation", name: "p4-03-brampton-wsib.png", scrollTo: 200 },
  { url: "/mississauga-functional-capacity-evaluation", name: "p4-04-miss-fce.png", scrollTo: 0 },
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

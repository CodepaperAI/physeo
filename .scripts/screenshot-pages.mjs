import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3003";
const targets = [
  { url: "/", name: "01-home.png", scrollTo: 0 },
  { url: "/", name: "02-home-footer.png", scrollTo: "bottom" },
  { url: "/services/physiotherapy", name: "03-service-detail.png", scrollTo: 0 },
  { url: "/team", name: "04-team.png", scrollTo: 0 },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
for (const t of targets) {
  await page.goto(base + t.url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  if (t.scrollTo === "bottom") {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: `.scripts/${t.name}`, fullPage: false });
  console.log("Saved", t.name);
}
await browser.close();

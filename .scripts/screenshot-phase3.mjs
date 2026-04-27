import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3003";
const targets = [
  { url: "/referrers", name: "p3-01-referrers-hub.png", scrollTo: 200 },
  { url: "/referrers/personal-injury-lawyers", name: "p3-02-pi-lawyers.png", scrollTo: 0 },
  { url: "/referrers/personal-injury-lawyers", name: "p3-03-pi-lawyers-form.png", scrollTo: 1800 },
  { url: "/programs", name: "p3-04-programs-corporate.png", scrollTo: 200 },
  { url: "/programs?tab=senior", name: "p3-05-programs-senior.png", scrollTo: 200 },
  { url: "/programs?tab=rts", name: "p3-06-programs-rts.png", scrollTo: 200 },
  { url: "/services/return-to-work", name: "p3-07-rtw-service.png", scrollTo: 0 },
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

import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://localhost:3003";
const targets = [
  { url: "/blog", name: "p6-01-blog-listing.png", scrollTo: 200 },
  { url: "/blog/what-is-a-functional-capacity-evaluation-ontario-guide", name: "p6-02-fce-post-top.png", scrollTo: 0 },
  { url: "/blog/what-is-a-functional-capacity-evaluation-ontario-guide", name: "p6-03-fce-post-quickanswer.png", scrollTo: 700 },
  { url: "/blog/wsib-vs-extended-health-physiotherapy-ontario", name: "p6-04-wsib-post.png", scrollTo: 600 },
  { url: "/blog/navigating-mva-claim-ontario-step-by-step", name: "p6-05-mva-post-faq.png", scrollTo: 3600 },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await ctx.clearCookies();
await page.goto(base + "/", { waitUntil: "domcontentloaded" });
await page.evaluate(() => localStorage.setItem("apex-cookie-consent", "denied"));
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

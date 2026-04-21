import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3000/";
const out = process.argv[3] ?? "hero.png";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: out, fullPage: false });
await browser.close();
console.log("Saved", out);

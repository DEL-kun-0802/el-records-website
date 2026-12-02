import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-sandbox"]
});

const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on("pageerror", error => errors.push(error.message));

try {
  const response = await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  if (!response?.ok()) throw new Error(`Homepage returned HTTP ${response?.status()}`);
  await page.waitForSelector(".release-card", { timeout: 15000 });

  const cards = await page.locator(".release-card").count();
  if (cards !== 18) throw new Error(`Expected 18 release cards; found ${cards}`);

  const worldButtons = await page.locator(".world-open button").count();
  if (worldButtons !== 18) throw new Error(`Expected 18 world-entry controls; found ${worldButtons}`);

  const hasEcholumen = await page.locator("body").innerText().then(text => /ECHOLUMEN/i.test(text));
  if (hasEcholumen) throw new Error("ECHOLUMEN unexpectedly appears in public catalogue");

  await page.locator(".release-card").filter({ has: page.locator(".world-open button") }).first().locator(".world-open button").click();
  await page.waitForFunction(() => document.querySelector("#worldExperience")?.classList.contains("is-open"), null, { timeout: 10000 });
  await page.waitForFunction(() => {
    const canvas = document.querySelector("#worldCanvas");
    return canvas && canvas.width > 0 && canvas.height > 0;
  }, null, { timeout: 15000 });

  const canvasBox = await page.locator("#worldCanvas").boundingBox();
  if (!canvasBox || canvasBox.width < 100 || canvasBox.height < 100) throw new Error("3D canvas did not receive a visible layout");

  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.querySelector("#worldExperience")?.getAttribute("aria-hidden") === "true");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector(".release-card", { timeout: 15000 });
  const mobileButton = page.locator(".world-open button").first();
  if (!(await mobileButton.isVisible())) throw new Error("World-entry control is not visible on mobile viewport");

  if (errors.length) throw new Error("Browser errors: " + errors.join(" | "));
  console.log(JSON.stringify({ ok: true, releaseCards: cards, worldButtons, desktop3DCanvas: true, escapeClose: true, mobileEntryVisible: true }));
} finally {
  await browser.close();
}

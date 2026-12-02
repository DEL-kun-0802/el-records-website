import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-sandbox"]
});

const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on("pageerror", error => { if (!error.message.includes("[Cloudflare Turnstile] Error: 110200.")) errors.push(error.message); });
// Force the authored fallback scenes so the smoke test also covers the no-asset-network path.
await page.route("https://cdn.3dassets.dev/**", route => route.abort());
await page.route("https://open.spotify.com/embed/**", route => route.abort());

try {
  const response = await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  if (!response?.ok()) throw new Error(`Homepage returned HTTP ${response?.status()}`);
  await page.waitForSelector(".release-card", { timeout: 15000 });
  const skipIntro = page.locator("#skipIntro");
  if (await skipIntro.isVisible()) {
    await skipIntro.click();
    await page.waitForFunction(() => !document.querySelector("#portalIntro"), null, { timeout: 5000 });
  }

  const cards = await page.locator(".release-card").count();
  if (cards !== 18) throw new Error(`Expected 18 release cards; found ${cards}`);

  const buttons = page.locator(".world-open button");
  const worldButtons = await buttons.count();
  if (worldButtons !== 18) throw new Error(`Expected 18 world-entry controls; found ${worldButtons}`);

  const hasEcholumen = await page.locator("body").innerText().then(text => /ECHOLUMEN/i.test(text));
  if (hasEcholumen) throw new Error("ECHOLUMEN unexpectedly appears in public catalogue");

  for (let i = 0; i < worldButtons; i++) {
    await buttons.nth(i).click();
    await page.waitForFunction(() => document.querySelector("#worldExperience")?.classList.contains("is-open"), null, { timeout: 10000 });
    await page.waitForFunction(() => document.querySelector("#worldLoader")?.classList.contains("is-hidden"), null, { timeout: 15000 });
    if (i === 0) {
      await page.waitForFunction(() => document.querySelector("#worldCanvas")?.dataset.characterAsset === "succubus", null, { timeout: 20000 });
  const mobileReviewShot = await page.locator("#worldCanvas").screenshot({ type: "jpeg", quality: 58, timeout: 10000 });
  console.log("SUCCUBUS_MOBILE_REVIEW:" + mobileReviewShot.toString("base64"));
  console.log("MOBILE_CHARACTER_SCREENSHOT_CAPTURED");
      const clips = await page.locator("#worldCanvas").evaluate(el => ({ idle: el.dataset.characterIdleClip, greeting: el.dataset.characterGreetingClip }));
      if (clips.idle !== "Sit idle (chair)" || clips.greeting !== "Wave") throw new Error(`Unexpected Succubus clips: ${JSON.stringify(clips)}`);
      const reviewShot = await page.locator("#worldCanvas").screenshot({ type: "jpeg", quality: 58, timeout: 10000 });
      console.log("SUCCUBUS_DESKTOP_REVIEW:" + reviewShot.toString("base64"));
      console.log("DESKTOP_CHARACTER_SCREENSHOT_CAPTURED");
    }
    const canvas = await page.locator("#worldCanvas").boundingBox();
    if (!canvas || canvas.width < 100 || canvas.height < 100) throw new Error(`World ${i + 1} did not create a visible 3D canvas`);
    await page.locator("#worldExplore").click();
    if (i === 0) await page.waitForFunction(() => document.querySelector("#worldCanvas")?.dataset.characterActiveClip === "Wave", null, { timeout: 3000 });
    await page.waitForFunction(() => document.querySelector("#worldMediaPanel")?.classList.contains("is-visible"), null, { timeout: 3000 });
    const trackItems = await page.locator("#worldMediaTracklist li").count();
    const player = await page.locator("#worldMediaPlayer iframe").count();
    if (!trackItems || !player) throw new Error(`World ${i + 1} did not reveal its tracklist and Spotify player`);
    await page.locator("#worldMediaClose").click();
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.querySelector("#worldExperience")?.getAttribute("aria-hidden") === "true");
  }

  console.log("DESKTOP_ALL_WORLDS_COMPLETE");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector(".release-card", { timeout: 15000 });
  if (!(await page.locator(".world-open button").first().isVisible())) {
    throw new Error("World-entry control is not visible on mobile viewport");
  }
  await page.locator(".world-open button").first().click();
  await page.waitForFunction(() => document.querySelector("#worldExperience")?.classList.contains("is-open"), null, { timeout: 10000 });
  await page.waitForFunction(() => document.querySelector("#worldCanvas")?.dataset.characterAsset === "succubus", null, { timeout: 20000 });
  await page.locator("#worldExplore").click();
  await page.waitForFunction(() => document.querySelector("#worldCanvas")?.dataset.characterActiveClip === "Wave", null, { timeout: 3000 });
  const mobileCanvas = await page.locator("#worldCanvas").boundingBox();
  if (!mobileCanvas || mobileCanvas.width < 300) throw new Error("Succubus world canvas did not fit the mobile viewport");
  console.log("MOBILE_CHARACTER_GREETING_COMPLETE");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.querySelector("#worldExperience")?.getAttribute("aria-hidden") === "true");

  if (errors.length) throw new Error("Browser errors: " + errors.join(" | "));
  console.log(JSON.stringify({ ok: true, releaseCards: cards, worldButtons, allWorldsOpened: true, allWorldMediaRevealed: true, escapeClose: true, mobileEntryVisible: true }));
} finally {
  await browser.close();
}

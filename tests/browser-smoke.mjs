import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-sandbox"]
});
const errors = [];
await mkdir("artifacts", { recursive: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on("pageerror", error => { if (!error.message.includes("[Cloudflare Turnstile] Error: 110200.")) errors.push(error.message); });

try {
  const response = await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  if (!response?.ok()) throw new Error(`Homepage returned HTTP ${response?.status()}`);
  await page.waitForSelector("#releaseGrid .release", { state: "attached", timeout: 15000 });

  const cards = page.locator("#releaseGrid .release");
  const cardCount = await cards.count();
  if (cardCount !== 17) throw new Error(`Expected 17 cinematic worlds; found ${cardCount}`);

  const trackCount = await page.locator("#tracklist li").count();
  if (trackCount !== 30) throw new Error(`Expected 30 ECHOLUMEN tracks; found ${trackCount}`);

  const explore = page.locator("#exploreWorld");
  const frame = page.locator("#viewerFrame");
  if (await page.locator("#worlds").isVisible()) throw new Error("Catalogue must remain hidden before crossing the Black Hole");
  if (await page.locator("header").isVisible()) throw new Error("Site navigation must remain hidden on the standalone Black Hole screen");
  if (await page.locator("#enterWorld").count()) throw new Error("Separate Enter World action must be removed");
  if (await explore.count() !== 1 || await explore.isDisabled()) throw new Error("Explore the World must be the single available world action");
  if (await frame.evaluate(el => el.classList.contains("revealed"))) throw new Error("Initial preview should remain veiled");
  const protagonist = page.locator("#viewerFrame .echolumen-figure");
  await page.waitForFunction(() => {
    const image = document.querySelector("#viewerFrame .echolumen-figure");
    return image && image.complete && image.naturalWidth > 0;
  }, null, { timeout: 10000 });
  if (await protagonist.evaluate(el => el.hidden)) throw new Error("ECHOLUMEN protagonist layer should be visible in its own world");
  const protagonistFilter = await protagonist.evaluate(el => getComputedStyle(el).filter);
  if (protagonistFilter.includes("blur")) throw new Error("ECHOLUMEN protagonist artwork must remain crisp in the live preview");

  await page.locator("#enterPortal").click();
  await page.waitForFunction(() => !document.body.classList.contains("portal-gate") && document.querySelector(".portal")?.hidden);
  if (!(await page.locator("#worlds").isVisible())) throw new Error("Catalogue did not appear after crossing the Black Hole");
  const vaultForm = page.locator("#vaultForm");
  if (await vaultForm.count() !== 1 || !(await vaultForm.isVisible())) throw new Error("Promotional Download Vault form is missing");
  if (await page.locator("#vaultEmail").getAttribute("type") !== "email") throw new Error("Vault email field must use email validation");
  if (await page.locator("#vaultMarketing").isChecked()) throw new Error("Optional marketing consent must be unchecked by default");
  if (await page.locator(".cf-turnstile").count() !== 1) throw new Error("Vault Turnstile challenge is missing");

  await cards.first().click();
  if (!(await cards.first().getAttribute("aria-pressed") === "true")) throw new Error("Selected world is not marked as pressed");
  await page.screenshot({ path: "artifacts/portal-desktop.png", fullPage: true });

  for (let i = 0; i < cardCount; i++) {
    const card = cards.nth(i);
    await card.click();
    const name = (await card.locator("h3").innerText()).trim();
    const title = (await page.locator("#viewerHeading").innerText()).trim();
    if (name !== title) throw new Error(`World selection mismatch at ${i + 1}: ${name} / ${title}`);
    if (await page.locator("#enterWorld").count()) throw new Error("Enter World action must not reappear between releases");
    const figureHidden = await protagonist.evaluate(el => el.hidden);
    if (figureHidden !== (i !== 0)) throw new Error(`Protagonist layer leaked across worlds at world ${i + 1}`);
    const blueStage = page.locator("#viewerFrame .blue-passage-stage");
    const redStage = page.locator("#viewerFrame .vocal-fire-stage");
    const blackStage = page.locator("#viewerFrame .blackfire-stage");
    const glitchStage = page.locator("#viewerFrame .glitch-stage");
    const loversStage = page.locator("#viewerFrame .lost-lovers-stage");
    const memoryStage = page.locator("#viewerFrame .fractured-stage");
    const nightWavesStage = page.locator("#viewerFrame .night-waves-stage");
    const mothFlameStage = page.locator("#viewerFrame .moth-flame-stage");
    const intoxicationSingleStage = page.locator("#viewerFrame .intox-single-stage");
    const impersonationStage = page.locator("#viewerFrame .impersonation-stage");
    const finalMessageStage = page.locator("#viewerFrame .final-message-stage");
    const eraStage = page.locator("#viewerFrame .era-stage");
    const lostGraveStage = page.locator("#viewerFrame .lost-grave-stage");
    const intoxicationAlbumStage = page.locator("#viewerFrame .intoxication-stage");
    const rayOfHopeStage = page.locator("#viewerFrame .ray-hope-stage");
    const towerOfPowerStage = page.locator("#viewerFrame .tower-power-stage");
    if (await blueStage.evaluate(el => el.hidden) !== (i !== 2)) throw new Error("Blue Passage stage visibility mismatch");
    if (await redStage.evaluate(el => el.hidden) !== (i !== 3)) throw new Error("Vocals Realms stage visibility mismatch");
    if (await blackStage.evaluate(el => el.hidden) !== (i !== 4)) throw new Error("In Darkness stage visibility mismatch");
    if (await glitchStage.evaluate(el => el.hidden) !== (i !== 5)) throw new Error("Closed Dreams stage visibility mismatch");
    if (await loversStage.evaluate(el => el.hidden) !== (i !== 6)) throw new Error("Lost Lovers stage visibility mismatch");
    if (await memoryStage.evaluate(el => el.hidden) !== (i !== 7)) throw new Error("Fractured Memory stage visibility mismatch");
    if (await nightWavesStage.evaluate(el => el.hidden) !== (i !== 8)) throw new Error("Night Waves stage visibility mismatch");
    if (await mothFlameStage.evaluate(el => el.hidden) !== (i !== 9)) throw new Error("Moth To A Flame stage visibility mismatch");
    if (await intoxicationSingleStage.evaluate(el => el.hidden) !== (i !== 10)) throw new Error("INTOXICATION single stage visibility mismatch");
    if (await impersonationStage.evaluate(el => el.hidden) !== (i !== 11)) throw new Error("Impersonation stage visibility mismatch");
    if (await finalMessageStage.evaluate(el => el.hidden) !== (i !== 12)) throw new Error("Final Message stage visibility mismatch");
    if (await eraStage.evaluate(el => el.hidden) !== (i !== 13)) throw new Error("ERA stage visibility mismatch");
    if (await lostGraveStage.evaluate(el => el.hidden) !== (i !== 14)) throw new Error("Lost Grave stage visibility mismatch");
    if (await rayOfHopeStage.evaluate(el => el.hidden) !== (i !== 15)) throw new Error("Ray Of Hope stage visibility mismatch");
    if (await towerOfPowerStage.evaluate(el => el.hidden) !== (i !== 16)) throw new Error("Tower Of Power stage visibility mismatch");
    if (await intoxicationAlbumStage.evaluate(el => el.hidden) !== (i !== 1)) throw new Error("INTOXICATION album stage visibility mismatch");
    await explore.click();
    if (!(await frame.evaluate(el => el.classList.contains("revealed")))) throw new Error(`Explore did not reveal world ${i + 1}`);
    const hint = await page.locator("#viewerHint").innerText();
    if (!hint.includes("SIGNATURE EXPLORE SEQUENCE ACTIVATED")) throw new Error(`Explore event did not activate for world ${i + 1}`);
    if (i === 2 && !(await blueStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Blue Passage fire did not awaken on Explore");
    if (i === 3 && !(await redStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Vocals Realms spiral did not awaken on Explore");
    if (i === 4 && !(await blackStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("In Darkness blackfire did not awaken on Explore");
    if (i === 5 && !(await glitchStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Closed Dreams glitch cuts did not activate on Explore");
    if (i === 6 && !(await loversStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Lost Lovers shadow did not approach on Explore");
    if (i === 7 && !(await memoryStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Fractured Memory cross did not shine on Explore");
    if (i === 8 && !(await nightWavesStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Night Waves highway did not accelerate on Explore");
    if (i === 9 && !(await mothFlameStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Moth To A Flame face-fire did not ignite on Explore");
    if (i === 10 && !(await intoxicationSingleStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("INTOXICATION skulls did not glitch on Explore");
    if (i === 11 && !(await impersonationStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Impersonation reflection did not fracture on Explore");
    if (i === 12 && !(await finalMessageStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Final Message dimensional slash did not activate on Explore");
    if (i === 13 && !(await eraStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("ERA descent and crucifix illumination did not activate on Explore");
    if (i === 14 && !(await lostGraveStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Lost Grave demons did not retreat on Explore");
    if (i === 15 && !(await rayOfHopeStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Ray Of Hope light did not radiate on Explore");
    if (i === 16 && !(await towerOfPowerStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("Tower Of Power lightning did not awaken on Explore");
    if (i === 1 && !(await intoxicationAlbumStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("INTOXICATION album predator reveal did not activate on Explore");
    if (i === 1) {
      // The Explore pose fades in over 750ms; wait for the real visual state
      // instead of sampling opacity during the first frame of the transition.
      await page.waitForFunction(() => {
        const stage = document.querySelector("#viewerFrame .intoxication-stage");
        const legs = stage?.querySelector(".explore-legs");
        return stage?.classList.contains("is-exploring")
          && legs
          && Number.parseFloat(getComputedStyle(legs).opacity) > 0.95;
      }, null, { timeout: 3000 });
      const seatedCharacter = await intoxicationAlbumStage.evaluate(stage => {
        const visible = selector => {
          const node = stage.querySelector(selector);
          return Boolean(node && !node.hidden && Number.parseFloat(getComputedStyle(node).opacity) > 0);
        };
        return {
          breathingFigure: visible(".breathing"),
          seatedExplorePose: visible(".explore-legs"),
          throneArms: visible(".throne-arms"),
          hair: visible(".hair-sway"),
          originalArtwork: Boolean(stage.querySelector(".intoxication-art"))
        };
      });
      if (!Object.values(seatedCharacter).every(Boolean)) {
        throw new Error(`INTOXICATION seated character artwork is incomplete: ${JSON.stringify(seatedCharacter)}`);
      }
    }
    const worldId = await card.getAttribute("data-id");
    const worldPreviewPath = `artifacts/world-${String(i + 1).padStart(2, "0")}-${worldId}.png`;
    await page.locator("#viewerFrame").screenshot({ path: worldPreviewPath });
    const activeStageByWorld = [
      null, intoxicationAlbumStage, blueStage, redStage, blackStage, glitchStage,
      loversStage, memoryStage, nightWavesStage, mothFlameStage, intoxicationSingleStage,
      impersonationStage, finalMessageStage, eraStage, lostGraveStage, rayOfHopeStage, towerOfPowerStage
    ][i];
    if (i !== 0) {
      const accessibleImageCount = await activeStageByWorld.locator('svg[role="img"]').count();
      if (accessibleImageCount < 1) throw new Error(`World ${worldId} is missing its accessible scene image`);
      const imageChecks = await activeStageByWorld.evaluate(async stage => {
        const images = [...stage.querySelectorAll("svg image[href]")];
        return Promise.all(images.map(async image => {
          const href = image.getAttribute("href");
          const response = await fetch(href, { method: "HEAD" });
          return { href, ok: response.ok, status: response.status };
        }));
      });
      const failedImages = imageChecks.filter(image => !image.ok);
      if (failedImages.length) throw new Error(`Missing artwork for ${worldId}: ${JSON.stringify(failedImages)}`);
    }

    if (i === 0) await page.screenshot({ path: "artifacts/echolumen-desktop-revealed.png" });
  }
  console.log("DESKTOP_ALL_17_WORLDS_COMPLETE");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector("#releaseGrid .release", { state: "attached", timeout: 15000 });
  const mobileCards = page.locator("#releaseGrid .release");
  if (await mobileCards.count() !== 17) throw new Error("Mobile catalogue does not contain all 17 worlds");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  if (dimensions.document > dimensions.viewport + 1) throw new Error(`Mobile horizontal overflow: ${JSON.stringify(dimensions)}`);
  if (await mobileCards.first().count() !== 1) throw new Error("First release card is missing on mobile");
  await page.locator("#enterPortal").click();
  await page.waitForFunction(() => !document.body.classList.contains("portal-gate"));
  if (!(await mobileCards.first().isVisible())) throw new Error("First release card did not appear after entering the portal");
  await mobileCards.first().click();
  await page.locator("#exploreWorld").focus();
  await page.keyboard.press("Enter");
  if (!(await page.locator("#viewerFrame").evaluate(el => el.classList.contains("revealed")))) throw new Error("Explore World did not reveal the world from the keyboard");
  const portalFocusOutline = await page.locator("#exploreWorld").evaluate(el => getComputedStyle(el).outlineWidth);
  if (portalFocusOutline === "0px") throw new Error("Portal Explore keyboard focus indicator is missing");
  if (!(await page.locator("#viewerHint").innerText()).includes("SIGNATURE EXPLORE SEQUENCE ACTIVATED")) throw new Error("Explore World did not activate its sequence from the keyboard");
  await page.screenshot({ path: "artifacts/portal-mobile.png", fullPage: true });
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const metrics = await page.evaluate(() => {
      const frame = document.querySelector("#viewerFrame").getBoundingClientRect();
      const figure = document.querySelector("#viewerFrame .echolumen-figure").getBoundingClientRect();
      return {
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        figureInsideFrame: figure.left >= frame.left - 1 && figure.right <= frame.right + 1
      };
    });
    if (metrics.document > metrics.viewport + 1) throw new Error(`Homepage overflow at ${width}px: ${JSON.stringify(metrics)}`);
    if (!metrics.figureInsideFrame) throw new Error(`ECHOLUMEN protagonist crops outside the frame at ${width}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  console.log("MOBILE_LAYOUT_AND_INTERACTION_COMPLETE");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector("#releaseGrid .release", { state: "attached", timeout: 15000 });
  await page.locator("#enterPortal").click();
  await page.waitForFunction(() => !document.body.classList.contains("portal-gate"));
  const reducedMotion = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (!reducedMotion) throw new Error("Reduced-motion preference was not applied");
  await page.locator("#releaseGrid .release").first().click();
  await page.locator("#releaseGrid .release").nth(2).click();
  await page.locator("#exploreWorld").click();
  const blueReducedFigure = await page.locator("#viewerFrame .blue-passage-stage .figure").getAttribute("src");
  if (!blueReducedFigure?.includes("protagonist-idle-study.svg")) throw new Error("Blue Passage did not switch to a static protagonist in reduced-motion mode");
  const reducedMotionStageSelectors = [
    null,
    ".intoxication-stage", ".blue-passage-stage", ".vocal-fire-stage", ".blackfire-stage",
    ".glitch-stage", ".lost-lovers-stage", ".fractured-stage", ".night-waves-stage",
    ".moth-flame-stage", ".intox-single-stage", ".impersonation-stage", ".final-message-stage",
    ".era-stage", ".lost-grave-stage", ".ray-hope-stage", ".tower-power-stage"
  ];
  for (let i = 1; i < cardCount; i++) {
    await page.locator("#releaseGrid .release").nth(i).click();
    await page.locator("#exploreWorld").click();
    const stage = page.locator(`#viewerFrame ${reducedMotionStageSelectors[i]}`);
    if (!(await stage.evaluate(el => el.classList.contains("is-reduced-motion")))) {
      throw new Error(`World ${i + 1} did not receive reduced-motion preference`);
    }
    if (!(await page.locator("#viewerHint").innerText()).includes("REDUCED-MOTION MODE")) {
      throw new Error(`World ${i + 1} did not preserve its static composition in reduced-motion mode`);
    }
  }

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("http://127.0.0.1:4173/artwork/intoxication-world-study.html", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#intoxicationScene svg", { timeout: 10000 });
  const intoxicationStage = page.locator("#intoxicationScene .intoxication-stage");
  await page.locator("#explore").click();
  if (!(await intoxicationStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("INTOXICATION Explore pose did not activate");
  await page.locator("#reset").click();
  if (await intoxicationStage.evaluate(el => el.classList.contains("is-exploring"))) throw new Error("INTOXICATION reset did not restore the initial pose");
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.locator("#intoxicationScene").evaluate(el => ({ width: el.clientWidth, scrollWidth: el.scrollWidth }));
    if (dimensions.scrollWidth > dimensions.width + 1) throw new Error(`INTOXICATION scene overflows at ${width}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#reset").focus();
  await page.keyboard.press("Shift+Tab");
  if (await page.evaluate(() => document.activeElement?.id) !== "explore") throw new Error("INTOXICATION Explore control is not first in keyboard order");
  const focusOutline = await page.locator("#explore").evaluate(el => getComputedStyle(el).outlineWidth);
  if (focusOutline === "0px") throw new Error("INTOXICATION keyboard focus indicator is missing");
  await page.keyboard.press("Enter");
  if (!(await intoxicationStage.evaluate(el => el.classList.contains("is-exploring")))) throw new Error("INTOXICATION Explore did not activate from the keyboard");
  await page.locator("#reset").click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector("#intoxicationScene .intoxication-stage", { timeout: 10000 });
  await page.locator("#explore").click();
  if (!(await page.locator("#status").innerText()).includes("REDUCED-MOTION MODE")) throw new Error("INTOXICATION reduced-motion state was not respected");
  if (!(await page.locator("#intoxicationScene .intoxication-stage").evaluate(el => el.classList.contains("is-reduced-motion")))) throw new Error("INTOXICATION adapter did not receive reduced-motion preference");
  console.log("INTOXICATION_STUDY_INTERACTIONS_COMPLETE");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#releaseGrid .release", { state: "attached", timeout: 15000 });
  await page.locator("#enterPortal").click();
  await page.waitForFunction(() => !document.body.classList.contains("portal-gate"));
  await page.setViewportSize({ width: 390, height: 844 });
  const throttledSession = await page.context().newCDPSession(page);
  await throttledSession.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  for (let i = 0; i < cardCount; i++) {
    await page.locator("#releaseGrid .release").nth(i).click();
    await page.locator("#exploreWorld").click();
    const hint = await page.locator("#viewerHint").innerText();
    if (!hint.includes("SIGNATURE EXPLORE SEQUENCE ACTIVATED")) {
      throw new Error(`World ${i + 1} failed its Explore interaction under 4x CPU throttling`);
    }
  }
  await throttledSession.detach();
  console.log("FOUR_X_CPU_THROTTLED_MOBILE_INTERACTIONS_COMPLETE");

  if (errors.length) throw new Error("Browser errors: " + errors.join(" | "));

  console.log(JSON.stringify({
    ok: true,
    releaseWorlds: cardCount,
    echolumenTracks: trackCount,
    desktopAllWorlds: true,
    enterExploreSequence: true,
    mobileLayout: true,
    mobileNoHorizontalOverflow: true,
    reducedMotion: true
  }));
} finally {
  await browser.close();
}

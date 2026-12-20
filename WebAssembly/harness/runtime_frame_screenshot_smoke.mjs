import assert from "node:assert/strict";
import { chromium } from "playwright";
import { captureProfileScreenshot } from "./runtime_frame_screenshot.mjs";

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
try {
  const page = await browser.newPage();
  const shots = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 400;
    const context = canvas.getContext("2d");
    const transparent = canvas.toDataURL();
    context.fillRect(0, 0, canvas.width, canvas.height);
    const black = canvas.toDataURL();
    // Both the center and top left remain in the shroud.
    context.fillStyle = "#b99450";
    context.fillRect(440, 240, 160, 120);
    const visible = canvas.toDataURL();
    context.fillRect(0, 0, canvas.width, canvas.height);
    return { transparent, black, visible, solid: canvas.toDataURL() };
  });
  async function capture(screenshot) {
    // Only the RPC response is a test double. Chromium decodes and samples real PNGs.
    await page.evaluate((value) => {
      window.CnCPort = { rpc: async (name) => ({ ok: name === "screenshot", screenshot: value }) };
    }, screenshot);
    return page.evaluate(captureProfileScreenshot);
  }
  const threaded = { width: 640, height: 400, dataUrl: shots.visible };
  const result = await capture(threaded);
  assert.equal(result.dataUrl, shots.visible);
  assert.equal(result.width, 640);
  assert.equal(result.height, 400);
  assert.ok(result.visible > 0 && result.visible < result.samples);
  assert.deepEqual(await capture(shots.visible), result);
  assert.deepEqual(await capture({ ...threaded, centerPixel: [0, 0, 0, 255] }), result);
  await assert.rejects(capture("data:image/png;base64,YnJva2Vu"));
  await assert.rejects(capture({ ...threaded, width: 800 }), /screenshot size/);
  await assert.rejects(capture({ width: 640, height: 400 }), /missing its PNG/);
  await assert.rejects(capture({ ...threaded, dataUrl: shots.black }), /stayed blank/);
  await assert.rejects(capture(shots.solid), /stayed blank/);
  await assert.rejects(capture(shots.transparent), /stayed blank/);
  console.log("Frame profiler screenshot checks passed");
} finally {
  await browser.close();
}

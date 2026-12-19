// Exercise a real WEBGL_lose_context event on the transferred game canvas.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { startStaticServer } from "./static-server.mjs";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "artifacts/threaded-context-loss");
await mkdir(output, { recursive: true });

const server = await startStaticServer({ root, port: 0, host: "127.0.0.1" });
let context;
try {
  context = await chromium.launchPersistentContext("", {
    viewport: { width: 1280, height: 800 },
    executablePath: process.env.CHROME_PATH || undefined,
    args: (process.env.CONTEXT_LOSS_BROWSER_ARGS ?? "").split(/\s+/).filter(Boolean),
  });
  const page = await context.newPage();
  // Retain a test-only reference to the real worker canvas. The renderer,
  // transport, event listeners and game startup all run unchanged.
  await page.route("**/engine_realm_boot.mjs", (route) => route.fulfill({
    contentType: "text/javascript",
    body: `
      import boot from "./engine_realm_boot.mjs?original";
      export default (env) => {
        self.testEngineCanvas = env.canvas;
        return boot(env);
      };
    `,
  }));
  const url = new URL("harness/play.html?autostart=1&shellmap=0&dist=dist-threaded-release", server.url);
  await page.goto(url.href);
  await page.waitForFunction(() => {
    const engine = window.CnCPort?.state.threadedEngine;
    return window.ZeroHRuntime?.started && engine?.loop?.active && engine.loop.clientFrames > 30;
  }, null, { timeout: 300000 });
  const banner = page.locator("#webglContextLostBanner");
  assert.equal(await banner.count(), 0);
  const workers = page.workers().filter((worker) => worker.url().includes("cnc-port.worker.js"));
  assert.equal(workers.length, 1, JSON.stringify(page.workers().map((worker) => worker.url())));
  const renderer = await workers[0].evaluate(() => {
    const gl = self.testEngineCanvas.getContext("webgl2");
    const extension = gl.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("WEBGL_lose_context unavailable");
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = gl.getParameter(info?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER);
    extension.loseContext();
    return name;
  });
  console.log("Requested WebGL loss on", renderer);
  await page.waitForFunction(() => window.CnCPort.state.threadedEngine.contextLost === true,
    null, { timeout: 30000 });
  await banner.waitFor({ state: "visible", timeout: 5000 });
  assert.equal(await banner.count(), 1);
  assert.match(await banner.textContent(), /reload/i);
  const snapshot = await page.evaluate(async () => {
    const { state } = await window.CnCPort.rpc("state");
    return { lost: state.webglContextLost, at: state.webglContextLossAt, graphics: state.graphics.contextLost };
  });
  assert.equal(snapshot.lost, true);
  assert.equal(snapshot.graphics, true);
  assert.ok(Number.isFinite(Date.parse(snapshot.at)));
  await page.evaluate(() => document.querySelector("#desktop").requestFullscreen());
  await banner.waitFor({ state: "visible" });
  await page.screenshot({ path: resolve(output, "reload.png") });
  await Promise.all([page.waitForEvent("load"), banner.click()]);
  assert.equal(await banner.count(), 0);
  console.log("Threaded context loss and reload passed");
} finally {
  await context?.close();
  await server.close();
}

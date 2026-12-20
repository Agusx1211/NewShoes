#!/usr/bin/env node
import assert from "node:assert/strict";
import { mkdir, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { startStaticServer } from "./static-server.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dir = resolve(root, "artifacts/screenshots");
await mkdir(dir, { recursive: true });
const server = await startStaticServer({ root, port: 0 });
let browser;
try {
  const archives = await Promise.all(["W3DZH.big", "TexturesZH.big"].map(async (name) => {
    const path = `artifacts/real-assets/${name}`;
    const { size } = await stat(resolve(root, path));
    return { name, expectedBytes: size, url: new URL(path, server.url).href };
  }));
  browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(new URL("harness/index.html", server.url).href);
  await page.waitForFunction(() => Boolean(window.CnCPort?.rpc));
  const result = await page.evaluate(async (archives) => {
    const mount = await window.CnCPort.rpc("mountArchives", { path: "/assets/runtime", archives });
    if (!mount.ok || !mount.archiveSet?.archives?.every((entry) => entry.bytesMatch)) {
      throw new Error(`Prop archive mount failed ${JSON.stringify(mount.archiveSet)}`);
    }
    const { ok, probe, screenshot } = await window.CnCPort.rpc("ww3dTerrainPropBufferRender");
    return { ok, results: probe?.results, props: probe?.props, coverage: screenshot?.coverage };
  }, archives);
  await page.locator("#viewport").screenshot({ path: resolve(dir, "terrain-prop-lifecycle.png") });
  console.log(JSON.stringify(result));
  assert.deepEqual(errors, []);
  assert.equal(result.results?.clearReleasedClone, true);
  assert.equal(result.results?.destructorReleasedClone, true);
  assert.equal(result.ok, true);
  assert.ok(result.coverage?.coloredPixelCount > 0);
} finally {
  await browser?.close();
  await server.close();
}

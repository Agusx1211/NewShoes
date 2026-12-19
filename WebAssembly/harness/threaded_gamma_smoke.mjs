// Exercise the original Options dialog and subsequent boots with its saved ramp.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { startStaticServer } from "./static-server.mjs";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "artifacts/threaded-gamma");
await mkdir(output, { recursive: true });

async function rpc(page, command, payload = {}) {
  const reply = await page.evaluate(([name, data]) => window.CnCPort.rpc(name, data), [command, payload]);
  assert.equal(reply.ok, true, reply.error ?? command);
  return reply.result;
}

async function boot(context, url) {
  const page = await context.newPage();
  await page.goto(url.href);
  await page.waitForFunction(() => {
    const engine = window.CnCPort?.state.threadedEngine;
    return window.ZeroHRuntime?.started && engine?.loop?.active && engine.loop.clientFrames > 30;
  }, null, { timeout: 300000 });
  await page.mouse.move(60, 60);
  const renderer = await page.evaluate(() => window.CnCPort.state.threadedEngine.graphics.renderer);
  console.log("Threaded menu ready", renderer);
  return page;
}

async function setOptions(page, from, to, previousVolume, volume) {
  const menu = "MainMenu.wnd:ButtonOptions";
  const slider = "OptionsMenu.wnd:SliderGamma";
  const sound = "OptionsMenu.wnd:SliderSFXVolume";
  assert.equal((await rpc(page, "clickWindowByName", { name: menu })).clicked, true);
  await page.waitForFunction(async (name) => {
    const windowInfo = await window.CnCPort.rpc("queryWindowByName", { name });
    return windowInfo.result?.clickable && !windowInfo.result.managerHidden;
  }, slider, { polling: 150 });
  const { windows } = await rpc(page, "agentUiSnapshot");
  const gamma = windows.find((entry) => entry.name === slider);
  assert.equal(gamma.slider.value, from);
  if (previousVolume !== null) {
    assert.equal(windows.find((entry) => entry.name === sound).slider.value, previousVolume);
  }
  for (const [name, value] of [[slider, to], [sound, volume]]) {
    const widget = windows.find((entry) => entry.name === name);
    if (widget.slider.value === value) continue;
    const changed = await rpc(page, "agentUiSetValue", { name, windowId: widget.id, value });
    assert.equal(changed.value, value);
  }
  assert.equal((await rpc(page, "clickWindowByName", { name: "OptionsMenu.wnd:ButtonAccept" })).clicked, true);
  await page.waitForFunction((applied) => {
    const gamma = window.CnCPort.state.graphics.d3d8Gamma;
    return gamma?.channels && gamma.applied === applied;
  }, to !== 50);
}

async function checkPresentation(page, label, enabled) {
  const presentation = await page.evaluate(() => {
    const canvas = document.querySelector("#viewport");
    const filters = document.querySelectorAll("#cnc-d3d8-gamma-filter");
    const channels = [...(filters[0]?.querySelectorAll("feFuncR, feFuncG, feFuncB") ?? [])];
    return {
      filter: getComputedStyle(canvas).filter,
      count: filters.length,
      tables: channels.map((node) => node.getAttribute("tableValues").split(" ").map(Number)),
      gamma: window.CnCPort.state.graphics.d3d8Gamma,
      active: window.CnCPort.state.threadedEngine.loop.active,
    };
  });
  assert.equal(presentation.active, true);
  assert.equal(presentation.count, 1);
  assert.equal(presentation.gamma.applied, enabled);
  if (enabled) {
    assert.match(presentation.filter, /#cnc-d3d8-gamma-filter/);
    assert.equal(presentation.tables.length, 3);
    for (const table of presentation.tables) {
      assert.equal(table.length, 256);
      assert.ok(Math.abs(table[128] - Math.pow(0.5, 1 / 1.6)) < 0.0001);
    }
  } else {
    assert.equal(presentation.filter, "none");
  }
  await page.locator("#viewport").screenshot({ path: resolve(output, label + ".png") });
  console.log(label, presentation.filter, presentation.gamma.samples.red);
}

async function exitGame(page) {
  const result = await page.evaluate(() => window.ZeroHRuntime.exit());
  assert.equal(result.ok, true);
  await page.close();
}

const server = await startStaticServer({ root, port: 0, host: "127.0.0.1" });
let context;
try {
  context = await chromium.launchPersistentContext("", {
    viewport: { width: 1280, height: 800 },
    executablePath: process.env.CHROME_PATH || undefined,
    args: (process.env.GAMMA_BROWSER_ARGS ?? "").split(/\s+/).filter(Boolean),
  });
  const url = new URL("harness/play.html?autostart=1&shellmap=0&dist=dist-threaded-release", server.url);
  const first = await boot(context, url);
  await setOptions(first, 50, 80, null, 65);
  await checkPresentation(first, "accepted", true);
  await exitGame(first);

  const second = await boot(context, url);
  await checkPresentation(second, "restored", true);
  await setOptions(second, 80, 80, 65, 40);
  await checkPresentation(second, "volume-only", true);
  await exitGame(second);

  const third = await boot(context, url);
  await setOptions(third, 80, 50, 40, 40);
  await checkPresentation(third, "reset", false);
  await exitGame(third);
} finally {
  await context?.close();
  await server.close();
}

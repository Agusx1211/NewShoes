// Runs in the page after measurement. Validate the same PNG that the report saves.
export async function captureProfileScreenshot() {
  const reply = await window.CnCPort.rpc("screenshot", {});
  if (!reply?.ok) throw new Error(reply?.error || "Profile screenshot RPC failed");
  const shot = reply.screenshot;
  const dataUrl = typeof shot === "string" ? shot : shot?.dataUrl;
  if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/png;base64,")) {
    throw new Error("Profile screenshot is missing its PNG");
  }
  const image = new Image();
  image.src = dataUrl;
  await image.decode();
  const { naturalWidth: width, naturalHeight: height } = image;
  if ((shot.width != null && shot.width !== width) || (shot.height != null && shot.height !== height)) {
    throw new Error(`Profile screenshot size ${width}x${height} differs from ${shot.width}x${shot.height}`);
  }

  // The threaded RPC has no corner samples. Check across the frame so a
  // shrouded corner or screen center cannot hide a visible game.
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 20;
  const context = canvas.getContext("2d");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const colors = new Set();
  let visible = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 200) continue;
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    colors.add((r << 16) | (g << 8) | b);
    if (r > 2 || g > 2 || b > 2) ++visible;
  }
  if (visible < 8 || colors.size < 2) {
    throw new Error(`Profile screenshot stayed blank (${width}x${height}, ${visible} visible samples, ${colors.size} colors)`);
  }
  return { dataUrl, width, height, samples: pixels.length / 4, visible, colors: colors.size };
}

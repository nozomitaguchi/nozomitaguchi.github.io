// Makes the site's icons from the portrait, assets/logo.jpg. Run it when the portrait changes:
//
//   node scripts/make-icons.mjs
//
// A browser tab shows the icon at 16 to 32 pixels, where the whole figure is a blur. So the
// small icons show the face only, on a white tile with round corners, and the smallest ones
// get slightly bolder lines. The large ones (home screens) show the portrait as it is.
//
// It writes                              for
//   favicon.ico (16, 32 and 48)           browser tabs, and whatever asks for /favicon.ico
//   assets/favicon-32.png, favicon.png    the same face, for pages that link to these names
//   assets/favicon-96.png                 search results and sharper tabs
//   assets/apple-touch-icon.png           the iPhone and iPad home screen
//   assets/icon-192.png, icon-512.png     the Android home screen (site.webmanifest)
//
// Needs Playwright and Chrome, like verify.mjs (see scripts/browser.mjs).

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launchBrowser } from "./browser.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// The face in the 500px portrait: the middle of the head, and a square around it that
// leaves a little room above the hair and below the chin.
const face = { centerX: 251, centerY: 206, side: 290 };

// Runs in the browser. Draws one icon and returns it as a PNG data URL.
async function drawIcon({ source, size, crop, bolder, corner }) {
  const image = new Image();
  image.src = source;
  await image.decode();

  // The part of the portrait to show, at the portrait's own resolution.
  const region = crop || { x: 0, y: 0, side: image.naturalWidth };
  const stage = new OffscreenCanvas(region.side, region.side);
  const stageContext = stage.getContext("2d");
  stageContext.drawImage(image, -region.x, -region.y);
  // Bolder lines: lay the picture over itself a pixel off in every direction, keeping the
  // darker of the two each time. The dark outlines grow, the flat colours stay as they are.
  if (bolder) {
    const copy = new OffscreenCanvas(region.side, region.side);
    copy.getContext("2d").drawImage(stage, 0, 0);
    stageContext.globalCompositeOperation = "darken";
    for (let dx = -bolder; dx <= bolder; dx += 1) {
      for (let dy = -bolder; dy <= bolder; dy += 1) {
        if (dx || dy) stageContext.drawImage(copy, dx, dy);
      }
    }
  }

  const scaled = await createImageBitmap(stage, { resizeWidth: size, resizeHeight: size, resizeQuality: "high" });
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (corner) {
    context.beginPath();
    context.roundRect(0, 0, size, size, size * corner);
    context.clip();
  }
  context.drawImage(scaled, 0, 0);
  return canvas.toDataURL("image/png");
}

// An .ico file that holds PNG pictures, which every current browser reads.
function packIco(pictures) {
  const header = Buffer.alloc(6 + 16 * pictures.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pictures.length, 4);
  let offset = header.length;
  pictures.forEach(({ size, png }, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...pictures.map(({ png }) => png)]);
}

const portrait = await fs.readFile(path.join(rootDir, "assets/logo.jpg"));
const source = `data:image/jpeg;base64,${portrait.toString("base64")}`;
const faceCrop = { x: Math.round(face.centerX - face.side / 2), y: Math.round(face.centerY - face.side / 2), side: face.side };

const browser = await launchBrowser();
const page = await browser.newPage();
const draw = async (options) => {
  const dataUrl = await page.evaluate(drawIcon, { source, ...options });
  return Buffer.from(dataUrl.split(",")[1], "base64");
};
const faceIcon = (size) => draw({ size, crop: faceCrop, bolder: size <= 32 ? 1 : 0, corner: 0.22 });
const portraitIcon = (size) => draw({ size });

const written = [];
const write = async (relativePath, content) => {
  await fs.writeFile(path.join(rootDir, relativePath), content);
  written.push(relativePath);
};

await write("favicon.ico", packIco([{ size: 16, png: await faceIcon(16) }, { size: 32, png: await faceIcon(32) }, { size: 48, png: await faceIcon(48) }]));
await write("assets/favicon-32.png", await faceIcon(32));
await write("assets/favicon.png", await faceIcon(64));
await write("assets/favicon-96.png", await faceIcon(96));
await write("assets/apple-touch-icon.png", await portraitIcon(180));
await write("assets/icon-192.png", await portraitIcon(192));
// Android may cut this one to a circle ("maskable" in site.webmanifest). The face sits inside
// the middle 80% that is always kept.
await write("assets/icon-512.png", await portraitIcon(512));

await browser.close();
console.log(`Wrote:\n${written.map((file) => `  ${file}`).join("\n")}`);

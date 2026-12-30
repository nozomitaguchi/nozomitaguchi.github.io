// Starts the browser for the scripts that need one (verify.mjs, make-icons.mjs,
// make-share-images.mjs).
//
// Playwright is looked for in the folder named by PLAYWRIGHT_FROM, in this project and in
// ~/marumaru-calculator; Chrome in CHROME_PATH and the usual places.

import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadPlaywright() {
  const places = [process.env.PLAYWRIGHT_FROM, rootDir, path.join(os.homedir(), "marumaru-calculator")].filter(Boolean);
  for (const place of places) {
    try {
      return createRequire(path.join(place, "package.json"))("playwright");
    } catch {
      // Not there: try the next place.
    }
  }
  throw new Error(`Playwright was not found in ${places.join(", ")}. Set PLAYWRIGHT_FROM to a folder that has it installed.`);
}

const chromePath = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((candidate) => candidate && fs.existsSync(candidate));

export async function launchBrowser() {
  const { chromium } = loadPlaywright();
  return chromium.launch({ executablePath: chromePath, headless: true });
}

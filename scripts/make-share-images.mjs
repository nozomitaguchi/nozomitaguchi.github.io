// Makes the picture that shows when a link to an article is posted on X, LINE, Slack and so on
// (the page's og:image): 1200x630, the article's title next to its picture.
//
//   node scripts/make-share-images.mjs            makes the ones that are missing or out of date
//   node scripts/make-share-images.mjs --all      makes every one again
//   node scripts/make-share-images.mjs --check    makes nothing, lists what a run would make
//                                                 and exits with 1 if that is anything
//
// It reads                                      and writes
//   content/<section>/<slug>.md                   assets/share/<slug>.jpg
//   script.js (the article's card: its picture    assets/share/made-from.json, which remembers what
//   and kinds), assets/logo.jpg and the face      each picture was made from
//   cut from it, assets/favicon-96.png
//
// An article whose front matter names a finished 1200x630 PNG or JPEG as `ogImage` keeps that
// picture and gets none from here. An article that has no picture gets its title next to the
// portrait. `shareTitle` in the front matter says where a title may break (see fitTitle below).
// scripts/generate-pages.mjs then points each page at its picture, so run that afterwards.
//
// Needs Playwright and Chrome, like verify.mjs (see scripts/browser.mjs), and the network for
// the fonts. With --check it needs neither.

import crypto from "node:crypto";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readImageSize } from "./pictures.mjs";

const require = createRequire(import.meta.url);
const { buildArticle, escapeHtml, resolveAssetUrl } = require("../article.js");
const { itemGroups, archiveKinds, labels, samePage } = require("../script.js");

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shareDir = "assets/share";
const recordPath = `${shareDir}/made-from.json`;
const size = { width: 1200, height: 630 };
// Change this when the look below changes: every picture is then made again.
const look = "3";

const fonts = "https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500&family=Zen+Kaku+Gothic+New:wght@500&display=block";

const template = ({ label, picture, face, plain }) => `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<link rel="stylesheet" href="${fonts}" />
<style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: ${size.width}px; height: ${size.height}px; }
  body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 56px;
    align-items: center;
    padding: 0 64px 0 72px;
    background:
      radial-gradient(circle at 12% 0%, rgba(255, 250, 240, 0.9), transparent 46%),
      linear-gradient(180deg, #f8f5ed 0%, #f4f0e7 40%, #f0ebdd 100%);
    color: #1e1d19;
    font-family: Quicksand, "Zen Kaku Gothic New", sans-serif;
    font-feature-settings: "palt";
  }
  .words { display: grid; align-content: space-between; height: 100%; padding: 60px 0 96px; }
  .site { display: flex; align-items: center; gap: 16px; font-size: 27px; font-weight: 500; letter-spacing: 0.01em; }
  .site img { width: 52px; height: 52px; border-radius: 14px; background: #fff; box-shadow: 0 6px 18px rgba(61, 49, 31, 0.1); }
  .label { margin-bottom: 20px; color: #69685f; font-size: 24px; font-weight: 500; letter-spacing: 0.04em; }
  h1 { font-weight: 500; line-height: 1.32; letter-spacing: 0.01em; overflow-wrap: anywhere; }
  h1 span { display: block; white-space: nowrap; }
  .picture {
    width: 560px;
    height: 400px;
    border-radius: 30px;
    object-fit: cover;
    background: #fffaf0;
    box-shadow: 0 30px 70px rgba(61, 49, 31, 0.2), 0 2px 6px rgba(61, 49, 31, 0.08);
  }
  /* An article without a picture of its own: the portrait, smaller, and more room for the title. */
  .plain .picture { width: 360px; height: 360px; margin-right: 24px; background: #fff; }
</style>
</head>
<body${plain ? ' class="plain"' : ""}>
  <div class="words">
    <div class="site"><img src="${face}" alt="" /><span>nozomitaguchi</span></div>
    <div>
      <p class="label">${escapeHtml(label)}</p>
      <h1></h1>
    </div>
  </div>
  <img class="picture" src="${picture}" alt="" />
</body>
</html>`;

// Runs in the browser. Writes the title as large as it fits in up to three lines.
//
// A line never ends inside a word. Japanese has no spaces to go by, so the places where a line
// may end are found from the kinds of letters: at a space, before an opening bracket and after
// a closing one, after hiragana that ends a phrase (の, で, を... or three and more in a row),
// and between katakana and kanji.
//
// That goes wrong for a word written all in hiragana or katakana ("みぢかなことば"). Such a title
// says where it may break, with slashes: `shareTitle: みぢかな/ことば図鑑`. It then breaks only
// there. `shareTitle` can also word the title differently for the picture.
function fitTitle({ title, largest, smallest, mostLines }) {
  const heading = document.querySelector("h1");
  const room = heading.clientWidth;

  const kindOf = (character, before) => {
    if (character === "ー" && before) return before;
    if (/[（「『【［〈《([]/.test(character)) return "open";
    if (/[）」』】］〉》)\]、。，．！？!?・：:｜|]/.test(character)) return "close";
    if (/[\u3041-\u309f]/.test(character)) return "hiragana";
    if (/[\u30a0-\u30ff]/.test(character)) return "katakana";
    if (/[\u3400-\u9fff々〆]/.test(character)) return "kanji";
    if (/[0-9０-９]/.test(character)) return "digit";
    return "latin";
  };
  // Hiragana a phrase can end with: particles, and the endings of verbs and adjectives.
  const phraseEnds = "のとにでをはがもへやるただな";

  // The pieces a line is made of. `space` says that a space comes before the piece when it is not
  // the first of its line, `cost` how awkward it is to start a line with the piece (0: not at all).
  const pieces = [];
  const hinted = title.includes("/");
  title
    .trim()
    .split(/\s+/)
    .forEach((word, wordIndex) => {
      if (hinted) {
        word.split("/").filter(Boolean).forEach((text, index) => pieces.push({ text, space: index === 0 && wordIndex > 0, cost: 0 }));
        return;
      }
      const characters = Array.from(word);
      const kinds = [];
      characters.forEach((character, index) => kinds.push(kindOf(character, kinds[index - 1])));
      const runBefore = (index, kind) => {
        let length = 0;
        while (index - 1 - length >= 0 && kinds[index - 1 - length] === kind) length += 1;
        return length;
      };
      const runFrom = (index, kind) => {
        let length = 0;
        while (kinds[index + length] === kind) length += 1;
        return length;
      };
      // Whether a line may end before the character at `index`, and at what cost.
      const breakBefore = (index) => {
        const before = kinds[index - 1];
        const after = kinds[index];
        if (after === "close" || before === "open") return null;
        if (after === "open") return before === "open" ? null : 0;
        if (before === "close") return 0;
        if (before === "hiragana" && after !== "hiragana") {
          const length = runBefore(index, "hiragana");
          if (phraseEnds.includes(characters[index - 1]) && (length < index || length >= 2)) return 0;
          return length >= 3 ? 0.2 : null;
        }
        if (before === "katakana" && after === "kanji") return runBefore(index, "katakana") >= 2 ? 0.2 : null;
        if (before === "kanji" && after === "katakana") return runFrom(index, "katakana") >= 2 ? 0.2 : null;
        if (before === "latin" && (after === "kanji" || after === "katakana")) return 0.2;
        if ((before === "kanji" || before === "katakana") && after === "latin") return 0.2;
        return null;
      };
      let start = 0;
      let cost = 0;
      for (let index = 1; index <= characters.length; index += 1) {
        const next = index < characters.length ? breakBefore(index) : 0;
        if (next === null) continue;
        pieces.push({ text: characters.slice(start, index).join(""), space: start === 0 && wordIndex > 0, cost });
        start = index;
        cost = next;
      }
    });
  // A space between two words in Latin letters is a slightly awkward place to end a line:
  // "Scala With Cats / について" reads better than "Scala With / Cats について".
  pieces.forEach((piece, index) => {
    const previous = pieces[index - 1];
    if (!hinted && piece.space && previous && /^[\x21-\x7e]/.test(piece.text) && /[\x21-\x7e]$/.test(previous.text)) piece.cost = 0.2;
  });

  // The width of a line, in em.
  const ruler = document.createElement("span");
  ruler.style.cssText = "position:absolute;visibility:hidden;font-size:100px";
  heading.append(ruler);
  const widths = new Map();
  const lineText = (from, to) => pieces.slice(from, to).reduce((text, piece, index) => text + (index > 0 && piece.space ? " " : "") + piece.text, "");
  const widthOf = (from, to) => {
    const key = `${from}-${to}`;
    if (!widths.has(key)) {
      ruler.textContent = lineText(from, to);
      widths.set(key, ruler.getBoundingClientRect().width / 100);
    }
    return widths.get(key);
  };

  // Every way to cut the pieces into up to `mostLines` lines, as lists of where each line starts.
  const ways = [];
  const cut = (starts) => {
    ways.push(starts);
    if (starts.length === mostLines) return;
    for (let next = starts[starts.length - 1] + 1; next < pieces.length; next += 1) cut([...starts, next]);
  };
  cut([0]);

  const write = (lines, fontSize) => {
    heading.style.fontSize = `${fontSize}px`;
    heading.replaceChildren(
      ...lines.map((text) => {
        const line = document.createElement("span");
        line.textContent = text;
        return line;
      })
    );
    return Array.from(heading.children).every((line) => line.getBoundingClientRect().width <= room + 0.5);
  };

  // Every size with every way that fits at it, best first. Large letters matter most; a size
  // smaller is worth it for a break in a better place, lines of more even length, or fewer lines.
  const candidates = [];
  for (let fontSize = largest; fontSize >= smallest; fontSize -= 2) {
    for (const starts of ways) {
      const lineWidths = starts.map((from, index) => widthOf(from, starts[index + 1] ?? pieces.length) * fontSize);
      if (lineWidths.some((width) => width > room)) continue;
      const smaller = (largest - fontSize) / largest;
      const awkward = starts.slice(1).reduce((sum, from) => sum + pieces[from].cost, 0);
      const uneven = (Math.max(...lineWidths) - Math.min(...lineWidths)) / room;
      candidates.push({ fontSize, starts, score: smaller + awkward + uneven * 0.15 + (starts.length - 1) * 0.03 });
    }
  }
  candidates.sort((a, b) => a.score - b.score);
  for (const { fontSize, starts } of candidates) {
    const lines = starts.map((from, index) => lineText(from, starts[index + 1] ?? pieces.length));
    if (write(lines, fontSize)) return { fontSize, lines };
  }

  // A word too long for a line even at the smallest size: let the browser break it where it must.
  heading.style.fontSize = `${smallest}px`;
  heading.textContent = title.replaceAll("/", "");
  return { fontSize: smallest, lines: null };
}

const dataUrl = (buffer, file) => {
  const type = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" }[path.extname(file).toLowerCase()];
  return `data:${type};base64,${buffer.toString("base64")}`;
};

const readAsset = (url) => {
  const relativePath = resolveAssetUrl(url || "").replace(/^\.?\//, "");
  return relativePath.startsWith("assets/") ? fs.readFile(path.join(rootDir, relativePath)).then((buffer) => ({ buffer, relativePath }), () => null) : null;
};

// What the picture of each published article is made from.
async function plan() {
  const portrait = { buffer: await fs.readFile(path.join(rootDir, "assets/logo.jpg")), relativePath: "assets/logo.jpg" };
  // The face alone, which scripts/make-icons.mjs cuts from the portrait.
  const face = { buffer: await fs.readFile(path.join(rootDir, "assets/favicon-96.png")), relativePath: "assets/favicon-96.png" };
  const wanted = [];
  const sections = (await fs.readdir(path.join(rootDir, "content"), { withFileTypes: true })).filter((entry) => entry.isDirectory());

  for (const section of sections.map((entry) => entry.name).sort()) {
    const files = (await fs.readdir(path.join(rootDir, "content", section))).filter((file) => file.endsWith(".md")).sort();
    for (const file of files) {
      const slug = file.replace(/\.md$/, "");
      const { data, title, type } = buildArticle(await fs.readFile(path.join(rootDir, "content", section, file), "utf8"));
      if (data.status && data.status !== "published") continue;

      // A finished card named by the article stays as it is.
      const own = await readAsset(data.ogImage);
      const ownSize = own && readImageSize(own.buffer);
      if (ownSize && ownSize.width === size.width && ownSize.height === size.height) continue;

      const card = Object.values(itemGroups)
        .flat()
        .find((item) => samePage(item.url, `/${section}/${slug}`));
      const picture = own || (await readAsset(data.thumbnail)) || (await readAsset(card?.image));

      let label = "Blog";
      if (card && archiveKinds(card).some((kind) => kind !== "other")) label = archiveKinds(card).map((kind) => labels[kind] || kind).join(" · ");
      else if (["app", "movie", "music", "novel"].includes(type)) label = labels[type];
      else if (data.source === "other") label = "Lifelog";
      if (label === "Lifelog" || label === "Blog") label = [label, data.displayDate].filter(Boolean).join(" · ");

      const words = data.shareTitle || title;
      const madeFrom = crypto
        .createHash("sha1")
        .update([look, words, label, ""].join("\n"))
        .update((picture || portrait).buffer)
        .update(face.buffer)
        .digest("hex")
        .slice(0, 12);
      wanted.push({ slug, title: words, label, picture: picture || portrait, plain: !picture, face, madeFrom, file: `${shareDir}/${slug}.jpg` });
    }
  }
  return wanted;
}

const checkOnly = process.argv.includes("--check");
const all = process.argv.includes("--all");

const wanted = await plan();
const record = JSON.parse(await fs.readFile(path.join(rootDir, recordPath), "utf8").catch(() => "{}"));
const exists = (relativePath) => fs.access(path.join(rootDir, relativePath)).then(() => true, () => false);

const toMake = [];
for (const item of wanted) {
  if (all || record[item.slug] !== item.madeFrom || !(await exists(item.file))) toMake.push(item);
}
// Pictures of articles that are gone, unpublished, or have a finished card of their own now.
const kept = new Set(wanted.map((item) => item.slug));
const toRemove = Object.keys(record).filter((slug) => !kept.has(slug));

if (checkOnly) {
  const list = [...toMake.map((item) => `  ${item.file}`), ...toRemove.map((slug) => `  ${shareDir}/${slug}.jpg (remove)`)];
  if (list.length) {
    console.log(`Out of date, run node scripts/make-share-images.mjs:\n${list.join("\n")}`);
    process.exitCode = 1;
  } else {
    console.log("Every share picture is up to date.");
  }
} else {
  if (toMake.length) {
    const { launchBrowser } = await import("./browser.mjs");
    const browser = await launchBrowser();
    const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
    await fs.mkdir(path.join(rootDir, shareDir), { recursive: true });
    for (const item of toMake) {
      await page.setContent(
        template({
          label: item.label,
          picture: dataUrl(item.picture.buffer, item.picture.relativePath),
          face: dataUrl(item.face.buffer, item.face.relativePath),
          plain: item.plain,
        }),
        { waitUntil: "networkidle" }
      );
      // The title is measured in its own fonts, so they have to be there first.
      await page.evaluate((title) => Promise.all(["500 68px Quicksand", '500 68px "Zen Kaku Gothic New"'].map((font) => document.fonts.load(font, title))), item.title);
      const fitted = await page.evaluate(fitTitle, { title: item.title, largest: item.plain ? 76 : 68, smallest: 34, mostLines: 3 });
      if (!fitted.lines) console.warn(`  ${item.slug}: a word of the title is too long for a line. Say where it may break with shareTitle.`);
      await page.screenshot({ path: path.join(rootDir, item.file), type: "jpeg", quality: 90 });
      record[item.slug] = item.madeFrom;
    }
    await browser.close();
  }
  for (const slug of toRemove) {
    await fs.rm(path.join(rootDir, shareDir, `${slug}.jpg`), { force: true });
    delete record[slug];
  }
  if (toMake.length || toRemove.length) {
    const sorted = Object.fromEntries(Object.entries(record).sort(([a], [b]) => a.localeCompare(b)));
    await fs.writeFile(path.join(rootDir, recordPath), `${JSON.stringify(sorted, null, 2)}\n`);
    console.log(`Made:\n${toMake.map((item) => `  ${item.file}`).join("\n") || "  (nothing)"}`);
    if (toRemove.length) console.log(`Removed:\n${toRemove.map((slug) => `  ${shareDir}/${slug}.jpg`).join("\n")}`);
    console.log("Now run node scripts/generate-pages.mjs so the pages point at them.");
  } else {
    console.log("Every share picture is up to date.");
  }
}

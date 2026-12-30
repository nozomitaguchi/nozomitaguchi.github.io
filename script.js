const creationItems = [
  {
    kind: "music",
    additionalKinds: ["movie"],
    title: "songs by nozomitaguchi",
    note: "子どもたちと一緒に歌いたくて、自作曲をミュージックビデオに。",
    image: "./assets/creation/taguchi-ke-no-uta.webp",
    url: "./music/taguchi-ke-no-uta",
  },
  {
    kind: "app",
    title: "まるまる電卓",
    note: "丸のまとまりを見ながら、たし算やかけ算で遊べる電卓。",
    image: "./assets/creation/calculator.webp",
    url: "./app/marumaru-calculator",
  },
  {
    kind: "movie",
    additionalKinds: ["app"],
    title: "みのまわり図鑑",
    note: "身近な「どうして？」を、親子で楽しめる動画とWeb図鑑に。",
    image: "./assets/creation/encyclopedia.webp",
    url: "./movie/minomawari-zukan",
  },
  {
    kind: "movie",
    title: "みぢかなことば図鑑",
    note: "ことわざや慣用句、ふだん使うことばの由来を親子で楽しむ動画図鑑。",
    image: "./assets/creation/mijikana-kotoba-zukan.webp",
    url: "./movie/mijikana-kotoba-zukan",
  },
  {
    kind: "music",
    title: "Songtree",
    note: "バンドごとに枝分かれする年表で、これまでに作った曲をたどる。",
    image: "./assets/creation/songtree.webp",
    url: "./music/songtree",
  },
  {
    kind: "novel",
    title: "バイブライティング（小説）",
    note: "歌詞や物語のアイデアから、AIと書いた小説『FINDER』と『モノクロ』。",
    image: "./assets/creation/novels.webp",
    url: "./novel/vibe-writing",
  },
  {
    kind: "app",
    title: "ゆびさきキャンバス",
    note: "画面を指でなぞって、色や線で遊べる子ども向けのキャンバス。",
    image: "./assets/creation/canvas-card.webp",
    url: "./app/yubisaki-canvas",
  },
  {
    kind: "app",
    title: "おはなし探偵",
    note: "お話を読んで、どんな式になるか考える算数の文章題アプリ。",
    image: "./assets/creation/detective.webp",
    url: "./app/ohanashi-tantei",
  },
];

const writingItems = [
  {
    kind: "other",
    date: "2026.12",
    title: "僕の為のボクノウタ",
    note: "life log",
    image: "./assets/boku-no-tame-no-boku-no-uta-watercolor.webp",
    url: "./blog/boku-no-tame-no-boku-no-uta",
  },
  {
    kind: "zenn",
    date: "2026.02",
    title: "2026 年初頭における Scala オンボーディングのリアル",
    note: "Scala / onboarding / FOLIO",
    image: "./assets/techblog/01_202602_scala_onboarding_real.webp",
    url: "https://zenn.dev/folio_sec/articles/67660adbec4beb",
  },
  {
    kind: "docswell",
    date: "2026.02",
    title: "Scalaエンジニアを支えるオンボーディング術",
    note: "FOLIO Meetup #1 登壇資料",
    image: "./assets/techblog/02_202602_scala_onboarding_slide.webp",
    url: "https://www.docswell.com/s/nozomitaguchi/KYVY2V-2026-02-27-222648",
  },
  {
    kind: "zenn",
    date: "2025.12",
    title: "弊部リーダーとしてのオンボーディングについて",
    note: "team leadership / onboarding / FOLIO",
    image: "./assets/techblog/03_202512_leader_onboarding.webp",
    url: "https://zenn.dev/folio_sec/articles/5d64803a2eeadc",
  },
  {
    kind: "zenn",
    date: "2025.11",
    title: "4RAP におけるバッチ開発の工夫について",
    note: "batch processing / Scala / FOLIO",
    image: "./assets/techblog/04_202511_4rap_batch_dev.webp",
    url: "https://zenn.dev/folio_sec/articles/6e3f26351d20fe",
  },
  {
    kind: "zenn",
    date: "2025.06",
    title: "JJUG CCC 2025 Spring へのブース参加と準備などの記録",
    note: "event report / JJUG CCC / FOLIO",
    image: "./assets/techblog/05_202506_jjug_ccc_booth.webp",
    url: "https://zenn.dev/folio_sec/articles/db29f8cd77f33f",
  },
  {
    kind: "docswell",
    date: "2025.06",
    title: "JJUG2025Springのブーススポンサー特典LTの登壇資料",
    note: "JJUG CCC 2025 Spring LT",
    image: "./assets/techblog/06_202506_jjug_ccc_lt_slide.webp",
    url: "https://www.docswell.com/s/nozomitaguchi/5DN1M9-JJUG2025SpringLT",
  },
  {
    kind: "zenn",
    date: "2025.05",
    title: "Java エンジニアになって FOLIO に入るまで",
    note: "career / Java / Scala",
    image: "./assets/techblog/07_202505_java_engineer_to_folio.webp",
    url: "https://zenn.dev/folio_sec/articles/5b6d06d3692259",
  },
  {
    kind: "zenn",
    date: "2025.05",
    title: "8 以降 Java に触れてない Scala エンジニア、Java の書き方を学び直す",
    note: "Java / Scala / interview",
    image: "./assets/techblog/08_202505_relearning_java_from_scala.webp",
    url: "https://zenn.dev/folio_sec/articles/eb23deb09f2731",
  },
  {
    kind: "zenn",
    date: "2025.03",
    title: "Scalaで灰色問題を解いた時に面白く感じたことや関数など",
    note: "Scala / learning / FOLIO",
    image: "./assets/techblog/09_202503_scala_gray_problems.webp",
    url: "https://zenn.dev/folio_sec/articles/f48210cebf2ba9",
  },
  {
    kind: "docswell",
    date: "2025.03",
    title: "Scalaワイワイ勉強会#5LT登壇資料",
    note: "Scalaワイワイ勉強会 #5 LT",
    image: "./assets/techblog/10_202503_scala_waiwai_lt_slide.webp",
    url: "https://www.docswell.com/s/nozomitaguchi/ZDNVE8-2025-03-14",
  },
  {
    kind: "zenn",
    date: "2025.03",
    title: "ロギングの考慮を含んだ時に生まれる設計書と実装の差異について",
    note: "logging / design document / implementation",
    image: "./assets/techblog/11_202503_logging_spec_vs_impl.webp",
    url: "https://zenn.dev/folio_sec/articles/8617deaa58e95a",
  },
  {
    kind: "zenn",
    date: "2025.03",
    title: "弊チームにおけるチュートリアルやオンボーディングプランについて",
    note: "tutorial / onboarding / Scala",
    image: "./assets/techblog/12_202503_team_tutorial_onboarding.webp",
    url: "https://zenn.dev/folio_sec/articles/c3fd36dfc69797",
  },
  {
    kind: "other",
    date: "2024.12",
    title: "北海道旅行に至る縁",
    note: "life log",
    image: "./assets/hokkaido-trip-en-watercolor.webp",
    url: "./blog/hokkaido-trip-en",
  },
  {
    kind: "other",
    date: "2023.12",
    title: "娘の保育園の連絡帳で振り返る2023年",
    note: "life log",
    image: "./assets/childcare-note-2023-watercolor.webp",
    url: "./blog/childcare-note-2023",
  },
  {
    kind: "other",
    date: "2022.12",
    title: "引越しと転職",
    note: "life log",
    image: "./assets/moving-and-job-change-watercolor.webp",
    url: "./blog/moving-and-job-change",
  },
  {
    kind: "qiita",
    date: "2022.04",
    title: "Cats のデータ型覚え書き(Ior ~ Either, Validated との比較など ~)",
    note: "Scala / cats / ior",
    image: "./assets/techblog/13_202204_cats_ior.webp",
    url: "https://qiita.com/nozomitaguchi/items/5ff98b3666efde21de02",
  },
  {
    kind: "qiita",
    date: "2022.04",
    title: "Cats の関数覚え書き(Parallel)",
    note: "Scala / Parallel / cats",
    image: "./assets/techblog/14_202204_cats_parallel.webp",
    url: "https://qiita.com/nozomitaguchi/items/68e40aefa8d70c8e704e",
  },
  {
    kind: "qiita",
    date: "2022.02",
    title: "Cats のデータ型覚え書き(Validated ~ Either との使い分けなど ~)",
    note: "Scala / cats / Validated",
    image: "./assets/techblog/15_202202_cats_validated.webp",
    url: "https://qiita.com/nozomitaguchi/items/66bbee966e59281a68e8",
  },
  {
    kind: "qiita",
    date: "2022.02",
    title: "Cats のデータ型覚え書き(NonEmptyList)",
    note: "Scala / cats / NonEmptyList",
    image: "./assets/techblog/16_202202_cats_non_empty_list.webp",
    url: "https://qiita.com/nozomitaguchi/items/40dd6a4ad23afb889f69",
  },
  {
    kind: "hatena",
    date: "2021.12",
    title: "Cats の関数覚え書き",
    note: "Scala / cats / Alternative / Align / CoflatMap",
    image: "./assets/techblog/17_202112_cats_functions_memo.webp",
    url: "https://developers.microad.co.jp/entry/2021/12/13/120000",
  },
  {
    kind: "qiita",
    date: "2021.11",
    title: "Cats の関数覚え書き(Foldable, Reducible, Traverse, TraverseFilter)",
    note: "Scala / cats",
    image: "./assets/techblog/18_202111_cats_foldable_traverse.webp",
    url: "https://qiita.com/nozomitaguchi/items/7e8da5f2d7439a140d65",
  },
  {
    kind: "qiita",
    date: "2021.11",
    title: "Cats の関数覚え書き(Semigroup, Monoid)",
    note: "Scala / cats",
    image: "./assets/techblog/19_202111_cats_semigroup_monoid.webp",
    url: "https://qiita.com/nozomitaguchi/items/b65d9720242bd43ebcaa",
  },
  {
    kind: "qiita",
    date: "2021.11",
    title: "Cats の関数覚え書き(ApplicativeError, MonadError)",
    note: "Scala / cats",
    image: "./assets/techblog/20_202111_cats_applicative_monad_error.webp",
    url: "https://qiita.com/nozomitaguchi/items/a74d9bfe67ae63530222",
  },
  {
    kind: "qiita",
    date: "2021.11",
    title: "Cats の関数覚え書き(Functor, Apply, Applicative, FlatMap)",
    note: "Scala / cats",
    image: "./assets/techblog/21_202111_cats_functor_flatmap.webp",
    url: "https://qiita.com/nozomitaguchi/items/24ab70f921f1e013d49b",
  },
  {
    kind: "hatena",
    date: "2021.08",
    title: "Scala With Cats を読む前に知っておきたかったこと",
    note: "Scala / cats / reading notes",
    image: "./assets/techblog/22_202108_before_scala_with_cats.webp",
    url: "https://developers.microad.co.jp/entry/2021/08/10/063000",
  },
  {
    kind: "qiita",
    date: "2021.05",
    title: "Kotlin の標準関数覚え書き(Scala との比較等)",
    note: "Scala / Kotlin",
    image: "./assets/techblog/23_202105_kotlin_vs_scala.webp",
    url: "https://qiita.com/nozomitaguchi/items/a757f895ba1e8801aa06",
  },
];

// Everything below turns the two lists above into the cards on the top page.
//
// The cards are written into index.html ahead of time by scripts/generate-pages.mjs, which
// loads this file for renderGrid(). In the browser the same function runs only when the lists
// above no longer match what index.html holds (they were edited without regenerating it).

const itemGroups = {
  creation: creationItems,
  lifeLog: writingItems.filter((item) => item.kind === "other"),
  writing: writingItems.filter((item) => item.kind !== "other"),
};

const itemsPerLoad = {
  creation: 8,
  lifeLog: 6,
  writing: 6,
};

// The first rows of the first section are on screen at once. Later images wait until they are near.
const eagerImages = {
  creation: 6,
  lifeLog: 0,
  writing: 0,
};

const labels = {
  app: "App",
  movie: "Movie",
  docswell: "Docswell",
  hatena: "Hatena",
  music: "Music",
  novel: "Novel",
  other: "Lifelog",
  qiita: "Qiita",
  zenn: "Zenn",
};

const icons = {
  movie: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3V9Z" /></svg>',
  app: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="3" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>',
  docswell:
    '<svg class="service-docswell" aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="12" rx="2.5" /><path d="M8 20h8M10 17v3M14 17v3" /></svg>',
  hatena:
    '<svg class="service-icon service-hatena" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 4.3 7.8 10l.8 8.1c2.2.8 4.6.8 6.8 0l.8-8.1L12 4.3Z" /><path d="M12 4.3v9.1" /><circle cx="12" cy="13.7" r="1.2" /></svg>',
  other:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H19v14H7.5A2.5 2.5 0 0 0 5 20.5v-14Z" /><path d="M8 8h7M8 12h6" /></svg>',
  music:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 18V6l10-2v12" /><circle cx="7" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>',
  novel:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5c-2.1-1.3-5-1.5-8-.7v14c3-.8 5.9-.6 8 .7 2.1-1.3 5-1.5 8-.7v-14c-3-.8-5.9-.6-8 .7Z" /><path d="M12 5v14" /></svg>',
  qiita:
    '<svg class="service-icon service-qiita" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><path d="M15.8 15.8 19 19" /><path d="M16.2 8.8a5 5 0 0 0-8.1 1.4" /><path d="M7.8 15.2a5 5 0 0 0 8.1-1.4" /></svg>',
  zenn: '<svg class="service-icon service-zenn" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 13 5h4L9 19H5Z" /><path d="M14 19 20 8h-3l-6 11h3Z" /></svg>',
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// 32-bit FNV-1a, the same function as in article.js.
function hashText(text) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function archiveKinds(item) {
  return [item.kind, ...(item.additionalKinds || [])];
}

// A page of this site is linked to without ".html": GitHub Pages serves app/x.html at /app/x.
// The lists above may still name the file, and old links do: both mean the same page.
function cleanUrl(url) {
  return /^[a-z][a-z0-9+.-]*:/i.test(url) ? url : url.replace(/\.html(?=$|[?#])/, "");
}

// The path a link to a page of this site leads to, whichever way the link is written.
function pagePath(url) {
  return cleanUrl(String(url || ""))
    .replace(/[?#].*$/, "")
    .replace(/^\.?\/?/, "/");
}

function samePage(a, b) {
  return pagePath(a) === pagePath(b);
}

// `media(url)` returns { width, height } when the caller knows the image (the generator does).
function renderCard(item, index, scope, media) {
  const kindLabels = archiveKinds(item)
    .map((kind) => `${icons[kind] || ""}<span>${escapeHtml(labels[kind] || kind)}</span>`)
    .join(" ");

  let thumbnail = '<span class="archive-thumb" aria-hidden="true"></span>';
  if (item.image) {
    const size = media?.(item.image);
    const sizeAttributes = size ? ` width="${size.width}" height="${size.height}"` : "";
    let loading = ' loading="lazy" decoding="async"';
    if (index < eagerImages[scope]) loading = index === 0 ? ' fetchpriority="high"' : "";
    // The title is right there as text, so the picture needs no alternative of its own.
    thumbnail = `<img class="archive-thumb" src="${escapeHtml(item.image)}" alt=""${sizeAttributes}${loading} />`;
  }

  const date = item.date
    ? `<time class="archive-date" datetime="${escapeHtml(item.date.replace(".", "-"))}">${escapeHtml(item.date)}</time>`
    : "";
  const note = item.note ? `<small>${escapeHtml(item.note)}</small>` : "";
  const hidden = index < itemsPerLoad[scope] ? "" : " hidden";

  return (
    `<a class="archive-card" data-kind="${escapeHtml(item.kind)}" href="${escapeHtml(cleanUrl(item.url))}"${hidden}>` +
    thumbnail +
    `<span class="archive-kind">${kindLabels}</span>` +
    date +
    `<span class="archive-copy"><strong>${escapeHtml(item.title)}</strong>${note}</span>` +
    "</a>"
  );
}

// Every card of the section, in order. Cards past the first batch start hidden.
function renderGrid(scope, media) {
  return itemGroups[scope].map((item, index) => renderCard(item, index, scope, media)).join("\n");
}

// Changes whenever the cards would: index.html stores it to say what it was generated from.
function gridSignature(scope) {
  return hashText(renderGrid(scope));
}

// The button stays in the page, hidden, while there is nothing more to load: then it names no number.
function moreButtonLabel(count) {
  if (!count) return { text: "Load more", label: "さらに表示" };
  return { text: `Load ${count} more`, label: `さらに${count}件を表示` };
}

// ---------------------------------------------------------------------------------------
// Browser only below.

const MOVE = { duration: 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };
const ENTER = { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)", stagger: 35 };
const LEAVE = { duration: 140, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };

function initList() {
  const grids = {
    creation: document.querySelector("#creationGrid"),
    lifeLog: document.querySelector("#lifeLogGrid"),
    writing: document.querySelector("#writingGrid"),
  };
  const scopes = Object.keys(grids).filter((scope) => grids[scope]);
  const filters = { creation: "all", lifeLog: "all", writing: "all" };
  const counts = { ...itemsPerLoad };
  // The id of the section each list sits in (/#lifelog), and the ids they had before.
  const sectionIds = { creation: "creation", lifeLog: "lifelog", writing: "techblog" };
  const formerSectionIds = { archive: "creation", "life-log": "lifelog", blog: "techblog" };
  const leaving = new Map();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const status = document.createElement("p");
  status.className = "visually-hidden";
  status.setAttribute("role", "status");
  document.body.append(status);

  const moreButton = (scope) => document.querySelector(`[data-more-scope="${scope}"]`);
  const matching = (scope) =>
    itemGroups[scope].map((item) => filters[scope] === "all" || archiveKinds(item).includes(filters[scope]));

  // Shows the cards that match the filter, up to the current count, and updates the button.
  function applyState(scope) {
    const cards = grids[scope].children;
    const matches = matching(scope);
    let shown = 0;
    matches.forEach((isMatch, index) => {
      const visible = isMatch && shown < counts[scope];
      if (visible) shown += 1;
      cards[index].hidden = !visible;
    });

    const remaining = matches.filter(Boolean).length - shown;
    const button = moreButton(scope);
    if (button) {
      const { text, label } = moreButtonLabel(Math.min(itemsPerLoad[scope], remaining));
      button.hidden = remaining === 0;
      button.textContent = text;
      button.setAttribute("aria-label", label);
    }
    return { shown, total: shown + remaining };
  }

  function syncFilterButtons(scope) {
    document.querySelectorAll(`[data-scope="${scope}"][data-filter]`).forEach((button) => {
      const active = button.dataset.filter === filters[scope];
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  // What sits below a grid and moves when its height changes.
  function followers(scope) {
    const section = grids[scope].closest("section");
    const list = [];
    for (let node = grids[scope].nextElementSibling; node; node = node.nextElementSibling) list.push(node);
    for (let node = section?.nextElementSibling; node; node = node.nextElementSibling) list.push(node);
    const footer = document.querySelector(".site-footer");
    if (footer) list.push(footer);
    return list;
  }

  function stopListAnimations(node) {
    node.getAnimations().forEach((animation) => animation.id === "list" && animation.cancel());
  }

  function hideLeft(card) {
    card.hidden = true;
    card.inert = false;
    card.style.cssText = "";
  }

  // Ends any fade-out still running, so the next change starts from a settled grid.
  function finishLeaving(scope) {
    (leaving.get(scope) || []).forEach(({ card, animation }) => {
      animation.cancel();
      hideLeft(card);
    });
    leaving.delete(scope);
  }

  // A card that leaves fades out where it was, taken out of the layout so the others can move.
  function fadeOutInPlace(scope, card, from, gridBox) {
    card.hidden = false;
    card.inert = true;
    card.style.cssText = `position:absolute;z-index:-1;left:${from.left - gridBox.left}px;top:${from.top - gridBox.top}px;width:${from.width}px;height:${from.height}px;pointer-events:none;`;
    const animation = card.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(0.97)" }], { ...LEAVE, fill: "forwards" });
    const entry = { card, animation };
    leaving.set(scope, [...(leaving.get(scope) || []), entry]);
    animation.finished
      .then(() => {
        const pending = leaving.get(scope) || [];
        if (!pending.includes(entry)) return;
        hideLeft(card);
        animation.cancel();
        leaving.set(scope, pending.filter((item) => item !== entry));
      })
      .catch(() => {});
  }

  // Changes what a grid shows. With `animate`, cards that stay glide to their new place,
  // new ones fade in one after another, and removed ones fade out where they were.
  function update(scope, { animate }) {
    const grid = grids[scope];
    const cards = Array.from(grid.children);
    const canAnimate = animate && typeof grid.animate === "function";
    const motion = canAnimate && !reducedMotion.matches;

    finishLeaving(scope);
    const wasVisible = new Set(cards.filter((card) => !card.hidden));
    // First: where everything is now, including motion that is still under way.
    const tracked = motion ? [...wasVisible, ...followers(scope)] : [];
    const before = tracked.map((node) => node.getBoundingClientRect());
    tracked.forEach(stopListAnimations);

    const result = applyState(scope);
    const entering = cards.filter((card) => !card.hidden && !wasVisible.has(card));

    if (motion) {
      // Last: where everything ends up. Read every position before writing any style.
      const gridBox = grid.getBoundingClientRect();
      const after = tracked.map((node) => (node.hidden ? null : node.getBoundingClientRect()));
      tracked.forEach((node, index) => {
        const from = before[index];
        const to = after[index];
        if (!to) {
          fadeOutInPlace(scope, node, from, gridBox);
          return;
        }
        const dx = from.left - to.left;
        const dy = from.top - to.top;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        node.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], MOVE).id = "list";
      });
    }

    if (canAnimate) {
      entering.forEach((card, order) => {
        const frames = motion
          ? [{ opacity: 0, transform: "translateY(10px) scale(0.98)" }, { opacity: 1, transform: "none" }]
          : [{ opacity: 0 }, { opacity: 1 }];
        card.animate(frames, {
          duration: ENTER.duration,
          easing: ENTER.easing,
          delay: motion ? Math.min(order, 8) * ENTER.stagger : 0,
          fill: "backwards",
        }).id = "list";
      });
    }

    return { ...result, entering };
  }

  // Keeps what the lists show for this entry of the tab's history. With `address`, the address
  // bar changes to it as well (nothing is loaded).
  function remember(address) {
    try {
      history.replaceState({ ...history.state, list: { filters, counts } }, "", address);
    } catch {
      // Without it the list simply starts from the beginning after a reload.
    }
  }

  // A filter shows in the address (/#app), so a filtered list can be linked to. Back on "All",
  // the address names the section, or nothing for the section the page starts with.
  function addressOf(scope) {
    let name = filters[scope];
    if (name === "all") name = scope === scopes[0] ? "" : sectionIds[scope];
    return `${location.pathname}${location.search}${name ? `#${name}` : ""}`;
  }

  // The list that has a filter of this name: "app" is one of Creation's, "zenn" one of Techblog's.
  function scopeOfFilter(name) {
    if (!name || name === "all") return undefined;
    return scopes.find((scope) => document.querySelector(`[data-scope="${scope}"][data-filter="${CSS.escape(name)}"]`));
  }

  function showSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
  }

  // The share button of a phone's browser does not send the address on show but the page's
  // canonical link, so a filtered list names itself there as well. The page is served with the
  // plain address, and search engines, which do not pick filters, only ever read that one.
  const canonical = document.querySelector('link[rel="canonical"]');
  const plainAddress = canonical?.href;
  function syncSharedAddress() {
    if (!canonical) return;
    const name = location.hash.slice(1);
    const known = scopeOfFilter(name) || Object.values(sectionIds).includes(name);
    canonical.href = plainAddress + (known ? `#${name}` : "");
  }

  // Reads what the address asks for. /#app arrives with the apps picked. The names the sections
  // used to have (/#archive) still arrive at them. Returns the list whose filter changed, if any.
  function readAddress({ scroll }) {
    let name = "";
    try {
      name = decodeURIComponent(location.hash.slice(1));
    } catch {
      return false;
    }
    if (formerSectionIds[name]) {
      const id = formerSectionIds[name];
      try {
        history.replaceState(history.state, "", `#${id}`);
      } catch {
        // The old name stays in the address; the section is shown all the same.
      }
      if (scroll) showSection(id);
      return false;
    }
    const scope = scopeOfFilter(name);
    if (!scope) return false;
    if (scroll && scope !== scopes[0]) showSection(sectionIds[scope]);
    if (filters[scope] === name) return false;
    filters[scope] = name;
    counts[scope] = itemsPerLoad[scope];
    return scope;
  }

  // Coming back to the list, show it as it was left.
  function restore() {
    const saved = history.state?.list;
    if (!saved) return;
    scopes.forEach((scope) => {
      const filter = saved.filters?.[scope];
      const known = filter === "all" || itemGroups[scope].some((item) => archiveKinds(item).includes(filter));
      if (known) filters[scope] = filter;
      const count = Number(saved.counts?.[scope]);
      if (Number.isInteger(count) && count >= itemsPerLoad[scope]) counts[scope] = count;
    });
  }

  restore();
  // Coming back or reloading, the browser puts the page where it was scrolled to: leave that alone.
  const arrival = window.navigation?.activation?.navigationType || performance.getEntriesByType?.("navigation")[0]?.type;
  readAddress({ scroll: !["traverse", "back_forward", "reload"].includes(arrival) });
  syncSharedAddress();
  scopes.forEach((scope) => {
    const signature = gridSignature(scope);
    if (grids[scope].dataset.signature !== signature) {
      grids[scope].innerHTML = renderGrid(scope);
      grids[scope].dataset.signature = signature;
    }
    applyState(scope);
    syncFilterButtons(scope);
  });

  document.querySelectorAll("[data-scope][data-filter]").forEach((button) => {
    button.addEventListener("click", (event) => {
      const { scope, filter } = button.dataset;
      if (!grids[scope] || filters[scope] === filter) return;
      filters[scope] = filter;
      counts[scope] = itemsPerLoad[scope];
      syncFilterButtons(scope);
      // event.detail is 0 for a keyboard press: answer that at once, without motion.
      const { shown, total } = update(scope, { animate: event.detail > 0 });
      status.textContent = `${button.textContent.trim()}：${total}件中${shown}件を表示`;
      remember(addressOf(scope));
      syncSharedAddress();
    });
  });

  // The address was changed by hand, or a link like /#music was followed on this page.
  window.addEventListener("hashchange", () => {
    const scope = readAddress({ scroll: true });
    syncSharedAddress();
    if (!scope) return;
    syncFilterButtons(scope);
    update(scope, { animate: true });
    remember();
  });

  document.querySelectorAll("[data-more-scope]").forEach((button) => {
    button.addEventListener("click", (event) => {
      const scope = button.dataset.moreScope;
      if (!grids[scope]) return;
      counts[scope] += itemsPerLoad[scope];
      const { shown, total, entering } = update(scope, { animate: event.detail > 0 });
      status.textContent = `${total}件中${shown}件を表示`;
      // The button is gone once everything is shown: hand the focus to the first new card.
      if (button.hidden) entering[0]?.focus({ preventScroll: true });
      remember();
    });
  });

  bindCardTransitions();
  prefetchOnIntent();
}

// The path of a page of this site, without ".html" (an old link and a new one name the same
// page). Empty for other sites.
function sameDocumentPath(url) {
  try {
    const parsed = new URL(url, location.href);
    return parsed.origin === location.origin ? pagePath(parsed.pathname) : "";
  } catch {
    return "";
  }
}

// Going to an article and coming back, the card and the article's hero are one moving
// picture (see the view-transition rules in styles.css). `data-vt` marks the card that takes part.
function bindCardTransitions() {
  const cardFor = (url) => {
    const path = sameDocumentPath(url);
    if (!path || path === sameDocumentPath(location.href)) return null;
    return Array.from(document.querySelectorAll("a.archive-card")).find((card) => sameDocumentPath(card.href) === path) || null;
  };
  const mark = (card) => {
    document.querySelectorAll(".archive-card[data-vt]").forEach((other) => other !== card && other.removeAttribute("data-vt"));
    card?.setAttribute("data-vt", "");
    // Its picture is about to be the centre of attention: it should not arrive late.
    const image = card?.querySelector("img");
    if (image) Object.assign(image, { loading: "eager", decoding: "sync" });
  };
  const onScreen = (card) => {
    if (!card || card.hidden) return false;
    const rect = card.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
  };

  // How far the list was scrolled when it was left, kept for this entry of the tab's history.
  const scrollKey = () => `list-scroll:${window.navigation?.currentEntry?.key}`;
  const saveScroll = () => {
    try {
      sessionStorage.setItem(scrollKey(), String(Math.round(window.scrollY)));
    } catch {
      // Without it, coming back works as before; only the hand-off below can miss its card.
    }
  };
  const savedScroll = () => {
    try {
      return Number(sessionStorage.getItem(scrollKey()) ?? NaN);
    } catch {
      return NaN;
    }
  };
  let shownBefore = false;

  document.addEventListener("click", (event) => {
    const card = event.target.closest?.("a.archive-card");
    if (card && sameDocumentPath(card.href)) mark(card);
  });
  // Leaving without a click on a card (forward in history): find the card by the destination.
  window.addEventListener("pageswap", (event) => {
    if (window.navigation) saveScroll();
    const url = event.activation?.entry?.url;
    if (!event.viewTransition || !url) return;
    const clicked = document.querySelector(".archive-card[data-vt]");
    const card = clicked && sameDocumentPath(clicked.href) === sameDocumentPath(url) ? clicked : cardFor(url);
    mark(onScreen(card) ? card : null);
  });
  // Arriving: the page we came from says which card its hero shrinks back into.
  window.addEventListener("pagereveal", (event) => {
    const loadedAgain = !shownBefore && window.navigation?.activation?.navigationType === "traverse";
    shownBefore = true;
    if (!event.viewTransition) return;
    // A list the browser had to load again (it did not keep the page) is still at the top in
    // this first frame, and is scrolled back a moment later. Do that now, so the card is where
    // the hero shrinks to.
    const top = savedScroll();
    if (loadedAgain && Number.isFinite(top) && Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" });
    const from = window.navigation?.activation?.from?.url;
    const found = from ? cardFor(from) : document.querySelector(".archive-card[data-vt]");
    const card = onScreen(found) ? found : null;
    mark(card);
    // The picture that lands on the card is clipped to it and so loses the card's shadow.
    if (card) document.documentElement.style.setProperty("--arriving-shadow", getComputedStyle(card).boxShadow);
  });
}

// Chromium fetches the article ahead on hover (the speculation rules in index.html). Elsewhere,
// fetch the page when the pointer rests on a card or a finger touches it, so it opens from cache.
function prefetchOnIntent() {
  if (HTMLScriptElement.supports?.("speculationrules") || navigator.connection?.saveData) return;

  const fetched = new Set();
  const canHint = document.createElement("link").relList?.supports?.("prefetch");
  let timer = 0;
  const prefetch = (card) => {
    if (fetched.has(card.href)) return;
    fetched.add(card.href);
    if (canHint) {
      const hint = document.createElement("link");
      hint.rel = "prefetch";
      hint.href = card.href;
      document.head.append(hint);
    } else {
      fetch(card.href, { credentials: "same-origin" }).catch(() => {});
    }
  };
  const cardOf = (event) => {
    const card = event.target.closest?.("a.archive-card");
    return card && sameDocumentPath(card.href) ? card : null;
  };

  document.addEventListener("pointerover", (event) => {
    const card = event.pointerType === "mouse" && cardOf(event);
    clearTimeout(timer);
    if (card) timer = setTimeout(() => prefetch(card), 80);
  });
  document.addEventListener(
    "touchstart",
    (event) => {
      const card = cardOf(event);
      if (card) prefetch(card);
    },
    { passive: true }
  );
}

// Node (the page generator) takes the renderer; the browser starts the page.
if (typeof module === "object" && module.exports) {
  module.exports = { itemGroups, itemsPerLoad, archiveKinds, labels, cleanUrl, pagePath, samePage, renderGrid, gridSignature, moreButtonLabel, hashText };
} else {
  initList();
}

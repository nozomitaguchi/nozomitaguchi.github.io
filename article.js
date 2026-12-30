// Article rendering and article-page behaviour.
//
// The first half is pure (Markdown in, HTML out) and has two callers:
//   - scripts/generate-pages.mjs renders every article into its static page, so the text is
//     there at first paint and without JavaScript.
//   - the browser renders an article again only when its Markdown has changed since the page
//     was generated (refreshIfStale), so a Markdown-only edit still goes live at once.
// The second half wires up the page: demo videos, the YouTube player, the back link and the
// hand-off from the card that was clicked in the list.

const CREATION_TYPES = ["app", "movie", "music", "novel"];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// The same file must hash the same whether it is read from disk or fetched.
function normalizeSource(text) {
  return text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

// 32-bit FNV-1a. Tells whether a page was generated from the content now on the server.
function hashText(text) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { data: {}, body: markdown };

  const data = {};
  match[1].split("\n").forEach((line) => {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) return;

    const key = line.slice(0, separatorIndex).trim();
    const rawValue = line.slice(separatorIndex + 1).trim();
    try {
      data[key] = JSON.parse(rawValue);
    } catch {
      data[key] = rawValue;
    }
  });

  return {
    data,
    body: markdown.slice(match[0].length).trim(),
  };
}

function stripLeadingTitle(markdown, title) {
  if (!title) return markdown;
  const pattern = new RegExp(`^#{1,2}\\s+${escapeRegExp(title)}\\s*\\n+`);
  return markdown.replace(pattern, "");
}

function resolveAssetUrl(value) {
  if (!value) return "";
  return value.startsWith("./assets/") ? value.replace("./assets/", "/assets/") : value;
}

// `context.media(url)` returns { width, height } for a local image when the caller knows it
// (the generator reads it from the file). Without it the tag has no size hint.
function imageTag(src, alt, context = {}, { lazy = false, priority = false } = {}) {
  const attributes = [`src="${escapeHtml(src)}"`, `alt="${escapeHtml(alt)}"`];
  const size = context.media?.(src);
  if (size) attributes.push(`width="${size.width}"`, `height="${size.height}"`);
  if (lazy) attributes.push('loading="lazy"', 'decoding="async"');
  if (priority) attributes.push('fetchpriority="high"');
  return `<img ${attributes.join(" ")} />`;
}

function renderInline(value) {
  const escaped = escapeHtml(value);
  return escaped.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}

function renderList(lines) {
  let html = "";
  let depth = 0;

  lines.forEach((line) => {
    const [, indentation, content] = line.match(/^(\s*)-\s+(.+)$/);
    const targetDepth = Math.min(depth + 1, Math.floor(indentation.length / 2) + 1);

    if (targetDepth > depth) {
      html += "<ul><li>";
      depth = targetDepth;
    } else if (targetDepth === depth) {
      html += "</li><li>";
    } else {
      while (depth > targetDepth) {
        html += "</li></ul>";
        depth -= 1;
      }
      html += "</li><li>";
    }

    html += renderInline(content);
  });

  while (depth > 0) {
    html += "</li></ul>";
    depth -= 1;
  }

  return html;
}

// `context.cards` maps a URL to trusted card markup (the page's <template data-card-url>
// elements). Only a link that stands alone in its paragraph and has a card becomes one.
function renderMarkdown(markdown, context = {}) {
  const cards = context.cards || new Map();
  const codeBlocks = [];
  const withoutCode = markdown.replace(/```([\s\S]*?)```/g, (_, code) => {
    const token = `@@CODE_BLOCK_${codeBlocks.length}@@`;
    codeBlocks.push(`<pre><code>${escapeHtml(code.trim())}</code></pre>`);
    return token;
  });

  return withoutCode
    .split(/\n[ \t]*\n+/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const codeMatch = block.match(/^@@CODE_BLOCK_(\d+)@@$/);
      if (codeMatch) return codeBlocks[Number(codeMatch[1])];

      const headingMatch = block.match(/^(#{1,4})\s+(.+)$/);
      if (headingMatch) {
        const level = Math.min(headingMatch[1].length + 1, 4);
        return `<h${level}>${renderInline(headingMatch[2])}</h${level}>`;
      }

      const imageMatch = block.match(/^!\[([^\]]*)\]\((\/assets\/[a-zA-Z0-9._-]+)\)$/);
      if (imageMatch) {
        return `<figure class="novel-hero">${imageTag(imageMatch[2], imageMatch[1], context, { lazy: true })}</figure>`;
      }

      const link = block.match(/^\[[^\]]+\]\((https?:\/\/[^)]+)\)$/);
      if (link && cards.has(link[1])) return cards.get(link[1]);

      const openLink = block.match(/^\[([^\]]+を開く)\]\((https?:\/\/[^)]+)\)$/);
      if (openLink) {
        return `<p class="novel-link"><a href="${escapeHtml(openLink[2])}" target="_blank" rel="noopener noreferrer">${escapeHtml(openLink[1])} ↗</a></p>`;
      }

      const lines = block.split("\n");
      if (lines.every((line) => /^(\s*)-\s+(.+)$/.test(line))) {
        return renderList(lines);
      }

      if (lines.every((line) => line.startsWith("> "))) {
        return `<blockquote>${lines.map((line) => `<p>${renderInline(line.slice(2))}</p>`).join("")}</blockquote>`;
      }

      return `<p>${lines.map(renderInline).join("<br />")}</p>`;
    })
    .join("\n");
}

function renderAudio(data, context) {
  if (!data.audioUrl) return "";

  const title = data.audioTitle || data.title || "Audio";
  const jacketUrl = resolveAssetUrl(data.jacketUrl);
  const jacket = jacketUrl
    ? `<figure class="music-jacket">${imageTag(jacketUrl, `${title} のジャケット`, context)}</figure>`
    : "";
  return `<section class="music-player" aria-label="音源視聴">${jacket}<div class="music-player-label">${escapeHtml(title)}</div><audio controls preload="metadata" src="${escapeHtml(resolveAssetUrl(data.audioUrl))}"></audio></section>`;
}

// Lifelog and blog articles show their thumbnail as a cover when `heroImageAlt` is set.
function renderCover(data, context) {
  if (!data.thumbnail || !data.heroImageAlt) return "";
  return `<figure class="novel-hero article-cover">${imageTag(resolveAssetUrl(data.thumbnail), data.heroImageAlt, context, { priority: true })}</figure>`;
}

function videoSource(url) {
  const type = url.endsWith(".mp4") ? "video/mp4" : "video/webm";
  return `<source src="${escapeHtml(url)}" type="${type}" />`;
}

// Creation articles share one sequence: introduction media, article copy, links.
function renderCreationHero(data, context) {
  const title = escapeHtml(data.title || "作品");
  const videoId = /^[A-Za-z0-9_-]{11}$/.test(data.heroYoutubeId || "") ? data.heroYoutubeId : "";
  const playlistId = /^[A-Za-z0-9_-]+$/.test(data.heroYoutubePlaylistId || "") ? data.heroYoutubePlaylistId : "";

  if (videoId || playlistId) {
    // A poster stands in for the player, which the page puts in once it has finished loading.
    const watchUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : `https://www.youtube.com/playlist?list=${playlistId}`;
    const embedUrl = videoId
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}`;
    const poster = resolveAssetUrl(data.heroPoster || data.thumbnail);
    return (
      `<section class="creation-hero creation-hero-youtube" aria-label="${title}の紹介動画">` +
      `<a class="youtube-lite" href="${watchUrl}" target="_blank" rel="noopener noreferrer" data-embed="${embedUrl}" data-title="${title}の紹介動画">` +
      (poster ? imageTag(poster, "", context, { priority: true }) : "") +
      '<span class="youtube-lite-play" aria-hidden="true"></span>' +
      `<span class="visually-hidden">${title}の紹介動画を再生</span>` +
      "</a></section>"
    );
  }

  if (data.appHeroVideoUrl && data.type !== "novel") {
    // WebM first, then MP4 for browsers that cannot play it (older iOS).
    const sources = [data.appHeroVideoUrl, data.appHeroVideoMp4Url].filter(Boolean).map((url) => videoSource(resolveAssetUrl(url)));
    const poster = resolveAssetUrl(data.appHeroPosterUrl || data.thumbnail);
    const posterAttribute = poster ? ` poster="${escapeHtml(poster)}"` : "";
    // No autoplay attribute: the page starts the video itself, only while it is in view.
    return (
      `<section class="creation-hero creation-hero-video" aria-label="${title}の紹介動画">` +
      `<video controls muted playsinline loop preload="metadata" data-autoplay${posterAttribute}>${sources.join("")}</video>` +
      "</section>"
    );
  }

  const image = resolveAssetUrl(data.appHeroImageUrl || data.thumbnail);
  if (!image) return "";
  const alt = data.heroImageAlt || `${data.title || "作品"}の紹介画像`;
  return `<figure class="creation-hero creation-hero-image">${imageTag(image, alt, context, { priority: true })}</figure>`;
}

function splitCreationLinks(markdown, data) {
  const links = [];
  const content = markdown
    .split(/\n[ \t]*\n+/)
    .filter((block) => {
      const match = block.trim().match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
      if (!match) return true;
      links.push({ label: match[1], url: match[2] });
      return false;
    })
    .join("\n\n");
  if (/^https?:\/\//.test(data.url || "") && !links.some((link) => link.url === data.url)) {
    links.push({ label: `${data.title || "作品"}を開く`, url: data.url });
  }
  return { content, links };
}

function renderCreationLinks(links) {
  if (!links.length) return "";
  const items = links
    .map(
      ({ label, url }) =>
        `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(label)}</span><span aria-hidden="true">↗</span></a>`
    )
    .join("");
  return `<section class="creation-links" aria-label="関連リンク"><h2>関連リンク</h2><div class="creation-link-list">${items}</div></section>`;
}

// Everything a page needs, from one Markdown file.
function buildArticle(source, context = {}) {
  const markdown = normalizeSource(source);
  const { data, body } = parseFrontmatter(markdown);
  const title = data.title || "Untitled";
  const type = data.type || "blog";
  const isCreation = CREATION_TYPES.includes(type);
  const isLifelog = type === "blog" && data.source === "other";
  const content = stripLeadingTitle(body, title);

  let back = { label: "Blog", href: "/#techblog" };
  if (isCreation) back = { label: "Creation", href: "/#creation" };
  else if (isLifelog) back = { label: "Lifelog", href: "/#lifelog" };

  let hero = "";
  let heroKey = "";
  let html;
  if (isCreation) {
    const { content: copy, links } = splitCreationLinks(content, data);
    hero = renderCreationHero(data, context);
    // Identifies the hero whoever renders it, so an unchanged one is left alone on refresh.
    heroKey = hashText(renderCreationHero(data));
    html = [renderAudio(data, context), renderMarkdown(copy, context), renderCreationLinks(links)].join("");
  } else {
    html = [renderCover(data, context), renderAudio(data, context), renderMarkdown(content, context)].join("");
  }

  const footer =
    isLifelog && data.moreLink === true ? '<a class="article-back lifelog-more" href="/#lifelog">ほかのライフログを読む ↗</a>' : "";

  return { data, title, type, back, hero, heroKey, body: html, footer, sourceHash: hashText(markdown) };
}

// ---------------------------------------------------------------------------------------
// Browser only below.

function initArticlePage() {
  const article = document.querySelector(".article-view");
  if (!article) return;

  tidyAddress();
  linkHeroToCard(article);
  watchHero(article);
  enhanceVideos(article);
  enhanceYoutube(article);
  bindBackLinks(article);
  refreshIfStale(article);
}

// An article's address has no ".html" (GitHub Pages serves app/x.html at /app/x). Links from
// before that still arrive with it and get the same page: show the short address for it, so
// that is the one that gets copied and shared. Only where the short one is really served (a
// plain file server may not), which one small request finds out.
function tidyAddress() {
  if (!/\.html$/.test(location.pathname) || !/^https?:$/.test(location.protocol)) return;
  const short = location.pathname.replace(/\.html$/, "");
  fetch(short, { method: "HEAD", priority: "low" })
    .then((response) => {
      if (!response.ok || !/\.html$/.test(location.pathname)) return;
      history.replaceState(history.state, "", `${short}${location.search}${location.hash}`);
    })
    .catch(() => {});
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isHomeUrl(url) {
  try {
    const parsed = new URL(url, location.href);
    return parsed.origin === location.origin && (parsed.pathname === "/" || parsed.pathname === "/index.html");
  } catch {
    return false;
  }
}

// True when the previous entry in this tab's history is the list page.
function cameFromHome() {
  const entries = window.navigation?.entries?.();
  const index = window.navigation?.currentEntry?.index;
  if (entries && typeof index === "number" && index >= 0) return index > 0 && isHomeUrl(entries[index - 1].url);
  return history.length > 1 && Boolean(document.referrer) && isHomeUrl(document.referrer);
}

// The card in the list grows into the hero (see the view-transition rules in styles.css).
// Until the hero's own picture is on screen, it shows the picture the card had, so the card
// never grows into an empty box.
function linkHeroToCard(article) {
  const hero = article.querySelector(".creation-hero, .article-cover");
  if (!hero) return;

  const image = article.dataset.cardImage;
  const media = hero.querySelector("img, video");
  let shown = false;
  const onShown = () => {
    shown = true;
    requestAnimationFrame(() => (hero.style.backgroundImage = ""));
  };
  // Loaded is not yet shown: a video that has its data still takes a moment to put up its
  // first frame, and a picture has to be decoded.
  if (media?.tagName === "VIDEO") {
    if (media.requestVideoFrameCallback) media.requestVideoFrameCallback(onShown);
    else media.addEventListener("loadeddata", () => setTimeout(onShown, 100), { once: true });
  } else if (media) {
    const decoded = () => media.decode().then(onShown, onShown);
    if (media.complete) decoded();
    else media.addEventListener("load", decoded, { once: true });
  }

  const showCardImage = () => {
    if (image && !shown && cameFromHome()) hero.style.backgroundImage = `url("${image.replace(/["\\\n]/g, "")}")`;
  };
  // pagereveal runs right before the first frame, also when a prerendered page is activated.
  if ("onpagereveal" in window) {
    window.addEventListener("pagereveal", (event) => {
      showCardImage();
      // The picture that grows into the hero is clipped to it and so loses the hero's shadow.
      if (event.viewTransition) document.documentElement.style.setProperty("--arriving-shadow", getComputedStyle(hero).boxShadow);
    });
  } else {
    showCardImage();
  }
}

// Once the reader has scrolled past the hero there is nothing for it to shrink back from.
// Called again when the article is rendered anew, for the hero that is in the page then.
let heroWatch;
function watchHero(article) {
  heroWatch?.disconnect();
  const hero = article.querySelector(".creation-hero, .article-cover");
  if (!hero || !("IntersectionObserver" in window)) return;
  heroWatch = new IntersectionObserver((entries) => hero.classList.toggle("is-offscreen", !entries[entries.length - 1].isIntersecting));
  heroWatch.observe(hero);
}

// Demo videos loop silently while they are in view. They do not start for someone who asked
// for less motion or less data, and they stay paused once the reader pauses them.
function enhanceVideos(article) {
  const videos = article.querySelectorAll("video[data-autoplay]:not([data-enhanced])");
  if (!videos.length || !("IntersectionObserver" in window)) return;
  if (prefersReducedMotion() || navigator.connection?.saveData) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting) {
          if (video.paused && !video.dataset.pausedByReader) video.play().catch(() => {});
        } else if (!video.paused) {
          video.dataset.pausedByPage = "true";
          video.pause();
        }
      });
    },
    { threshold: 0.2 }
  );

  videos.forEach((video) => {
    video.dataset.enhanced = "true";
    video.addEventListener("pause", () => {
      if (video.dataset.pausedByPage) delete video.dataset.pausedByPage;
      else if (!video.ended && !video.seeking) video.dataset.pausedByReader = "true";
    });
    video.addEventListener("play", () => delete video.dataset.pausedByReader);
    observer.observe(video);
  });
}

function createYoutubePlayer(link, { autoplay }) {
  const player = document.createElement("iframe");
  const separator = link.dataset.embed.includes("?") ? "&" : "?";
  player.title = link.dataset.title || "YouTube";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allowFullscreen = true;
  player.src = `${link.dataset.embed}${separator}playsinline=1&rel=0${autoplay ? "&autoplay=1" : ""}`;
  return player;
}

function enhanceYoutube(article) {
  // A click on a poster plays the video in place. With a modifier key the link opens YouTube.
  article.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-embed]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    article.querySelectorAll("audio").forEach((audio) => audio.pause());
    link.parentElement.querySelector("iframe")?.remove();
    const player = createYoutubePlayer(link, { autoplay: true });
    player.classList.add("is-ready");
    link.replaceWith(player);
    player.focus();
  });

  loadHeroPlayer(article);
}

// The hero video is why people open the page, so the real player comes in by itself: after
// the page has finished loading, and not on a data-saving connection. On phones a player
// that is already there starts with one tap; one created by the tap often needs a second.
function loadHeroPlayer(article) {
  const link = article.querySelector(".creation-hero-youtube .youtube-lite");
  if (!link || navigator.connection?.saveData) return;

  const load = () => {
    if (!link.isConnected) return;
    const player = createYoutubePlayer(link, { autoplay: false });
    player.addEventListener(
      "load",
      () => {
        if (!link.isConnected) return;
        // "load" comes a little before YouTube has drawn its own thumbnail.
        setTimeout(() => {
          if (!link.isConnected) return;
          const hadFocus = document.activeElement === link;
          player.classList.add("is-ready");
          setTimeout(() => link.remove(), prefersReducedMotion() ? 0 : 260);
          if (hadFocus) player.focus();
        }, 500);
      },
      { once: true }
    );
    link.after(player);
  };
  const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(load, { timeout: 2000 }) : setTimeout(load, 300));
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}

// "Creation" above the title leads to the list. When the reader came from the list, go back
// in history instead: they land where they were, with the same filter and scroll position.
function bindBackLinks(article) {
  article.addEventListener("click", (event) => {
    const link = event.target.closest("a.article-back");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!cameFromHome()) return;
    event.preventDefault();
    history.back();
  });

  // Going back in history loads nothing, so the list need not be loaded ahead for these links:
  // the speculation rules in the page's head leave them out while the page carries this mark.
  const mark = () => document.documentElement.toggleAttribute("data-back-in-history", cameFromHome());
  mark();
  window.addEventListener("pageshow", mark);
}

function cardsFromPage() {
  return new Map(
    Array.from(document.querySelectorAll("template[data-card-url]"), (template) => [template.dataset.cardUrl, template.innerHTML.trim()])
  );
}

// The page was generated from one version of the Markdown. If the file on the server differs
// (it was edited without regenerating the page), render it here so the edit shows anyway.
async function refreshIfStale(article) {
  const path = article.dataset.source;
  if (!path) return;

  try {
    const response = await fetch(path, { cache: "no-cache", priority: "low" });
    if (!response.ok) return;
    const source = normalizeSource(await response.text());
    if (hashText(source) === article.dataset.sourceHash) return;
    const built = buildArticle(source, { cards: cardsFromPage() });

    document.title = `${built.title} | nozomitaguchi`;
    article.dataset.sourceHash = built.sourceHash;
    article.dataset.type = built.type;

    const back = article.querySelector(".article-back:not(.lifelog-more)");
    if (back) {
      back.textContent = built.back.label;
      back.href = built.back.href;
    }
    article.querySelector(".article-title").textContent = built.title;
    const date = article.querySelector(".article-date");
    date.textContent = built.data.displayDate || "";
    date.dateTime = built.data.date || "";

    const body = article.querySelector(".article-body");
    if (built.heroKey !== (article.dataset.heroKey || "")) {
      article.querySelectorAll(".creation-hero").forEach((node) => node.remove());
      body.insertAdjacentHTML("beforebegin", built.hero);
      article.dataset.heroKey = built.heroKey;
      loadHeroPlayer(article);
    }
    body.innerHTML = built.body;
    article.querySelectorAll(".lifelog-more").forEach((node) => node.remove());
    body.insertAdjacentHTML("afterend", built.footer);
    watchHero(article);
    enhanceVideos(article);
  } catch (error) {
    console.error(error);
  }
}

// Node (the page generator) takes the renderer; the browser starts the page.
if (typeof module === "object" && module.exports) {
  module.exports = { buildArticle, escapeHtml, hashText, normalizeSource, parseFrontmatter, resolveAssetUrl };
} else {
  initArticlePage();
}

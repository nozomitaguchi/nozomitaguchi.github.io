const posts = {
  "boku-no-tame-no-boku-no-uta": "/content/blog/boku-no-tame-no-boku-no-uta.md",
  "ohanashi-tantei": "/content/app/ohanashi-tantei.md",
  songtree: "/content/music/songtree.md",
  "hokkaido-trip-en": "/content/blog/hokkaido-trip-en.md",
  "childcare-note-2023": "/content/blog/childcare-note-2023.md",
  "scala-with-cats-notes": "/content/blog/scala-with-cats-notes.md",
  "securities-sales-representative": "/content/blog/securities-sales-representative.md",
  "moving-and-job-change": "/content/blog/moving-and-job-change.md",
  "marumaru-calculator": "/content/app/marumaru-calculator.md",
  "yubisaki-canvas": "/content/app/yubisaki-canvas.md",
  "taguchi-ke-no-uta": "/content/music/taguchi-ke-no-uta.md",
  "mijikana-kotoba-zukan": "/content/movie/mijikana-kotoba-zukan.md",
  "minomawari-zukan": "/content/movie/minomawari-zukan.md",
  finder: "/content/novel/vibe-writing.md",
  "vibe-writing": "/content/novel/vibe-writing.md",
};

const article = document.querySelector(".article-view");
const backNode = document.querySelector(".article-back");
const titleNode = document.querySelector(".article-title");
const dateNode = document.querySelector(".article-date");
const bodyNode = document.querySelector(".article-body");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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

function renderMarkdown(markdown) {
  // Only standalone links with a trusted template in the page can become cards.
  const cards = new Map(Array.from(document.querySelectorAll("template[data-card-url]"),
    (template) => [template.dataset.cardUrl, template.innerHTML.trim()]));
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
        return `<figure class="novel-hero"><img src="${escapeHtml(imageMatch[2])}" alt="${escapeHtml(imageMatch[1])}" loading="lazy" /></figure>`;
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

function renderAudio(data) {
  if (!data.audioUrl) return "";

  const title = data.audioTitle || data.title || "Audio";
  const audioUrl = data.audioUrl.startsWith("./assets/") ? data.audioUrl.replace("./assets/", "/assets/") : data.audioUrl;
  const jacketUrl = data.jacketUrl?.startsWith("./assets/")
    ? data.jacketUrl.replace("./assets/", "/assets/")
    : data.jacketUrl;
  const jacket = jacketUrl
    ? `
      <figure class="music-jacket">
        <img src="${escapeHtml(jacketUrl)}" alt="${escapeHtml(title)} のジャケット" />
      </figure>
    `
    : "";
  return `
    <section class="music-player" aria-label="音源視聴">
      ${jacket}
      <div class="music-player-label">${escapeHtml(title)}</div>
      <audio controls preload="metadata" src="${escapeHtml(audioUrl)}"></audio>
    </section>
  `;
}

function resolveAssetUrl(value) {
  if (!value) return "";
  return value.startsWith("./assets/") ? value.replace("./assets/", "/assets/") : value;
}

function renderAppHero(data) {
  if (!data.appHeroVideoUrl) {
    if (data.type !== "app" || !data.appHeroImageUrl) return "";
    return `<section class="app-hero-media"><img src="${escapeHtml(resolveAssetUrl(data.appHeroImageUrl))}" alt="${escapeHtml(data.title || "アプリ")}の画面" /></section>`;
  }

  const videoUrl = resolveAssetUrl(data.appHeroVideoUrl);
  const posterUrl = resolveAssetUrl(data.appHeroPosterUrl || data.thumbnail);
  const posterAttribute = posterUrl ? ` poster="${escapeHtml(posterUrl)}"` : "";

  return `
    <section class="app-hero-media" aria-label="${escapeHtml(data.title || "アプリ")}の紹介動画">
      <video autoplay muted loop playsinline preload="metadata"${posterAttribute}>
        <source src="${escapeHtml(videoUrl)}" type="video/webm" />
      </video>
    </section>
  `;
}

function renderSongtreeHero(data) {
  if (data.type !== "music" || !data.thumbnail || !data.url || data.appHeroVideoUrl) return "";
  return `<figure class="novel-hero"><img src="${escapeHtml(resolveAssetUrl(data.thumbnail))}" alt="iPadに表示されたSongtree" /></figure>`;
}

function renderSongtreeLink(data) {
  if (data.type !== "music" || !data.url) return "";
  return `<p class="novel-link"><a href="${escapeHtml(data.url)}" target="_blank" rel="noopener noreferrer">Songtreeを開く ↗</a></p>`;
}

function renderCover(data) {
  if (!data.thumbnail || (data.type !== "novel" && !data.heroImageAlt)) return "";
  const imageUrl = resolveAssetUrl(data.thumbnail);
  const alt = data.heroImageAlt || "FINDERの本を机に置いた写真";
  return `<figure class="novel-hero"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(alt)}" /></figure>`;
}

function renderNovelLink(data) {
  if (data.type !== "novel" || !data.url) return "";
  return `<p class="novel-link"><a href="${escapeHtml(data.url)}" target="_blank" rel="noopener noreferrer">カクヨムで『FINDER』を読む ↗</a></p>`;
}

// Creation articles share one sequence: introduction media, article copy, links.
function renderCreationHero(data) {
  const title = escapeHtml(data.title || "作品");
  const videoId = data.heroYoutubeId;
  const playlistId = data.heroYoutubePlaylistId;
  if (/^[A-Za-z0-9_-]{11}$/.test(videoId || "") || /^[A-Za-z0-9_-]+$/.test(playlistId || "")) {
    const src = videoId ? "https://www.youtube-nocookie.com/embed/" + videoId : "https://www.youtube-nocookie.com/embed/videoseries?list=" + playlistId;
    return '<section class="creation-hero" aria-label="' + title + 'の紹介動画"><iframe src="' + escapeHtml(src) + '" title="' + title + 'の紹介動画" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></section>';
  }
  if (data.appHeroVideoUrl && data.type !== "novel") {
    const src = escapeHtml(resolveAssetUrl(data.appHeroVideoUrl));
    const poster = resolveAssetUrl(data.appHeroPosterUrl || data.thumbnail);
    const posterAttr = poster ? ' poster="' + escapeHtml(poster) + '"' : "";
    return '<section class="creation-hero" aria-label="' + title + 'の紹介動画"><video controls autoplay muted playsinline loop preload="metadata"' + posterAttr + '><source src="' + src + '" type="video/webm" /></video></section>';
  }
  const image = resolveAssetUrl(data.appHeroImageUrl || data.thumbnail);
  if (!image) return "";
  const alt = escapeHtml(data.heroImageAlt || (data.title || "作品") + "の紹介画像");
  return '<figure class="creation-hero creation-hero-image"><img src="' + escapeHtml(image) + '" alt="' + alt + '" /></figure>';
}

function splitCreationLinks(markdown, data) {
  const links = [];
  const content = markdown.split(/\n[ \t]*\n+/).filter((block) => {
    const match = block.trim().match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (!match) return true;
    links.push({ label: match[1], url: match[2] });
    return false;
  }).join("\n\n");
  if (/^https?:\/\//.test(data.url || "") && !links.some((link) => link.url === data.url)) {
    links.push({ label: (data.title || "作品") + "を開く", url: data.url });
  }
  return { content, links };
}

function renderCreationLinks(links) {
  if (!links.length) return "";
  return '<section class="creation-links" aria-label="関連リンク"><h2>関連リンク</h2><div class="creation-link-list">' + links.map(({ label, url }) =>
    '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer"><span>' + escapeHtml(label) + '</span><span aria-hidden="true">↗</span></a>'
  ).join("") + '</div></section>';
}

function resolveSlug() {
  const embeddedSlug = article?.dataset.post;
  if (embeddedSlug) return embeddedSlug;

  const pathParts = window.location.pathname.replace(/\.html$/, "").split("/").filter(Boolean);
  if (["blog", "music", "app", "movie", "novel"].includes(pathParts[0]) && pathParts[1]) {
    return pathParts[1];
  }

  return new URLSearchParams(window.location.search).get("post");
}

async function loadArticle() {
  const slug = resolveSlug();
  const path = posts[slug];

  if (!path) {
    article.classList.add("is-error");
    titleNode.textContent = "Not found";
    bodyNode.innerHTML = "<p>記事が見つかりませんでした。</p>";
    return;
  }

  const response = await fetch(path, { cache: "no-cache" });
  if (!response.ok) throw new Error(`Failed to load ${path}`);

  const { data, body } = parseFrontmatter(await response.text());
  const title = data.title || "Untitled";
  document.title = `${title} | nozomitaguchi`;
  article.dataset.type = data.type || "blog";
  if (backNode && data.type === "blog" && data.source === "other") {
    backNode.textContent = "Lifelog";
    backNode.href = "/#life-log";
  } else if (backNode) {
    backNode.textContent = data.type === "blog" ? "Blog" : "Creation";
    backNode.href = data.type === "blog" ? "/#blog" : "/#archive";
  }
  titleNode.textContent = title;
  dateNode.textContent = data.displayDate || "";
  dateNode.dateTime = data.date || "";
  const markdown = stripLeadingTitle(body, title);
  if (["app", "movie", "music", "novel"].includes(data.type)) {
    const { content, links } = splitCreationLinks(markdown, data);
    const hero = renderCreationHero(data);
    if (hero) bodyNode.insertAdjacentHTML("beforebegin", hero);
    bodyNode.innerHTML = [
      renderAudio(data),
      renderMarkdown(content),
      renderCreationLinks(links),
    ].join("");
  } else {
    const cover = renderCover(data);
    bodyNode.innerHTML = [
      renderSongtreeHero(data),
      cover || renderAppHero(data),
      renderAudio(data),
      renderMarkdown(stripLeadingTitle(body, title)),
      renderNovelLink(data),
      renderSongtreeLink(data),
      cover ? renderAppHero(data) : "",
    ].join("");
  }
}

loadArticle().catch((error) => {
  console.error(error);
  article.classList.add("is-error");
  titleNode.textContent = "Error";
  bodyNode.innerHTML = "<p>記事を読み込めませんでした。</p>";
});

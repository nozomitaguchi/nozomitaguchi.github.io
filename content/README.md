# Content design

このサイトのコンテンツは Markdown で管理します。

## Directory

```text
content/
  music/
  app/
  movie/
  novel/
  blog/
```

一覧では `app`、`music`、`movie`、`novel` を Creation、`other` を Lifelog、`qiita`, `zenn`, `docswell` を Techblog として扱います。

## Shared frontmatter

```yaml
---
title: "表示タイトル"
type: "app | music | movie | novel | blog"
source: "blog | qiita | zenn | other"
date: "2024-12-01"
displayDate: "2024.12"
thumbnail: "./assets/example.png"
summary: "カードを hover / focus したときにだけ出す短い説明"
url: "https://example.com"
status: "published"
tags: ["archive"]
---
```

## Fields

- `title`: 必須。カードに常時表示する。
- `type`: 必須。`app`, `music`, `movie`, `novel`, `blog` のいずれか。`blog` は文章全体の大枠として扱う。
- `source`: `type: "blog"` のとき必須。生活ログは `other`、外部ブログは `qiita`, `zenn`, `docswell`。
- `date`: 推奨。並び順に使う。月だけの場合も `YYYY-MM-01` にする。
- `displayDate`: 任意。カードに表示する日付。今は Lifelog と Techblog で表示する。
- `thumbnail`: 推奨。カードの主役になる画像。未設定ならカテゴリ別のプレースホルダーを使う。
- `heroImageAlt`: 任意。指定するとサムネイルを記事にも表示する。値は画像の代替テキストとして使う。
- `summary`: 推奨。常時表示せず、hover / focus 時の補足に使う。検索結果や SNS のリンクカードに出る説明文にもなる。
- `description`: 任意。検索結果や SNS のリンクカードに出る説明文を `summary` と別にしたいときに書く。120字までの文にする。どちらも文になっていないとき（`summary: "Learning app"` など）は、一覧のカードの `note`、本文の最初の段落の順に使う。
- `url`: 任意。外部ページや公開物がある場合に使う。
- `status`: 必須。`published` または `draft`。
- `tags`: 任意。詳細ページや将来の検索で使う。

## Category-specific optional fields

App:

```yaml
role: "design / engineering / writing"
platform: "web"
repositoryUrl: ""
```

MusicはSongtreeの紹介記事1件に統合。本文はcontent/music/songtree.mdを編集し、node scripts/generate-pages.mjsでmusic/songtree.htmlを生成します。script.jsのcreationItemsは紹介記事へリンクします。カバーはassets/creation/songtree.webp。曲の歌詞・音源・Production notesはSongtree側で管理します。

Techblog / Lifelog:

```yaml
sourceUrl: ""
series: ""
```

Novel:

```yaml
type: "novel"
thumbnail: "./assets/finder-book-desk-photo.jpg"
url: "https://kakuyomu.jp/works/11054822663094452322"
```

本文は `content/novel/` 内の Markdown に追記する。作品ページへのリンクは `url` から表示する。

## Article page fields

記事ページの先頭に置くものや、その記事だけの見た目を決める任意の項目です。

- `heroYoutubeId` / `heroYoutubePlaylistId`: 記事の先頭に YouTube を置く。開いた直後は静止画だけを表示し、ページの読み込みが落ち着いてから本物のプレーヤーに差し替える（先に押された場合はその場で再生する）。
- `heroPoster`: その静止画。未指定なら `thumbnail` を使う。動画のサムネイルと同じ絵にすると、差し替わるときに絵が変わらない。
- `appHeroVideoUrl`: 記事の先頭に置くデモ動画（WebM）。画面に入ると再生し、画面から外れると止まる。
- `appHeroVideoMp4Url`: 同じ動画の MP4（H.264）。WebM を再生できない古い iPhone 向けの予備。
- `appHeroPosterUrl`: 動画が読み込まれるまで見せる画像。未指定なら `thumbnail`。動画の最初のコマにすると、再生が始まるときに絵が切り替わらない。
- `appHeroImageUrl`: 動画の代わりに画像を置く。未指定なら `thumbnail`。
- `styles`: その記事だけで読み込むスタイルシート。例: `styles: ["/blog/work-cards.css"]`
- `moreLink`: `true` にすると、Lifelog の記事の末尾に「ほかのライフログを読む」を出す。
- `ogImage`: SNS で共有されたときの画像（共有画像）のもとになる絵。未指定なら `thumbnail`。1200×630 の PNG か JPEG を指定すると、その画像をそのまま共有画像に使う。
- `shareTitle`: 共有画像に書くタイトル。未指定なら `title`。改行してよい場所を `/` で書くと、そこでだけ改行する（例: `shareTitle: "みぢかな/ことば図鑑"`）。

### Link cards

本文の段落が `[文字](https://...)` という形のリンク 1 つだけで、その URL のカードが用意されていると、リンクの代わりにカードを表示します。
カードは Markdown の隣の `content/<section>/<slug>.cards.html` に、`<template data-card-url="その URL">...</template>` の形で並べます（例: `content/blog/boku-no-tame-no-boku-no-uta.cards.html`）。

### Demo videos

デモ動画は音声なしの WebM（VP9）と MP4（H.264）の 2 本を置きます。画面収録からは次のように作れます。数字を小さくするほど綺麗で重くなります。長い動画は `-crf` を 38 くらいまで上げても見た目はほとんど変わりません。

```sh
ffmpeg -i demo.mov -an -c:v libvpx-vp9 -crf 34 -b:v 0 -tune-content screen demo.webm
ffmpeg -i demo.mov -an -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -movflags +faststart demo.mp4
ffmpeg -i demo.webm -frames:v 1 -c:v libwebp -q:v 86 demo-poster.webp
```

収録の頭に真っ白なコマが入っていると、再生のたびに白く光って見えます。`-vf "trim=start_frame=8,setpts=PTS-STARTPTS"` のように、最初の数コマを落としてください（MP4 のほうは `-vf` の中身を `trim=...,setpts=...,scale=...` とつなげます）。

## Rule of thumb

カードは「画像、タイトル、種別、日付」だけで成立させます。説明文は必要なときだけ現れる補助情報として扱います。

## Public URLs

内部記事は Markdown から静的 HTML を生成し、`.html` を付けない URL で公開します。

```text
/music/songtree
/app/app-slug
/movie/minomawari-zukan
/blog/article-slug
/novel/novel-slug
```

- ファイルは `app/app-slug.html` のままです。GitHub Pages が `.html` なしの URL でも同じファイルを返します。`.html` 付きの古い URL で開いても同じページが出て、アドレス欄は `.html` なしに直ります。
- 一覧の絞り込みにもアドレスがあります。`/#app` `/#movie` `/#music` `/#novel` は Creation、`/#zenn` などは Techblog をその種類で絞り込んだ状態で開きます。区切りは `/#creation` `/#lifelog` `/#techblog` です（前の `#archive` `#life-log` `#blog` も同じ場所に着きます）。スマホの共有ボタンは `canonical` のアドレスを送るので、絞り込んでいるあいだはそこにも同じ `#` が付きます。
- `/app/` `/movie/` `/music/` `/novel/` `/blog/` は、トップの一覧の該当する絞り込みに移動します。
- どのページにも当たらないアドレスは `404.html` を表示します。末尾の `/` や大文字の違いだけなら、正しいページに移動します。
- 各ページには `canonical`、OGP、Twitter Card のメタタグと、構造化データ（JSON-LD）を記事ごとに埋め込みます。

### Share pictures

SNS や LINE、Slack にリンクを貼ったときに出る画像は、記事ごとに 1200×630 の JPEG を作って `assets/share/<slug>.jpg` に置きます。タイトルと、記事の絵（`ogImage`、なければ `thumbnail`、一覧のカードの画像）を並べたものです。絵のない記事はタイトルと似顔絵になります。

```sh
node scripts/make-share-images.mjs
node scripts/generate-pages.mjs
```

- 作り直すのは、タイトルや絵が変わった記事だけです。`--all` で全部を作り直し、`--check` で作り直しが必要な記事を一覧にします。
- 画像の URL には内容に応じた `?v=` が付くので、SNS 側に古い画像が残りにくくなります。
- タイトルの改行は言葉の切れ目で入れます。ひらがなだけ、カタカナだけの長い言葉は切れ目がわからないので、変なところで切れたら `shareTitle` で教えます。

### Icons

ファビコンとホーム画面のアイコンは、似顔絵 `assets/logo.jpg` から作ります。似顔絵を変えたら作り直します。

```sh
node scripts/make-icons.mjs
```

ブラウザのタブに出る小さいアイコン（`favicon.ico`、`assets/favicon-*.png`）は顔だけを大きく切り出したもの、ホーム画面用（`assets/apple-touch-icon.png`、`assets/icon-192.png`、`assets/icon-512.png`）は全身です。Google の検索結果に出るファビコンはホスト名ごとに 1 つなので、`nozomitaguchi.github.io/songtree/` など同じホストの下の作品も、検索結果ではこのサイトのアイコンになります。

`robots.txt` は、ホストのいちばん上に置いたものだけが読まれます。同じホストの下で公開している作品の `sitemap.xml` は、このリポジトリの `robots.txt` に並べます。

## Assets

`assets/` には、ページが使う画像、動画、アイコンを置きます。差し替えて使わなくなったものは消してかまいません（Git の履歴から取り出せます）。
ただし、次のファイルはどのページにも出てきませんが、消さずに残します。

| ファイル | 残す理由 |
| --- | --- |
| 前に共有画像（`og:image`）だったもの。`site-ogp.png`、`site-ogp-20260702.png`、`maru-ogp.png`、`marumaru-calc-thumb.png`、`yubisaki-canvas-thumb.png`、`ohanashi-tantei-*.png`、`minomawari-zukan-youtube-*.webp`、`novels-bookshelf.png`、`finder-book-desk-photo.jpg`、`music-*-scene-cover.png`、`childcare-note-2023.jpg`、`hokkaido-trip-en.jpg`、`moving-and-job-change.jpg`、`thumb-qiita-functions.png`、`thumb-zenn-article.png` | 前に貼られたリンクの絵を、Slack などが元の URL から読み直すことがある |
| `songtree-cover-ipad.png`、`music-*-jacket.png` | 前の Songtree（別のリポジトリ）の共有画像。ジャケットは、Songtree の共有カードを作り直すときの元の絵でもある |
| `favicon.png`、`favicon-32.png` | `scripts/make-icons.mjs` が作る。この名前で読みに来る前のページのため |
| `thumb-qiita-functions.svg`、`thumb-zenn-article.svg` | 同じ名前の PNG の元の絵（`scripts/render-svg-thumbnails.mjs`） |

記事やカードの絵を差し替えるときも、共有画像として公開したことのあるファイルは残してください。`assets/` の外では、`google491989af6081975c.html` が Google Search Console の確認用で、どこからもリンクしていませんが消しません。

## Build

記事ページとトップの一覧は、次のコマンドで作り直します。変わったファイルだけを書き換えます。

```sh
node scripts/generate-pages.mjs
```

実行するのは、次のどれかを変えたあとです。

- `content/` の Markdown やカード（追加、編集、削除、`status` の変更）
- `script.js` の `creationItems` / `writingItems`（一覧のカード）
- `article.js` / `script.js` / `styles.css`（ページが読み込む URL の `?v=` が変わり、ブラウザが新しいファイルを取りに行く）

| 元になるもの | 作られるもの |
| --- | --- |
| `content/<section>/<slug>.md` | `<section>/<slug>.html`。本文まで入った完成形のページ |
| `script.js` の一覧 | `index.html` の `<!-- build:creation -->` などの印の内側 |
| `article.js` `script.js` `styles.css` | 各ページの `<head>` の読み込み部分（`index.html` では `<!-- build:head -->` の内側） |
| 記事の一覧 | `sitemap.xml`、`404.html`、`<section>/index.html`（一覧への転送）と、昔の `article.html?post=...` からの転送 |
| `assets/share/<slug>.jpg` | 各ページの共有画像の指定（`og:image`）。画像そのものは `scripts/make-share-images.mjs` が作る |

- `index.html` は手書きのファイルです。`<!-- build:名前 -->` から `<!-- /build:名前 -->` までだけはスクリプトが書き換えるので、その内側は手で編集しません。
- 作られたページには `Generated by scripts/generate-pages.mjs` という印が入ります。印のないファイル（`novel/finder.html`、`blog/work-cards.css` など）は書き換えも削除もしません。
- `--check` を付けると何も書き換えず、作り直しが必要なファイルを一覧にします（あれば終了コード 1）。

### Markdown だけを直した場合

GitHub の画面や API で Markdown だけを直して、コマンドを実行せずに公開しても、ページは壊れません。ブラウザが開くたびに Markdown を確かめ、変わっていればその場で新しい内容に描き直します。一覧のカードも同じです。
ただし、検索エンジンや SNS のプレビューには作り直すまで古い内容が出て、表示も一瞬遅れます。あとでコマンドを実行して push してください。

## Verify

```sh
node verify.mjs
```

ファイルの点検（作られたページと共有画像が最新か、ページが指す画像や動画がすべてあるか、各ページの `canonical`・説明文・共有画像・構造化データ、`sitemap.xml`、アイコン）と、ブラウザでの点検（一覧の件数、絞り込み、Load more、各記事、絞り込みのアドレス、古いアドレスからの移動、404 ページ、JavaScript が無効なときの表示、エラーの有無）をまとめて行い、失敗があれば終了コード 1 で知らせます。画面全体のスクリーンショットを `preview-desktop.png` と `preview-mobile.png` に残します。
ブラウザでの点検には Playwright と Chrome が必要です。見つからないときは、環境変数 `PLAYWRIGHT_FROM`（Playwright を入れてあるフォルダ）と `CHROME_PATH` で場所を指定します。共有画像とアイコンを作るスクリプトも同じものを使います。

手元で開いて確かめるときは、`.html` なしの URL に応えるサーバーを使います（`npx http-server -p 8000 -c600` など）。`python3 -m http.server` は `.html` なしの URL に応えないので、一覧から記事を開けません。

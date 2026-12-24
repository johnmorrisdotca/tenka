// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Tenka's own, the page's script and the
// compiled library beside it.
import { appendFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";

import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "tenka";
const ALT = "Tenka: the world map mid-game, each territory in its owner's colour.";

// The dressed table (`/dressing`) imports Korokoro and Toranpu by name. A static page has no bundler, so the demo carries the
// files of each that the table reaches, found by following their imports, and an import map says where the names are.
const VENDOR = [
  ["@johnmorrisdotca/korokoro", "korokoro", [["", "index.js"]]],
  [
    "@johnmorrisdotca/toranpu",
    "toranpu",
    [
      ["/card-backs", "card-backs.js"],
      ["/card-faces", "card-faces.js"],
    ],
  ],
];
function reached(entry) {
  const seen = new Set();
  const todo = [resolve(entry)];
  while (todo.length > 0) {
    const file = todo.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    for (const found of readFileSync(file, "utf8").matchAll(/(?:from\s*|import\s*\(\s*|import\s+)["'](\.[^"']+)["']/g))
      todo.push(resolve(dirname(file), found[1]));
  }
  return [...seen];
}
const imports = {};
const vendored = [];
for (const [name, folder, entries] of VENDOR) {
  const dist = resolve("node_modules", name, "dist");
  if (!existsSync(dist)) throw new Error(`${name} is not installed: run pnpm install`);
  for (const [suffix, entry] of entries) imports[name + suffix] = `./vendor/${folder}/${entry}`;
  for (const [, entry] of entries)
    for (const file of reached(join(dist, entry)))
      vendored.push([file, join("site", "vendor", folder, file.slice(dist.length + 1))]);
}

const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='70' font-size='60' text-anchor='middle' fill='%23f3efe4'%3E天%3C/text%3E%3C/svg%3E";

const HEADER = {
  en: {
    name: "Tenka 天下",
    what: "World conquest",
    description: "A strategy game for two to six on a map of the real world.",
  },
  ja: { name: "天下 Tenka", what: "世界征服ゲーム", description: "実在の世界地図で、2〜6人が領土を取り合います。" },
};
const BUILDER_HEADER = {
  en: { name: "Tenka 天下", what: "Embed builder", description: "Choose a table and copy the code for your page." },
  ja: {
    name: "天下 Tenka",
    what: "埋め込みコードの作成",
    description: "テーブルを選んで、ページに入れるコードをコピーできます。",
  },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: [
        "The maps are drawn from Natural Earth data (public domain). The dice and cards are Korokoro's and Toranpu's.",
      ],
      ja: [
        "地図は Natural Earth のデータ（パブリックドメイン）をもとに描いています。ダイスとカードは Korokoro と Toranpu のものです。",
      ],
    },
    { href: "https://github.com/johnmorrisdotca/tenka/blob/main/docs/the-map.md" },
  );
const filled = (html, frame) => html.replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frame[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync(familyCssPath(), "site/family.css");
// The docs site also copies this built stylesheet. Keep the shared source intact.
appendFileSync(
  "site/family.css",
  `\n/* Tenka: stronger contrast for secondary text on the light paper. */
:root { --muted: #595e56; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --muted: #a09d93; }
}
:root[data-theme="dark"] { --muted: #a09d93; }
`,
);
cpSync("dist", "site/dist", { recursive: true });
for (const [from, to] of vendored) {
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to);
}

const parts = {
  "<!--family:head-->": familyHead({
    id,
    title: "Tenka 天下 — World conquest strategy game",
    description:
      "Play world conquest for two to six against the computer, on a map of the real world: place armies, attack with dice, trade cards, take the world. Free and open source, in English and Japanese.",
    ogTitle: "Tenka 天下 — World conquest strategy game",
    ogDescription: "World conquest for two to six, on a map of the real world.",
  }),
  "<!-- family:thumbnail -->": thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  "<!-- page:importmap -->": `<script type="importmap">${JSON.stringify({ imports })}</script>`,
  "<!-- family:header -->": familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
      { href: "builder.html", say: "pageBuilder" },
    ],
  }),
  "<!-- family:unreviewed -->": familyUnreviewed({ id }),
  "<!-- family:footer -->": familyFooter({ id }),
  "<!-- family:script -->": `<script>${FAMILY_SCRIPT}</script>`,
};
let page = readFileSync("demo/index.html", "utf8");
for (const [mark, part] of Object.entries(parts)) {
  if (!page.includes(mark)) throw new Error(`demo/index.html has no ${mark}`);
  page = page.replace(mark, () => part);
}
writeFileSync("site/index.html", filled(page, { header: pageHeaderHtml(HEADER), credits: credits() }));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Tenka", icon: ICON }));

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Tenka · build a table embed",
    description: "Choose a map and a seed, preview a conquest table and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  filled(
    readFileSync("demo/builder.html", "utf8").replace(
      /<!-- ?family:([A-Za-z]+) ?-->/g,
      (_match, key) => builderParts[key],
    ),
    { header: pageHeaderHtml(BUILDER_HEADER), credits: credits() },
  ),
);

// The embed page carries the small credit line.
writeFileSync(
  "site/embed/index.html",
  filled(readFileSync("demo/embed/index.html", "utf8"), {
    credits: pageCreditsHtml(
      { en: ["Table from the Tenka package (MIT)."], ja: ["Tenka パッケージのテーブルです（MIT）。"] },
      { href: "https://johnmorrisdotca.github.io/tenka/", embed: true },
    ),
  }),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// "Put it in your page": Kazoku UI's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", allowOverwrite: true });
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

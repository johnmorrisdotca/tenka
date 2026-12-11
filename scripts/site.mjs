// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Tenka's own, the page's script and the
// compiled library beside it.
import { appendFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

import { API_CSS, apiPage } from "./api.mjs";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "./family-template.mjs";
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

const tries = [
  ["duel", `players: ["You", "Kaze"]`],
  ["pass", `computers: [false, false, false]`],
  ["watch", `computers: [true, true, true]`],
  ["seed", `seed: 2026`],
  ["six", `players: [ …six ], rounds: 60`],
];

const page = `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({
      id,
      title: "Tenka 天下 — World conquest strategy game",
      description:
        "Play world conquest for two to six against the computer, on a map of the real world: place armies, attack with dice, trade cards, take the world. Free and open source, in English and Japanese.",
      ogTitle: "Tenka 天下 — World conquest strategy game",
      ogDescription: "World conquest for two to six, on a map of the real world.",
    })}
    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}
    <link rel="icon" href="${ICON}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="tenka.css" />
    <script type="importmap">${JSON.stringify({ imports })}</script>
  </head>
  <body>
    <main>
      ${familyHeader({
        id,
        links: [
          { href: "docs/index.html", say: "pageDocs" },
          { href: "api.html", say: "pageApi" },
          { href: "builder.html", say: "pageBuilder" },
        ],
      })}
      <div class="setup fam-row">
        <div class="fam-row" data-help-en="How many sit at the table: you and the computers. It takes effect when you press New game." data-help-ja="卓につく人数です（あなたとコンピューター）。「新しいゲーム」を押すと反映されます。">
          <span class="fam-label" data-say="players"></span>
          <div class="fam-seg" role="group" data-say-label="players">
            ${[2, 3, 4, 5, 6].map((count) => `<button type="button" data-players="${count}">${count}</button>`).join("")}
          </div>
        </div>
        <div class="fam-row" data-help-en="How long a game runs: 10 rounds, 20 rounds, or until somebody takes the whole map. It takes effect when you press New game." data-help-ja="ゲームの長さです（10ラウンド、20ラウンド、または地図全体を取るまで）。「新しいゲーム」を押すと反映されます。">
          <span class="fam-label" data-say="length"></span>
          <div class="fam-seg" role="group" data-say-label="length">
            ${[10, 20, 60].map((rounds) => `<button type="button" data-rounds="${rounds}" data-say="rounds${rounds}"></button>`).join("")}
          </div>
        </div>
        <div class="fam-row" data-help-en="Play on the map of the whole world, or on a map of Europe. It takes effect when you press New game." data-help-ja="世界地図か、ヨーロッパの地図で遊びます。「新しいゲーム」を押すと反映されます。">
          <span class="fam-label" data-say="map"></span>
          <div class="fam-seg" role="group" data-say-label="map">
            <button type="button" data-map="world" data-say="mapWorld"></button>
            <button type="button" data-map="europe" data-say="mapEurope"></button>
          </div>
        </div>
        <button type="button" class="fam-button" data-accent="true" id="new" data-say="newGame"></button>
        <button type="button" class="fam-button" id="daily" data-say="daily" data-help-after data-help-en="Start a game from today's seed, the same for everybody in the world today, with the players, length and map chosen above." data-help-ja="今日のシードでゲームを始めます。今日は世界中の誰でも同じシードです。人数・長さ・地図は上で選んだものになります。"></button>
        <button type="button" class="fam-button" id="share" data-say="share" data-help-after data-help-en="Copy a link that deals this game's seed, with its players, length and map, to whoever opens it." data-help-ja="このゲームのシード、人数、長さ、地図で配るリンクをコピーします。開いた人にも同じ配置が配られます。"></button>
      </div>
      <div id="table"></div>
      ${familyUnreviewed({ id })}
      <section class="more" aria-labelledby="more-title">
        <h2 id="more-title" data-say="moreTitle"></h2>
        <p data-say="moreText"></p>
        <ul>
          ${tries.map(([name, code]) => `<li><button type="button" data-try="${name}"><code>${code.replace(/"/g, "&quot;")}</code><span data-say="try${name[0].toUpperCase()}${name.slice(1)}"></span></button></li>`).join("\n          ")}
        </ul>
      </section>
      <section class="more tag" aria-labelledby="tag-title">
        <h2 id="tag-title" data-say="tagTitle"></h2>
        <p data-say="tagText"></p>
        <tenka-table id="tag" data-testid="tag" players="You, Kaze" rounds="10" map="europe" seed="2026" record="off"></tenka-table>
      </section>
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    <script type="module" src="dist/element-define.js"></script>
    <script type="module" src="demo.js"></script>
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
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
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Tenka", icon: ICON }));
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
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
  script: `<script>${FAMILY_SCRIPT}</script>`,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8").replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
cpSync("demo/embed", "site/embed", { recursive: true });
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);

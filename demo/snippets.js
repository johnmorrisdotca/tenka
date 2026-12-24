// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the panel
// and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/tenka/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tenka@2/dist/element-define.js";
const DEFINE = "@johnmorrisdotca/tenka/element/define";
const TITLES = { en: "Tenka world conquest table", ja: "天下の世界征服テーブル" };

/** The frame's width at each size, in pixels. */
export const WIDTHS = { small: 320, medium: 480, large: 640 };

/** The frame's height in pixels: room for the table and the credit line, with a row for each player and a taller map of Europe. */
export function heightFor({ map, seats, size }) {
  return { small: 770, medium: 780, large: 840 }[size] + (seats - 2) * 55 + (map === "europe" ? 300 : 0);
}

export const USUAL = { map: "world", seats: "3", rounds: "20", size: "medium", lang: "en" };

/** The table's attributes for these choices: the language is written only when it is not English. */
export function tableAttributes({ map, seats, rounds, size, lang }) {
  return { map, seats, rounds, size, ...(lang === "ja" ? { lang } : {}) };
}

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  return `${base}embed/?${new URLSearchParams(tableAttributes(choices))}`;
}

const escaped = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** The attributes as the lines of an object in code. */
const object = (choices, pad) =>
  Object.entries(tableAttributes(choices))
    .map(([name, value]) => `${pad}${name}: ${JSON.stringify(value)},`)
    .join("\n");

const html = (choices) => `<script type="module" src="${CDN}"></script>
<tenka-table ${Object.entries(tableAttributes(choices))
  .map(([name, value]) => `${name}="${escaped(value)}"`)
  .join(" ")}></tenka-table>`;

const module = (choices) => `import "${DEFINE}";

const table = document.createElement("tenka-table");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  table.setAttribute(name, value);
document.querySelector("#world")!.append(table);`;

const react = (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function World() {
  return createElement("tenka-table", {
${object(choices, "    ")}
  });
}`;

const vue = (choices) => `import "${DEFINE}";
import { createApp, h } from "vue";

createApp({
  render: () => h("tenka-table", {
${object(choices, "    ")}
  }),
}).mount("#world");`;

const iframe = (choices, base) =>
  `<iframe src="${escaped(embedAddress(choices, base))}" title="${TITLES[choices.lang]}" width="${WIDTHS[choices.size]}" height="${heightFor(choices)}" style="border:0;max-width:100%" loading="lazy"></iframe>`;

const KINDS = { html, module, react, vue, iframe };

export const snippet = (kind, choices, base) => KINDS[kind](choices, base);

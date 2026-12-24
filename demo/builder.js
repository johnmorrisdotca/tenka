import { TENKA_EMBED_OPTION_KEYS, TenkaTable } from "./dist/element.js";
import { TENKA_VERSION } from "./dist/index.js";
import "./dist/element-define.js";
import { embedDay } from "./dist/embed-day.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Choose a map and a seed, preview a conquest table and copy the embed code.",
    name: "Tenka means all under heaven in Japanese.",
    nameLink: "About the name",
    foot: "The link includes setup only. Events use seat labels and the frame stores no play.",
    toGallery: "The conquest table",
    makerTable: "A conquest table",
    makerTableSays: "Play the native world or Europe map, with computer or shared-device seats.",
    copyLink: "Copy a link to this table",
    badSeed: "Choose a whole seed from 0 to 4294967295, or daily.",
    badDay: "Use a real UTC date written YYYY-MM-DD, today or off.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "地図とシードを選び、テーブルをプレビューで確認して、埋め込むコードをコピーできます。",
    name: "「天下」は、天の下のすべてを表す言葉です。",
    nameLink: "名前について",
    foot: "リンクには設定だけが入ります。イベントには席の番号を使い、埋め込みはプレイを保存しません。",
    toGallery: "天下のテーブル",
    makerTable: "天下のテーブル",
    makerTableSays: "世界またはヨーロッパの地図で、コンピューターとの対戦や1台の端末での交代プレイができます。",
    copyLink: "このテーブルへのリンクをコピー",
    badSeed: "シードは0〜4294967295の整数、またはdailyで指定してください。",
    badDay: "実在する日付をYYYY-MM-DD形式で入力するか、todayまたはoffを指定してください。UTCの日付を使います。",
  },
};
const nativeNames = {
  computers: "computers",
  rounds: "rounds",
  map: "map",
  seed: "seed",
  lang: "locale",
  record: "record",
  delay: "computerDelayMs",
  cloth: "cloth",
};
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "table",
  names: { table: id, ...(nativeNames[id] ? { mount: nativeNames[id] } : {}) },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const options = [
  row(
    "map",
    "choice",
    ["Map", "World or Europe; both use native territory data."],
    ["地図", "世界またはヨーロッパです。"],
    { default: "world", choices: ["world", "europe"], choiceLabels: { ja: { world: "世界", europe: "ヨーロッパ" } } },
  ),
  row(
    "seats",
    "number",
    ["Seats", "Two to six seats with generic labels."],
    ["席の数", "2〜6人から選びます。名前は席の番号で表示します。"],
    { default: 3, range: { min: 2, max: 6, step: 1 } },
  ),
  row(
    "computers",
    "choice",
    ["Computer seats", "Every seat but the first, all, or none for shared-device play."],
    ["コンピューターの席", "最初の席以外、すべて、または端末を回して交代プレイから選びます。"],
    { choices: ["all", "none"], choiceLabels: { ja: { all: "すべて", none: "なし" } } },
  ),
  row(
    "rounds",
    "choice",
    ["Rounds", "10, 20 or 60 rounds before the count."],
    ["ラウンド数", "10・20・60ラウンドから選びます。"],
    { default: "60", choices: ["10", "20", "60"] },
  ),
  row(
    "seed",
    "text",
    ["Seed", "The same setup reproduces the initial deal; daily is compatible."],
    ["シード", "同じ設定で最初の配置を再現できます。dailyも使えます。"],
    { default: "7" },
  ),
  row(
    "daily",
    "text",
    ["Daily", "A UTC date, today or off; takes priority over seed."],
    ["日替わり", "UTCの日付、today、offです。シードより優先します。"],
  ),
  row(
    "record",
    "boolean",
    ["Game record", "Opt in to manual file downloads/loading; nothing saves automatically."],
    ["ゲームの記録", "手動でファイルを保存・読み込みできます。自動では保存しません。"],
    { default: false },
  ),
  row(
    "delay",
    "number",
    ["Computer delay", "Milliseconds between computer moves."],
    ["コンピューターの待ち時間", "手を進めるまでの時間をミリ秒で指定します。"],
    { default: 450, range: { min: 0, max: 60000, step: 50 } },
  ),
  row("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
    choiceLabels: { ja: { small: "小", medium: "中", large: "大" } },
  }),
  row(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。"],
    { range: { min: 200, max: 1000, step: 10 } },
  ),
  row(
    "cloth",
    "choice",
    ["Cloth", "The colour of the sea under the map. Unless said, the table keeps its own."],
    ["テーブルの色", "地図の下の海の色です。指定がなければ、テーブル本来の色のままです。"],
    {
      choices: ["green", "blue", "red", "black", "wood"],
      choiceLabels: {
        en: { green: "Green", blue: "Blue", red: "Red", black: "Black", wood: "Wood" },
        ja: { green: "緑", blue: "青", red: "赤", black: "黒", wood: "木目" },
      },
    },
  ),
  row(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    {
      default: "auto",
      choices: ["auto", "light", "dark"],
      choiceLabels: { ja: { auto: "自動", light: "明るい", dark: "暗い" } },
    },
  ),
  row(
    "lang",
    "choice",
    ["Interface language", "Controls and spoken table information."],
    ["操作の言語", "操作ボタンとテーブル情報の読み上げに使います。"],
    { choices: ["en", "ja", "fr"], choiceLabels: { ja: { en: "英語", ja: "日本語", fr: "フランス語" } } },
  ),
  row(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"],
  ),
];
const leftOut = {
  "table.players": "Private names belong to local attributes or host options, never shared links.",
  "mount.players": "Private names belong to host options.",
  "mount.strings": "Host word overrides belong to options.",
  "mount.theme": "Custom CSS-variable palettes belong to options; theme selects auto/light/dark.",
  "mount.colours": "Seat palettes belong to host options.",
  "mount.dressing": "Custom card/dice renderers belong to host options.",
  "mount.onChange": "Host callbacks belong to options; events use seat labels.",
};
function problem(settings) {
  try {
    embedDay(settings.daily);
  } catch {
    return "badDay";
  }
  const seed = settings.seed ?? "7";
  return seed === "daily" || (/^\d+$/.test(String(seed)) && Number(seed) <= 4294967295) ? null : "badSeed";
}
let mounted;
const page = globalThis.familyLanguage({
  id: "tenka",
  words,
  onChange: () => {
    docsLink();
    mounted?.draw();
  },
});
const heights = {};
const key = (settings) => JSON.stringify(settings);
const builder = familyEmbedBuilder({
  id: "tenka",
  packageName: "@johnmorrisdotca/tenka",
  major: TENKA_VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/tenka/",
  title: "Tenka · conquest table",
  titleJa: "天下のテーブルの埋め込み",
  options,
  leftOut,
  groups: { table: { en: "The conquest table", ja: "テーブルの設定" } },
  makers: {
    table: {
      names: "table",
      element: "table",
      tag: "tenka-table",
      embed: "embed/",
      required: ["seats", "seed", "size", "record"],
      description: "makerTableSays",
      formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
      width: 640,
      height: (settings) => Math.max(heights[key(settings)] ?? 0, 1200),
    },
  },
  code: ({ maker, format, settings }) => {
    if (problem(settings) !== null) return null;
    if ((format === "iframe" || format === "url") && settings.lang === undefined)
      return builder.codeFor(maker, format, options, { ...settings, lang: page.lang });
    return undefined;
  },
});
builder.validateCoverage({ table: TenkaTable.observedAttributes, mount: TENKA_EMBED_OPTION_KEYS });
mounted = builder.mount({
  words,
  language: () => page,
  initial: { table: { seats: 3, seed: "7", record: false, size: "medium", lang: page.lang } },
  renderPreview: ({ stage, attrs, settings, note, say }) => {
    if (problem(settings) !== null) {
      note.textContent = say(problem(settings));
      return {
        destroy() {
          // An invalid setup never mounted a table.
        },
      };
    }
    const table = globalThis.document.createElement("tenka-table");
    for (const [name, value] of attrs) table.setAttribute(name, value);
    const measure = () => {
      heights[key(settings)] = Math.ceil(table.getBoundingClientRect().height) + 250;
      mounted?.refreshCode();
    };
    table.addEventListener("tenka-load", measure);
    stage.append(table);
    const observer = new globalThis.ResizeObserver(measure);
    observer.observe(table);
    return {
      destroy() {
        observer.disconnect();
        table.remove();
      },
    };
  },
});

function docsLink() {
  document
    .querySelector('[data-say="pageDocs"]')
    ?.setAttribute("href", page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink();

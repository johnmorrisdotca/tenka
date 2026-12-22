---
title: Project integration and appearance / プロジェクトへの組み込みと見た目
section: explanation
order: 13
description: Installation aliases, framework and API examples, dice and cards, and table themes. / 別名でのインストール、フレームワークとAPIの使用例、ダイスとカード、テーブルのテーマを説明します。
---

## Use it in your project / プロジェクトで使う

### Install under another name / 別名でインストール

```sh
npm install strategy-game@npm:@johnmorrisdotca/tenka
```

```ts no-check
import { startTenka } from "strategy-game";
console.log(startTenka(10,["Seat 1","Seat 2"],42)?.phase);
```

### 1. The API alone / 1. API だけを使う

```ts
import { playTenka, startTenka, tenkaMoves, TENKA_TERRITORIES } from "@johnmorrisdotca/tenka";

const game = startTenka(10, ["Ann", "Ben", "Cho"], 2026)!;
game.toPlay; // → 1
game.phase; // → "reinforce"
game.reserve; // → 4
tenkaMoves(game).length; // → 28

TENKA_TERRITORIES[1]!.name; // → "Northwest Territory"
game.owners[1]; // → 1
const next = playTenka(game, { kind: "place", territory: 1, armies: 4 })!;
next.armies[1]; // → 7
next.phase; // → "attack"
game.armies[1]; // → 3

playTenka(next, { kind: "attack", from: 0, to: 1, dice: 3 }); // → null
```

Seat 1, Ben, drew the first turn. The game given is never changed: `next` is a
new game, and `game` still has three armies on Northwest Territory. A move the
rules refuse is `null`: Alaska is not Ben's to attack from.

### What a developer gets / 開発者向けの特長

- **Typed results.** TypeScript types for everything, with a doc comment on
  every export, which a test holds.
- **A game you can keep.** `tenkaToJSON` and `tenkaFromJSON`, plain text and
  CSV; what is read back is played through the rules again, never trusted.
- **No dependencies**, ES modules, a `default` export condition so that
  `require()` loads it too (Node 22 and later), and a `sideEffects` list that
  names only the file that defines the tag, so a bundler drops what you do not
  import.
- **Optional peers, for one entry only.** `@johnmorrisdotca/korokoro` and
  `@johnmorrisdotca/toranpu` are optional peer dependencies of
  `@johnmorrisdotca/tenka/dressing` and of nothing else. The rules, the map,
  saving, the computer player and the plain table never import them.
- **Sizes.** The rules, the computer player and keeping a game are about 17 kB
  minified (6 kB gzipped) once a bundler has shaken the rest out; the whole
  main entry, with both languages and the exports, is 37 kB (12 kB). The
  table is 120 kB (39 kB), of which the map's outlines are 69 kB (21 kB). The
  outlines are their own entry, `/shapes`, so code that only plays the rules
  never carries them. Dressing the table in Korokoro's dice and Toranpu's cards
  adds about 190 kB (70 kB gzipped), nearly all of it Korokoro, to a page that
  asks for it; Tenka's own part of that is under 10 kB.
- **Where it runs.** Current Chrome, Edge, Firefox and Safari, on a desk or a
  phone. The rules have no DOM in them and run in Node 22 and later, Deno,
  Bun and web workers.

The cookbook, with the output of each example, is under [Examples](#examples).

## More examples / 追加の使用例

### Mount the table with options / オプションを指定してテーブルを配置する

`mountTenka` plays a whole game against the computer in one element, keeps it in the page, and lets a host name the players and the length:

```ts no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";

const table = mountTenka(document.getElementById("table")!, {
  players: ["You", "Kaze", "Yama"],
  rounds: 20,
  seed: 2026,
  onChange: (game) => console.log(game.round, game.phase),
});
table.destroy();
```

### Dice and cards of their own / 専用のダイスとカード

If Korokoro and Toranpu are installed, the table can draw its dice and cards with theirs (see [Dice and cards from Korokoro and Toranpu](#dice-and-cards-from-korokoro-and-toranpu)); the game plays the same either way:

```ts no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";
import { tenkaDressing } from "@johnmorrisdotca/tenka/dressing";

mountTenka(document.getElementById("table")!, { dressing: tenkaDressing({ sound: true }) });
```

### A look of your own / 見た目を変える

Every colour of the table is a CSS variable (the table is under [Theming](#theming)):

```css
tenka-table .tk-root { --tk-sea: #a9c7d3; --tk-ink: #14201c; }
```

## API / API リファレンス

Every function, type and constant has a doc comment, so an editor shows this
as you type. The entries:

| Entry | What it holds |
| --- | --- |
| `@johnmorrisdotca/tenka` | The rules, the map's facts, the computer player, keeping and export, taps, and the words |
| `@johnmorrisdotca/tenka/shapes` | `TENKA_SHAPES`, the outline of every territory |
| `@johnmorrisdotca/tenka/ui` | `mountTenka`, the whole table in plain DOM, and the map as SVG |
| `@johnmorrisdotca/tenka/element` | `TenkaTable`, the `<tenka-table>` element's class, to extend or to define under another name |
| `@johnmorrisdotca/tenka/element/define` | Defines `<tenka-table>` on import and re-exports the element helpers |
| `@johnmorrisdotca/tenka/react` | `TenkaMap` and `TenkaTable` |

### The calls to learn first / 最初に覚える関数

| Call | What it does |
| --- | --- |
| `startTenka(rounds, players, seed, placing?, map?)` | A new game, all of it drawn from the seed |
| `playTenka(game, move)` | The game after a move, or `null` when the rules refuse it |
| `tenkaMoves(game)` | Every move the player to move may make now |
| `sensibleTenkaMove(game, random)` | The computer player's move |
| `tenkaOver(game)` | Whether the game is over |
| `tenkaToJSON(game)`, `tenkaFromJSON(text)`, `encodeTenka`, `decodeTenka` | A game kept, and read back by replaying it |
| `tapTerritory(game, choice, territory)`, `marksFor(game, choice)` | What a press on the map means, and what to light up |
| `mountTenka(element, options?)` and `<tenka-table>` | The table, in one call or one tag |

### The React components / React コンポーネント

```jsx
import { useState } from "react";
import { NO_CHOICE, marksFor, playTenka, startTenka, tapTerritory } from "@johnmorrisdotca/tenka";
import { TenkaMap } from "@johnmorrisdotca/tenka/react";

export function Board() {
  const [game, setGame] = useState(() => startTenka(10, ["Ann", "Ben", "Cho"], 2026));
  const [choice, setChoice] = useState(NO_CHOICE);
  const press = (territory) => {
    const tapped = tapTerritory(game, choice, territory);
    setChoice(tapped.choice);
    if (tapped.move !== null) setGame(playTenka(game, tapped.move) ?? game);
  };
  return <TenkaMap game={game} marks={marksFor(game, choice)} onTerritory={press} style={{ width: "100%" }} />;
}
```

| `TenkaMap` prop | What it does |
| --- | --- |
| `game` | The game to draw: `owners` and `armies` are read |
| `marks` | What to light up: from `marksFor(game, choice)` |
| `colours` | A colour for each seat |
| `onTerritory` | Called with a territory's number when it or its counter is pressed, or when Enter or Space is pressed on a territory reached by Tab. Without it the map is a picture |
| `label` | The map's accessible name |
| anything else | Passed to the `<svg>` |

`TenkaTable` takes every option of `mountTenka` as a prop, and anything else
for its `<div>`. Options are read when it mounts; give it a new `key` to start
over with different ones.

## Dice and cards from Korokoro and Toranpu / Korokoro のダイスと Toranpu のカード

The table draws its own dice and cards, plainly, with nothing to install. If
[Korokoro](https://github.com/johnmorrisdotca/korokoro) and
[Toranpu](https://github.com/johnmorrisdotca/toranpu) are installed it can
draw them with theirs: Korokoro's dice, with pips, tumbling onto the faces the
game threw (and, if you ask, the sound of real dice), and Toranpu's cards,
each showing its own territory's outline from the map, its name, and the
symbol of its army (a castle for land, a ship for sea, a plane for air), with
the deck beside the hand face down in Tenka's own green back with the
character 天. The two wild cards show all three symbols.

```sh
npm install @johnmorrisdotca/tenka @johnmorrisdotca/korokoro @johnmorrisdotca/toranpu
```

```js no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";
import { tenkaDressing } from "@johnmorrisdotca/tenka/dressing";

mountTenka(document.getElementById("table"), { dressing: tenkaDressing() });
```

```jsx no-check
<TenkaTable dressing={tenkaDressing()} />
```

```html
<tenka-table id="tag"></tenka-table>
<script type="module">
  import { tenkaDressing } from "@johnmorrisdotca/tenka/dressing";
  document.getElementById("tag").dressing = tenkaDressing();
</script>
```

| Option of `tenkaDressing` | What it does |
| --- | --- |
| `sound` | `true` for the sound of dice with each throw. Off unless asked |
| `tumbleMs` | How long the dice tumble, in milliseconds: `600` unless said. `0` lands them at once. A device that asks for reduced motion lands them at once whatever this says |
| `back` | The deck's back, Toranpu's `CardBackOptions` laid over Tenka's own (`TENKA_BACK`): a `colour`, an `ink`, a `mark`, your own `art`, `image` or `logo` |

**It only draws.** The dice are thrown by the game's own seeded random, as
they always were, and Korokoro is handed the face that came up
(`tenkaThrownDie(face)` is the source it throws from, so a die tumbles and
lands on exactly that face); the cards are the game's hands and deck. A game
plays and replays move for move, to the same dice, whether it is dressed or
not. A die tumbles only when a move has just thrown it, never when the table
is drawn again for any other reason. Every die, card and the deck is a
picture with a name a screen reader reads ("Attacker's die: 4", "Land:
Brazil", "Deck: 41"), and none can be selected.

**What is needed, and what is not.** `@johnmorrisdotca/korokoro` (1.15 or
later) and `@johnmorrisdotca/toranpu` (2.14 or later) are *optional* peer
dependencies, imported by `@johnmorrisdotca/tenka/dressing` and by nothing
else: a project that never imports that entry never loads them, and Tenka
still has no dependencies. A page with no bundler needs an import map to find
them, as the demo's has.

Your own look is a function: a `TenkaDressing` is `{ die?, card?, back? }`, each given what the game decided and returning an element to show, and anything left out is drawn plainly. The cards are also a plain Toranpu design, `tenkaCardDesign()`, for Toranpu's own elements. [docs/dressing.md](docs/dressing.md) has the shape, an example and every export of `/dressing`.

## Theming / テーマ設定

Every colour is a CSS variable on `.tk-root`. Set them in your stylesheet on
`.tk-root` with a selector more specific than the table's own, such as
`#table .tk-root`, or pass them as `theme`, which sets them
on the table itself and so wins in light and dark alike. The seats' colours
are the `colours` option.

| Variable | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--tk-sea` | The sea, and the board behind the map | `#b9d3dc` | `#22343b` |
| `--tk-ink` | Text | `#1f2320` | `#ece8dc` |
| `--tk-panel` | Buttons, the players' rows, cards and the record | `#f7f3ea` | `#1d201e` |
| `--tk-line` | Territory outlines and button edges | `rgba(20,20,20,.55)` | the same |
| `--tk-border` | The borders between continents | `rgba(10,10,10,.8)` | the same |
| `--tk-link` | The dashed sea routes | `#1d3440` | `#e8eef0` |
| `--tk-accent`, `--tk-accent-ink` | The main button, the view chosen, the player to move | `#2f5d4a`, `#fff` | `#6fb08f`, `#10150f` |
| `--tk-ring`, `--tk-ring-target` | The ring round the territory chosen and those it can reach; round the target | `#111`, `#fff` | the same |
| `--tk-counter-edge`, `--tk-counter-ink` | The edge of an army counter, and its number | `#111`, `#fff` | the same |
| `--tk-attack`, `--tk-attack-ink` | The attacker's dice | `#c8463d`, `#fff` | the same |
| `--tk-defend`, `--tk-defend-ink` | The defender's dice | `#f4efe4`, `#1f2320` | the same |
| `--tk-die-size` | The size of a die drawn by Korokoro | `34px` | the same |
| `--tk-card-width` | The width of a card drawn by Toranpu, and of the deck | `64px` | the same |
| `--tk-radius` | The map's corners | `10px` | the same |
| `--tk-font` | The table's typeface | `system-ui, …` | the same |

`<tenka-table cloth="blue">`, or `cloth: "blue"` when you mount, lays the table in one of the family's five cloths, `green`, `blue`, `red`, `black` or `wood`, the same set as the boards on itsutsu.com; `set({ cloth })` changes it in place, keeping the game, and `theme` is laid over it. With no cloth, the table keeps its own sea. `TENKA_CLOTHS` lists the colours, and `clothVars` gives them as variables.

A night-sea table with six colours of its own:

```js no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";

mountTenka(document.getElementById("table"), {
  theme: { "--tk-sea": "#16283a", "--tk-link": "#d7e3ee", "--tk-accent": "#d4a017", "--tk-accent-ink": "#1a1405", "--tk-panel": "#f1ead9" },
  colours: ["#b5452c", "#2f5d4a", "#d4a017", "#3a6fb5", "#7a4e9c", "#4a4a44"],
});
```

Drawing the map yourself, the same classes are there to style: `.tk-map`,
`.tk-sea`, `.tk-land`, `.tk-borders`, `.tk-sea-link`, `.tk-ring`,
`.tk-ring-chosen`, `.tk-ring-reach`, `.tk-ring-target` and `.tk-counter`.

## Accessibility / アクセシビリティ

- **A keyboard plays it.** On the table, each territory is a button, named for
  a screen reader with its holder and its armies ("Brazil, Ann, armies 4").
  Tab lands on one of them, the arrow keys move to the nearest territory in
  that direction among those on the screen, and Enter or Space taps it, as a
  finger would. The keyboard stays where it was after each move, and the map's
  description says so. The choice buttons, the slider and the record are
  ordinary controls.
- **What is happening is said.** The line above the map, which says whose turn
  it is and what to do, is a polite live region, so each turn is read out
  without moving focus.
- **Targets are big enough.** Every button, slider and summary is at least 44
  pixels each way, which a test holds at a phone's width.
- **Colour is not the only mark.** The armies on a territory are numbers, and
  a player's marble sits beside their name.
- **Motion.** The plain table has no animation. Dressed in Korokoro's dice
  ([above](#dice-and-cards-from-korokoro-and-toranpu)), the dice tumble for
  about half a second when a throw is made, and a device that asks for reduced
  motion gets none of it: they land at once. The computer's pause between
  moves is `computerDelayMs`, and 0 plays without it.
- **Not yet.** The arrow keys go by where territories lie on the screen, not
  by the neighbours the rules count, so a sea route is not followed by a key.
  The focus ring is drawn in `--tk-accent`; a page that re-colours it should
  check its contrast.

## Browser support / 対応ブラウザー

Any current browser: Chrome, Edge, Firefox and Safari, on a desk or a phone.
It needs ES2020 and, for the table, inline SVG and `ResizeObserver` (without
which the map is drawn once and not again on a change of width). The table is
tested in Chromium and in WebKit, Safari's engine, at phone size with touch
and on a desktop. The rules run in Node 22 and later, Deno, Bun and web
workers, and load by `import` and by `require()`.

デスクトップとスマートフォンの現行ブラウザー（Chrome、Edge、Firefox、Safari）で動きます。ES2020 が必要です。テーブルにはインライン SVG と `ResizeObserver` も必要で、後者がないと地図は一度描画されるだけで、幅が変わっても描き直されません。テーブルは Chromium と Safari のエンジンである WebKit で、スマートフォンの画面サイズでのタッチ操作と、デスクトップでの操作をテストしています。ルールは Node 22 以降、Deno、Bun、Web Worker で動作し、`import` と `require()` で読み込めます。

## Languages / 対応言語

English, Japanese and French, chosen by `locale` or by the page's `lang`, and changed
at any time with `setLocale`. The demo has a chooser of its own, follows the
browser's language on a first visit, and takes `?lang=ja` or `?lang=en` in the
address. **Japanese: included; not yet reviewed by a native reader.
Corrections welcome.** Every string is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md) and [fr](./docs/strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/tenka/issues/new?template=fix-a-translation.md)
for fixing one. Any other language is your own table as `strings` (`tenkaCount` says counts):

英語、日本語、フランス語に対応しています。`locale` やページの `lang` で選び、`setLocale` でいつでも変更できます。デモには言語を選ぶボタンがあり、初回はブラウザーの言語に従います。アドレスに `?lang=ja` や `?lang=en` を付けて指定することもできます。**日本語は同梱していますが、母語話者による確認はまだです。修正を歓迎します。** すべての文字列は [docs/strings-ja.md](./docs/strings-ja.md) と[フランス語版](./docs/strings-fr.md)で英語と並べて確認でき、修正には[報告用のテンプレート](https://github.com/johnmorrisdotca/tenka/issues/new?template=fix-a-translation.md)があります。ほかの言語には、独自の文字列の表を `strings` に渡します（数の表記には `tenkaCount` を使います）。

```ts
import { TENKA_STRINGS, tenkaSay, tenkaStrings, territoryNameIn } from "@johnmorrisdotca/tenka";

tenkaSay(TENKA_STRINGS.ja.moveIn, { n: 3 }); // → "3部隊を進める"
territoryNameIn(TENKA_STRINGS.ja, "japan"); // → "日本"
tenkaStrings("en", { endTurn: "Terminar turno" }).endTurn; // → "Terminar turno"
```

The names players type are kept as typed, in any script.

プレイヤーが入力した名前は、どの文字で書いてもそのまま保存されます。

### The long tables / 詳しい一覧

The tables of every export for playing, the map's facts, cards and dice, keeping and export, the day's seed, taps and words, the table's options and handle, and the element's attributes and events are in [docs/API.md](docs/API.md), and every export of every entry point, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/tenka/api.html).

プレイ、地図の情報、カードとダイス、保存と書き出し、日替わりのシード、タップと表示文言、テーブルのオプションとハンドル、要素の属性とイベントの一覧は [docs/API.md](docs/API.md) にあります。[API リファレンス](https://johnmorrisdotca.github.io/tenka/api.html)には、各エントリーポイントのすべてのエクスポートが、シグネチャとドキュメントコメント付きで載っています。

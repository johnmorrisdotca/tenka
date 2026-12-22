<p align="center"><a href="https://johnmorrisdotca.github.io/tenka/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/thumbnail.png" alt="Tenka: the world map mid-game, each territory in its owner's colour." width="1200"></picture></a></p>

<h1 align="center">Tenka <sub>天下</sub> — World conquest strategy game</h1>

<p align="center"><strong>A world conquest board game for two to six, on a map of the real world.</strong><br>
The rules as pure, seeded TypeScript, a computer player, a game that saves and replays, and a table to play on in React, Vue, Svelte, Angular or plain HTML.</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/tenka/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/tenka/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tenka"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/tenka?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/tenka/docs/api/main/index.html"><img alt="16.8 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-16.8%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tenka#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/tenka/"><strong>Play a game →</strong></a> · <a href="https://johnmorrisdotca.github.io/tenka/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/tenka/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/tenka/api.html">API reference</a> · <a href="docs/API.md">Every export</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/hero-desk-light.webp" alt="A game of three on the map of the world, on a desk, under the demo's header with its language chooser and cloth swatches: the set-up choices, the map in the players' colours with a count of armies on each territory and an attack from one territory begun, the players with their lands and armies at the side, and the record of the game under the map." width="720">
</picture>
<br><em>A game of three on the world map, an attack begun, on a desk.</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/hero-phone-light.webp" alt="Europe close up on a phone, in Japanese: the zoom buttons with Europe chosen, the map with its sea routes dashed, and under it the players and the record of the game." width="220">
</picture>
<br><em>Europe close up, on a phone, in Japanese, in the device's light or dark.</em>
</td>
</tr>
</table>

A strategy board game engine for the game of world conquest: place armies,
attack your neighbours with dice, trade sets of cards for more armies, and
take the world, or hold the most of it when the last round is counted. People
who know Risk will know how to play.

- **What is different.** A game is a value, and every shuffle, deal and die is
  drawn from the game's own seed. So a whole game is its seed and its moves: a
  few kilobytes that replay exactly, on any machine, and that nobody can
  reload to roll again. The map is the real world, drawn from public-domain
  data, and the table is finished: continent views, sea routes, a computer
  player, a written record.
- **What it costs a project.** Nothing: no dependencies, and one import. The
  dice and cards on the table can be drawn by two sibling packages, Korokoro
  and Toranpu, if you install them ([below](#dice-and-cards-from-korokoro-and-toranpu));
  nothing else in Tenka ever asks for them.

## Play in 30 seconds / 30秒で遊ぶ

```sh
npm install @johnmorrisdotca/tenka    # or pnpm add, or yarn add
```

```ts
import { playTenka, sensibleTenkaMove, startTenka, tenkaOver, tenkaToText } from "@johnmorrisdotca/tenka";

let game = startTenka(10, ["Ann", "Ben", "Cho"], 2026)!;   // ten rounds, three players, seed 2026
while (!tenkaOver(game)) game = playTenka(game, sensibleTenkaMove(game, Math.random))!;

game.phase; // → "over"
game.winners;        // the seats that won, such as [1]
tenkaToText(game);   // "Tenka: Ann, Ben, Cho; 10 rounds; seed 2026\nRound 1\nBen places 4 on …"
```

And a table to play on, against the computer, in a page:

```js no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";

mountTenka(document.getElementById("table"), { players: ["You", "Kaze", "Yama"], rounds: 10 });
```

Or with nothing to install, [play a game in the demo](https://johnmorrisdotca.github.io/tenka/).

## Who it is for / こんな方に

- **Games sites and apps.** A finished game of world conquest to put on a
  page: the table in one call, or the rules under a board of your own.
- **Anybody building a Risk-like game.** The turn structure, the dice, the
  cards and their rising value, knocking a player out and taking their cards,
  all tested, with every legal move listed for you.
- **Multiplayer and play by post.** A move is a short list (`["a", 0, 1, 3]`),
  and the dice come from the seed, so every device at a table plays the same
  game from the same moves and no server has to roll.
- **Writers of computer players.** `tenkaMoves(game)` lists what may be played,
  `playTenka` returns the next game and leaves the one it was given alone, and
  a seeded random makes a whole match repeatable.
- **Teaching.** Dice odds, pure functions, a state machine you can read, and a
  map drawn from real data.

Risk is a trademark of Hasbro, Inc. Tenka is not affiliated with or endorsed
by its owner. It is its own game: its own map, its own names, its own words,
and the numbers of play the genre shares.

## Features / 特長

- **The rules as plain functions.** `startTenka` deals a game, `playTenka`
  makes a move and returns the next game, or `null` for a move the rules
  refuse. Nothing is changed in place, and nothing touches the DOM, a clock or
  `Math.random`.
- **Seeded.** Every shuffle, deal and die is drawn from the game's own random,
  so a game replays exactly from its seed and its moves.
- **Two to six players.** A game of two is joined by a neutral army that holds
  a third of the world and only defends.
- **Three lengths.** Ten rounds, twenty, or the whole world: played to the
  last player standing, and counted after sixty rounds if nobody is.
- **A computer player.** `sensibleTenkaMove` trades when it can, piles armies
  on a border, attacks only with the odds and fortifies to the front.
- **Every move listed.** `tenkaMoves(game)` is what the player to move may do.
- **A map of the real world.** Forty-two territories in six continents,
  drawn from Natural Earth, joined as the classic board joins them: the same
  eighty-three pairs, by land and by sea, and the same continent bonuses. The
  crossing from Alaska to Kamchatka is drawn off both edges.
- **A table to play on.** The whole world or one continent at a tap, sea
  routes dashed, the dice of the last throw, the players and their cards, and
  the record of the game. Against the computer, or passed round one device.
- **Dice and cards from the family.** Korokoro's dice tumble onto the faces the
  game threw, and Toranpu draws each card with its territory's own outline,
  name and army, and the deck face down in Tenka's own back: see
  [below](#dice-and-cards-from-korokoro-and-toranpu).
- **A tag.** `<tenka-table>` is the whole table in one element, with no
  framework.
- **One game a day.** `tenkaDailySeed(new Date())` is the same seed for
  everybody, worldwide.
- **Played from a keyboard.** Arrow keys between territories, Enter or Space to
  tap; see [Accessibility](#accessibility).
- **Export and import.** JSON that reads back in, plain text, and CSV.
- **English, Japanese and French**, and any other language by a table of your own.
- **Themeable.** Every colour is a CSS variable, light and dark.

### What's in it / 画面で見る機能

Each picture is the table the package draws (`mountTenka`), taken from [the demo](https://johnmorrisdotca.github.io/tenka/) with `pnpm screenshots:readme`, in light and dark. The game is a seed (`?seed=7`) and the computers move at once, so the same pictures come again.

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/world-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/world-desk-light.webp" alt="The world map in three players' colours, red, blue and yellow, with a count of armies in a circle on each territory and one outlined as the start of an attack." width="400">
</picture>
<br><em><strong>The world</strong>: forty-two territories, the classic board's graph, drawn from public-domain data.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/europe-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/europe-desk-light.webp" alt="The map of Europe, from Scotland to Turkey, its territories in the players' colours with armies on each and dashed lines for the sea routes." width="400">
</picture>
<br><em><strong>Europe</strong>: a second map of forty-nine territories, played by the same rules.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/asia-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/asia-desk-light.webp" alt="The continent of Asia close up, its territories in the players' colours with armies on each." width="400">
</picture>
<br><em><strong>A continent view</strong>: each continent can be looked at close up.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/record-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/record-desk-light.webp" alt="The record of the game, opened: a list of what each player has done, such as armies placed and attacks made, with their results." width="400">
</picture>
<br><em><strong>The record</strong>: every move of the game, written.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/players-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/players-desk-light.webp" alt="The players beside the map: a coloured marble, a name, and lands and armies for each of three players, the one to move marked." width="400">
</picture>
<br><em><strong>The players</strong>: lands and armies, the one to move marked.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-light.webp" alt="The table dressed in Korokoro's dice and Toranpu's cards: an attack thrown as three red dice against one cream die, a card in hand and the deck face down in green." width="400">
</picture>
<br><em><strong>Dressed</strong>: with Korokoro's dice and Toranpu's cards, if installed.</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/tenka
```

```sh
pnpm add @johnmorrisdotca/tenka
```

```sh
yarn add @johnmorrisdotca/tenka
```

A page with no bundler loads the table as a tag from a CDN, naming the major version so that a release that changes what you use is one you choose:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tenka@2/dist/element-define.js"></script>
```

Tenka is five things, each usable without the others: **the rules**, plain
functions over a plain game value; **the map's shapes**, as SVG paths; **a
table** you mount into any element; **the same table as a tag**,
`<tenka-table>`, for a page with no script of its own; and **React
components** for the map and the table.

### 2. The table, in plain HTML / 2. 素の HTML でテーブルを使う

```html
<div id="table"></div>
<p id="moves">0</p>
<script type="module">
  import { mountTenka } from "@johnmorrisdotca/tenka/ui";

  mountTenka(document.getElementById("table"), {
    players: ["You", "Kaze", "Yama"],
    rounds: 10,
    onChange: (game) => (document.getElementById("moves").textContent = game.moves.length),
  });
</script>
```

Without a bundler, import from the files as they are published:
`./node_modules/@johnmorrisdotca/tenka/dist/ui.js`, or a copy of `dist/`.

[Build an embed](https://johnmorrisdotca.github.io/tenka/builder.html) with a live
preview and code for a custom element, iframe or framework. See the
[embed guide](docs/embeds.md) for reflected settings, daily seeds and frame events.

### 3. As a tag / 3. タグとして使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tenka@2/dist/element-define.js"></script>

<tenka-table players="You, Kaze, Yama" rounds="10" seed="2026"></tenka-table>
<tenka-table players="Ann, Ben, Cho" computers="none" map="europe"></tenka-table>
```

The first is a game against two computers, dealt from a seed; the second is
three people taking turns on one device, on the map of Europe. A table in a
tag needs no framework and no bundler, and a page with a framework can use it
the same way. Every attribute is listed under [The element](#the-element); the
table fires `tenka-change` after each move.

### 4. React

```jsx
import { useState } from "react";
import { TenkaTable } from "@johnmorrisdotca/tenka/react";

export function App() {
  const [moves, setMoves] = useState(0);
  return (
    <>
      <TenkaTable players={["You", "Kaze", "Yama"]} rounds={10} onChange={(game) => setMoves(game.moves.length)} />
      <p id="moves">{moves}</p>
    </>
  );
}
```

`TenkaTable` takes the table's options as props, plus any attribute for its
`<div>`. It mounts in the browser after the first render, so server rendering
draws an empty box and nothing needs a provider. In Next.js, use it from a
client component (`"use client"`). `TenkaMap` is the map alone, for a table of
your own: see [The React components](#the-react-components).

### 5. Vue

```vue
<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { mountTenka } from "@johnmorrisdotca/tenka/ui";

const box = ref(null);
const moves = ref(0);
let table;
onMounted(() => {
  table = mountTenka(box.value, { players: ["You", "Kaze", "Yama"], rounds: 10, onChange: (game) => (moves.value = game.moves.length) });
});
onBeforeUnmount(() => table?.destroy());
</script>

<template>
  <div ref="box"></div>
  <p id="moves">{{ moves }}</p>
</template>
```

### 6. Svelte

```svelte
<script>
  import { onMount } from "svelte";
  import { mountTenka } from "@johnmorrisdotca/tenka/ui";

  let box;
  let moves = $state(0);
  onMount(() => {
    const table = mountTenka(box, { players: ["You", "Kaze", "Yama"], rounds: 10, onChange: (game) => (moves = game.moves.length) });
    return () => table.destroy();
  });
</script>

<div bind:this={box}></div>
<p id="moves">{moves}</p>
```

### 7. Angular

```ts no-check
import { Component, ElementRef, OnDestroy, afterNextRender, provideZonelessChangeDetection, signal, viewChild } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { mountTenka, type TenkaTableHandle } from "@johnmorrisdotca/tenka/ui";

@Component({
  selector: "app-root",
  template: `<div #box></div><p id="moves">{{ moves() }}</p>`,
})
class App implements OnDestroy {
  private box = viewChild.required<ElementRef<HTMLElement>>("box");
  private table?: TenkaTableHandle;
  moves = signal(0);
  constructor() {
    afterNextRender(() => {
      this.table = mountTenka(this.box().nativeElement, { players: ["You", "Kaze", "Yama"], rounds: 10, onChange: (game) => this.moves.set(game.moves.length) });
    });
  }
  ngOnDestroy() {
    this.table?.destroy();
  }
}

bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] });
```

Each of the six is taken from this page as it is written, built from the
packed tarball in a project of its own, and played by a tap on the map in
Chromium and WebKit, by `scripts/check-frameworks.mjs`, before a release names
it.

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The rules need no page, no network and no clock: a game is a seed and its moves.

### A page with nothing else / 最小構成のページ

Save this as a file and open it: one script and one tag, and a game of three at a table, against the computer. The seed deals the same game to everybody who opens the address:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>World conquest</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tenka@2/dist/element-define.js"></script>
<tenka-table seed="2026" rounds="10"></tenka-table>
```

### Play a whole game, by the computer / コンピューターだけで最後まで遊ぶ

`sensibleTenkaMove(game, random)` is the computer player's move; give it a seeded random and a whole match is repeatable. Here three computer players play ten rounds to the end:

```ts
import { playTenka, sensibleTenkaMove, startTenka, tenkaOver } from "@johnmorrisdotca/tenka";

let seed = 1;
const random = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);   // a seeded random: the same game every run
let game = startTenka(10, ["Ann", "Ben", "Cho"], 2026)!;
let moves = 0;
while (!tenkaOver(game)) {
  game = playTenka(game, sensibleTenkaMove(game, random))!;
  moves += 1;
}
moves; // → 363
game.phase; // → "over"
game.winners; // → [1]
```

### A whole game is its seed and its moves / シードと手でゲームを再現

A game is kept as its settings and its moves, which replay exactly, on any machine, and nobody can reload to roll again. `encodeTenka` writes one line; `decodeTenka` replays it, and reads `null` for anything that is not a game these rules can play:

```ts
import { decodeTenka, encodeTenka, playTenka, startTenka } from "@johnmorrisdotca/tenka";

const game = playTenka(startTenka(10, ["Ann", "Ben", "Cho"], 2026)!, { kind: "place", territory: 1, armies: 4 })!;
const kept = encodeTenka(game);
decodeTenka(kept)?.armies[1]; // → 7
decodeTenka("not a game"); // → null
```

### Write a game as text, JSON or CSV / テキスト・JSON・CSVで書き出す

The record of a game is a list of sentences in the table's language; the JSON is the settings and the moves; the CSV is a row to a move, for a spreadsheet:

```ts
import { playTenka, startTenka, tenkaToCSV, tenkaToJSON, tenkaToText } from "@johnmorrisdotca/tenka";

const game = playTenka(startTenka(10, ["Ann", "Ben", "Cho"], 2026)!, { kind: "place", territory: 1, armies: 4 })!;
tenkaToText(game).split("\n").slice(0, 3); // → ["Tenka: Ann, Ben, Cho; 10 rounds; seed 2026", "Round 1", "Ben places 4 on Northwest Territory."]
JSON.parse(tenkaToJSON(game)).seed; // → 2026
tenkaToCSV(game).split("\r\n")[0]; // → "move,round,seat,player,kind,from,to,armies,dice,attack,defend,attackerLost,defenderLost,throws,took,cards,out,winners"
```

### The day's game / 日替わりゲーム

`tenkaDailySeed(date)` is the date as a number, so everybody who plays today deals the same game, worldwide; the same number as Tane's `dailySeed`:

```ts
import { startTenka, tenkaDailySeed, tenkaDay } from "@johnmorrisdotca/tenka";

const at = new Date("2026-10-06T10:00:00Z");
tenkaDay(at); // → "2026-10-06"
tenkaDailySeed(at); // → 20261006
startTenka(10, ["Ann", "Ben"], tenkaDailySeed(at))?.seed; // → 20261006
```

### The second map / もう一つの地図

Europe is played by the same rules on forty-nine territories in eleven regions. Name the map when a game starts, and every rule reads it:

```ts
import { startTenka, tenkaMapOf } from "@johnmorrisdotca/tenka";

const game = startTenka(10, ["Ann", "Ben"], 5, "auto", "europe")!;
game.map; // → "europe"
tenkaMapOf(game).territories.length; // → 49
tenkaMapOf(game).continents.length; // → 11
```

## The map / 地図

The full reference and examples are in the linked guide. See [The map](./docs/the-map.md).

## Dice and cards from Korokoro and Toranpu / Korokoro のダイスと Toranpu のカード

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-light.webp" alt="The table dressed in Korokoro and Toranpu: an attack from Venezuela thrown as three red dice against one cream die, and beside the players a hand of one card, Siberia, with its outline, its name and a castle for land, next to the deck face down in a green back with the character 天 and the number left in it." width="720">
</picture>
<br><em>The table dressed in Korokoro's dice and Toranpu's cards.</em>

See [Dice and cards from Korokoro and Toranpu](docs/guides/table-reference.md#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード) for setup and options.

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Install Tenka, start a seeded game and play the first move.<br>Tenka をインストールし、シードを指定してゲームを始め、最初の手を進めます。 |
| [Rules, maps and moves / ルール・地図・手](docs/guides/rules-and-maps.md) | Turn rules, maps, game state and map taps.<br>手番のルール、地図、ゲームの状態、地図のタップを説明します。 |
| [Game files and export / ゲームの保存と書き出し](docs/guides/game-files.md) | Save and replay a game, and read the JSON, text and CSV formats.<br>ゲームの保存と再現、JSON・テキスト・CSVの形式について説明します。 |
| [Project integration and appearance / プロジェクトへの組み込みと見た目](docs/guides/table-reference.md) | Installation aliases, framework and API examples, optional dice and cards, and themes.<br>別名でのインストール、フレームワークと API の使用例、オプションのダイスとカード、テーマを説明します。 |
| [Play a turn / 手番を進める](docs/guides/play-a-turn.md) | Follow the turn phases and choose a computer move.<br>手番の段階に沿って進め、コンピューターの手を選びます。 |
| [Resolve battles and trade cards / 戦いとカード交換](docs/guides/battles-and-cards.md) | Read dice outcomes and trade card sets.<br>ダイスの結果を読み、カードのセットを交換します。 |
| [Save, replay and export / 保存・復元・書き出し](docs/guides/save-and-replay.md) | Replay a game from its setup and moves, and export its record.<br>初期設定と手からゲームを再現し、記録を書き出します。 |
| [Share a daily deal / 日替わりの配置を共有する](docs/guides/daily-games.md) | Get a daily seed from a UTC date.<br>UTC の日付から日替わりのシードを求めます。 |
| [Mount and embed the table / テーブルを配置し埋め込む](docs/guides/mount-and-embed.md) | Mount the table in the DOM, a custom element or an iframe.<br>DOM、カスタム要素、iframe でテーブルを配置します。 |
| [State and seeded rules / 状態とシード付きルール](docs/guides/state-and-random.md) | See how the rules use game state and random draws.<br>ルールがゲームの状態と乱数をどう使うかを説明します。 |
| [Maps, SVG and dressing / 地図・SVG・装飾](docs/guides/maps-and-dressing.md) | Use the territory graph, draw the map and decorate the table.<br>領土の接続関係を使い、地図を描き、テーブルを飾ります。 |
| [Troubleshooting / 問題の確認](docs/guides/troubleshooting.md) | Diagnose rejected starts, moves or saves, and embeds that fail to load.<br>ゲームの開始、手、保存データが受け付けられない場合や、埋め込みが読み込めない場合の原因を調べます。 |
| [Upgrading and migrating / 更新と移行](docs/guides/upgrading.md) | Upgrade Tenka or migrate from another engine.<br>Tenka を更新するか、別のエンジンから移行します。 |

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/tenka/docs/) includes bilingual guides, local search, signatures, parameters, return values and checked examples, built from source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/tenka/api.html) preserves export anchors.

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

### The long tables / 詳しい一覧

The tables of every export for playing, the map's facts, cards and dice, keeping and export, the day's seed, taps and words, the table's options and handle, and the element's attributes and events are in [docs/API.md](docs/API.md), and every export of every entry point, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/tenka/api.html).

## Theming / テーマ設定

See [Theming](docs/guides/table-reference.md#theming--テーマ設定) for CSS variables, light and dark values, and table cloths.

## Limits / 上限と下限

| Limit | Value | Constant |
| --- | --- | --- |
| Players | 2 to 6 | `TENKA_FEWEST_PLAYERS`, `TENKA_MOST_PLAYERS` |
| Rounds | 10, 20 or 60 | `TENKA_LENGTHS` |
| A seed | a whole number from 0 to 4,294,967,295 | `TENKA_SEED_MOST` |
| A player's name | 20 characters, spaces run together | `TENKA_NAME_MOST` |
| Territories | 42 | `TENKA_TERRITORY_COUNT` |
| Cards | 44 | `TENKA_DECK` |

`startTenka` returns `null` for anything outside them. World and Europe maps share the native turn rules; see [the maps](docs/guides/maps-and-dressing.md).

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

## Languages / 対応言語

English, Japanese and French, chosen by `locale` or by the page's `lang`, and changed
at any time with `setLocale`. The demo has a chooser of its own, follows the
browser's language on a first visit, and takes `?lang=ja` or `?lang=en` in the
address. **Japanese: included; not yet reviewed by a native reader.
Corrections welcome.** Every string is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md) and [fr](./docs/strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/tenka/issues/new?template=fix-a-translation.md)
for fixing one. Any other language is your own table as `strings` (`tenkaCount` says counts):

```ts
import { TENKA_STRINGS, tenkaSay, tenkaStrings, territoryNameIn } from "@johnmorrisdotca/tenka";

tenkaSay(TENKA_STRINGS.ja.moveIn, { n: 3 }); // → "3部隊を進める"
territoryNameIn(TENKA_STRINGS.ja, "japan"); // → "日本"
tenkaStrings("en", { endTurn: "Terminar turno" }).endTurn; // → "Terminar turno"
```

The names players type are kept as typed, in any script.

## Roadmap / 今後の予定

- Other rule sets as options: secret missions, capitals, and a fixed card
  bonus.
- Maps of your own: the map as data, with a tool to draw one.
- A stronger computer player that plans a whole turn.
- Armies moving in, animated on the table. (The dice already tumble, dressed
  in Korokoro's.)
- A Vue wrapper, beside the React one and the tag.

Left out on purpose: play between devices, which needs a server (the moves
are made to be sent, and Itsutsu sends them); a command
line; and any name, art or wording of a published game. Tenka runs from a
static page and costs nothing to host.

Ideas and pull requests are welcome.

## Architecture / 構成

The rules, the map and the computer player are plain functions over plain data
with no DOM: a game is a value, and every move returns the next one. Drawing
the map is its own entry (`/ui` for plain DOM, `/element` for a tag, `/react`
for React, `/shapes` for the outlines), so a page that only wants the rules loads none of it.
Drawing the table's dice and cards with Korokoro and Toranpu is `/dressing`, the one entry that imports another package.
Dressing the table's dice and cards in the family's own is `/dressing`, the one entry that reaches another package.

The [state and rules guide](docs/guides/state-and-random.md#source-layout) explains the source layout; [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) preserves the file-by-file tree.

## The name / 名前の由来

*Tenka* (天下) is Japanese for "all under heaven": the whole realm, the world.
It is written with the characters for heaven (天) and below (下), and said in
two beats, *ten-ka*. *Tenka-tori* (天下取り), "taking the realm", is what the
warlords of Japan's sixteenth century set out to do, and it is the aim of the
game.

## Where it comes from, and where it is used / 開発のきっかけと採用例

Tenka was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. Its
party games wanted one that a table of six could play round one phone, and
across several, and this is [the Tenka played there](https://itsutsu.com/games/tenka).

### Used by / 採用例

- [Itsutsu](https://itsutsu.com), for its game of Tenka: its rules, its
  computer player and its map.

That is the whole list so far. Using Tenka in something? Open an
[*Add my project*](https://github.com/johnmorrisdotca/tenka/issues/new?template=add-my-project.md)
issue and we will add you.

### The family / 関連パッケージ

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Tenka is one of thirty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Tenka.** The demos of all thirty-two share one header and footer, so each links the rest.
<!-- family:end -->

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check             # Biome, strict types, build, Vitest coverage floor, package and size
pnpm test:table        # Playwright taps, screenshots and axe
pnpm test:package      # pack it as npm does, install it and import every entry
pnpm test:frameworks   # the framework examples, built from the packed tarball and played
pnpm test:readme       # every TypeScript and JavaScript example in this README, type-checked and run
pnpm site              # build the demo into ./site
pnpm map               # make the map's territories and outlines again from Natural Earth
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs.

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development)).

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make a game, a saved game or the map take far too long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

The latest release, 2.5.0, adds French.

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The map is drawn from
[Natural Earth](https://www.naturalearthdata.com/), which is in the public
domain.

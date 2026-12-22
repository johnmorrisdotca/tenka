<p align="center"><a href="https://johnmorrisdotca.github.io/tenka/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/thumbnail.png" alt="Tenka: the world map mid-game, each territory in its owner's colour." width="1200"></picture></a></p>

<h1 align="center">Tenka <sub>天下</sub> — World conquest strategy game</h1>

<p align="center"><strong>A world conquest board game for two to six, on a map of the real world.</strong><br>
The rules as pure, seeded TypeScript, a computer player, a game that saves and replays, and a table to play on in React, Vue, Svelte, Angular or plain HTML.</p>
<p align="center"><strong>実際の世界地図を使った、2〜6人で遊べる世界征服ボードゲームです。</strong><br>
シード付きの純粋な TypeScript で書いたルール、コンピューターの対戦相手、保存して再現できるゲーム、そして React、Vue、Svelte、Angular、素の HTML で遊べるテーブルを備えています。</p>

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
<br><em>デスクトップで世界地図を使って3人で対戦し、攻撃を始めたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/hero-phone-light.webp" alt="Europe close up on a phone, in Japanese: the zoom buttons with Europe chosen, the map with its sea routes dashed, and under it the players and the record of the game." width="220">
</picture>
<br><em>Europe close up, on a phone, in Japanese, in the device's light or dark.</em>
<br><em>スマートフォンでヨーロッパを拡大した日本語の画面です。端末に合わせてライト表示とダーク表示が切り替わります。</em>
</td>
</tr>
</table>

A strategy board game engine for the game of world conquest: place armies,
attack your neighbours with dice, trade sets of cards for more armies, and
take the world, or hold the most of it when the last round is counted. People
who know Risk will know how to play.

世界征服を目指す戦略ボードゲームのエンジンです。部隊を置き、ダイスで隣の領土を攻撃し、カードのセットを部隊と交換します。全世界を取るか、最終ラウンドの集計で最も多くの領土を持っていれば勝ちです。Risk を知っていれば、遊び方はすぐに分かります。

- **What is different.** A game is a value, and every shuffle, deal and die is
  drawn from the game's own seed. So a whole game is its seed and its moves: a
  few kilobytes that replay exactly, on any machine, and that nobody can
  reload to roll again. The map is the real world, drawn from public-domain
  data, and the table is finished: continent views, sea routes, a computer
  player, a written record.
  **このゲームの特長。** ゲームは一つの値です。シャッフルも配り方もダイスの目も、ゲームのシードから決まります。シードと手だけの数キロバイトで、どの端末でもゲームをそのまま再現でき、読み込み直してもダイスを振り直せません。地図はパブリックドメインのデータを使った実際の世界地図です。テーブルには大陸ごとの表示、海上ルート、コンピューターの対戦相手、ゲームの記録があります。
- **What it costs a project.** Nothing: no dependencies, and one import. The
  dice and cards on the table can be drawn by two sibling packages, Korokoro
  and Toranpu, if you install them ([below](#dice-and-cards-from-korokoro-and-toranpu));
  nothing else in Tenka ever asks for them.
  **プロジェクトへの追加。** 依存パッケージはなく、一つのインポートで使えます。別途インストールすれば、テーブルのダイスとカードの描画に関連パッケージの Korokoro と Toranpu を使えます（[下記](#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード)）。Tenka のほかの機能では、どちらも必要ありません。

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

ページにテーブルを置いて、コンピューターと対戦できます。

```js no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";

mountTenka(document.getElementById("table"), { players: ["You", "Kaze", "Yama"], rounds: 10 });
```

Or with nothing to install, [play a game in the demo](https://johnmorrisdotca.github.io/tenka/).

インストールせずに[デモで遊ぶ](https://johnmorrisdotca.github.io/tenka/)こともできます。

## Who it is for / こんな方に

- **Games sites and apps.** A finished game of world conquest to put on a
  page: the table in one call, or the rules under a board of your own.
  **ゲームサイトやアプリを作る方。** ウェブページに世界征服ゲームを載せられます。関数一つでテーブルを置くことも、自作の盤面にルールを組み込むこともできます。
- **Anybody building a Risk-like game.** The turn structure, the dice, the
  cards and their rising value, knocking a player out and taking their cards,
  all tested, with every legal move listed for you.
  **Risk に似たゲームを作る方。** 手番の流れ、ダイス、カードと交換時の価値の上昇、相手を敗退させて手札を受け取る処理は、すべてテスト済みです。可能な手もすべて取得できます。
- **Multiplayer and play by post.** A move is a short list (`["a", 0, 1, 3]`),
  and the dice come from the seed, so every device at a table plays the same
  game from the same moves and no server has to roll.
  **複数人での対戦や、メッセージを送り合って進める対戦。** 一手は短いリスト（`["a", 0, 1, 3]`）で表せます。ダイスの目はシードから決まるので、同じ手を使えば、どの端末でも同じゲームが進み、サーバーでダイスを振る必要はありません。
- **Writers of computer players.** `tenkaMoves(game)` lists what may be played,
  `playTenka` returns the next game and leaves the one it was given alone, and
  a seeded random makes a whole match repeatable.
  **コンピューターの対戦相手を作る方。** `tenkaMoves(game)` は可能な手を一覧にします。`playTenka` は元のゲームを変えずに、一手進めたゲームを返します。シード付き乱数を使うと、対戦全体を再現できます。
- **Teaching.** Dice odds, pure functions, a state machine you can read, and a
  map drawn from real data.
  **教材を探している方。** ダイスの確率、純粋関数、コードで追える状態機械、実データに基づく地図がそろっています。

Risk is a trademark of Hasbro, Inc. Tenka is not affiliated with or endorsed
by its owner. It is its own game: its own map, its own names, its own words,
and the numbers of play the genre shares.

Risk は Hasbro, Inc. の商標です。Tenka は商標権者との提携や推奨を受けていません。地図、名前、文章は Tenka 独自のもので、数値にはこのジャンルで共通のものを使っています。

## Features / 特長

- **The rules as plain functions.** `startTenka` deals a game, `playTenka`
  makes a move and returns the next game, or `null` for a move the rules
  refuse. Nothing is changed in place, and nothing touches the DOM, a clock or
  `Math.random`.
  **ルールは純粋関数です。** `startTenka` がゲームを始め、`playTenka` が一手進めたゲームを返します。ルール上できない手には `null` を返します。元の値は書き換えず、DOM、時計、`Math.random` にも触れません。
- **Seeded.** Every shuffle, deal and die is drawn from the game's own random,
  so a game replays exactly from its seed and its moves.
  **シードから再現できます。** シャッフル、配り方、ダイスの目は、すべてゲームの乱数で決まります。シードと手があれば、ゲームをそのまま再現できます。
- **Two to six players.** A game of two is joined by a neutral army that holds
  a third of the world and only defends.
  **2〜6人で遊べます。** 2人で遊ぶときは、世界の3分の1を持ち、防御だけをする中立部隊が加わります。
- **Three lengths.** Ten rounds, twenty, or the whole world: played to the
  last player standing, and counted after sixty rounds if nobody is.
  **3種類の長さを選べます。** 10ラウンド、20ラウンド、または世界征服です。世界征服では最後の一人が残るまで遊び、60ラウンドで決着がつかなければ集計します。
- **A computer player.** `sensibleTenkaMove` trades when it can, piles armies
  on a border, attacks only with the odds and fortifies to the front.
  **コンピューターと対戦できます。** `sensibleTenkaMove` は交換できるカードを交換し、国境に部隊を集め、有利なときだけ攻撃し、前線に部隊を移動します。
- **Every move listed.** `tenkaMoves(game)` is what the player to move may do.
  **可能な手を一覧で取得できます。** `tenkaMoves(game)` は手番のプレイヤーが今できる手を返します。
- **A map of the real world.** Forty-two territories in six continents,
  drawn from Natural Earth, joined as the classic board joins them: the same
  eighty-three pairs, by land and by sea, and the same continent bonuses. The
  crossing from Alaska to Kamchatka is drawn off both edges.
  **実際の世界地図で遊べます。** Natural Earth のデータを基に、6大陸に42の領土を描いています。従来の盤面と同じ83組の領土が陸路や海路でつながり、大陸のボーナスも同じです。アラスカとカムチャツカを結ぶ海路は地図の両端に描いています。
- **A table to play on.** The whole world or one continent at a tap, sea
  routes dashed, the dice of the last throw, the players and their cards, and
  the record of the game. Against the computer, or passed round one device.
  **テーブルで遊べます。** タップで世界全体と大陸ごとの表示を切り替えられます。点線の海上ルート、直前のダイスの目、プレイヤーとカード、ゲームの記録を表示します。コンピューターと対戦することも、端末を回して交代で遊ぶこともできます。
- **Dice and cards from the family.** Korokoro's dice tumble onto the faces the
  game threw, and Toranpu draws each card with its territory's own outline,
  name and army, and the deck face down in Tenka's own back: see
  [below](#dice-and-cards-from-korokoro-and-toranpu).
  **関連パッケージのダイスとカードを使えます。** Korokoro のダイスは転がって、ゲームで決まった目で止まります。Toranpu はカードに領土の輪郭と名前、部隊を描き、山札を Tenka 独自の裏面で伏せて表示します。[下記](#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード)をご覧ください。
- **A tag.** `<tenka-table>` is the whole table in one element, with no
  framework.
  **タグ一つで使えます。** `<tenka-table>` 一つでテーブル全体を使えます。フレームワークは必要ありません。
- **One game a day.** `tenkaDailySeed(new Date())` is the same seed for
  everybody, worldwide.
  **日替わりで遊べます。** `tenkaDailySeed(new Date())` は世界中で同じシードを返します。
- **Played from a keyboard.** Arrow keys between territories, Enter or Space to
  tap; see [Accessibility](#accessibility).
  **キーボードで遊べます。** 矢印キーで領土を移動し、Enter キーかスペースキーでタップします。[アクセシビリティ](#accessibility--アクセシビリティ)をご覧ください。
- **Export and import.** JSON that reads back in, plain text, and CSV.
  **書き出しと読み込み。** 再読み込みできる JSON のほか、プレーンテキストと CSV で書き出せます。
- **English, Japanese and French**, and any other language by a table of your own.
  **英語、日本語、フランス語**に対応し、文字列の表を用意すればほかの言語も使えます。
- **Themeable.** Every colour is a CSS variable, light and dark.
  **配色を変えられます。** ライト表示とダーク表示の色は、すべて CSS 変数です。

### What's in it / 画面で見る機能

Each picture is the table the package draws (`mountTenka`), taken from [the demo](https://johnmorrisdotca.github.io/tenka/) with `pnpm screenshots:readme`, in light and dark. The game is a seed (`?seed=7`) and the computers move at once, so the same pictures come again.

各画像は、パッケージが描画するテーブル（`mountTenka`）を[デモ](https://johnmorrisdotca.github.io/tenka/)から `pnpm screenshots:readme` で撮ったものです。ライト表示とダーク表示があります。シード（`?seed=7`）でゲームが決まり、コンピューターがすぐに手を進めるので、同じ画像を撮り直せます。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/world-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/world-desk-light.webp" alt="The world map in three players' colours, red, blue and yellow, with a count of armies in a circle on each territory and one outlined as the start of an attack." width="400">
</picture>
<br><em><strong>The world</strong>: forty-two territories, the classic board's graph, drawn from public-domain data.</em>
<br><em><strong>世界地図</strong>。パブリックドメインのデータから、従来の盤面と同じつながりを持つ42の領土を描いています。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/europe-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/europe-desk-light.webp" alt="The map of Europe, from Scotland to Turkey, its territories in the players' colours with armies on each and dashed lines for the sea routes." width="400">
</picture>
<br><em><strong>Europe</strong>: a second map of forty-nine territories, played by the same rules.</em>
<br><em><strong>ヨーロッパ</strong>。49の領土があるもう一つの地図で、同じルールで遊べます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/asia-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/asia-desk-light.webp" alt="The continent of Asia close up, its territories in the players' colours with armies on each." width="400">
</picture>
<br><em><strong>A continent view</strong>: each continent can be looked at close up.</em>
<br><em><strong>大陸表示</strong>。大陸ごとに拡大して見られます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/record-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/record-desk-light.webp" alt="The record of the game, opened: a list of what each player has done, such as armies placed and attacks made, with their results." width="400">
</picture>
<br><em><strong>The record</strong>: every move of the game, written.</em>
<br><em><strong>ゲームの記録</strong>。ゲーム中のすべての手を文章で表示します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/players-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/players-desk-light.webp" alt="The players beside the map: a coloured marble, a name, and lands and armies for each of three players, the one to move marked." width="400">
</picture>
<br><em><strong>The players</strong>: lands and armies, the one to move marked.</em>
<br><em><strong>プレイヤー</strong>。領土と部隊の数を表示し、手番のプレイヤーに印を付けます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-light.webp" alt="The table dressed in Korokoro's dice and Toranpu's cards: an attack thrown as three red dice against one cream die, a card in hand and the deck face down in green." width="400">
</picture>
<br><em><strong>Dressed</strong>: with Korokoro's dice and Toranpu's cards, if installed.</em>
<br><em><strong>装飾付き</strong>。Korokoro と Toranpu をインストールすると、それぞれのダイスとカードを使えます。</em>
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

バンドラーを使わないページでは、テーブルをタグとして CDN から読み込めます。メジャーバージョンを指定しておくと、使っている機能が変わるリリースに切り替える時期を自分で選べます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tenka@2/dist/element-define.js"></script>
```

Tenka is five things, each usable without the others: **the rules**, plain
functions over a plain game value; **the map's shapes**, as SVG paths; **a
table** you mount into any element; **the same table as a tag**,
`<tenka-table>`, for a page with no script of its own; and **React
components** for the map and the table.

Tenka には、それぞれ単独で使える五つの機能があります。ゲームを値として扱う純粋関数の**ルール**、SVG パスで表す**地図の輪郭**、任意の要素に置ける**テーブル**、ページ独自のスクリプトなしで同じテーブルを使える**タグ** `<tenka-table>`、そして地図とテーブルのための **React コンポーネント**です。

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

バンドラーを使わない場合は、配布されているファイル `./node_modules/@johnmorrisdotca/tenka/dist/ui.js` を直接インポートするか、`dist/` をコピーして使えます。

[Build an embed](https://johnmorrisdotca.github.io/tenka/builder.html) with a live
preview and code for a custom element, iframe or framework. See the
[embed guide](docs/embeds.md) for reflected settings, daily seeds and frame events.

[埋め込みを作成](https://johnmorrisdotca.github.io/tenka/builder.html)すると、確認用のプレビューと、カスタム要素、iframe、フレームワーク向けのコードが得られます。設定の反映、日替わりのシード、フレームのイベントについては[埋め込みガイド](docs/embeds.md)をご覧ください。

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

一つ目はシードで初期配置が決まる、コンピューター2人との対戦です。二つ目はヨーロッパの地図で、3人が1台の端末を交代で使って遊びます。タグにはフレームワークもバンドラーも必要なく、フレームワークを使うページでも同じ方法で使えます。属性の一覧は[要素の説明](docs/API.md#the-element)にあります。一手進むたびに `tenka-change` が発生します。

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

`TenkaTable` はテーブルのオプションと `<div>` の属性を props として受け取ります。初回レンダリング後にブラウザーでテーブルを配置するので、サーバー側では空の要素が描画され、プロバイダーは必要ありません。Next.js ではクライアントコンポーネント（`"use client"`）から使います。自作のテーブルで地図だけを使う場合は、[React コンポーネント](docs/guides/table-reference.md#the-react-components--react-コンポーネント)の `TenkaMap` をご覧ください。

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

リリースで対応を案内する前に、`scripts/check-frameworks.mjs` は六つの例をこのページからそのまま取り出し、配布用の tarball からそれぞれ別のプロジェクトでビルドし、Chromium と WebKit で地図をタップして遊べることを確かめます。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The rules need no page, no network and no clock: a game is a seed and its moves.

実行できる TypeScript と JavaScript のコードはすべて、ビルド済みのパッケージに対して型を確認し、`pnpm test:readme` で実行しています。`// →` の後ろが実行結果です。ルールはページ、ネットワーク、時計を必要とせず、ゲームはシードと手で表せます。

### A page with nothing else / 最小構成のページ

Save this as a file and open it: one script and one tag, and a game of three at a table, against the computer. The seed deals the same game to everybody who opens the address:

ファイルに保存して開くと、スクリプト一つとタグ一つで、コンピューターを相手に3人のテーブルで遊べます。同じアドレスを開いた人は、シードで決まる同じ初期配置で始められます。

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

`sensibleTenkaMove(game, random)` はコンピューターの手を返します。シード付き乱数を渡せば、対戦全体を再現できます。ここではコンピューター3人が10ラウンドを最後まで遊びます。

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

ゲームは設定と手を保存するので、どの端末でもそのまま再現でき、読み込み直してもダイスを振り直せません。`encodeTenka` は1行に書き出し、`decodeTenka` はその内容を再現します。このルールで遊べないデータには `null` を返します。

```ts
import { decodeTenka, encodeTenka, playTenka, startTenka } from "@johnmorrisdotca/tenka";

const game = playTenka(startTenka(10, ["Ann", "Ben", "Cho"], 2026)!, { kind: "place", territory: 1, armies: 4 })!;
const kept = encodeTenka(game);
decodeTenka(kept)?.armies[1]; // → 7
decodeTenka("not a game"); // → null
```

### Write a game as text, JSON or CSV / テキスト・JSON・CSVで書き出す

The record of a game is a list of sentences in the table's language; the JSON is the settings and the moves; the CSV is a row to a move, for a spreadsheet:

ゲームの記録はテーブルで選んだ言語の文章を並べたものです。JSON には設定と手が入り、CSV では表計算ソフト向けに一手を1行で表します。

```ts
import { playTenka, startTenka, tenkaToCSV, tenkaToJSON, tenkaToText } from "@johnmorrisdotca/tenka";

const game = playTenka(startTenka(10, ["Ann", "Ben", "Cho"], 2026)!, { kind: "place", territory: 1, armies: 4 })!;
tenkaToText(game).split("\n").slice(0, 3); // → ["Tenka: Ann, Ben, Cho; 10 rounds; seed 2026", "Round 1", "Ben places 4 on Northwest Territory."]
JSON.parse(tenkaToJSON(game)).seed; // → 2026
tenkaToCSV(game).split("\r\n")[0]; // → "move,round,seat,player,kind,from,to,armies,dice,attack,defend,attackerLost,defenderLost,throws,took,cards,out,winners"
```

### The day's game / 日替わりゲーム

`tenkaDailySeed(date)` is the date as a number, so everybody who plays today deals the same game, worldwide; the same number as Tane's `dailySeed`:

`tenkaDailySeed(date)` は日付を数値にします。その日に遊ぶ人は世界中で同じ初期配置になります。数値は Tane の `dailySeed` と同じです。

```ts
import { startTenka, tenkaDailySeed, tenkaDay } from "@johnmorrisdotca/tenka";

const at = new Date("2026-10-06T10:00:00Z");
tenkaDay(at); // → "2026-10-06"
tenkaDailySeed(at); // → 20261006
startTenka(10, ["Ann", "Ben"], tenkaDailySeed(at))?.seed; // → 20261006
```

### The second map / もう一つの地図

Europe is played by the same rules on forty-nine territories in eleven regions. Name the map when a game starts, and every rule reads it:

ヨーロッパでは11の地域にある49の領土を使い、同じルールで遊びます。ゲームを始めるときに地図を指定すると、すべてのルールがその地図を参照します。

```ts
import { startTenka, tenkaMapOf } from "@johnmorrisdotca/tenka";

const game = startTenka(10, ["Ann", "Ben"], 5, "auto", "europe")!;
game.map; // → "europe"
tenkaMapOf(game).territories.length; // → 49
tenkaMapOf(game).continents.length; // → 11
```

## The map / 地図

The full reference and examples are in the linked guide. See [The map](./docs/the-map.md).

詳しい資料と使用例は、[地図のガイド](./docs/the-map.md)をご覧ください。

## Dice and cards from Korokoro and Toranpu / Korokoro のダイスと Toranpu のカード

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/dressed-with-dice-and-cards-desk-light.webp" alt="The table dressed in Korokoro and Toranpu: an attack from Venezuela thrown as three red dice against one cream die, and beside the players a hand of one card, Siberia, with its outline, its name and a castle for land, next to the deck face down in a green back with the character 天 and the number left in it." width="720">
</picture>
<br><em>The table dressed in Korokoro's dice and Toranpu's cards.</em>
<br><em>Korokoro のダイスと Toranpu のカードで装飾したテーブルです。</em>

See [Dice and cards from Korokoro and Toranpu](docs/guides/table-reference.md#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード) for setup and options.

設定方法とオプションは、[Korokoro のダイスと Toranpu のカード](docs/guides/table-reference.md#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード)をご覧ください。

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

[ドキュメント](https://johnmorrisdotca.github.io/tenka/docs/)には、英語と日本語のガイド、サイト内検索、シグネチャ、引数、戻り値、検証済みの使用例があります。`pnpm docs:site` でソースから作成します。[API 索引](https://johnmorrisdotca.github.io/tenka/api.html)では、各エクスポートへのアンカーが引き続き使えます。

See [API entry points and common calls](docs/guides/table-reference.md#api--api-リファレンス).

[API のエントリーポイントと主な関数](docs/guides/table-reference.md#api--api-リファレンス)をご覧ください。

### The long tables / 詳しい一覧

The tables of every export for playing, the map's facts, cards and dice, keeping and export, the day's seed, taps and words, the table's options and handle, and the element's attributes and events are in [docs/API.md](docs/API.md), and every export of every entry point, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/tenka/api.html).

プレイ、地図の情報、カードとダイス、保存と書き出し、日替わりのシード、タップと表示文言、テーブルのオプションとハンドル、要素の属性とイベントの一覧は [docs/API.md](docs/API.md) にあります。[API リファレンス](https://johnmorrisdotca.github.io/tenka/api.html)には、各エントリーポイントのすべてのエクスポートが、シグネチャとドキュメントコメント付きで載っています。

## Theming / テーマ設定

See [Theming](docs/guides/table-reference.md#theming--テーマ設定) for CSS variables, light and dark values, and table cloths.

CSS 変数、ライト表示とダーク表示の値、テーブルのクロスについては[テーマ設定](docs/guides/table-reference.md#theming--テーマ設定)をご覧ください。

## Limits / 上限と下限

| Limit / 制限 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Players<br>プレイヤー数 | 2 to 6<br>2〜6人 | `TENKA_FEWEST_PLAYERS`, `TENKA_MOST_PLAYERS` |
| Rounds<br>ラウンド数 | 10, 20 or 60<br>10、20、または60 | `TENKA_LENGTHS` |
| A seed<br>シード | a whole number from 0 to 4,294,967,295<br>0〜4,294,967,295 の整数 | `TENKA_SEED_MOST` |
| A player's name<br>プレイヤー名 | 20 characters, spaces run together<br>20文字、連続する空白は一つにまとめます | `TENKA_NAME_MOST` |
| Territories<br>領土数 | 42 | `TENKA_TERRITORY_COUNT` |
| Cards<br>カード枚数 | 44 | `TENKA_DECK` |

`startTenka` returns `null` for anything outside them. World and Europe maps share the native turn rules; see [the maps](docs/guides/maps-and-dressing.md).

範囲外の値に対して `startTenka` は `null` を返します。世界とヨーロッパの地図では、同じ手番のルールを使います。[地図のガイド](docs/guides/maps-and-dressing.md)をご覧ください。

## Accessibility / アクセシビリティ

See [Accessibility](docs/guides/table-reference.md#accessibility--アクセシビリティ) for keyboard controls, screen reader announcements, target sizes and motion settings.

キーボード操作、スクリーンリーダーでの読み上げ、操作対象の大きさ、動きの設定については[アクセシビリティ](docs/guides/table-reference.md#accessibility--アクセシビリティ)をご覧ください。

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

## Roadmap / 今後の予定

- Other rule sets as options: secret missions, capitals, and a fixed card
  bonus.
  秘密の任務、首都、カード交換でもらえる部隊数の固定など、別のルールを選べるようにします。
- Maps of your own: the map as data, with a tool to draw one.
  独自の地図を使えるようにします。地図をデータとして扱い、描画用のツールを用意します。
- A stronger computer player that plans a whole turn.
  手番全体を見通して動く、より強いコンピューターの対戦相手を作ります。
- Armies moving in, animated on the table. (The dice already tumble, dressed
  in Korokoro's.)
  部隊が進む様子をテーブル上でアニメーション表示します。（Korokoro で装飾したダイスはすでに転がります。）
- A Vue wrapper, beside the React one and the tag.
  React 用のラッパーとタグに加えて、Vue 用のラッパーを用意します。

Left out on purpose: play between devices, which needs a server (the moves
are made to be sent, and Itsutsu sends them); a command
line; and any name, art or wording of a published game. Tenka runs from a
static page and costs nothing to host.

端末をまたいだ対戦にはサーバーが必要なため、あえて入れていません（手は送信できる形で、Itsutsu は実際に送信しています）。コマンドラインや、既存の市販ゲームの名前、絵、文言も入れていません。Tenka は静的ページで動き、ホスティング費用はかかりません。

Ideas and pull requests are welcome.

アイデアやプルリクエストを歓迎します。

## Architecture / 構成

The rules, the map and the computer player are plain functions over plain data
with no DOM: a game is a value, and every move returns the next one. Drawing
the map is its own entry (`/ui` for plain DOM, `/element` for a tag, `/react`
for React, `/shapes` for the outlines), so a page that only wants the rules loads none of it.
Drawing the table's dice and cards with Korokoro and Toranpu is `/dressing`, the one entry that imports another package.
Dressing the table's dice and cards in the family's own is `/dressing`, the one entry that reaches another package.

ルール、地図、コンピューターの対戦相手は、DOM を使わず、データを扱う純粋関数でできています。ゲームは一つの値で、一手ごとに次のゲームが返ります。地図の描画は別のエントリー（素の DOM 用の `/ui`、タグ用の `/element`、React 用の `/react`、輪郭用の `/shapes`）に分かれているので、ルールだけを使うページは描画部分を読み込みません。テーブルのダイスとカードを Korokoro と Toranpu で描くには、ほかのパッケージをインポートする唯一のエントリー `/dressing` を使います。関連パッケージでテーブルのダイスとカードを装飾する `/dressing` だけが、ほかのパッケージを参照します。

The [state and rules guide](docs/guides/state-and-random.md#source-layout) explains the source layout; [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) preserves the file-by-file tree.

[状態とルールのガイド](docs/guides/state-and-random.md#source-layout)でソースの構成を説明しています。[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) にはファイルごとの構成図があります。

## The name / 名前の由来

*Tenka* (天下) is Japanese for "all under heaven": the whole realm, the world.
It is written with the characters for heaven (天) and below (下), and said in
two beats, *ten-ka*. *Tenka-tori* (天下取り), "taking the realm", is what the
warlords of Japan's sixteenth century set out to do, and it is the aim of the
game.

*Tenka*（天下）は「天の下のすべて」、つまり世の中全体を表す日本語です。天と下の字で書き、*ten-ka* と二つに分けて発音します。*Tenka-tori*（天下取り）は、16世紀の日本の武将が目指した「天下を取ること」で、このゲームの目標でもあります。

## Where it comes from, and where it is used / 開発のきっかけと採用例

Tenka was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. Its
party games wanted one that a table of six could play round one phone, and
across several, and this is [the Tenka played there](https://itsutsu.com/games/tenka).

Tenka は、ボードゲーム、パズル、カードゲーム、ダイスゲームを自分のペースで遊べるサイト、[Itsutsu](https://itsutsu.com) のために作りました。*Itsutsu*（五つ）は、サイトの最初のゲームである五目並べにちなんだ名前です。そのパーティーゲームの一つとして、6人が1台のスマートフォンを囲んでも、複数台でも遊べるゲームが求められました。[Itsutsu で遊べる Tenka](https://itsutsu.com/games/tenka) が、そのゲームです。

### Used by / 採用例

- [Itsutsu](https://itsutsu.com), for its game of Tenka: its rules, its
  computer player and its map.
  [Itsutsu](https://itsutsu.com) は Tenka のルール、コンピューターの対戦相手、地図を使っています。

That is the whole list so far. Using Tenka in something? Open an
[*Add my project*](https://github.com/johnmorrisdotca/tenka/issues/new?template=add-my-project.md)
issue and we will add you.

今のところ採用例は以上です。Tenka を使っているプロジェクトがあれば、[*Add my project*](https://github.com/johnmorrisdotca/tenka/issues/new?template=add-my-project.md) から知らせてください。一覧に追加します。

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

画像はメンテナーの Mac で撮影し、見た目が変わったときだけ撮り直します。`docs/images` にあり、npm でインストールされるパッケージには含まれません。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development)).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。プッシュする前に `pnpm check` を実行します（[開発](#development--開発)を参照）。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make a game, a saved game or the map take far too long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。ゲームや保存データの処理、地図の描画に極端に時間がかかるようにできる場合や、マークアップが描画の範囲外に出る場合は、公開の issue ではなく[セキュリティポリシー](./SECURITY.md)に沿って報告してください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

The latest release, 2.5.0, adds French.

最新リリースの 2.5.0 では、フランス語を追加しました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The map is drawn from
[Natural Earth](https://www.naturalearthdata.com/), which is in the public
domain.

ライセンスは [MIT](./LICENSE) で、著作権者は上記のとおりです。地図はパブリックドメインの [Natural Earth](https://www.naturalearthdata.com/) のデータを基に描いています。

<p align="center"><a href="https://johnmorrisdotca.github.io/tenka/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tenka/main/docs/images/thumbnail.png" alt="Tenka: the world map mid-game, each territory in its owner's colour." width="1200"></picture></a></p>

<h1 align="center">Tenka <sub>天下</sub> — World conquest strategy game</h1>

<p align="center"><strong>A world conquest board game for two to six, on a map of the real world.</strong><br>
The rules as pure, seeded TypeScript, a computer player, a game that saves and replays, and a table to play on in React, Vue, Svelte, Angular or plain HTML.</p>
<p align="center"><strong>実際の世界地図を使った、2〜6人で遊べる世界征服ボードゲームです。</strong><br>
TypeScript の純粋関数で書いた、シードから再現できるルール、コンピューターの対戦相手、保存して再現できるゲーム、そして React、Vue、Svelte、Angular、素の HTML で遊べるテーブル（ゲーム画面）があります。</p>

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
  **このゲームの特長。** ゲーム全体が一つのデータです。シャッフルも配り方もダイスの目も、ゲームのシードから決まります。シードと手の記録（数キロバイト）だけで、どの端末でも同じゲームを再現でき、読み込み直してもダイスは振り直せません。地図はパブリックドメインのデータを使った実際の世界地図です。テーブルには大陸ごとの表示、海上ルート、コンピューターの対戦相手、ゲームの記録があります。
- **What it costs a project.** Nothing: no dependencies, and one import. The
  dice and cards on the table can be drawn by two sibling packages, Korokoro
  and Toranpu, if you install them ([below](#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード));
  nothing else in Tenka ever asks for them.
  **導入の負担はありません。** 依存パッケージはなく、インポート一つで使えます。別途インストールすれば、テーブルのダイスとカードの描画に関連パッケージの Korokoro と Toranpu を使えます（[下記](#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード)）。Tenka のほかの機能では、どちらも必要ありません。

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
  **実際の世界地図で遊べます。** Natural Earth のデータを基に、6大陸に42の領土を描いています。従来の盤面と同じ83組の領土が陸路や海路でつながり、大陸のボーナスも同じです。アラスカとカムチャツカを結ぶ海路は地図の左右の端に向けて描いています。
- **A table to play on.** The whole world or one continent at a tap, sea
  routes dashed, the dice of the last throw, the players and their cards, and
  the record of the game. Against the computer, or passed round one device.
  **テーブルで遊べます。** タップで世界全体と大陸ごとの表示を切り替えられます。点線の海上ルート、直前のダイスの目、プレイヤーとカード、ゲームの記録を表示します。コンピューターと対戦することも、端末を回して交代で遊ぶこともできます。
- **Dice and cards from the family.** Korokoro's dice tumble onto the faces the
  game threw, and Toranpu draws each card with its territory's own outline,
  name and army, and the deck face down in Tenka's own back: see
  [below](#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード).
  **関連パッケージのダイスとカードを使えます。** Korokoro のダイスは転がって、ゲームで決まった目で止まります。Toranpu はカードに領土の輪郭と名前、部隊を描き、山札を Tenka 独自の裏面で伏せて表示します。[下記](#dice-and-cards-from-korokoro-and-toranpu--korokoro-のダイスと-toranpu-のカード)をご覧ください。
- **A tag.** `<tenka-table>` is the whole table in one element, with no
  framework.
  **タグ一つで使えます。** `<tenka-table>` 一つでテーブル全体を使えます。フレームワークは必要ありません。
- **One game a day.** `tenkaDailySeed(new Date())` is the same seed for
  everybody, worldwide.
  **日替わりで遊べます。** `tenkaDailySeed(new Date())` は世界中で同じシードを返します。
- **Played from a keyboard.** Arrow keys between territories, Enter or Space to
  tap; see [Accessibility](#accessibility--アクセシビリティ).
  **キーボードで遊べます。** 矢印キーで領土を選び、Enter キーかスペースキーでタップします。[アクセシビリティ](#accessibility--アクセシビリティ)をご覧ください。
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

### Install under another name / 別名でインストール

```sh
npm install strategy-game@npm:@johnmorrisdotca/tenka
```

```ts no-check
import { startTenka } from "strategy-game";
console.log(startTenka(10,["Seat 1","Seat 2"],42)?.phase);
```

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

### 1. The API alone / 1. API だけを使う

See [The API alone](docs/guides/table-reference.md#1-the-api-alone) for a rules-only example.

ルールだけを使う例は、[API だけを使う](docs/guides/ja/table-reference.md#1-api-だけを使う)をご覧ください。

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
the same way. Every attribute is listed under [The element](docs/API.md#the-element); the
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
your own: see [The React components](docs/guides/table-reference.md#the-react-components).

`TenkaTable` はテーブルのオプションと `<div>` の属性を props として受け取ります。初回レンダリング後にブラウザーでテーブルを配置するので、サーバー側では空の要素が描画され、プロバイダーは必要ありません。Next.js ではクライアントコンポーネント（`"use client"`）から使います。自作のテーブルで地図だけを使う場合は、[React コンポーネント](docs/guides/ja/table-reference.md#react-コンポーネント)の `TenkaMap` をご覧ください。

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

See [Dice and cards from Korokoro and Toranpu](docs/guides/table-reference.md#dice-and-cards-from-korokoro-and-toranpu) for setup and options.

設定方法とオプションは、[Korokoro のダイスと Toranpu のカード](docs/guides/ja/table-reference.md#korokoro-のダイスと-toranpu-のカード)をご覧ください。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Install Tenka, start a seeded game and play the first move.<br>Tenka をインストールし、シードを指定してゲームを始め、最初の手を進めます。 |
| [Rules, maps and moves / ルール・地図・手](docs/guides/rules-and-maps.md) | Turn rules, maps, game state and map taps.<br>手番のルール、地図、ゲームの状態、地図のタップを説明します。 |
| [Game files and export / ゲームの保存と書き出し](docs/guides/game-files.md) | Save and replay a game, and read the JSON, text and CSV formats.<br>ゲームの保存と再現、JSON・テキスト・CSVの形式について説明します。 |
| [Project integration and appearance / プロジェクトへの組み込みと見た目](docs/guides/table-reference.md) | Framework and API examples, optional dice and cards, and themes.<br>フレームワークと API の使用例、オプションのダイスとカード、テーマを説明します。 |
| [Project notes / プロジェクト情報](docs/guides/project-notes.md) | Project roadmap and source architecture.<br>今後の予定とソースの構成を説明します。 |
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

See [API entry points and common calls](docs/guides/table-reference.md#api).

[API のエントリーポイントと主な関数](docs/guides/ja/table-reference.md#api-リファレンス)をご覧ください。

## Theming / テーマ設定

See [Theming](docs/guides/table-reference.md#theming) for CSS variables, light and dark values, and table cloths.

CSS 変数、ライト表示とダーク表示の値、テーブルのクロスについては[テーマ設定](docs/guides/ja/table-reference.md#テーマ設定)をご覧ください。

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

See [Accessibility](docs/guides/table-reference.md#accessibility) for keyboard controls, screen reader announcements, target sizes and motion settings.

キーボード操作、スクリーンリーダーでの読み上げ、操作対象の大きさ、動きの設定については[アクセシビリティ](docs/guides/ja/table-reference.md#アクセシビリティ)をご覧ください。

## Browser support / 対応ブラウザー

See [Browser support](docs/guides/table-reference.md#browser-support) for browser and runtime requirements.

ブラウザーと実行環境の要件は、[対応ブラウザー](docs/guides/ja/table-reference.md#対応ブラウザー)をご覧ください。

## Languages / 対応言語

Tenka supports English, Japanese and French. See [Languages](docs/guides/table-reference.md#languages) for language settings and custom strings.

Tenka は英語、日本語、フランス語に対応しています。言語の設定と独自の文字列については[対応言語](docs/guides/ja/table-reference.md#対応言語)をご覧ください。

## Roadmap / 今後の予定

See the [roadmap](docs/guides/project-notes.md#roadmap) for planned rules, maps and table features.

予定しているルール、地図、テーブルの機能については[今後の予定](docs/guides/ja/project-notes.md#今後の予定)をご覧ください。

## Architecture / 構成

See [Architecture](docs/guides/project-notes.md#architecture) for the rules, map and rendering entry points.

ルール、地図、描画のエントリーポイントについては[構成](docs/guides/ja/project-notes.md#構成)をご覧ください。

<a name="the-name"></a>

## The name / 名前の由来

*Tenka* (天下) is Japanese for "all under heaven": the whole realm, the world.
It is written with the characters for heaven (天) and below (下), and read
てんか, *ten-ka*. *Tenka-tori* (天下取り), "taking the realm", is what the
warlords of Japan's sixteenth century set out to do, and it is the aim of the
game.

*Tenka*（天下）は「天の下のすべて」、つまり世の中全体を表す日本語です。天と下の字で書き、「てんか」（*ten-ka*）と読みます。*Tenka-tori*（天下取り）は、16世紀の日本の武将が目指した「天下を取ること」で、このゲームの目標でもあります。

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
  [Itsutsu](https://itsutsu.com) の Tenka は、このルール、コンピューターの対戦相手、地図を使っています。

That is the whole list so far. Using Tenka in something? Open an
[*Add my project*](https://github.com/johnmorrisdotca/tenka/issues/new?template=add-my-project.md)
issue and we will add you.

今のところ採用例は以上です。Tenka を使っているプロジェクトがあれば、[*Add my project*](https://github.com/johnmorrisdotca/tenka/issues/new?template=add-my-project.md) から知らせてください。一覧に追加します。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Tenka is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Tenka は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Tenka.** All the demos share one header and footer and link to each other.

**このパッケージは Tenka です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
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

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development--開発)).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。プッシュする前に `pnpm check` を実行します（[開発](#development--開発)を参照）。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make a game, a saved game or the map take far too long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。ゲーム、保存データ、地図の処理を極端に遅くする方法や、マークアップが描画の外に出る方法を見つけた場合は、公開の issue ではなく[セキュリティポリシー](./SECURITY.md)に沿って報告してください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

The latest release, 2.5.1, stops buttons, tabs and other controls being selected as text when they are pressed or dragged, and refuses saved games with unknown map names.

最新リリースの 2.5.1 では、存在しない地図名の保存データは読み込まないようにし、ボタンやタブなどを押したりドラッグしたりしても、文字が選択されないようにしました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The map is drawn from
[Natural Earth](https://www.naturalearthdata.com/), which is in the public
domain.

ライセンスは [MIT](./LICENSE) です（© John Morris）。地図はパブリックドメインの [Natural Earth](https://www.naturalearthdata.com/) のデータを基に描いています。

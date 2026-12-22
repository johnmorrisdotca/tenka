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

席1のプレイヤーが最初の手番を引き当てました。渡したゲームは変わりません。`next` は新しいゲームで、`game` ではノースウェスト準州に3部隊が残っています。ルール上できない手には `null` が返ります。このプレイヤーはアラスカを持っていないので、そこから攻撃できません。

### What a developer gets / 開発者向けの特長

- **Typed results.** TypeScript types for everything, with a doc comment on
  every export, which a test holds.
  **型付きの戻り値。** すべてに TypeScript の型があり、すべてのエクスポートにドキュメントコメントが付くことをテストで確認しています。
- **A game you can keep.** `tenkaToJSON` and `tenkaFromJSON`, plain text and
  CSV; what is read back is played through the rules again, never trusted.
  **ゲームを保存できます。** `tenkaToJSON` と `tenkaFromJSON` に加えて、プレーンテキストと CSV にも対応しています。読み込んだ内容をそのまま信用せず、ルールに従ってゲームを再現します。
- **No dependencies**, ES modules, a `default` export condition so that
  `require()` loads it too (Node 22 and later), and a `sideEffects` list that
  names only the file that defines the tag, so a bundler drops what you do not
  import.
  **依存パッケージはありません。** ES モジュールで、`default` のエクスポート条件があるため Node 22 以降では `require()` でも読み込めます。`sideEffects` はタグを定義するファイルだけを指定しているので、バンドラーはインポートしないコードを除外します。
- **Optional peers, for one entry only.** `@johnmorrisdotca/korokoro` and
  `@johnmorrisdotca/toranpu` are optional peer dependencies of
  `@johnmorrisdotca/tenka/dressing` and of nothing else. The rules, the map,
  saving, the computer player and the plain table never import them.
  **一つのエントリーポイントだけに必要なオプションのピア依存関係。** `@johnmorrisdotca/korokoro` と `@johnmorrisdotca/toranpu` は `@johnmorrisdotca/tenka/dressing` だけのオプションのピア依存関係です。ルール、地図、保存、コンピューターの対戦相手、装飾なしのテーブルは、どちらもインポートしません。
- **Sizes.** The rules, the computer player and keeping a game are about 17 kB
  minified (6 kB gzipped) once a bundler has shaken the rest out; the whole
  main entry, with both languages and the exports, is 37 kB (12 kB). The
  table is 120 kB (39 kB), of which the map's outlines are 69 kB (21 kB). The
  outlines are their own entry, `/shapes`, so code that only plays the rules
  never carries them. Dressing the table in Korokoro's dice and Toranpu's cards
  adds about 190 kB (70 kB gzipped), nearly all of it Korokoro, to a page that
  asks for it; Tenka's own part of that is under 10 kB.
  **サイズ。** バンドラーで不要な部分を除くと、ルール、コンピューターの対戦相手、ゲームの保存は圧縮前の最小化で約17 kB（gzip で6 kB）です。両言語とエクスポートを含むメインエントリー全体は37 kB（12 kB）です。テーブルは120 kB（39 kB）で、うち地図の輪郭が69 kB（21 kB）です。輪郭は独立した `/shapes` エントリーなので、ルールだけを使うコードには含まれません。Korokoro のダイスと Toranpu のカードで装飾すると、使うページに約190 kB（gzip で70 kB）が加わります。そのほとんどは Korokoro で、Tenka 自体は10 kB 未満です。
- **Where it runs.** Current Chrome, Edge, Firefox and Safari, on a desk or a
  phone. The rules have no DOM in them and run in Node 22 and later, Deno,
  Bun and web workers.
  **動作環境。** デスクトップとスマートフォンの現行の Chrome、Edge、Firefox、Safari で動きます。ルールは DOM を使わず、Node 22 以降、Deno、Bun、Web Worker で動きます。

The cookbook, with the output of each example, is under [Examples](../../README.md#examples--使用例).

結果付きのコードは [README の使用例](../../README.md#examples--使用例)をご覧ください。

## More examples / 追加の使用例

### Mount the table with options / オプションを指定してテーブルを配置する

`mountTenka` plays a whole game against the computer in one element, keeps it in the page, and lets a host name the players and the length:

`mountTenka` はコンピューターと最後まで対戦できるゲームを一つの要素に配置し、状態をページ内で保持します。配置する側でプレイヤーの名前とゲームの長さを指定できます。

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

If Korokoro and Toranpu are installed, the table can draw its dice and cards with theirs (see [Dice and cards from Korokoro and Toranpu](#tenkadressing)); the game plays the same either way:

Korokoro と Toranpu をインストールすると、それぞれでダイスとカードを描けます（[Korokoro のダイスと Toranpu のカード](#tenkadressing)を参照）。ゲームの進み方はどちらでも同じです。

```ts no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";
import { tenkaDressing } from "@johnmorrisdotca/tenka/dressing";

mountTenka(document.getElementById("table")!, { dressing: tenkaDressing({ sound: true }) });
```

### A look of your own / 見た目を変える

Every colour of the table is a CSS variable (the table is under [Theming](#tk-root)):

テーブルの色はすべて CSS 変数です（一覧は[テーマ設定](#tk-root)を参照）。

```css
tenka-table .tk-root { --tk-sea: #a9c7d3; --tk-ink: #14201c; }
```

## API / API リファレンス

Every function, type and constant has a doc comment, so an editor shows this
as you type. The entries:

すべての関数、型、定数にドキュメントコメントがあり、エディターで入力中に確認できます。エントリーポイントは次のとおりです。

| Entry / エントリーポイント | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/tenka` | The rules, the map's facts, the computer player, keeping and export, taps, and the words<br>ルール、地図の情報、コンピューターの対戦相手、保存と書き出し、タップ、表示文言 |
| `@johnmorrisdotca/tenka/shapes` | `TENKA_SHAPES`, the outline of every territory<br>すべての領土の輪郭を収めた `TENKA_SHAPES` |
| `@johnmorrisdotca/tenka/ui` | `mountTenka`, the whole table in plain DOM, and the map as SVG<br>素の DOM に配置するテーブルの `mountTenka` と、SVG の地図 |
| `@johnmorrisdotca/tenka/element` | `TenkaTable`, the `<tenka-table>` element's class, to extend or to define under another name<br>`<tenka-table>` 要素のクラス `TenkaTable`。継承や別名での定義に使えます |
| `@johnmorrisdotca/tenka/element/define` | Defines `<tenka-table>` on import and re-exports the element helpers<br>インポート時に `<tenka-table>` を定義し、要素用の補助機能を再エクスポートします |
| `@johnmorrisdotca/tenka/react` | `TenkaMap` and `TenkaTable` |

### The calls to learn first / 最初に覚える関数

| Call / 呼び出し | What it does / 機能 |
| --- | --- |
| `startTenka(rounds, players, seed, placing?, map?)` | A new game, all of it drawn from the seed<br>シードですべてが決まる、新しいゲームを作ります |
| `playTenka(game, move)` | The game after a move, or `null` when the rules refuse it<br>一手進めたゲームを返します。ルール上できない手には `null` を返します |
| `tenkaMoves(game)` | Every move the player to move may make now<br>手番のプレイヤーが今できる手をすべて返します |
| `sensibleTenkaMove(game, random)` | The computer player's move<br>コンピューターの手を返します |
| `tenkaOver(game)` | Whether the game is over<br>ゲームが終了したかを返します |
| `tenkaToJSON(game)`, `tenkaFromJSON(text)`, `encodeTenka`, `decodeTenka` | A game kept, and read back by replaying it<br>ゲームを保存し、手を再現して読み込みます |
| `tapTerritory(game, choice, territory)`, `marksFor(game, choice)` | What a press on the map means, and what to light up<br>地図をタップしたときの意味と、強調表示する領土を返します |
| `mountTenka(element, options?)` and `<tenka-table>`<br>`mountTenka(element, options?)` と `<tenka-table>` | The table, in one call or one tag<br>関数一つかタグ一つでテーブルを配置します |

### The long tables / 詳しい一覧

The tables of every export for playing, the map's facts, cards and dice, keeping and export, the day's seed, taps and words, the table's options and handle, and the element's attributes and events are in [docs/API.md](../API.md), and every export of every entry point, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/tenka/api.html).

プレイ、地図の情報、カードとダイス、保存と書き出し、日替わりのシード、タップと表示文言、テーブルのオプションとハンドル、要素の属性とイベントの一覧は [docs/API.md](../API.md) にあります。[API リファレンス](https://johnmorrisdotca.github.io/tenka/api.html)には、各エントリーポイントのすべてのエクスポートが、シグネチャとドキュメントコメント付きで載っています。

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

| `TenkaMap` prop / `TenkaMap` の prop | What it does / 機能 |
| --- | --- |
| `game` | The game to draw: `owners` and `armies` are read<br>描画するゲーム。`owners` と `armies` を読み取ります |
| `marks` | What to light up: from `marksFor(game, choice)`<br>強調表示の対象。`marksFor(game, choice)` で取得します |
| `colours` | A colour for each seat<br>席ごとの色 |
| `onTerritory` | Called with a territory's number when it or its counter is pressed, or when Enter or Space is pressed on a territory reached by Tab. Without it the map is a picture<br>領土やその部隊数の表示を押したとき、または Tab キーで領土に移動して Enter キーかスペースキーを押したときに、領土の番号を渡して呼び出されます。指定しなければ地図は画像として表示されます |
| `label` | The map's accessible name<br>支援技術に伝える地図の名前 |
| anything else<br>その他 | Passed to the `<svg>`<br>`<svg>` に渡されます |

`TenkaTable` takes every option of `mountTenka` as a prop, and anything else
for its `<div>`. Options are read when it mounts; give it a new `key` to start
over with different ones.

`TenkaTable` は `mountTenka` のすべてのオプションを props として受け取り、ほかの指定は `<div>` に渡します。オプションは配置時に読み取ります。別のオプションでやり直すには、新しい `key` を渡します。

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

追加のインストールなしでも、テーブルはダイスとカードを簡素な見た目で描きます。[Korokoro](https://github.com/johnmorrisdotca/korokoro) と [Toranpu](https://github.com/johnmorrisdotca/toranpu) をインストールすると、Korokoro のダイスは転がってゲームで決まった目で止まり、指定すれば本物のダイスの音を鳴らします。Toranpu のカードには、地図から取った領土の輪郭と名前、部隊のマーク（陸は城、海は船、空は飛行機）が入ります。手札の横には、天の字を入れた Tenka 独自の緑の裏面で、山札を伏せて表示します。2枚のワイルドカードには三つのマークがすべて入ります。

### `tenkaDressing`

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

| Option of `tenkaDressing` / `tenkaDressing` のオプション | What it does / 機能 |
| --- | --- |
| `sound` | `true` for the sound of dice with each throw. Off unless asked<br>`true` にすると振るたびにダイスの音が鳴ります。指定しない場合はオフです |
| `tumbleMs` | How long the dice tumble, in milliseconds: `600` unless said. `0` lands them at once. A device that asks for reduced motion lands them at once whatever this says<br>ダイスが転がる時間をミリ秒で指定します。既定値は `600` で、`0` ならすぐに止まります。端末で動きを減らす設定にしている場合は、この値にかかわらずすぐに止まります |
| `back` | The deck's back, Toranpu's `CardBackOptions` laid over Tenka's own (`TENKA_BACK`): a `colour`, an `ink`, a `mark`, your own `art`, `image` or `logo`<br>山札の裏面です。Tenka の `TENKA_BACK` に Toranpu の `CardBackOptions` を重ねます。`colour`、`ink`、`mark`、独自の `art`、`image`、`logo` を指定できます |

**It only draws.** The dice are thrown by the game's own seeded random, as
they always were, and Korokoro is handed the face that came up
(`tenkaThrownDie(face)` is the source it throws from, so a die tumbles and
lands on exactly that face); the cards are the game's hands and deck. A game
plays and replays move for move, to the same dice, whether it is dressed or
not. A die tumbles only when a move has just thrown it, never when the table
is drawn again for any other reason. Every die, card and the deck is a
picture with a name a screen reader reads ("Attacker's die: 4", "Land:
Brazil", "Deck: 41"), and none can be selected.

**装飾は描画だけを行います。** ダイスの目はこれまでどおり、ゲームのシード付き乱数で決まります。Korokoro はその目を受け取り（振るときの値は `tenkaThrownDie(face)` から取得します）、ダイスが転がって必ずその目で止まります。カードにはゲーム内の手札と山札を使います。装飾の有無にかかわらず、一手ごとの進行と再現は同じで、ダイスの目も同じです。ダイスが転がるのは、その手で実際に振ったときだけです。ほかの理由でテーブルを描き直すときには転がりません。ダイス、カード、山札はどれも画像です。スクリーンリーダーが読む名前（「攻撃側のダイス：4」「陸：ブラジル」「山札：41枚」など）があり、選択はできません。

**What is needed, and what is not.** `@johnmorrisdotca/korokoro` (1.15 or
later) and `@johnmorrisdotca/toranpu` (2.14 or later) are *optional* peer
dependencies, imported by `@johnmorrisdotca/tenka/dressing` and by nothing
else: a project that never imports that entry never loads them, and Tenka
still has no dependencies. A page with no bundler needs an import map to find
them, as the demo's has.

**必要なパッケージ。** `@johnmorrisdotca/korokoro`（1.15以降）と `@johnmorrisdotca/toranpu`（2.14以降）は、`@johnmorrisdotca/tenka/dressing` だけがインポートするオプションのピア依存関係です。そのエントリーをインポートしないプロジェクトは読み込まないので、Tenka に必須の依存パッケージはありません。バンドラーを使わないページでは、デモと同じようにインポートマップで場所を指定します。

Your own look is a function: a `TenkaDressing` is `{ die?, card?, back? }`, each given what the game decided and returning an element to show, and anything left out is drawn plainly. The cards are also a plain Toranpu design, `tenkaCardDesign()`, for Toranpu's own elements. [docs/dressing.md](../dressing.md) has the shape, an example and every export of `/dressing`.

見た目は関数で変えられます。`TenkaDressing` は `{ die?, card?, back? }` で、各関数はゲームで決まった値を受け取り、表示する要素を返します。省いたものは簡素な見た目で描画します。カードのデザイン `tenkaCardDesign()` は Toranpu の要素にもそのまま使えます。[docs/dressing.md](../dressing.md) には型の構成、使用例、`/dressing` の全エクスポートがあります。

## Theming / テーマ設定

Every colour is a CSS variable on `.tk-root`. Set them in your stylesheet on
`.tk-root` with a selector more specific than the table's own, such as
`#table .tk-root`, or pass them as `theme`, which sets them
on the table itself and so wins in light and dark alike. The seats' colours
are the `colours` option.

色はすべて `.tk-root` の CSS 変数です。スタイルシートで `#table .tk-root` など、テーブル側より詳細度の高いセレクターを使って `.tk-root` に設定します。または `theme` で渡すと、テーブル本体に設定され、ライト表示でもダーク表示でも優先されます。席ごとの色は `colours` で指定します。

### `.tk-root`

| Variable / 変数 | What it colours / 色を変える場所 | Light / ライト | Dark / ダーク |
| --- | --- | --- | --- |
| `--tk-sea` | The sea, and the board behind the map<br>海と地図の後ろの盤面 | `#b9d3dc` | `#22343b` |
| `--tk-ink` | Text<br>文字 | `#1f2320` | `#ece8dc` |
| `--tk-panel` | Buttons, the players' rows, cards and the record<br>ボタン、プレイヤーの行、カード、ゲームの記録 | `#f7f3ea` | `#1d201e` |
| `--tk-line` | Territory outlines and button edges<br>領土の輪郭とボタンの縁 | `rgba(20,20,20,.55)` | the same<br>ライトと同じ |
| `--tk-border` | The borders between continents<br>大陸の境界線 | `rgba(10,10,10,.8)` | the same<br>ライトと同じ |
| `--tk-link` | The dashed sea routes<br>点線で描く海上ルート | `#1d3440` | `#e8eef0` |
| `--tk-accent`, `--tk-accent-ink` | The main button, the view chosen, the player to move<br>主なボタン、選んだ表示、手番のプレイヤー | `#2f5d4a`, `#fff` | `#6fb08f`, `#10150f` |
| `--tk-ring`, `--tk-ring-target` | The ring round the territory chosen and those it can reach; round the target<br>選んだ領土と移動先の候補を囲む輪、対象の領土を囲む輪 | `#111`, `#fff` | the same<br>ライトと同じ |
| `--tk-counter-edge`, `--tk-counter-ink` | The edge of an army counter, and its number<br>部隊数を示す丸の縁と数字 | `#111`, `#fff` | the same<br>ライトと同じ |
| `--tk-attack`, `--tk-attack-ink` | The attacker's dice<br>攻撃側のダイス | `#c8463d`, `#fff` | the same<br>ライトと同じ |
| `--tk-defend`, `--tk-defend-ink` | The defender's dice<br>防御側のダイス | `#f4efe4`, `#1f2320` | the same<br>ライトと同じ |
| `--tk-die-size` | The size of a die drawn by Korokoro<br>Korokoro が描くダイスの大きさ | `34px` | the same<br>ライトと同じ |
| `--tk-card-width` | The width of a card drawn by Toranpu, and of the deck<br>Toranpu が描くカードと山札の幅 | `64px` | the same<br>ライトと同じ |
| `--tk-radius` | The map's corners<br>地図の角の丸み | `10px` | the same<br>ライトと同じ |
| `--tk-font` | The table's typeface<br>テーブルの書体 | `system-ui, …` | the same<br>ライトと同じ |

`<tenka-table cloth="blue">`, or `cloth: "blue"` when you mount, lays the table in one of the family's five cloths, `green`, `blue`, `red`, `black` or `wood`, the same set as the boards on itsutsu.com; `set({ cloth })` changes it in place, keeping the game, and `theme` is laid over it. With no cloth, the table keeps its own sea. `TENKA_CLOTHS` lists the colours, and `clothVars` gives them as variables.

`<tenka-table cloth="blue">`、または配置時に渡す `cloth: "blue"` で、itsutsu.com の盤面と同じ5種類のクロス（`green`、`blue`、`red`、`black`、`wood`）を選べます。`set({ cloth })` でゲームを保ったまま切り替えられ、`theme` はその設定に重ねて適用されます。クロスを指定しない場合は、テーブル本来の海の色を使います。`TENKA_CLOTHS` は色の一覧で、`clothVars` は色を変数として返します。

A night-sea table with six colours of its own:

夜の海をイメージした、6色を指定するテーブルの例です。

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

地図を自分で描画する場合も、同じクラスでスタイルを指定できます。`.tk-map`、`.tk-sea`、`.tk-land`、`.tk-borders`、`.tk-sea-link`、`.tk-ring`、`.tk-ring-chosen`、`.tk-ring-reach`、`.tk-ring-target`、`.tk-counter` が使えます。

## Accessibility / アクセシビリティ

- **A keyboard plays it.** On the table, each territory is a button, named for
  a screen reader with its holder and its armies ("Brazil, Ann, armies 4").
  Tab lands on one of them, the arrow keys move to the nearest territory in
  that direction among those on the screen, and Enter or Space taps it, as a
  finger would. The keyboard stays where it was after each move, and the map's
  description says so. The choice buttons, the slider and the record are
  ordinary controls.
  **キーボードで遊べます。** テーブル上の領土は一つずつボタンになっており、スクリーンリーダーは持ち主と部隊数を含む名前を読み上げます。Tab キーで領土の一つに移動し、矢印キーで画面上のその方向にある最も近い領土に移動します。Enter キーかスペースキーを押すと、指でタップしたときと同じように操作できます。手を進めてもキーボードのフォーカスはその場に残り、地図の説明にもその操作が記載されています。選択ボタン、スライダー、ゲームの記録は通常の操作部品です。
- **What is happening is said.** The line above the map, which says whose turn
  it is and what to do, is a polite live region, so each turn is read out
  without moving focus.
  **ゲームの進行が読み上げられます。** 地図の上にある、誰の手番かと次に何をするかを伝える行は polite のライブリージョンです。フォーカスを移動せずに、手番ごとの案内が読み上げられます。
- **Targets are big enough.** Every button, slider and summary is at least 44
  pixels each way, which a test holds at a phone's width.
  **操作しやすい大きさです。** ボタン、スライダー、概要欄はすべて縦横44ピクセル以上です。スマートフォンの画面幅でテストしています。
- **Colour is not the only mark.** The armies on a territory are numbers, and
  a player's marble sits beside their name.
  **色だけで区別する必要はありません。** 領土の部隊数は数字で示し、プレイヤー名の横には丸い駒を表示します。
- **Motion.** The plain table has no animation. Dressed in Korokoro's dice
  ([above](#tenkadressing)), the dice tumble for
  about half a second when a throw is made, and a device that asks for reduced
  motion gets none of it: they land at once. The computer's pause between
  moves is `computerDelayMs`, and 0 plays without it.
  **動き。** 装飾なしのテーブルではアニメーションはありません。[Korokoro のダイス](#tenkadressing)を使うと、振るたびに約0.5秒転がります。動きを減らす設定の端末では、転がらずにすぐ止まります。コンピューターの手と手の間の待ち時間は `computerDelayMs` で指定し、0なら待たずに進みます。
- **Not yet.** The arrow keys go by where territories lie on the screen, not
  by the neighbours the rules count, so a sea route is not followed by a key.
  The focus ring is drawn in `--tk-accent`; a page that re-colours it should
  check its contrast.
  **対応していない操作。** 矢印キーは領土の画面上の位置を基準にするため、ルール上の隣接関係に沿って海上ルートをたどることはできません。フォーカスの輪には `--tk-accent` を使います。色を変えるページではコントラストを確認してください。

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

---
title: プロジェクトへの組み込みと見た目
section: explanation
order: 13
description: フレームワークと API の使用例、ダイスとカード、テーブルのテーマを説明します。
---

## プロジェクトで使う

### 1. API だけを使う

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

最初の手番は、席1の Ben に決まりました。渡したゲームは変わりません。`next` は新しいゲームで、`game` ではノースウェスト準州に3部隊が残っています。ルール上できない手には `null` が返ります。Ben はアラスカを持っていないので、そこから攻撃できません。

### 開発者向けの特長

- **型が付いています。** すべてに TypeScript の型があり、すべてのエクスポートにドキュメントコメントが付くことをテストで確認しています。
- **ゲームを保存できます。** `tenkaToJSON` と `tenkaFromJSON` に加えて、プレーンテキストと CSV にも対応しています。読み込んだ内容をそのまま信用せず、ルールに従ってゲームを再現します。
- **依存パッケージはありません。** ES モジュールで、`default` のエクスポート条件があるため Node 22 以降では `require()` でも読み込めます。`sideEffects` はタグを定義するファイルだけを指定しているので、バンドラーはインポートしないコードを除外します。
- **一つのエントリーポイントだけに必要なオプションのピア依存関係。** `@johnmorrisdotca/korokoro` と `@johnmorrisdotca/toranpu` は `@johnmorrisdotca/tenka/dressing` だけのオプションのピア依存関係です。ルール、地図、保存、コンピューターの対戦相手、装飾なしのテーブルは、どちらもインポートしません。
- **サイズ。** バンドラーで不要な部分を除くと、ルール、コンピューターの対戦相手、ゲームの保存は、最小化して約17 kB（gzip 圧縮で6 kB）です。両言語とエクスポートを含むメインエントリー全体は37 kB（12 kB）です。テーブルは120 kB（39 kB）で、うち地図の輪郭が69 kB（21 kB）です。輪郭は独立した `/shapes` エントリーなので、ルールだけを使うコードには含まれません。Korokoro のダイスと Toranpu のカードで装飾すると、使うページに約190 kB（gzip で70 kB）が加わります。そのほとんどは Korokoro で、Tenka 自体は10 kB 未満です。
- **動作環境。** デスクトップとスマートフォンの現行の Chrome、Edge、Firefox、Safari で動きます。ルールは DOM を使わず、Node 22 以降、Deno、Bun、Web Worker で動きます。

各コードと出力は、[README の使用例](../../../README.md#examples--使用例)にまとめています。

## 追加の使用例

### オプションを指定してテーブルを配置する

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

### 関連パッケージのダイスとカード

Korokoro と Toranpu をインストールすると、それぞれでダイスとカードを描けます（[Korokoro のダイスと Toranpu のカード](#tenkadressing)を参照）。ゲームの進み方はどちらでも同じです。

```ts no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";
import { tenkaDressing } from "@johnmorrisdotca/tenka/dressing";

mountTenka(document.getElementById("table")!, { dressing: tenkaDressing({ sound: true }) });
```

### 見た目を変える

テーブルの色はすべて CSS 変数です（一覧は[テーマ設定](#tk-root)を参照）。

```css
tenka-table .tk-root { --tk-sea: #a9c7d3; --tk-ink: #14201c; }
```

## API リファレンス

すべての関数、型、定数にドキュメントコメントがあり、エディターで入力中に確認できます。エントリーポイントは次のとおりです。

| エントリーポイント | 内容 |
| --- | --- |
| `@johnmorrisdotca/tenka` | ルール、地図の情報、コンピューターの対戦相手、保存と書き出し、タップ、表示文言 |
| `@johnmorrisdotca/tenka/shapes` | すべての領土の輪郭を収めた `TENKA_SHAPES` |
| `@johnmorrisdotca/tenka/ui` | 素の DOM に配置するテーブルの `mountTenka` と、SVG の地図 |
| `@johnmorrisdotca/tenka/element` | `<tenka-table>` 要素のクラス `TenkaTable`。継承や別名での定義に使えます |
| `@johnmorrisdotca/tenka/element/define` | インポート時に `<tenka-table>` を定義し、要素用の補助機能を再エクスポートします |
| `@johnmorrisdotca/tenka/react` | `TenkaMap` と `TenkaTable` |

### 最初に覚える関数

| 呼び出し | 機能 |
| --- | --- |
| `startTenka(rounds, players, seed, placing?, map?)` | シードですべてが決まる、新しいゲームを作ります |
| `playTenka(game, move)` | 一手進めたゲームを返します。ルール上できない手には `null` を返します |
| `tenkaMoves(game)` | 手番のプレイヤーが今できる手をすべて返します |
| `sensibleTenkaMove(game, random)` | コンピューターの手を返します |
| `tenkaOver(game)` | ゲームが終了したかを返します |
| `tenkaToJSON(game)`, `tenkaFromJSON(text)`, `encodeTenka`, `decodeTenka` | ゲームを保存し、手を再現して読み込みます |
| `tapTerritory(game, choice, territory)`, `marksFor(game, choice)` | 地図をタップしたときの意味と、強調表示する領土を返します |
| `mountTenka(element, options?)` と `<tenka-table>` | 関数一つかタグ一つでテーブルを配置します |

### 詳しい一覧

プレイ、地図の情報、カードとダイス、保存と書き出し、日替わりのシード、タップと表示文言、テーブルのオプションとハンドル、要素の属性とイベントの一覧は [docs/API.md](../../API.md) にあります。[API リファレンス](https://johnmorrisdotca.github.io/tenka/api.html)には、各エントリーポイントのすべてのエクスポートが、シグネチャとドキュメントコメント付きで載っています。

### React コンポーネント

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

| `TenkaMap` の prop | 機能 |
| --- | --- |
| `game` | 描画するゲーム。`owners` と `armies` を読み取ります |
| `marks` | 強調表示の対象。`marksFor(game, choice)` で取得します |
| `colours` | 席ごとの色 |
| `onTerritory` | 領土やその部隊数の表示を押したとき、または Tab キーで領土に移動して Enter キーかスペースキーを押したときに、領土の番号を渡して呼び出されます。指定しなければ地図は画像として表示されます |
| `label` | 支援技術に伝える地図の名前 |
| その他 | `<svg>` に渡されます |

`TenkaTable` は `mountTenka` のすべてのオプションを props として受け取り、ほかの指定は `<div>` に渡します。オプションは配置時に読み取ります。別のオプションでやり直すには、新しい `key` を渡します。

## Korokoro のダイスと Toranpu のカード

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

| `tenkaDressing` のオプション | 機能 |
| --- | --- |
| `sound` | `true` にすると振るたびにダイスの音が鳴ります。指定しない場合はオフです |
| `tumbleMs` | ダイスが転がる時間をミリ秒で指定します。既定値は `600` で、`0` ならすぐに止まります。端末で動きを減らす設定にしている場合は、この値にかかわらずすぐに止まります |
| `back` | 山札の裏面です。Tenka の `TENKA_BACK` に Toranpu の `CardBackOptions` を重ねます。`colour`、`ink`、`mark`、独自の `art`、`image`、`logo` を指定できます |

**装飾は描画だけを行います。** ダイスの目はこれまでどおり、ゲームのシード付き乱数で決まります。Korokoro はその目を受け取り（振るときの値は `tenkaThrownDie(face)` から取得します）、ダイスが転がって必ずその目で止まります。カードにはゲーム内の手札と山札を使います。装飾の有無にかかわらず、一手ごとの進行と再現は同じで、ダイスの目も同じです。ダイスが転がるのは、その手で実際に振ったときだけです。ほかの理由でテーブルを描き直すときには転がりません。ダイス、カード、山札はどれも画像です。スクリーンリーダーが読む名前（「攻撃側のダイス：4」「陸：ブラジル」「山札：41枚」など）があり、選択はできません。

**必要なパッケージ。** `@johnmorrisdotca/korokoro`（1.15以降）と `@johnmorrisdotca/toranpu`（2.14以降）は、`@johnmorrisdotca/tenka/dressing` だけがインポートするオプションのピア依存関係です。そのエントリーをインポートしないプロジェクトは読み込まないので、Tenka に必須の依存パッケージはありません。バンドラーを使わないページでは、デモと同じようにインポートマップで場所を指定します。

見た目は関数で変えられます。`TenkaDressing` は `{ die?, card?, back? }` で、各関数はゲームで決まった値を受け取り、表示する要素を返します。省いたものは簡素な見た目で描画します。カードのデザイン `tenkaCardDesign()` は Toranpu の要素にもそのまま使えます。[docs/dressing.md](../../dressing.md) には型の構成、使用例、`/dressing` の全エクスポートがあります。

## テーマ設定

色はすべて `.tk-root` の CSS 変数です。スタイルシートで `#table .tk-root` など、テーブル側より詳細度の高いセレクターを使って `.tk-root` に設定します。または `theme` で渡すと、テーブル本体に設定され、ライト表示でもダーク表示でも優先されます。席ごとの色は `colours` で指定します。

### `.tk-root`

| 変数 | 色を変える場所 | ライト | ダーク |
| --- | --- | --- | --- |
| `--tk-sea` | 海と地図の後ろの盤面 | `#b9d3dc` | `#22343b` |
| `--tk-ink` | 文字 | `#1f2320` | `#ece8dc` |
| `--tk-panel` | ボタン、プレイヤーの行、カード、ゲームの記録 | `#f7f3ea` | `#1d201e` |
| `--tk-line` | 領土の輪郭とボタンの縁 | `rgba(20,20,20,.55)` | ライトと同じ |
| `--tk-border` | 大陸の境界線 | `rgba(10,10,10,.8)` | ライトと同じ |
| `--tk-link` | 点線で描く海上ルート | `#1d3440` | `#e8eef0` |
| `--tk-accent`, `--tk-accent-ink` | 主なボタン、選んだ表示、手番のプレイヤー | `#2f5d4a`, `#fff` | `#6fb08f`, `#10150f` |
| `--tk-ring`, `--tk-ring-target` | 選んだ領土と移動先の候補を囲む輪、対象の領土を囲む輪 | `#111`, `#fff` | ライトと同じ |
| `--tk-counter-edge`, `--tk-counter-ink` | 部隊数を示す丸の縁と数字 | `#111`, `#fff` | ライトと同じ |
| `--tk-attack`, `--tk-attack-ink` | 攻撃側のダイス | `#c8463d`, `#fff` | ライトと同じ |
| `--tk-defend`, `--tk-defend-ink` | 防御側のダイス | `#f4efe4`, `#1f2320` | ライトと同じ |
| `--tk-die-size` | Korokoro が描くダイスの大きさ | `34px` | ライトと同じ |
| `--tk-card-width` | Toranpu が描くカードと山札の幅 | `64px` | ライトと同じ |
| `--tk-radius` | 地図の角の丸み | `10px` | ライトと同じ |
| `--tk-font` | テーブルの書体 | `system-ui, …` | ライトと同じ |

`<tenka-table cloth="blue">`、または配置時に渡す `cloth: "blue"` で、itsutsu.com の盤面と同じ5種類のクロス（`green`、`blue`、`red`、`black`、`wood`）を選べます。`set({ cloth })` でゲームを保ったまま切り替えられ、`theme` はその設定に重ねて適用されます。クロスを指定しない場合は、テーブル本来の海の色を使います。`TENKA_CLOTHS` は色の一覧で、`clothVars` は色を変数として返します。

夜の海をイメージした、6色を指定するテーブルの例です。

```js no-run
import { mountTenka } from "@johnmorrisdotca/tenka/ui";

mountTenka(document.getElementById("table"), {
  theme: { "--tk-sea": "#16283a", "--tk-link": "#d7e3ee", "--tk-accent": "#d4a017", "--tk-accent-ink": "#1a1405", "--tk-panel": "#f1ead9" },
  colours: ["#b5452c", "#2f5d4a", "#d4a017", "#3a6fb5", "#7a4e9c", "#4a4a44"],
});
```

地図を自分で描画する場合も、同じクラスでスタイルを指定できます。`.tk-map`、`.tk-sea`、`.tk-land`、`.tk-borders`、`.tk-sea-link`、`.tk-ring`、`.tk-ring-chosen`、`.tk-ring-reach`、`.tk-ring-target`、`.tk-counter` が使えます。

## アクセシビリティ

- **キーボードで遊べます。** テーブル上の領土は一つずつボタンになっており、スクリーンリーダーは持ち主と部隊数を含む名前を読み上げます。Tab キーで領土の一つに移動し、矢印キーで画面上のその方向にある最も近い領土に移動します。Enter キーかスペースキーを押すと、指でタップしたときと同じように操作できます。手を進めてもキーボードのフォーカスはその場に残り、地図の説明文もそのことを伝えます。選択ボタン、スライダー、ゲームの記録は通常の操作部品です。
- **ゲームの進行が読み上げられます。** 地図の上にある、誰の手番かと次に何をするかを伝える行は polite のライブリージョンです。フォーカスを移動せずに、手番ごとの案内が読み上げられます。
- **操作しやすい大きさです。** ボタン、スライダー、折りたたみの見出しはすべて縦横44ピクセル以上です。スマートフォンの画面幅でテストしています。
- **色だけで区別する必要はありません。** 領土の部隊数は数字で示し、プレイヤー名の横には丸い駒を表示します。
- **動き。** 装飾なしのテーブルではアニメーションはありません。[Korokoro のダイス](#tenkadressing)を使うと、振るたびに約0.5秒転がります。動きを減らす設定の端末では、転がらずにすぐ止まります。コンピューターの手と手の間の待ち時間は `computerDelayMs` で指定し、0なら待たずに進みます。
- **対応していない操作。** 矢印キーは領土の画面上の位置を基準にするため、ルール上の隣接関係に沿って海上ルートをたどることはできません。フォーカスの輪には `--tk-accent` を使います。色を変えるページではコントラストを確認してください。

## 対応ブラウザー

デスクトップとスマートフォンの現行ブラウザー（Chrome、Edge、Firefox、Safari）で動きます。ES2020 が必要です。テーブルにはインライン SVG と `ResizeObserver` も必要で、後者がないと地図は一度描画されるだけで、幅が変わっても描き直されません。テーブルは Chromium と Safari のエンジンである WebKit で、スマートフォンの画面サイズでのタッチ操作と、デスクトップでの操作をテストしています。ルールは Node 22 以降、Deno、Bun、Web Worker で動作し、`import` と `require()` で読み込めます。

## 対応言語

英語、日本語、フランス語に対応しています。`locale` やページの `lang` で選び、`setLocale` でいつでも変更できます。デモには言語を選ぶボタンがあり、初回はブラウザーの言語に従います。アドレスに `?lang=ja` や `?lang=en` を付けて指定することもできます。**日本語は同梱していますが、母語話者による確認はまだです。修正を歓迎します。** すべての文字列は [docs/strings-ja.md](../../strings-ja.md) と[フランス語版](../../strings-fr.md)で英語と並べて確認でき、修正には[報告用のテンプレート](https://github.com/johnmorrisdotca/tenka/issues/new?template=fix-a-translation.md)があります。ほかの言語には、独自の文字列の表を `strings` に渡します（数の表記には `tenkaCount` を使います）。

```ts
import { TENKA_STRINGS, tenkaSay, tenkaStrings, territoryNameIn } from "@johnmorrisdotca/tenka";

tenkaSay(TENKA_STRINGS.ja.moveIn, { n: 3 }); // → "3部隊を進める"
territoryNameIn(TENKA_STRINGS.ja, "japan"); // → "日本"
tenkaStrings("en", { endTurn: "Terminar turno" }).endTurn; // → "Terminar turno"
```

プレイヤーが入力した名前は、どの文字で書いてもそのまま保存されます。

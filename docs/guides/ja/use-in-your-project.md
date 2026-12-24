---
title: 自分のプロジェクトで使う
section: how-to
order: 6
description: script タグ、iframe、Vite、React、Vue、TypeScript、Node の使い方を、テスト済みのコピーできる例で紹介します。
---

下の例はどれもリポジトリにあるファイルです。変更を取り込む前に、配布用にまとめたパッケージで実際に動かして確かめているので、そのままコピーして使えます。

## script タグで使う

CDN のモジュールを一つ読み込むと、どのページでもタグが使えます。`@2` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tenka from jsDelivr</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tenka@2/dist/element-define.js"></script>
<tenka-table map="world" seats="3" rounds="20" size="medium"></tenka-table>
```

## iframe

スクリプトを使えないページ向けです。枠の中では何も保存しません。高さは、テーブルとクレジットの行が入る大きさです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tenka in a frame</title>
<iframe src="https://johnmorrisdotca.github.io/tenka/embed/?map=world&amp;seats=3&amp;rounds=20&amp;size=medium" title="Tenka world conquest table" width="480" height="1000" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

パッケージをインストールし、次の二つのファイルを同じ場所に置いて `vite` を実行します。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tenka with Vite</title>
<div id="world"></div>
<script type="module" src="./main.ts"></script>
```

```ts no-run
import "@johnmorrisdotca/tenka/element/define";

const table = document.createElement("tenka-table");
for (const [name, value] of Object.entries({
  map: "world",
  seats: "3",
  rounds: "20",
  size: "medium",
}))
  table.setAttribute(name, value);
document.querySelector("#world")!.append(table);
```

## React

コンポーネントと、それを表示する入り口のファイルです。ページには `<div id="world"></div>` を置き、`main.tsx` を読み込みます。

```tsx
import "@johnmorrisdotca/tenka/element/define";
import { createElement } from "react";

export function World() {
  return createElement("tenka-table", {
    map: "world",
    seats: "3",
    rounds: "20",
    size: "medium",
  });
}
```

```tsx
import { createRoot } from "react-dom/client";
import { World } from "./World";

createRoot(document.querySelector("#world")!).render(<World />);
```

## Vue

```ts no-run
import "@johnmorrisdotca/tenka/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("tenka-table", {
    map: "world",
    seats: "3",
    rounds: "20",
    size: "medium",
  }),
}).mount("#world");
```

## TypeScript と Node

型はパッケージに含まれています。ゲームを始めることも、手を打つことも、保存することも、ページなしでできます。

```ts no-run
import { playTenka, startTenka, type TenkaGame, tenkaMoves } from "@johnmorrisdotca/tenka";

const game: TenkaGame = startTenka(20, ["You", "Kaze", "Yama"], 7)!;
const [move] = tenkaMoves(game);
console.log(game.owners.length, playTenka(game, move!)!.moves.length);
```

```js no-run
import { startTenka, tenkaFromJSON, tenkaToJSON } from "@johnmorrisdotca/tenka";

const game = startTenka(20, ["You", "Kaze", "Yama"], 7);
console.log(tenkaFromJSON(tenkaToJSON(game)) !== null);
```

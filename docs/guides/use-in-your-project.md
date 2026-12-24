---
title: Use it in your project
section: how-to
order: 6
description: A script tag, an iframe, Vite, React, Vue, TypeScript and Node, each as a tested example to copy.
---

Each example below is a file of the repository that is run against the packed package before a change is merged, so it can be copied as it is.

## A script tag

One module from a CDN adds the tag to any page. The `@2` is the major version.

```html
<!doctype html>
<meta charset="utf-8">
<title>Tenka from jsDelivr</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tenka@2/dist/element-define.js"></script>
<tenka-table map="world" seats="3" rounds="20" size="medium"></tenka-table>
```

## iframe

For a page that allows no scripts. The frame stores nothing. Its height fits the table and the credit line under it.

```html
<!doctype html>
<meta charset="utf-8">
<title>Tenka in a frame</title>
<iframe src="https://johnmorrisdotca.github.io/tenka/embed/?map=world&amp;seats=3&amp;rounds=20&amp;size=medium" title="Tenka world conquest table" width="480" height="1000" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

Install the package, then keep these two files side by side and run `vite`.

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

The component and the entry that mounts it. The page holds `<div id="world"></div>` and loads `main.tsx`.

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

## TypeScript and Node

The package has its own types. Starting a game, making a move and keeping it need no page.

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

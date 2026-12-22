---
title: Project notes / プロジェクト情報
section: explanation
order: 14
description: The roadmap and how the rules, maps and rendering fit together. / 今後の予定と、ルール・地図・描画の構成を説明します。
---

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

---
title: Game files and export / ゲームの保存と書き出し
section: explanation
order: 12
description: Save and replay a game, and read the JSON, text and CSV formats. / ゲームの保存と再現、JSON・テキスト・CSVの形式について説明します。
---

## Keeping a game, export and import / ゲームの保存・書き出し・読み込み

A game is kept as its table and its moves, never the world: the moves make
the world again, dice and all, from the seed.

ゲームの保存には初期設定と手だけを使い、盤面そのものは保存しません。シードを使って手を再現すると、ダイスの目も含めて盤面を作り直せます。

```ts
import { playTenka, startTenka, tenkaFromJSON, tenkaToCSV, tenkaToJSON, tenkaToText, TENKA_STRINGS } from "@johnmorrisdotca/tenka";

const dealt = startTenka(10, ["Ann", "Ben", "Cho"], 2026)!;
const game = playTenka(dealt, { kind: "place", territory: 1, armies: 4 })!;

const text = tenkaToJSON(game);
JSON.parse(text).moves; // → [["p", 1, 4]]
tenkaFromJSON(text)!.armies[1]; // → 7
tenkaFromJSON(text.replace('["p",1,4]', '["p",0,4]')); // → null
tenkaFromJSON("not a game"); // → null

tenkaToText(game); // → "Tenka: Ann, Ben, Cho; 10 rounds; seed 2026\nRound 1\nBen places 4 on Northwest Territory.\n"
tenkaToText(game, TENKA_STRINGS.ja).split("\n")[2]; // → "Benがノースウェスト準州に4部隊を置く。"
tenkaToCSV(game).split("\r\n")[1]; // → "1,1,2,Ben,place,,northwestTerritory,4,,,,,,,,,,"
```

The JSON, as `tenkaToJSON` writes it:

`tenkaToJSON` が書き出す JSON の例です。

```json
{
  "format": 2,
  "game": "tenka",
  "generator": "tenka 2.5.1",
  "seed": 2026,
  "players": [
    "Ann",
    "Ben",
    "Cho"
  ],
  "rounds": 10,
  "placing": "auto",
  "moves": [
    ["p",1,4]
  ],
  "state": {"round":1,"phase":"attack","toPlay":1,"winners":[]}
}
```

- **The JSON reads back in, and nothing in it is trusted.** `tenkaFromJSON`
  deals the game again from the seed and plays every move through the rules.
  A move that could not have been made, a later `format`, another game's
  file or anything that is not JSON is `null`. `state` is there for people
  and for listings, and is never read: the moves say where the game stands.
  **保存データを検証して読み込みます。** `tenkaFromJSON` はシードからゲームを配り直し、ルールに従ってすべての手を再現します。実行できない手を含むもの、新しい `format` のもの、ほかのゲームのファイル、JSON ではないものには `null` を返します。`state` は人が見たり一覧に表示したりするための項目で、読み込みには使いません。現在の状態は手から決まります。
- **`format`** is `TENKA_EXPORT_FORMAT`, and goes up only when a reader of
  the old shape would be wrong about the new one.
  **`format`** は `TENKA_EXPORT_FORMAT` の値です。古い形式の読み手が新しい形式を正しく解釈できないときにだけ値が上がります。
- **A move is a short list**, its kind's letter first. `writeTenkaMove` and
  `readTenkaMove` turn one move into its list and back, for sending a move to
  the other devices at a table.
  **手は短いリストです。** 先頭に手の種類を示す文字を置きます。`writeTenkaMove` と `readTenkaMove` は、ほかの対戦端末へ手を送るために、一手とリストを相互に変換します。

  | List / リスト | Move / 手 |
  | --- | --- |
  | `["p", territory, armies]` | place<br>部隊を置く |
  | `["x", card, card, card]` | trade three cards<br>カード3枚を交換する |
  | `["a", from, to, dice]` | attack, one throw<br>ダイスを1回振って攻撃する |
  | `["b", from, to]` | attack until it is decided<br>決着がつくまで攻撃する |
  | `["o", armies]` | move in<br>部隊を進める |
  | `["e"]` | stop attacking<br>攻撃を終える |
  | `["f", from, to]` | fortify from, to<br>補強の移動元と移動先を指定する |
  | `["s", armies]` | how many move<br>移動する部隊数を指定する |
  | `["t"]` | end the turn<br>手番を終える |

- **The text** is a line to a move under a line for each round, in English or
  in any table of strings. `tenkaRecord(game)` is the same record as data: each
  move with its dice, its trade, who it knocked out and how the game ended.
  **テキスト**はラウンドごとの見出しの下に、一手ずつ英語や指定した言語の文字列で書き出します。`tenkaRecord(game)` は同じ記録をデータで返し、各手のダイス、カード交換、敗退したプレイヤー、ゲームの決着が分かります。
- **The CSV** is a row to a move: `move`, `round`, `seat`, `player`, `kind`,
  `from`, `to`, `armies`, `dice`, `attack`, `defend`, `attackerLost`,
  `defenderLost`, `throws`, `took`, `cards`, `out`, `winners`
  (`TENKA_CSV_COLUMNS`). Territories are written by key, seats from 1. Lines
  end CRLF, as RFC 4180 has them, and a player's name that a spreadsheet would
  run as a formula is given a leading apostrophe.
  **CSV** は一手につき1行で、列は `move`、`round`、`seat`、`player`、`kind`、`from`、`to`、`armies`、`dice`、`attack`、`defend`、`attackerLost`、`defenderLost`、`throws`、`took`、`cards`、`out`、`winners`（`TENKA_CSV_COLUMNS`）です。領土はキーで示し、席は1から数えます。改行は RFC 4180 のとおり CRLF です。表計算ソフトが数式として実行するようなプレイヤー名には、先頭にアポストロフィを付けます。
- **For a browser's storage**, `encodeTenka(game)` is the same table and
  moves on one line, and `decodeTenka(text)` reads it back or returns `null`.
  `tenkaFromJSON` reads both.
  **ブラウザーに保存するときは**、`encodeTenka(game)` が同じ設定と手を1行にまとめます。`decodeTenka(text)` はこれを読み込み、読み込めなければ `null` を返します。`tenkaFromJSON` は両方の形式を読み込めます。
- **In the table** it is *Record of the game*, under the players: the text as
  the game goes, and buttons to save as JSON, text or CSV and to load a saved
  game back.
  **テーブル**ではプレイヤーの下に「ゲームの記録」があります。進行中のゲームを文章で表示し、JSON、テキスト、CSV で保存したり、保存済みのゲームを読み込んだりするボタンがあります。

## The command line / コマンドライン

There is none, on purpose. A game of Tenka is made at a table, by taps on a
map, and a terminal has nothing to add to it that two lines of Node do not:

コマンドラインはあえて用意していません。Tenka はテーブルの地図をタップして遊ぶゲームです。ターミナルでできることは、Node のコード2行で足ります。

```ts
import { tenkaFromJSON, tenkaToJSON, tenkaToText, startTenka } from "@johnmorrisdotca/tenka";

const saved = tenkaToJSON(startTenka(10, ["Ann", "Ben"], 3)!);   // in life, a file's text
const game = tenkaFromJSON(saved);
game === null ? "not a game these rules can replay" : tenkaToText(game); // → "Tenka: Ann, Ben; 10 rounds; seed 3\n"
```

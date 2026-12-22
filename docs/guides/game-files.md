---
title: Game files and export / ゲームの保存と書き出し
section: explanation
order: 12
description: Save and replay a game, and read the JSON, text and CSV formats. / ゲームの保存と再現、JSON・テキスト・CSVの形式について説明します。
---

## Keeping a game, export and import / ゲームの保存・書き出し・読み込み

A game is kept as its table and its moves, never the world: the moves make
the world again, dice and all, from the seed.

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

```json
{
  "format": 2,
  "game": "tenka",
  "generator": "tenka 2.5.0",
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
- **`format`** is `TENKA_EXPORT_FORMAT`, and goes up only when a reader of
  the old shape would be wrong about the new one.
- **A move is a short list**, its kind's letter first. `writeTenkaMove` and
  `readTenkaMove` turn one move into its list and back, for sending a move to
  the other devices at a table.

  | List | Move |
  | --- | --- |
  | `["p", territory, armies]` | place |
  | `["x", card, card, card]` | trade three cards |
  | `["a", from, to, dice]` | attack, one throw |
  | `["b", from, to]` | attack until it is decided |
  | `["o", armies]` | move in |
  | `["e"]` | stop attacking |
  | `["f", from, to]` | fortify from, to |
  | `["s", armies]` | how many move |
  | `["t"]` | end the turn |

- **The text** is a line to a move under a line for each round, in English or
  in any table of strings. `tenkaRecord(game)` is the same record as data: each
  move with its dice, its trade, who it knocked out and how the game ended.
- **The CSV** is a row to a move: `move`, `round`, `seat`, `player`, `kind`,
  `from`, `to`, `armies`, `dice`, `attack`, `defend`, `attackerLost`,
  `defenderLost`, `throws`, `took`, `cards`, `out`, `winners`
  (`TENKA_CSV_COLUMNS`). Territories are written by key, seats from 1. Lines
  end CRLF, as RFC 4180 has them, and a player's name that a spreadsheet would
  run as a formula is given a leading apostrophe.
- **For a browser's storage**, `encodeTenka(game)` is the same table and
  moves on one line, and `decodeTenka(text)` reads it back or returns `null`.
  `tenkaFromJSON` reads both.
- **In the table** it is *Record of the game*, under the players: the text as
  the game goes, and buttons to save as JSON, text or CSV and to load a saved
  game back.

## The command line / コマンドライン

There is none, on purpose. A game of Tenka is made at a table, by taps on a
map, and a terminal has nothing to add to it that two lines of Node do not:

```ts
import { tenkaFromJSON, tenkaToJSON, tenkaToText, startTenka } from "@johnmorrisdotca/tenka";

const saved = tenkaToJSON(startTenka(10, ["Ann", "Ben"], 3)!);   // in life, a file's text
const game = tenkaFromJSON(saved);
game === null ? "not a game these rules can replay" : tenkaToText(game); // → "Tenka: Ann, Ben; 10 rounds; seed 3\n"
```

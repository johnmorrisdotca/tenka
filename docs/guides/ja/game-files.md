---
title: ゲームの保存と書き出し
section: explanation
order: 12
description: ゲームの保存と再現、JSON・テキスト・CSVの形式について説明します。
---

## ゲームの保存・書き出し・読み込み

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

- **保存データを検証して読み込みます。** `tenkaFromJSON` はシードからゲームを配り直し、ルールに従ってすべての手を再現します。実行できない手を含むもの、新しい `format` のもの、ほかのゲームのファイル、JSON ではないものには `null` を返します。`state` は人が見たり一覧に表示したりするための項目で、読み込みには使いません。現在の状態は手から決まります。
- **`format`** は `TENKA_EXPORT_FORMAT` の値です。古い形式の読み手が新しい形式を正しく解釈できないときにだけ値が上がります。
- **手は短いリストです。** 先頭に手の種類を示す文字を置きます。`writeTenkaMove` と `readTenkaMove` は、ほかの対戦端末へ手を送るために、一手とリストを相互に変換します。

  | リスト | 手 |
  | --- | --- |
  | `["p", territory, armies]` | 部隊を置く |
  | `["x", card, card, card]` | カード3枚を交換する |
  | `["a", from, to, dice]` | ダイスを1回振って攻撃する |
  | `["b", from, to]` | 決着がつくまで攻撃する |
  | `["o", armies]` | 部隊を進める |
  | `["e"]` | 攻撃を終える |
  | `["f", from, to]` | 補強の移動元と移動先を指定する |
  | `["s", armies]` | 移動する部隊数を指定する |
  | `["t"]` | 手番を終える |

- **テキスト**はラウンドごとの見出しの下に、一手ずつ英語や指定した言語の文字列で書き出します。`tenkaRecord(game)` は同じ記録をデータで返し、各手のダイス、カード交換、敗退したプレイヤー、ゲームの決着が分かります。
- **CSV** は一手につき1行で、列は `move`、`round`、`seat`、`player`、`kind`、`from`、`to`、`armies`、`dice`、`attack`、`defend`、`attackerLost`、`defenderLost`、`throws`、`took`、`cards`、`out`、`winners`（`TENKA_CSV_COLUMNS`）です。領土はキーで示し、席は1から数えます。改行は RFC 4180 のとおり CRLF です。表計算ソフトが数式として実行するようなプレイヤー名には、先頭にアポストロフィを付けます。
- **ブラウザーに保存するときは**、`encodeTenka(game)` が同じ設定と手を1行にまとめます。`decodeTenka(text)` はこれを読み込み、読み込めなければ `null` を返します。`tenkaFromJSON` は両方の形式を読み込めます。
- **テーブル**ではプレイヤーの下に「ゲームの記録」があります。進行中のゲームを文章で表示し、JSON、テキスト、CSV で保存したり、保存済みのゲームを読み込んだりするボタンがあります。

## コマンドライン

コマンドラインはあえて用意していません。Tenka はテーブルの地図をタップして遊ぶゲームです。ターミナルでできることは、Node のコード2行で足ります。

```ts
import { tenkaFromJSON, tenkaToJSON, tenkaToText, startTenka } from "@johnmorrisdotca/tenka";

const saved = tenkaToJSON(startTenka(10, ["Ann", "Ben"], 3)!);   // in life, a file's text
const game = tenkaFromJSON(saved);
game === null ? "not a game these rules can replay" : tenkaToText(game); // → "Tenka: Ann, Ben; 10 rounds; seed 3\n"
```

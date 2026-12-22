---
title: Rules, maps and moves / ルール・地図・手
section: explanation
order: 11
description: Turn rules, the world and Europe maps, game state, legal moves and map taps. / 手番のルール、世界とヨーロッパの地図、ゲームの状態、可能な手、地図のタップを説明します。
---

## The rules it plays / ゲームのルール

A turn has three parts. **Reinforce**: take one army for every three
territories you hold, never fewer than three, plus the bonus of every
continent you hold whole, and place them on your territories. **Attack**, as
often as you like: from a territory of yours with two armies or more, on a
neighbour somebody else holds. The attacker throws up to three dice (one
fewer than the armies there), the defender up to two; the highest of each
side are compared, then the next highest; the higher die wins its pair and a
tie goes to the defender; each lost pair is one army. Take a territory and you
move in at least as many armies as the dice you threw. **Fortify**: one move
of armies between two of your territories joined through your own land, or
none.

手番は三つの段階に分かれます。**増援**では、持っている領土3つにつき1部隊、最低でも3部隊を受け取り、全域を持っている大陸のボーナスを加えて、自分の領土に置きます。**攻撃**は何度でもできます。自分の2部隊以上がいる領土から、ほかのプレイヤーの隣接領土を攻撃します。攻撃側はその領土の部隊数より1個少ない数まで、最大3個のダイスを振り、防御側は最大2個を振ります。双方の最も大きい目どうしを比べ、次に2番目に大きい目を比べます。目の大きい側が勝ち、同じ目なら防御側が勝ちます。負けるごとに1部隊を失います。領土を占領したら、振ったダイスの数以上の部隊を進めます。**補強**（部隊の移動）では、自分の領土だけを通ってつながる二つの領土間で、部隊を1回移動できます。移動せずに終えることもできます。

A turn that took a territory ends with a card. Three cards that make a set
(three of a kind, one of each kind, or any two with a wild card) are traded
for armies while reinforcing, and the sets rise in value as the game goes on.
With five cards or more you must trade. Take a player's last territory and
they are out, and their cards are yours.

領土を占領した手番の終わりには、カードを1枚引きます。増援では、セットになる3枚（同じ種類が3枚、各種類1枚ずつ、または任意の2枚とワイルドカード1枚）を部隊と交換できます。ゲームが進むと、セットと交換できる部隊数が増えます。カードが5枚以上あれば交換は必須です。相手の最後の領土を占領すると、そのプレイヤーは敗退し、その手札を受け取ります。

The game ends when one player holds the world, or at the end of its last
round, when the player holding the most territories wins, the most armies
breaking a tie, and a tie on both shared.

一人が全世界を取るか、最終ラウンドが終わるとゲームは終了します。最終ラウンドまで続いた場合は、領土が最も多いプレイヤーが勝ちます。領土が同数なら部隊の多い方が勝ち、部隊も同数なら勝利を分け合います。

| Rule / ルール | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Players<br>プレイヤー数 | 2 to 6<br>2〜6人 | `TENKA_FEWEST_PLAYERS`, `TENKA_MOST_PLAYERS` |
| Starting armies, for 2, 3, 4, 5 and 6 players<br>2、3、4、5、6人で遊ぶときの初期部隊数 | 40, 35, 30, 25, 20 | `TENKA_STARTING_ARMIES` |
| Armies a turn brings<br>手番ごとの増援 | 1 for every 3 territories, 3 at least<br>領土3つにつき1部隊、最低3部隊 | `TENKA_TERRITORIES_PER_ARMY`, `TENKA_LEAST_REINFORCEMENT` |
| Dice<br>ダイス | up to 3 attacking, up to 2 defending<br>攻撃側は最大3個、防御側は最大2個 | `TENKA_ATTACK_DICE`, `TENKA_DEFEND_DICE` |
| Cards<br>カード | 42, one for each territory, and 2 wild<br>各領土に1枚ずつの42枚と、ワイルドカード2枚 | `TENKA_DECK`, `TENKA_WILD_CARDS` |
| What a set is worth<br>セットと交換できる部隊数 | 4, 6, 8, 10, 12, 15, then 5 more each time<br>4、6、8、10、12、15部隊、その後は毎回5部隊ずつ増加 | `TENKA_TRADE_VALUES`, `TENKA_TRADE_STEP` |
| A card of the set showing a territory you hold<br>セットに自分の領土のカードがある場合 | 2 more armies, placed there<br>その領土に2部隊を追加 | `TENKA_TERRITORY_CARD_BONUS` |
| You must trade with<br>交換が必須になる条件 | 5 cards or more<br>手札が5枚以上 | `TENKA_MUST_TRADE_AT` |
| Lengths of game, in rounds<br>ゲームの長さ（ラウンド数） | 10, 20, 60 | `TENKA_LENGTHS`: `TENKA_SHORT_ROUNDS`, `TENKA_MEDIUM_ROUNDS`, `TENKA_WORLD_ROUNDS` |

### The continents / 大陸

| Continent / 大陸 | Territories / 領土数 | Ways in / 進入経路 | Armies for holding it / 全域を持つと得られる部隊数 | Key / キー |
| --- | --- | --- | --- | --- |
| North America | 9 | 3 | 5 | `northAmerica` |
| South America | 4 | 2 | 2 | `southAmerica` |
| Europe | 7 | 4 | 5 | `europe` |
| Africa | 6 | 3 | 3 | `africa` |
| Asia | 12 | 5 | 7 | `asia` |
| Australia | 4 | 1 | 2 | `australia` |

```ts
import { TENKA_CONTINENTS, areNeighbours, tenkaNeighbours, TENKA_TERRITORIES } from "@johnmorrisdotca/tenka";

TENKA_CONTINENTS.map((continent) => continent.bonus); // → [5, 2, 5, 3, 7, 2]
TENKA_CONTINENTS.map((continent) => continent.territories.length); // → [9, 4, 7, 6, 12, 4]
TENKA_TERRITORIES.length; // → 42
tenkaNeighbours(0); // → [1, 3, 29]
TENKA_TERRITORIES[29]!.name; // → "Kamchatka"
areNeighbours(0, 29); // → true
```

Alaska's neighbours are the Northwest Territory and Alberta by land and
Kamchatka by sea: the world wraps round.

アラスカは陸路でノースウェスト準州とアルバータに、海路でカムチャツカにつながっています。世界地図の左右の端はつながっています。

### Europe / ヨーロッパ

A second map, played by the same rules: forty-nine territories in eleven
regions, from Scotland to Turkey and from Norway to Morocco. It is the board
of the classic game of Europe as a graph, exactly: the same named areas
(Scotland, Normandy, Lombardy, the Kingdom of Sicily, the Republic of
Novgorod, Rusland, Galicia and the rest), the same eighty-two borders on land,
and the same nineteen routes across the water. Start a game on it with
`startTenka(rounds, players, seed, placing, "europe")`; the game says
`map: "europe"`, and every rule reads that map.

もう一つの地図では、スコットランドからトルコ、ノルウェーからモロッコまでの11地域、49領土を舞台に同じルールで遊べます。領土のつながりは、従来のヨーロッパ版の盤面と完全に同じです。スコットランド、ノルマンディー、ロンバルディア、シチリア王国、ノヴゴロド共和国、ルーシ、ガリツィアなど、領土の名前も、陸路で接する82組と海を渡る19のルートも共通です。`startTenka(rounds, players, seed, placing, "europe")` で始めると、ゲームには `map: "europe"` が入り、すべてのルールがその地図を参照します。

The list of what touches what is `scripts/europe-edges.mjs`, written out by
hand; `pnpm map europe` draws the territories from real geography so that
they have exactly those borders, and refuses to write if they do not, and
`tenkaEurope.test.ts` holds the finished map to the list again, written out a
second time there by name.

どの領土がつながっているかは、手書きの一覧 `scripts/europe-edges.mjs` にあります。`pnpm map europe` は実際の地形を基に、その一覧どおりに接する領土を描きます。一致しなければ書き出しません。`tenkaEurope.test.ts` には同じ一覧を領土名で書き、完成した地図が一致することを確認しています。

The regions are Tenka's own, since that board has none; each is worth what its
size and the ways into it say:

従来の盤面には地域の区分がないため、Tenka が独自に設けています。地域ごとのボーナスは、その広さと進入経路の数に応じて決まります。

| Region / 地域 | Territories / 領土数 | Ways in / 進入経路 | Armies for holding it / 全域を持つと得られる部隊数 | Key / キー |
| --- | --- | --- | --- | --- |
| Britain and Ireland | 4 | 4 | 2 | `britishIsles` |
| The Nordic Countries | 4 | 8 | 3 | `scandinavia` |
| Iberia | 6 | 5 | 3 | `iberia` |
| The Maghreb | 3 | 4 | 2 | `maghreb` |
| France | 4 | 8 | 3 | `france` |
| Germany and the Low Countries | 5 | 7 | 4 | `germany` |
| Central Europe | 4 | 10 | 3 | `centralEurope` |
| Italy | 4 | 5 | 2 | `italy` |
| The Balkans and Turkey | 5 | 5 | 3 | `balkans` |
| Poland and the Baltic | 5 | 10 | 4 | `baltic` |
| Eastern Europe | 5 | 7 | 4 | `easternEurope` |

```ts
import { TENKA_MAPS, startTenka, tenkaMapOf } from "@johnmorrisdotca/tenka";

TENKA_MAPS.europe.territories.length; // → 49
const game = startTenka(10, ["Ann", "Ben", "Cho"], 2026, "auto", "europe")!;
game.map; // → "europe"
tenkaMapOf(game).continents.length; // → 11
```

The territories are historical areas, not modern countries: Denmark runs on
down the German coast to Poland's border, Venice is the Adriatic's far shore,
and Rusland is the Ukraine. Each is made of the provinces of its place, drawn
from Natural Earth. A game saved before the maps were the board's (version 1 of
the kept text, format 1 of the JSON) is refused on either map, because its moves
mean other territories now.

領土は現代の国ではなく、歴史上の地域です。デンマークはドイツの沿岸に沿って南に広がってポーランドの国境まで達し、ヴェネツィアはアドリア海の対岸にあたり、ルーシはウクライナにあたります。Natural Earth のデータで、各地域の州を組み合わせています。地図が従来の盤面に対応する前の保存データ（テキストのバージョン1、JSON の形式1）は、手が今とは異なる領土を指すため、どちらの地図でも読み込めません。

### What a game is / ゲームのデータ

A `TenkaGame` holds everything, as plain data:

`TenkaGame` はすべての情報をデータとして持ちます。

| Field / フィールド | What it is / 内容 |
| --- | --- |
| `seed`, `players`, `rounds`, `placing` | The table: all that is ever kept, with `moves`<br>ゲームの設定。`moves` と合わせて、保存されるデータのすべてです |
| `moves` | Every move made, in order: the game's whole record<br>実行したすべての手を順に並べた、ゲーム全体の記録 |
| `round`, `toPlay`, `phase`, `first` | Where the game is: the round from 1, the seat to move, the part of the turn, who plays first each round<br>ゲームの進み具合。1から始まるラウンド番号、手番の席、手番の段階、各ラウンドで最初に動く席 |
| `owners`, `armies` | For each territory, who holds it (a seat, or `TENKA_NEUTRAL`) and with how many armies<br>領土ごとの持ち主（席または `TENKA_NEUTRAL`）と部隊数 |
| `hands`, `deck`, `discards`, `trades` | The cards in each seat's hand, those still to draw and those traded in, and how many sets have been traded<br>席ごとの手札、山札、交換済みのカード、交換したセット数 |
| `reserve`, `setUpLeft` | Armies waiting to be placed this turn, and starting armies still to place by hand<br>この手番でまだ置いていない部隊と、初期配置で手動で置く残りの部隊 |
| `occupying`, `shifting` | The territory just taken and the least that must move in; the two territories of a fortifying move waiting for a number<br>占領したばかりの領土と、進める必要がある最低部隊数。補強で移動する部隊数の指定を待っている二つの領土 |
| `lastRoll`, `lastTrade`, `lastDraw`, `lastOut` | What just happened, for a table to show<br>テーブルに表示する、直前に起きたこと |
| `conquered`, `out`, `winners` | Whether this turn has taken a territory, who is out, and on a finished game who won<br>この手番で領土を占領したか、誰が敗退したか、終了時に誰が勝ったか |
| `rng` | The random's state after everything drawn so far<br>それまでの抽選をすべて終えたときの乱数の状態 |

A territory is a number, its place in `TENKA_TERRITORIES` (0 to 41). A card is
a number too: 0 to 41 the card of that territory, 42 and 43 the wild cards. A
seat is 0 for the first name given.

領土は `TENKA_TERRITORIES` での位置を示す番号（0〜41）で表します。カードも番号で表し、0〜41が対応する領土のカード、42と43がワイルドカードです。最初に指定した名前の席は0です。

### Moves / 手の種類

| Move / 手 | When / 使う場面 |
| --- | --- |
| `{ kind: "place", territory, armies }` | Reinforcing: one army, or all still waiting. Setting up by hand: one army<br>増援では1部隊、または残りすべてを置きます。手動の初期配置では1部隊を置きます |
| `{ kind: "trade", cards }` | Reinforcing: three cards that make a set (`setsIn(hand)`)<br>増援で、セットになる3枚を交換します（`setsIn(hand)`） |
| `{ kind: "attack", from, to, dice }` | Attacking: one throw, of one to three dice<br>攻撃で、ダイスを1〜3個振ります |
| `{ kind: "blitz", from, to }` | Attacking: throw every die allowed until it is decided<br>攻撃で、振れる限りのダイスを使い、決着がつくまで振ります |
| `{ kind: "occupy", armies }` | After taking a territory: how many move in<br>領土を占領した後、進める部隊数を指定します |
| `{ kind: "endAttack" }` | Stop attacking and fortify<br>攻撃を終え、補強に移ります |
| `{ kind: "fortify", from, to }` then `{ kind: "shift", armies }` | One move between joined territories, which ends the turn<br>つながっている領土の間で1回移動し、手番を終えます |
| `{ kind: "endTurn" }` | Fortifying: end the turn without moving<br>補強で移動せずに手番を終えます |

```ts
import { battleLosses, cardKind, setsIn, tradeValue } from "@johnmorrisdotca/tenka";

battleLosses([6, 3, 2], [5, 3]); // → { attackerLost: 1, defenderLost: 1 }
[cardKind(0), cardKind(1), cardKind(2), cardKind(43)]; // → ["land", "sea", "air", "wild"]
setsIn([0, 1, 2, 43]).length; // → 4
[tradeValue(0), tradeValue(5), tradeValue(6)]; // → [4, 15, 20]
```

## Taps on a map / 地図上のタップ

`tapTerritory(game, choice, territory)` says what a press on a territory means
now, and returns the next choice and the move to make, if the press is one.
`marksFor(game, choice)` says what to light up. That is all a board needs to
be played by touch, and it is what the table itself uses.

`tapTerritory(game, choice, territory)` は、領土のタップが今何を意味するかを判断し、次の選択状態と、手を進めるタップならその手を返します。`marksFor(game, choice)` は強調表示する領土を返します。この二つで盤面をタップして遊べます。テーブルもこの二つを使います。

```ts
import { NO_CHOICE, marksFor, playTenka, startTenka, tapTerritory } from "@johnmorrisdotca/tenka";

const start = startTenka(10, ["Ann", "Ben", "Cho"], 2026)!;
const attacking = playTenka(start, { kind: "place", territory: 1, armies: 4 })!;

const tapped = tapTerritory(attacking, NO_CHOICE, 1);
tapped.move; // → null
tapped.choice.from; // → 1
marksFor(attacking, tapped.choice); // → { chosen: 1, reach: [0, 3, 4, 2], target: null }
```

Ben taps the Northwest Territory to attack from: no move yet, and the four neighbours
he could attack light up.

Ben が攻撃元としてノースウェスト準州をタップします。この時点では手は進まず、攻撃できる隣の四つの領土が強調表示されます。

## More examples / 追加の使用例

### What may be played now / 今できる手

`tenkaMoves(game)` lists every move the player to move may make; `playTenka` returns the next game, or `null` when the rules refuse a move, and leaves the game it was given alone:

`tenkaMoves(game)` は手番のプレイヤーができるすべての手を返します。`playTenka` は一手進めたゲームを返し、ルール上できない手には `null` を返します。元のゲームは変わりません。

```ts
import { continentsHeld, playTenka, reinforcementFor, startTenka, tenkaMoves, territoriesHeld } from "@johnmorrisdotca/tenka";

const game = startTenka(10, ["Ann", "Ben", "Cho"], 2026)!;
tenkaMoves(game).length; // → 28
territoriesHeld(game.owners, 0); // → 14
reinforcementFor(game.owners, 0); // → 4
continentsHeld(game.owners, 0); // → []
playTenka(game, { kind: "place", territory: 0, armies: 99 }); // → null
```

### Press a territory / 領土をタップする

`tapTerritory` says what a press on a territory means now and what to light up, so a board of your own can be played by touch without knowing a rule:

`tapTerritory` は、領土をタップしたときの意味と、強調表示する領土を示します。独自の盤面でも、ルールを組み込まずにタップで遊べます。

```ts
import { NO_CHOICE, marksFor, playTenka, startTenka, tapTerritory } from "@johnmorrisdotca/tenka";

const attacking = playTenka(startTenka(10, ["Ann", "Ben", "Cho"], 2026)!, { kind: "place", territory: 1, armies: 4 })!;
const tapped = tapTerritory(attacking, NO_CHOICE, 1);
tapped.choice.from; // → 1
marksFor(attacking, tapped.choice).reach; // → [0, 3, 4, 2]
```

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

A turn that took a territory ends with a card. Three cards that make a set
(three of a kind, one of each kind, or any two with a wild card) are traded
for armies while reinforcing, and the sets rise in value as the game goes on.
With five cards or more you must trade. Take a player's last territory and
they are out, and their cards are yours.

The game ends when one player holds the world, or at the end of its last
round, when the player holding the most territories wins, the most armies
breaking a tie, and a tie on both shared.

| Rule | Value | Constant |
| --- | --- | --- |
| Players | 2 to 6 | `TENKA_FEWEST_PLAYERS`, `TENKA_MOST_PLAYERS` |
| Starting armies, for 2, 3, 4, 5 and 6 players | 40, 35, 30, 25, 20 | `TENKA_STARTING_ARMIES` |
| Armies a turn brings | 1 for every 3 territories, 3 at least | `TENKA_TERRITORIES_PER_ARMY`, `TENKA_LEAST_REINFORCEMENT` |
| Dice | up to 3 attacking, up to 2 defending | `TENKA_ATTACK_DICE`, `TENKA_DEFEND_DICE` |
| Cards | 42, one for each territory, and 2 wild | `TENKA_DECK`, `TENKA_WILD_CARDS` |
| What a set is worth | 4, 6, 8, 10, 12, 15, then 5 more each time | `TENKA_TRADE_VALUES`, `TENKA_TRADE_STEP` |
| A card of the set showing a territory you hold | 2 more armies, placed there | `TENKA_TERRITORY_CARD_BONUS` |
| You must trade with | 5 cards or more | `TENKA_MUST_TRADE_AT` |
| Lengths of game, in rounds | 10, 20, 60 | `TENKA_LENGTHS`: `TENKA_SHORT_ROUNDS`, `TENKA_MEDIUM_ROUNDS`, `TENKA_WORLD_ROUNDS` |

### The continents / 大陸

| Continent | Territories | Ways in | Armies for holding it | Key |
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

### Europe

A second map, played by the same rules: forty-nine territories in eleven
regions, from Scotland to Turkey and from Norway to Morocco. It is the board
of the classic game of Europe as a graph, exactly: the same named areas
(Scotland, Normandy, Lombardy, the Kingdom of Sicily, the Republic of
Novgorod, Rusland, Galicia and the rest), the same eighty-two borders on land,
and the same nineteen routes across the water. Start a game on it with
`startTenka(rounds, players, seed, placing, "europe")`; the game says
`map: "europe"`, and every rule reads that map.

The list of what touches what is `scripts/europe-edges.mjs`, written out by
hand; `pnpm map europe` draws the territories from real geography so that
they have exactly those borders, and refuses to write if they do not, and
`tenkaEurope.test.ts` holds the finished map to the list again, written out a
second time there by name.

The regions are Tenka's own, since that board has none; each is worth what its
size and the ways into it say:

| Region | Territories | Ways in | Armies for holding it | Key |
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

### What a game is / ゲームのデータ

A `TenkaGame` holds everything, as plain data:

| Field | What it is |
| --- | --- |
| `seed`, `players`, `rounds`, `placing` | The table: all that is ever kept, with `moves` |
| `moves` | Every move made, in order: the game's whole record |
| `round`, `toPlay`, `phase`, `first` | Where the game is: the round from 1, the seat to move, the part of the turn, who plays first each round |
| `owners`, `armies` | For each territory, who holds it (a seat, or `TENKA_NEUTRAL`) and with how many armies |
| `hands`, `deck`, `discards`, `trades` | The cards in each seat's hand, those still to draw and those traded in, and how many sets have been traded |
| `reserve`, `setUpLeft` | Armies waiting to be placed this turn, and starting armies still to place by hand |
| `occupying`, `shifting` | The territory just taken and the least that must move in; the two territories of a fortifying move waiting for a number |
| `lastRoll`, `lastTrade`, `lastDraw`, `lastOut` | What just happened, for a table to show |
| `conquered`, `out`, `winners` | Whether this turn has taken a territory, who is out, and on a finished game who won |
| `rng` | The random's state after everything drawn so far |

A territory is a number, its place in `TENKA_TERRITORIES` (0 to 41). A card is
a number too: 0 to 41 the card of that territory, 42 and 43 the wild cards. A
seat is 0 for the first name given.

### Moves / 手の種類

| Move | When |
| --- | --- |
| `{ kind: "place", territory, armies }` | Reinforcing: one army, or all still waiting. Setting up by hand: one army |
| `{ kind: "trade", cards }` | Reinforcing: three cards that make a set (`setsIn(hand)`) |
| `{ kind: "attack", from, to, dice }` | Attacking: one throw, of one to three dice |
| `{ kind: "blitz", from, to }` | Attacking: throw every die allowed until it is decided |
| `{ kind: "occupy", armies }` | After taking a territory: how many move in |
| `{ kind: "endAttack" }` | Stop attacking and fortify |
| `{ kind: "fortify", from, to }` then `{ kind: "shift", armies }` | One move between joined territories, which ends the turn |
| `{ kind: "endTurn" }` | Fortifying: end the turn without moving |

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

## More examples / 追加の使用例

### What may be played now / 今できる手

`tenkaMoves(game)` lists every move the player to move may make; `playTenka` returns the next game, or `null` when the rules refuse a move, and leaves the game it was given alone:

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

```ts
import { NO_CHOICE, marksFor, playTenka, startTenka, tapTerritory } from "@johnmorrisdotca/tenka";

const attacking = playTenka(startTenka(10, ["Ann", "Ben", "Cho"], 2026)!, { kind: "place", territory: 1, armies: 4 })!;
const tapped = tapTerritory(attacking, NO_CHOICE, 1);
tapped.choice.from; // → 1
marksFor(attacking, tapped.choice).reach; // → [0, 3, 4, 2]
```

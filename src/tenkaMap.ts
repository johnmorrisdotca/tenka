import type {
  TenkaContinent,
  TenkaContinentKey,
  TenkaGame,
  TenkaMap,
  TenkaMapKey,
  TenkaOwner,
  TenkaTerritoryData,
} from "./tenka.types.ts";
import { TENKA_EUROPE_TERRITORY_DATA } from "./tenkaEurope.data.ts";
import { TENKA_TERRITORY_DATA } from "./tenkaWorld.data.ts";

/**
 * TENKA'S WORLD, as the rules read it: forty-two territories, their
 * neighbours by land and by sea, and six continents with what holding each
 * is worth. The graph is the classic world-conquest board's, exactly: the
 * same forty-two territories, the same eighty-three pairs that touch or are
 * joined by a sea link (`scripts/classic-edges.mjs`, which `tenkaClassic.test.ts`
 * holds the map to), the same six continents and bonuses. The territories,
 * their names and their neighbours are written by `scripts/map.mjs` from
 * Natural Earth (`tenkaWorld.data.ts`); the continents' bonuses are the classic
 * ones, set here by hand:
 *
 *   North America   9 territories   5
 *   South America   4 territories   2
 *   Europe          7 territories   5
 *   Africa          6 territories   3
 *   Asia           12 territories   7
 *   Australia       4 territories   2
 */
const WORLD_CONTINENTS: readonly Omit<TenkaContinent, "territories">[] = [
  { key: "northAmerica", name: "North America", kanji: "北米", bonus: 5 },
  { key: "southAmerica", name: "South America", kanji: "南米", bonus: 2 },
  { key: "europe", name: "Europe", kanji: "欧州", bonus: 5 },
  { key: "africa", name: "Africa", kanji: "阿州", bonus: 3 },
  { key: "asia", name: "Asia", kanji: "亜州", bonus: 7 },
  { key: "australia", name: "Australia", kanji: "豪州", bonus: 2 },
];

/**
 * EUROPE'S ELEVEN REGIONS, the continents of the Europe map. The map is the classic Europe board's as a graph, exactly
 * (forty-nine territories, eighty-two borders on land and nineteen routes across the water, `scripts/europe-edges.mjs`);
 * that board has no regions, so these are this package's own, sized the way the world's continents are: by how many
 * territories a region has and how many other territories touch it (its ways in). `tenkaEurope.test.ts` counts both.
 *
 *   Britain and Ireland            4 territories   4 ways in   2
 *   The Nordic Countries           4 territories   8           3
 *   Iberia                         6 territories   5           3
 *   The Maghreb                    3 territories   4           2
 *   France                         4 territories   8           3
 *   Germany and the Low Countries  5 territories   7           4
 *   Central Europe                 4 territories  10           3
 *   Italy                          4 territories   5           2
 *   The Balkans and Turkey         5 territories   5           3
 *   Poland and the Baltic          5 territories  10           4
 *   Eastern Europe                 5 territories   7           4
 */
const EUROPE_REGIONS: readonly Omit<TenkaContinent, "territories">[] = [
  { key: "britishIsles", name: "Britain and Ireland", kanji: "英愛", bonus: 2 },
  { key: "scandinavia", name: "The Nordic Countries", kanji: "北欧", bonus: 3 },
  { key: "iberia", name: "Iberia", kanji: "イベリア", bonus: 3 },
  { key: "maghreb", name: "The Maghreb", kanji: "マグリブ", bonus: 2 },
  { key: "france", name: "France", kanji: "仏", bonus: 3 },
  { key: "germany", name: "Germany and the Low Countries", kanji: "独", bonus: 4 },
  { key: "centralEurope", name: "Central Europe", kanji: "中欧", bonus: 3 },
  { key: "italy", name: "Italy", kanji: "伊", bonus: 2 },
  { key: "balkans", name: "The Balkans and Turkey", kanji: "南東欧", bonus: 3 },
  { key: "baltic", name: "Poland and the Baltic", kanji: "波", bonus: 4 },
  { key: "easternEurope", name: "Eastern Europe", kanji: "東欧", bonus: 4 },
];

/** A map as the rules read it, made from its territories and its continents' names and bonuses. */
function mapOf(
  key: TenkaMapKey,
  name: string,
  kanji: string,
  territories: readonly TenkaTerritoryData[],
  rows: readonly Omit<TenkaContinent, "territories">[],
): TenkaMap {
  const continents = rows.map((row) => ({
    ...row,
    territories: territories.flatMap((territory, at) => (territory.continent === row.key ? [at] : [])),
  }));
  return {
    key,
    name,
    kanji,
    territories,
    continents,
    neighbours: territories.map((territory) => [...territory.land, ...territory.sea]),
  };
}

/** Every map a game may be played on, by key.
 *
 * @example
 * ```ts
 * import { TENKA_MAPS } from "@johnmorrisdotca/tenka";
 * console.log(TENKA_MAPS);
 * ```
 */
export const TENKA_MAPS: Readonly<Record<TenkaMapKey, TenkaMap>> = {
  world: mapOf("world", "The World", "世界", TENKA_TERRITORY_DATA, WORLD_CONTINENTS),
  europe: mapOf("europe", "Europe", "欧州", TENKA_EUROPE_TERRITORY_DATA, EUROPE_REGIONS),
};

/** The maps in the order a set-up offers them: the world first, the usual one.
 *
 * @example
 * ```ts
 * import { TENKA_MAP_LIST } from "@johnmorrisdotca/tenka";
 * console.log(TENKA_MAP_LIST);
 * ```
 */
export const TENKA_MAP_LIST: readonly TenkaMapKey[] = ["world", "europe"];

/** The map a game is played on: the one it was started on, and the world for a game saved before there was a choice.
 *
 * @param game - The current native game state.
 * @returns The map a game is played on: the one it was started on, and the world for a game saved before there was a choice.
 * @example
 * ```ts
 * import { startTenka, tenkaMapOf } from "@johnmorrisdotca/tenka";
 *
 * const game = startTenka(10,["Seat 1","Seat 2"],42)!;
 * console.log(tenkaMapOf(game).key);
 * ```
 */
export function tenkaMapOf(game: Pick<TenkaGame, "map"> | TenkaMapKey | undefined): TenkaMap {
  const key = typeof game === "string" ? game : game?.map;
  return key !== undefined && Object.hasOwn(TENKA_MAPS, key) ? TENKA_MAPS[key] : TENKA_MAPS.world;
}

const WORLD = TENKA_MAPS.world;

/**
 * The map an argument names, and the world for anything that is not one: these functions are handed to an
 * array's `map` and `filter` (`deck.map(cardKind)`), which pass an index where the map would go.
 *
 * @param map - The native world or Europe map to use.
 * @returns The map an argument names, and the world for anything that is not one: these functions are handed to an array's `map` and `filter` (`deck.map(cardKind)`), which pass an index where the map would go.
 * @example
 * ```ts
 * import { boardOf } from "@johnmorrisdotca/tenka";
 *
 * console.log(boardOf("europe").key);
 * ```
 */
export function boardOf(map: unknown): TenkaMap {
  return typeof map === "object" && map !== null && "territories" in map && "neighbours" in map
    ? (map as TenkaMap)
    : WORLD;
}

/** The world's territories: the map a game is played on unless it says otherwise.
 *
 * @example
 * ```ts
 * import { TENKA_TERRITORIES } from "@johnmorrisdotca/tenka";
 * console.log(TENKA_TERRITORIES);
 * ```
 */
export const TENKA_TERRITORIES = WORLD.territories;

/** How many territories the world has: forty-two.
 *
 * @example
 * ```ts
 * import { TENKA_TERRITORY_COUNT } from "@johnmorrisdotca/tenka";
 * console.log(TENKA_TERRITORY_COUNT);
 * ```
 */
export const TENKA_TERRITORY_COUNT = TENKA_TERRITORIES.length;

/** The world's six continents, each with the territories in it.
 *
 * @example
 * ```ts
 * import { TENKA_CONTINENTS } from "@johnmorrisdotca/tenka";
 * console.log(TENKA_CONTINENTS);
 * ```
 */
export const TENKA_CONTINENTS: readonly TenkaContinent[] = WORLD.continents;

/** A continent of a map by its key.
 *
 * @param key - The continent identifier, or null to show the whole map.
 * @param map - The native world or Europe map to use.
 * @returns A continent of a map by its key.
 * @example
 * ```ts
 * import { tenkaContinent } from "@johnmorrisdotca/tenka";
 *
 * console.log(tenkaContinent("europe").bonus);
 * ```
 */
export function tenkaContinent(key: TenkaContinentKey, map: TenkaMap = WORLD): TenkaContinent {
  return boardOf(map).continents.find((continent) => continent.key === key)!;
}

/** A territory's neighbours, by land and by sea.
 *
 * @param territory - The native territory index.
 * @param map - The native world or Europe map to use.
 * @returns A territory's neighbours, by land and by sea.
 * @example
 * ```ts
 * import { tenkaNeighbours } from "@johnmorrisdotca/tenka";
 *
 * console.log(tenkaNeighbours(0));
 * ```
 */
export function tenkaNeighbours(territory: number, map: TenkaMap = WORLD): readonly number[] {
  return boardOf(map).neighbours[territory] ?? [];
}

/** Whether two territories are neighbours, by land or by sea.
 *
 * @param a - The first territory index.
 * @param b - The second territory index.
 * @param map - The native world or Europe map to use.
 * @returns Whether two territories are neighbours, by land or by sea.
 * @example
 * ```ts
 * import { areNeighbours } from "@johnmorrisdotca/tenka";
 *
 * console.log(areNeighbours(0,1));
 * ```
 */
export function areNeighbours(a: number, b: number, map: TenkaMap = WORLD): boolean {
  return tenkaNeighbours(a, map).includes(b);
}

/** Whether a number is a territory of the map.
 *
 * @param territory - The native territory index.
 * @param map - The native world or Europe map to use.
 * @returns Whether a number is a territory of the map.
 * @example
 * ```ts
 * import { isTerritory } from "@johnmorrisdotca/tenka";
 *
 * console.log(isTerritory(42));
 * ```
 */
export function isTerritory(territory: number, map: TenkaMap = WORLD): boolean {
  return Number.isInteger(territory) && territory >= 0 && territory < boardOf(map).territories.length;
}

/** The continents a seat holds every territory of.
 *
 * @param owners - The territory owners in native map order.
 * @param seat - The zero-based player seat.
 * @param map - The native world or Europe map to use.
 * @returns The continents a seat holds every territory of.
 * @example
 * ```ts
 * import { continentsHeld, startTenka } from "@johnmorrisdotca/tenka";
 *
 * const game = startTenka(10,["Seat 1","Seat 2"],42)!;
 * console.log(continentsHeld(game.owners,0).map(c=>c.key));
 * ```
 */
export function continentsHeld(
  owners: readonly TenkaOwner[],
  seat: TenkaOwner,
  map: TenkaMap = WORLD,
): TenkaContinent[] {
  return boardOf(map).continents.filter((continent) =>
    continent.territories.every((territory) => owners[territory] === seat),
  );
}

/** Every territory of the same owner reachable from this one through that owner's own territories, in order; never the territory itself.
 *
 * @param owners - The territory owners in native map order.
 * @param from - The source territory index.
 * @param map - The native world or Europe map to use.
 * @returns Every territory of the same owner reachable from this one through that owner's own territories, in order; never the territory itself.
 * @example
 * ```ts
 * import { connectedOwn, startTenka } from "@johnmorrisdotca/tenka";
 *
 * const game = startTenka(10,["Seat 1","Seat 2"],42)!;
 * console.log(connectedOwn(game.owners,game.owners.findIndex(owner=>owner===0)));
 * ```
 */
export function connectedOwn(owners: readonly TenkaOwner[], from: number, map: TenkaMap = WORLD): number[] {
  const seat = owners[from];
  const seen = new Set<number>([from]);
  const queue = [from];
  while (queue.length > 0) {
    const at = queue.shift()!;
    for (const next of tenkaNeighbours(at, map)) {
      if (!seen.has(next) && owners[next] === seat) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  seen.delete(from);
  return [...seen].sort((a, b) => a - b);
}

import { playTenka, startTenka, type TenkaGame, tenkaMoves } from "@johnmorrisdotca/tenka";

const game: TenkaGame = startTenka(20, ["You", "Kaze", "Yama"], 7)!;
const [move] = tenkaMoves(game);
console.log(game.owners.length, playTenka(game, move!)!.moves.length);

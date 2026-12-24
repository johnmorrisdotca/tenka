import { startTenka, tenkaFromJSON, tenkaToJSON } from "@johnmorrisdotca/tenka";

const game = startTenka(20, ["You", "Kaze", "Yama"], 7);
console.log(tenkaFromJSON(tenkaToJSON(game)) !== null);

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

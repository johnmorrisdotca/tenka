import "@johnmorrisdotca/tenka/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("tenka-table", {
    map: "world",
    seats: "3",
    rounds: "20",
    size: "medium",
  }),
}).mount("#world");

import "@johnmorrisdotca/tenka/element/define";

const table = document.createElement("tenka-table");
for (const [name, value] of Object.entries({
  map: "world",
  seats: "3",
  rounds: "20",
  size: "medium",
}))
  table.setAttribute(name, value);
document.querySelector("#world")!.append(table);

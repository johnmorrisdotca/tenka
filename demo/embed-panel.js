// The demo's "Put it in your page": Kazoku UI's embed panel, filled with this table's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { embedAddress, heightFor, snippet, USUAL, WIDTHS } from "./snippets.js";

export function mountPanel() {
  const panel = document.getElementById("embed-panel");
  const rows = {
    map: document.getElementById("embed-map"),
    seats: document.getElementById("embed-seats"),
    rounds: document.getElementById("embed-rounds"),
    size: document.getElementById("embed-size"),
  };
  const choices = { ...USUAL };
  const now = () => ({ ...choices, lang: document.documentElement.lang === "ja" ? "ja" : "en" });

  const refresh = () => {
    panel.setAttribute("lang", now().lang);
    for (const [key, row] of Object.entries(rows))
      for (const button of row.children)
        button.setAttribute("aria-pressed", String(button.dataset.value === choices[key]));
    panel.setAttribute("size", String(WIDTHS[choices.size]));
    panel.setAttribute("aspect", String(heightFor(choices) / WIDTHS[choices.size]));
    panel.openHref = embedAddress(now(), "");
    panel.update();
  };

  for (const [key, row] of Object.entries(rows))
    for (const button of row.children)
      button.addEventListener("click", () => {
        choices[key] = button.dataset.value;
        refresh();
      });

  panel.generate = ({ kind, preview }) => snippet(kind, now(), preview ? "" : undefined);
  /** The picture the code makes: the embed page itself, at the size chosen. */
  panel.preview = () => {
    const frame = document.createElement("iframe");
    frame.src = embedAddress(now(), "");
    frame.title = "Tenka";
    frame.width = String(WIDTHS[choices.size]);
    frame.height = String(heightFor(choices));
    frame.dataset.testid = "embed-preview";
    return frame;
  };
  panel.credits = () =>
    now().lang === "ja"
      ? "Tenka は MIT ライセンスのオープンソースです。"
      : "Tenka is open source under the MIT licence.";
  new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
  refresh();
}

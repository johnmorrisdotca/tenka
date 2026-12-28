// What every table test starts from: the built demo in `site/`, served to the
// page without a port, and the table's state read off the page.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { expect, test } from "@playwright/test";

import { TENKA_TERRITORIES } from "../dist/index.js";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".wasm": "application/wasm",
};

export const ROOT = '#table [data-testid="tk-root"]';
/** The table when it is a person's turn. */
export const WAITING = `${ROOT}[data-waiting="true"]`;

/** Serve the built demo at the configured test origin. `missing` names path prefixes to return as 404s. */
export async function serve(page, missing = []) {
  if (!existsSync(join(site, "index.html")))
    throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:table` does)");
  await page.route("/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file) || missing.some((start) => pathname.startsWith(start)))
      return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
    });
  });
}

/** Open the demo with a query and collect page errors. The computer moves at once unless the query says otherwise. */
export async function open(page, query = "?seed=7&delay=0&lang=en", lands = 42, missing = []) {
  const errors = [];
  // WebKit raises this notice when a size watcher is answered a frame later; nothing on the page is wrong.
  const NOTICE = "ResizeObserver loop completed with undelivered notifications.";
  page.on("pageerror", (error) => !String(error).includes(NOTICE) && errors.push(String(error)));
  page.on(
    "console",
    (message) => message.type() === "error" && !message.text().includes(NOTICE) && errors.push(message.text()),
  );
  await serve(page, missing);
  await page.goto(`/${query}`);
  await expect(page.locator(`${ROOT} .tk-land`)).toHaveCount(lands);
  return errors;
}

/** Tap, as a finger would where the page is touched and as a mouse where it is not. */
export async function tap(page, selector, options = {}) {
  const target = page.locator(selector).first();
  await target.scrollIntoViewIfNeeded();
  if (test.info().project.use.hasTouch === true) await target.tap(options);
  else await target.click(options);
}

/** Choose the page's language with the header's button. */
export async function speak(page, lang) {
  await tap(page, "header kazoku-language-picker button.opener");
  await tap(page, `kazoku-language-picker button[data-v="${lang}"]`);
  await page.keyboard.press("Escape");
}

/** The page links stand in the header on a desk and in the Menu on a phone. */
export async function pageLink(page, find) {
  const link = page.locator("header nav > a").and(find);
  if (await link.isVisible()) return link;
  await page.locator("header kazoku-menu.fam-menu .opener").click();
  return page.locator("header kazoku-menu.fam-menu a").and(find);
}

/** Press something in the header's Menu (a cloth, Help), then close it. */
export async function inMenu(page, selector) {
  await tap(page, "header kazoku-menu.fam-menu button.opener");
  await tap(page, `header kazoku-menu.fam-menu ${selector}`);
  await page.keyboard.press("Escape");
}

/** Look at a continent, or the whole world. */
export async function look(page, view) {
  await tap(page, `#table .tk-zoom [data-view="${view}"]`);
  await expect(page.locator(`#table .tk-zoom [data-view="${view}"]`)).toHaveAttribute("aria-pressed", "true");
}

/** Tap a territory's counter, as a person on a phone would: its continent first, so that the counter is large enough to hit. */
export async function tapLand(page, territory) {
  await look(page, TENKA_TERRITORIES[territory].continent);
  await tap(page, `${ROOT} .tk-counter[data-territory="${territory}"]`);
}

/** The table as the page shows it. */
export function state(page) {
  // A finger needs 44px; a mouse does not.
  return page.evaluate(
    (least) => {
      const q = (s) => document.querySelector(s);
      const all = (s) => [...document.querySelectorAll(s)];
      const box = (e) => e.getBoundingClientRect();
      const root = q('#table [data-testid="tk-root"]');
      return {
        lang: document.documentElement.lang,
        phase: root.dataset.phase,
        toPlay: Number(root.dataset.toPlay),
        waiting: root.dataset.waiting === "true",
        status: q('#table [data-testid="tk-status"]').textContent,
        controls: all('#table [data-testid="tk-controls"] button').map((b) => b.textContent),
        dice: q('#table [data-testid="tk-dice"]').textContent,
        // The numbers on the dice of the last throw, by side, as the table says they are (every die carries its face, drawn plain or dressed).
        faces: {
          attack: all("#table .tk-attack .tk-die").map((d) => Number(d.dataset.face)),
          defend: all("#table .tk-defend .tk-die").map((d) => Number(d.dataset.face)),
        },
        players: all('#table [data-testid="tk-player"]').map((p) => p.textContent),
        views: all("#table .tk-zoom button").map((b) => b.textContent),
        viewBox: q("#table .tk-map").getAttribute("viewBox"),
        lands: all("#table .tk-land").map((l) => ({
          owner: Number(l.dataset.owner),
          armies: Number(l.dataset.armies),
          name: l.querySelector("title")?.textContent ?? `no title: ${l.outerHTML.slice(0, 120)}`,
        })),
        seaLinks: all("#table .tk-sea-link").length,
        rings: all("#table .tk-ring").length,
        log: q('#table [data-testid="tk-log"]')?.textContent ?? "",
        note: q('#table [data-testid="tk-note"]')?.textContent ?? "",
        unreviewed: !q("#unreviewed").hidden,
        pitch: q('[data-say="pitch"]').textContent,
        pageWidth: document.documentElement.scrollWidth,
        windowWidth: window.innerWidth,
        // Anything to be tapped that is smaller than a fingertip. Links in running text are words, not targets; the map's counters are reached through a continent's view.
        small: all("button, input, select, textarea, summary, nav a, footer .family a")
          // The header's short links ("API") are as tall as a finger and at least 24px wide.
          .filter(
            (e) =>
              box(e).width > 0 &&
              !e.hidden &&
              (box(e).height < least || box(e).width < (e.matches("header nav a") ? 23.5 : least)),
          )
          .map(
            (e) =>
              `${e.dataset.testid ?? e.className ?? e.tagName} “${e.textContent.trim().slice(0, 20)}”: ${Math.round(box(e).width)}×${Math.round(box(e).height)}`,
          ),
      };
    },
    test.info().project.use.hasTouch === true ? 43.5 : 23.5,
  );
}

/** What holds in every state the table can be in: nothing wider than the screen, nothing too small to tap, nothing complained of. */
export async function sound(page, errors) {
  const s = await state(page);
  expect(s.pageWidth, "the page is no wider than the window").toBe(s.windowWidth);
  expect(s.small, "every target is large enough to hit").toEqual([]);
  expect(errors, "the page complained of nothing").toEqual([]);
  return s;
}

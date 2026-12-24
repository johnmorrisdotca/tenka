import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve, WAITING } from "./table.mjs";

const views = [
  { name: "table", url: "/?seed=7&lang=en", ready: WAITING },
  { name: "builder", url: "/builder.html?lang=en&seed=7", ready: "#bld-stage .tk-board" },
  { name: "embed", url: "/embed/?seed=7&lang=en&computers=none", ready: "tenka-table .tk-board" },
  { name: "docs", url: "/docs/index.html", ready: "main h1" },
];

test.use({ colorScheme: "light" });

for (const { name, url, ready } of views) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await serve(page);
      await page.goto(url);
      await expect(page.locator(ready)).toBeVisible();
    });

    test("has no automated accessibility violations", async ({ page }) => {
      // The preview frame of "Put it in your page" is the embed page, checked by itself below.
      const { violations } = await new AxeBuilder({ page }).options({ iframes: name !== "table" }).analyze();
      expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
    });

    test("matches the desktop screenshot", async ({ page }, info) => {
      test.skip(
        info.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
        "Uses Linux x64 Chromium fonts",
      );
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await expect(page).toHaveScreenshot(`${name}.png`);
    });
  });
}

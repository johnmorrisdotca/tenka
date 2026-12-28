// The page around the table: the family's header, the embed panel and the credit line.
import { expect, test } from "@playwright/test";
import { snippet, USUAL } from "../demo/snippets.js";
import { open, serve, speak, tap } from "./table.mjs";

test("Put it in your page follows the choices and the language, and shows the table", async ({ page }) => {
  const errors = await open(page, "?seed=7&delay=0&lang=en#embed-panel");
  const panel = page.locator("#embed-panel");
  await expect(panel.locator("pre")).toContainText(snippet("html", USUAL).split("\n")[1]);
  await tap(page, '#embed-map [data-value="europe"]');
  await expect(panel.locator("pre")).toContainText('map="europe"');
  await expect(page.frameLocator('[data-testid="embed-preview"]').locator(".tk-land").first()).toBeAttached();
  await speak(page, "ja");
  await expect(page.locator("#embed-title")).toHaveText("自分のページに入れる");
  await expect(panel.locator("pre")).toContainText('lang="ja"');
  await expect(page.locator('header nav > [data-say="pageApi"]')).toHaveText("API");
  expect(errors).toEqual([]);
});

for (const path of ["/", "/builder.html"]) {
  test(`${path} keeps the header and the content where they are in both languages`, async ({ page }) => {
    await serve(page);
    await page.goto(path);
    const box = () =>
      page.evaluate(() => [
        Math.round(document.querySelector("header").getBoundingClientRect().height),
        Math.round(document.querySelector("header").getBoundingClientRect().bottom),
      ]);
    await expect(page.locator("header .intro")).toBeVisible();
    const english = await box();
    await speak(page, "ja");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(await box()).toEqual(english);
  });
}

test("every page says what it is and where its pictures come from", async ({ page }) => {
  await serve(page);
  await page.goto("/");
  await expect(page.locator('footer a[href$="/tenka/blob/main/docs/the-map.md"]').first()).toBeVisible();
  for (const path of ["/builder.html", "/embed/"]) {
    await page.goto(path);
    await expect(page.locator("kazoku-page-credits")).toBeVisible();
  }
});

test("How to play explains the game in both languages, and Play brings the table back", async ({ page }) => {
  await serve(page);
  await page.goto("/?lang=en#how");
  const facts = page.locator("#how .fam-facts dd");
  await expect(facts).toHaveText(Array(6).fill(/[a-z]/));
  await speak(page, "ja");
  await expect(facts).toHaveText(Array(6).fill(/[ぁ-ん]/));
  await tap(page, '[data-family-tabs] [role="tab"][href="#play"]');
  await expect(page.locator("#table .tk-root")).toBeVisible();
});

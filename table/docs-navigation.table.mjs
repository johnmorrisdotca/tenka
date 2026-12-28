import { expect, test } from "@playwright/test";

import { pageLink, serve, speak } from "./table.mjs";

for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => error.message.startsWith("ResizeObserver loop") || errors.push(error.message));
    await serve(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    const docs = page.locator('header nav > [data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await speak(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await speak(page, "ja");
    await (await pageLink(page, page.locator('[data-say="pageDocs"]'))).click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => error.message.startsWith("ResizeObserver loop") || errors.push(error.message));
  await serve(page);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Tenka API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(100);
  await page.locator("#main-startTenka h3 a").click();
  await expect(page.locator("h1")).toContainText("startTenka");
  await expect(page.locator("main")).toContainText("rounds");
  await page.getByRole("button", { name: /Language/ }).click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await (await pageLink(page, page.getByRole("link", { name: "デモ", exact: true }))).click();
  await expect(page.locator("#table .tk-root")).toBeVisible();
  expect(errors).toEqual([]);
});

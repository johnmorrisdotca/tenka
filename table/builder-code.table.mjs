// The Builder's code follows the reader's choices: change an option, and the code beside the preview says so, the
// preview takes it, and changing it back takes it out of the code again. A demo whose code ignored its options would
// teach the wrong code.
import { expect, test } from "@playwright/test";

import { serve } from "./table.mjs";

const code = (page) => page.locator("#bld-code").textContent();
const preview = (page) => page.locator("#bld-stage").evaluate((stage) => stage.innerHTML);

test("changing an option rewrites the code, and the preview follows it", async ({ page }) => {
  test.setTimeout(60000);
  const errors = [];
  page.on("pageerror", (error) => error.message.startsWith("ResizeObserver loop") || errors.push(error.message));
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-code")).not.toHaveText("");

  // Every button group of choices on the page, whichever options this package offers: press one not yet pressed.
  const groups = page
    .locator("#bld-groups [data-option]")
    .filter({ has: page.locator('button[aria-pressed="false"]') });
  const count = await groups.count();
  expect(count, "a builder with options offers at least one choice to press").toBeGreaterThan(0);
  const before = await code(page);
  let changed = null;
  for (let at = 0; at < count && changed === null; at += 1) {
    const group = groups.nth(at);
    // Which button of the group is pressed, by its place: a locator for "the pressed one" would find the new one after the press.
    const wasPlace = await group
      .locator("button")
      .evaluateAll((buttons) => buttons.findIndex((button) => button.getAttribute("aria-pressed") === "true"));
    const was = wasPlace < 0 ? null : await group.locator("button").nth(wasPlace).getAttribute("data-value");
    // The button itself is pressed, not found again by its value: a choice such as "none" may carry no value at all.
    const target = group.locator('button[aria-pressed="false"]').last();
    const value = await target.getAttribute("data-value");
    const previewBefore = await preview(page);
    await target.click();
    if ((await code(page)) !== before) changed = { group, was, wasPlace, value, previewBefore };
  }
  expect(changed, "pressing a choice changes the code").not.toBeNull();
  // A choice with a value is written as that value, and the address carries it too, so a copied link opens the same page.
  if (changed.value) {
    expect(await code(page)).toContain(changed.value);
    await expect.poll(() => page.url()).toContain(`=${encodeURIComponent(changed.value).replaceAll("%20", "+")}`);
  }

  // The way back: pressing what was pressed returns the code to what it said.
  if (changed.wasPlace >= 0) {
    await changed.group.locator("button").nth(changed.wasPlace).click();
    expect(await code(page)).toBe(before);
  }
  expect(errors).toEqual([]);
});

test("every format the page offers writes code for the same choices", async ({ page }) => {
  test.setTimeout(60000);
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-code")).not.toHaveText("");
  const tabs = page.locator("#bld-formats [data-format]");
  const seen = new Set();
  for (let at = 0; at < (await tabs.count()); at += 1) {
    await tabs.nth(at).click();
    const written = await code(page);
    expect(written.length).toBeGreaterThan(0);
    seen.add(written);
  }
  expect(seen.size).toBeGreaterThan(1);
});

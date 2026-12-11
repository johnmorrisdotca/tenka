// The table's own tests: a real browser, real taps. `pnpm test:table` builds the demo and runs them.
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const port = Number(process.env.TENKA_TEST_PORT ?? "8901");
if (!Number.isInteger(port) || port < 8900 || port > 8924) {
  throw new Error("TENKA_TEST_PORT must be a port in the range 8900–8924.");
}

export default defineConfig({
  testDir: ".",
  testMatch: ["table/**/*.table.mjs", "e2e/**/*.demo.mjs"],
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  // Playwright fulfills this origin directly from site/. There is no listening server.
  use: { baseURL: `http://tenka.test:${port}`, reducedMotion: "reduce", locale: "en-US" },
  expect: { toHaveScreenshot: { animations: "disabled", caret: "hide", scale: "css" } },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});

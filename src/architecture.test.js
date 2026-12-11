import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** The Architecture tree (docs/ARCHITECTURE.md, linked from the README) names every source file, and nothing that is not one, so it cannot fall behind the code. */
describe("the Architecture tree", () => {
  it("names exactly the files under src/", () => {
    const doc = readFileSync("docs/ARCHITECTURE.md", "utf8");
    const tree = doc.slice(doc.indexOf("```text"), doc.indexOf("```", doc.indexOf("```text") + 7));
    const named = [...tree.matchAll(/[├└]── ([\w.-]+\.(?:ts|tsx|js|mjs))\b/g)].map((match) => match[1]).sort();
    const files = readdirSync("src", { recursive: true })
      .filter((path) => /\.(ts|tsx|js|mjs)$/.test(path) && !/\.(test|fixture)\./.test(path))
      .map((path) => path.split(/[\\/]/).at(-1))
      .sort();
    expect(named).toEqual(files);
  });
});

it("leaves strict checking on and explains any intentionally expected type error", () => {
  const files = readdirSync("src", { recursive: true }).filter((path) => /\.(ts|tsx)$/.test(path));
  for (const file of files) {
    const text = readFileSync(join("src", file), "utf8");
    expect(text, file).not.toMatch(/^\s*\/\/\s*@ts-nocheck\b/m);
    expect(text, file).not.toMatch(/^\s*\/\/\s*@ts-expect-error\s*:?[^\S\n]*$/m);
  }
});

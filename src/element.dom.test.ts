// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

import { defineTable, type TenkaTable } from "./element.ts";

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("the custom element's lifetime", () => {
  it("cancels computer moves on removal and runs one table when attached again", () => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    defineTable();
    const table = document.createElement("tenka-table") as TenkaTable;
    const onChange = vi.fn();
    table.options = { seed: 7, computers: [true, true, true], computerDelayMs: 20, record: false, onChange };
    document.body.append(table);
    const originalDeal = table.game;
    expect(originalDeal?.moves).toEqual([]);

    vi.advanceTimersByTime(20);
    expect(table.game?.moves).toHaveLength(1);
    expect(onChange).toHaveBeenCalledTimes(1);
    table.remove();
    vi.advanceTimersByTime(100);
    expect(table.game).toBeNull();
    expect(table.childElementCount).toBe(0);
    expect(onChange).toHaveBeenCalledTimes(1);

    document.body.append(table);
    expect(table.game).toEqual(originalDeal);
    vi.advanceTimersByTime(20);
    expect(table.game?.moves).toHaveLength(1);
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});

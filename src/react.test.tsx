// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TenkaMap, TenkaTable } from "./react.tsx";
import { playTenka } from "./tenka.ts";
import { TENKA_MAPS } from "./tenkaMap.ts";
import { startTenka } from "./tenkaStart.ts";

afterEach(cleanup);

describe("the React map", () => {
  it("reports the same territory by pointer and keyboard when enabled", async () => {
    const user = userEvent.setup();
    const game = startTenka(10, ["Ann", "Ben"], 7)!;
    const onTerritory = vi.fn();
    const { rerender } = render(<TenkaMap game={game} onTerritory={onTerritory} label="Conquest board" />);
    const map = within(screen.getByRole("group", { name: "Conquest board" }));
    expect(map.getAllByRole("button")).toHaveLength(TENKA_MAPS.world.territories.length);
    const alaska = map.getByRole("button", { name: `Alaska: ${game.armies[0]}` });

    await user.tab();
    expect(document.activeElement).toBe(alaska);
    await user.keyboard("{Escape}");
    expect(onTerritory).not.toHaveBeenCalled();
    await user.keyboard("{Enter} ");
    await user.click(alaska);
    expect(onTerritory.mock.calls).toEqual([[0], [0], [0]]);

    rerender(<TenkaMap game={game} label="Conquest board" />);
    expect(map.queryByRole("button")).toBeNull();
    expect(map.getByText(`Alaska: ${game.armies[0]}`)).toBeTruthy();
  });
});

describe("the React table", () => {
  it("plays with its original setup and the latest callback until its key changes", async () => {
    const user = userEvent.setup();
    const setup = { players: ["Ann", "Ben"], computers: [false, false], rounds: 10, seed: 7, record: false };
    const dealt = startTenka(setup.rounds, setup.players, setup.seed)!;
    const first = vi.fn();
    const latest = vi.fn();
    const { container, rerender, unmount } = render(<TenkaTable {...setup} key="first" onChange={first} />);
    const host = container.firstElementChild!;
    rerender(<TenkaTable {...setup} key="first" seed={99} map="europe" onChange={latest} />);

    const board = within(screen.getByRole("group", { name: "Map of the world" }));
    expect(board.getAllByRole("button")).toHaveLength(TENKA_MAPS.world.territories.length);
    const territory = dealt.owners.indexOf(dealt.toPlay);
    const { name } = TENKA_MAPS.world.territories[territory];
    await user.click(
      board.getByRole("button", { name: `${name}, ${dealt.players[dealt.toPlay]}, armies ${dealt.armies[territory]}` }),
    );
    expect(first).not.toHaveBeenCalled();
    expect(latest).toHaveBeenCalledExactlyOnceWith(playTenka(dealt, { kind: "place", territory, armies: 1 }));

    rerender(<TenkaTable {...setup} key="second" seed={99} map="europe" onChange={latest} />);
    expect(host.childElementCount).toBe(0);
    expect(screen.getByTestId("tk-board").querySelectorAll(".tk-land")).toHaveLength(
      TENKA_MAPS.europe.territories.length,
    );
    const secondHost = container.firstElementChild!;
    unmount();
    expect(secondHost.childElementCount).toBe(0);
  });
});

---
title: Project notes
section: explanation
order: 14
description: The roadmap and how the rules, maps and rendering fit together.
---

## Roadmap

- Other rule sets as options: secret missions, capitals, and a fixed card
  bonus.
- Maps of your own: the map as data, with a tool to draw one.
- A stronger computer player that plans a whole turn.
- Armies moving in, animated on the table. (The dice already tumble, dressed
  in Korokoro's.)
- A Vue wrapper, beside the React one and the tag.

Left out on purpose: play between devices, which needs a server (the moves
are made to be sent, and Itsutsu sends them); a command
line; and any name, art or wording of a published game. Tenka runs from a
static page and costs nothing to host.

Ideas and pull requests are welcome.

## Architecture

The rules, the map and the computer player are plain functions over plain data
with no DOM: a game is a value, and every move returns the next one. Drawing
the map is its own entry (`/ui` for plain DOM, `/element` for a tag, `/react`
for React, `/shapes` for the outlines), so a page that only wants the rules loads none of it.
Drawing the table's dice and cards with Korokoro and Toranpu is `/dressing`, the one entry that imports another package.

The [state and rules guide](state-and-random.md#source-layout) explains the source layout; [docs/ARCHITECTURE.md](../ARCHITECTURE.md) preserves the file-by-file tree.

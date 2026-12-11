# Agents: tenka

- **Ports.** The repo block is 8900–8924. Use 8900 for demo servers, 8901 for browser tests, 8902 for pictures and 8903–8924 for worktrees and other runs. Set `TENKA_TEST_PORT` to your assigned port for Playwright. The tests fulfill requests from `site/` through routes without starting a server. Name the port explicitly for your runs and check `lsof -iTCP:<port> -sTCP:LISTEN` first.
- **Gate.** Run `pnpm check` for Biome lint and formatting, strict TypeScript, build, Vitest with V8 coverage, the installed package smoke test and source file sizes. `pnpm lint` checks formatting and lint using the published kazoku-ui Biome config. `pnpm format` applies safe fixes.
- **Coverage.** Run `pnpm test:coverage` to measure lines, branches, functions and statements. The thresholds in `vitest.config.ts` may only rise.
- **Browser checks.** Run `pnpm test:table` for Playwright interactions and axe on the table, builder, embed and docs home. The desktop Chromium screenshots use the Linux Playwright image pinned in CI. Use the same image and `pnpm test:table table/views.table.mjs --project=chromium-desk --update-snapshots` to update them after an intentional visual change.

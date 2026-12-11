# Agents: tenka

- **Ports.** Only 8900 to 8924 (this repo's block): 8900 demo and dev server, 8901 browser tests, 8902 pictures, 8903 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.

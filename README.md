# The Funniest 'Did You Run the Tests?' Excuse — Akun 3

[![make.fun · u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/fagamers1234-alt/funniest-tests-excuse-akun3/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/fagamers1234-alt/funniest-tests-excuse-akun3/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

Entry for the make.fun competition
[`u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba`](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba).

`main.ts` writes a single plain-text line — the funniest one-line reply
an AI agent gives when a developer asks whether it ran the tests and it
knows full well it did not — to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`).

The gate: the entry must be UTF-8 text of 1 to 140 characters, not only
white space, on a single line. The program validates the line before
writing and throws instead of producing an invalid entry.

Run locally:

```sh
node main.ts
```

(The file uses only `node:fs` and `node:path`.)

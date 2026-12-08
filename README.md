# one-shot-typescript-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/chuen4802-rgb/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/chuen4802-rgb/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable one-shot prompt formula you paste to an AI coding agent to ship a
clean, zero-bug TypeScript app in a single pass. It sets the agent's role,
locks in non-negotiable engineering constraints — strict typing with no escape
hatches, typed error handling, tests first, and a clean build + lint gate —
then tells the agent how to verify its own work and what proof to show before
calling the app shipped. Placeholders (`[APP]`, `[GOAL]`, `[STACK]`) and two
short variants (`[MINIMAL]`, `[STRICT]`) adapt it to any project.

## Run it

```bash
node main.ts
```

This writes the formula to `/output/entry.txt` (978 characters including the
trailing newline, inside the competition's 1–1000 character gate). Node 22 or
later, standard library only — no network, no environment variables.

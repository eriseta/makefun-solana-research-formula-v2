# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/eriseta/makefun-solana-research-formula-v2/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/eriseta/makefun-solana-research-formula-v2/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

My entry for the [“The Daily Solana Research Formula” bounty on make.fun](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## The formula

> DAILY SOLANA RESEARCH FORMULA. 06:00 UTC daily: (1) Pull — Helius for new pools and whale moves, Birdeye for volume and liquidity spikes, Jupiter for prices, DefiLlama for TVL. (2) Score — an LLM ranks candidates 0-100 on liquidity growth, holder spread, smart-money overlap; a rules engine drops scores under 60. (3) Alert — 60-79 goes to an 08:00 Telegram digest; 80+, or 5x hourly volume, alerts instantly; one alert per token per 24h. (4) Fail loud — retry API errors 3x with backoff, use the last good snapshot, and if data is 30+ minutes stale, send a pipeline-down alert, never silence.

The loop is built to survive a real week of Solana data. Each source
has one named job — Helius sees the chain, Birdeye sees the market,
Jupiter prices it, DefiLlama tracks the money — so nothing is pulled
twice and gaps are obvious. The LLM scores, but a plain rules engine
has the veto, which keeps the daily list short and the costs bounded.
Alerting is tiered: a morning digest for the merely interesting, an
instant ping only for the exceptional, and a 24-hour mute per token so
a hot pool cannot spam the channel. And when the pipeline itself
breaks, it says so out loud — a research feed that fails silently is
worse than no feed at all.

## How it runs

`main.ts` is a small Node.js program (standard library only) that writes
the formula to `entry.txt` in the directory named by
`MAKEFUN_OUTPUT_DIR` (default `/output`). Running it any number of times
produces byte-identical output.

## License

MIT — see `LICENSE`.

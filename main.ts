// make.fun entry: "The Daily Solana Research Formula" — a program
// that prints exactly one text, rebuilt from scratch after the
// competition opened.
// Competition: u-cukimbekk-the-daily-solana-research-formula-6210d10f.
//
// The text is a practical AI workflow formula for automating daily
// Solana market research and alerting. Its loop has four steps: pull
// (each source has one named job — Helius sees the chain, Birdeye the
// market, Jupiter the prices, DefiLlama the money), score (an LLM
// ranks candidates while a plain rules engine holds the veto), alert
// (a morning digest for the merely interesting, an instant ping only
// for the exceptional, one alert per token per day), and fail loud
// (when the pipeline itself breaks, it says so — a research feed that
// fails silently is worse than no feed at all).
//
// The program writes the formula to entry.txt in MAKEFUN_OUTPUT_DIR
// (or /output), using only the Node.js standard library. Its output
// is fully deterministic: run it twice and the bytes are identical.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The formula in three parts — pulling the data, scoring it, and
// alerting on it, with a loud failure mode — joined into the exact
// submitted text.
const formulaFirst =
  'DAILY SOLANA RESEARCH FORMULA. 06:00 UTC daily: (1) Pull — Helius for new pools and whale ' +
  'moves, Birdeye for volume and liquidity spikes, Jupiter for prices, DefiLlama for TVL. (2) Score — ';
const formulaSecond =
  'an LLM ranks candidates 0-100 on liquidity growth, holder spread, smart-money overlap; a rules engine ' +
  'drops scores under 60. (3) Alert — 60-79 goes to an 08:00 Telegram digest; 80+, or 5x hourly volume, ';
const formulaThird =
  'alerts instantly; one alert per token per 24h. (4) Fail loud — retry API errors 3x with backoff, use ' +
  'the last good snapshot, and if data is 30+ minutes stale, send a pipeline-down alert, never silence.';
const formula = formulaFirst + formulaSecond + formulaThird;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, formula, 'utf8');
console.log(`Solana research formula written to ${entryPath}`);

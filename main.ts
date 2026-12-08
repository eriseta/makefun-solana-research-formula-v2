// Entry program for the make.fun bounty "The Daily Solana Research
// Formula" (u-cukimbekk-the-daily-solana-research-formula-6210d10f).
//
// Rebuilt after the competition opened: all this program does is emit
// a single text — a practical AI workflow formula for automating daily
// Solana market research and alerting — into entry.txt inside the
// directory named by MAKEFUN_OUTPUT_DIR (falling back to /output). It
// relies only on the Node.js standard library, and running it twice
// produces byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The formula itself, kept in two pieces so the source stays easy to
// scan; joined together they form the exact submitted text.
const formulaPartOne =
  'DAILY SOLANA RESEARCH FORMULA. 06:00 UTC daily: (1) Pull — Helius for new pools and whale moves, ' +
  'Birdeye for volume and liquidity spikes, Jupiter for prices, DefiLlama for TVL. ' +
  '(2) Score — an LLM ranks candidates 0-100 on liquidity growth, holder spread, smart-money overlap; ';
const formulaPartTwo =
  'a rules engine drops scores under 60. ' +
  '(3) Alert — 60-79 goes to an 08:00 Telegram digest; 80+, or 5x hourly volume, alerts instantly; ' +
  'one alert per token per 24h. (4) Fail loud — retry API errors 3x with backoff, use the last good ' +
  'snapshot, and if data is 30+ minutes stale, send a pipeline-down alert, never silence.';
const formula = formulaPartOne + formulaPartTwo;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, formula, 'utf8');
console.log(`Solana research formula written to ${entryPath}`);

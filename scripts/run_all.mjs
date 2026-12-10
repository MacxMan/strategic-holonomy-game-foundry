#!/usr/bin/env node
/**
 * UNIFIED FROZEN VERIFICATION RUNNER — STRATEGIC HOLONOMY GAME FOUNDRY
 * ====================================================================
 * Executes all 5 independent algorithmic game theory campaigns, verifies
 * frozen referee hash consistency, writes receipts/latest_verification.json,
 * and exits non-zero if any theorem, residual, or outer-wall check fails.
 *
 * Zero external dependencies — pure Node.js (>= 18).
 * Author: macxman
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { REFEREE_CONFIG, REFEREE_HASH } from "../src/core/refereeStats.mjs";
import { runCampaign1 } from "../src/campaign1_candogan_hodge_potential_games.mjs";
import { runCampaign2 } from "../src/campaign2_poincare_recurrence_mwu_divergence.mjs";
import { runCampaign3 } from "../src/campaign3_arrow_condorcet_social_choice_holonomy.mjs";
import { runCampaign4 } from "../src/campaign4_vcg_myerson_satterthwaite_budget_wall.mjs";
import { runCampaign5 } from "../src/campaign5_ppad_nash_vs_cce_complexity_wall.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const tStart = Date.now();

const runners = [
  { id: "campaign1", fn: runCampaign1 },
  { id: "campaign2", fn: runCampaign2 },
  { id: "campaign3", fn: runCampaign3 },
  { id: "campaign4", fn: runCampaign4 },
  { id: "campaign5", fn: runCampaign5 }
];

console.log("========================================================================");
console.log("  STRATEGIC HOLONOMY GAME FOUNDRY — FULL FROZEN VERIFICATION");
console.log(`  Suite: ${REFEREE_CONFIG.suite} | Frozen Referee Hash: ${REFEREE_HASH}`);
console.log("========================================================================");

const results = [];
let passedCount = 0;

for (const r of runners) {
  const res = r.fn();
  const hashMatch = res.refereeHash === REFEREE_HASH;
  const ok = res.status === "VERIFIED" && hashMatch;
  if (ok) passedCount++;
  results.push({ id: r.id, hashMatch, ...res });
  console.log(`  [${ok ? "VERIFIED" : "FAILED  "}] ${res.campaign} (${res.elapsedMs} ms)`);
}

const totalElapsedMs = Date.now() - tStart;
const allPassed = passedCount === runners.length;

const receipt = {
  author: "macxman",
  suite: REFEREE_CONFIG.suite,
  refereeHash: REFEREE_HASH,
  refereeConfig: REFEREE_CONFIG,
  nodeVersion: process.version,
  verifiedCount: passedCount,
  totalCampaigns: runners.length,
  overallStatus: allPassed ? "ALL_VERIFIED" : "FAILED",
  totalElapsedMs,
  campaigns: results
};

const receiptsDir = path.join(repoRoot, "receipts");
fs.mkdirSync(receiptsDir, { recursive: true });
fs.writeFileSync(
  path.join(receiptsDir, "latest_verification.json"),
  JSON.stringify(receipt, null, 2) + "\n",
  "utf8"
);

console.log("------------------------------------------------------------------------");
console.log(`  SUMMARY: ${passedCount}/${runners.length} VERIFIED | Total time: ${totalElapsedMs} ms`);
console.log("  Receipt written to: receipts/latest_verification.json");
console.log("========================================================================");

if (!allPassed) process.exit(1);

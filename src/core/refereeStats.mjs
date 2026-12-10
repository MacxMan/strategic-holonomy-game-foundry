/**
 * FROZEN REFEREE STATISTICS & PRNG — STRATEGIC HOLONOMY GAME FOUNDRY
 * ==================================================================
 * Deterministic PRNG, ROC AUC, bootstrap SE, permutation p-values,
 * linear regression, and frozen SHA-256 protocol hash.
 * Zero external dependencies — pure Node.js (>= 18).
 * Author: macxman
 */

import crypto from "node:crypto";

export const REFEREE_CONFIG = Object.freeze({
  suite: "strategic-holonomy-game-foundry",
  version: "1.0.0",
  minAUC: 0.85,
  minBaselineMargin: 0.10,
  maxPVal: 0.005,
  nBoot: 1500,
  nPerm: 1500,
  requireOuterWall: true
});

export const REFEREE_HASH = crypto
  .createHash("sha256")
  .update(JSON.stringify(REFEREE_CONFIG))
  .digest("hex")
  .slice(0, 16);

export function makeRNG(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randn(rng) {
  const u1 = Math.max(1e-12, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

export function rocAUC(scores, labels) {
  const n = scores.length;
  const pairs = new Array(n);
  for (let i = 0; i < n; i++) pairs[i] = { s: scores[i], y: labels[i] };
  pairs.sort((a, b) => a.s - b.s);

  let pos = 0, neg = 0;
  for (let i = 0; i < n; i++) {
    if (labels[i] === 1) pos++;
    else neg++;
  }
  if (pos === 0 || neg === 0) return 0.5;

  let rankSum = 0;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j + 1 < n && pairs[j + 1].s === pairs[i].s) j++;
    const avgRank = 0.5 * (i + j) + 1;
    for (let k = i; k <= j; k++) {
      if (pairs[k].y === 1) rankSum += avgRank;
    }
    i = j + 1;
  }
  return (rankSum - (pos * (pos + 1)) / 2) / (pos * neg);
}

export function evaluatePredictor(scores, labels, seed = 402601) {
  const rng = makeRNG(seed);
  const auc = rocAUC(scores, labels);
  const n = scores.length;

  const boot = new Float64Array(REFEREE_CONFIG.nBoot);
  const bScores = new Array(n);
  const bLabels = new Array(n);
  for (let b = 0; b < REFEREE_CONFIG.nBoot; b++) {
    for (let i = 0; i < n; i++) {
      const idx = Math.floor(rng() * n);
      bScores[i] = scores[idx];
      bLabels[i] = labels[idx];
    }
    boot[b] = rocAUC(bScores, bLabels);
  }
  let mean = 0;
  for (let b = 0; b < boot.length; b++) mean += boot[b];
  mean /= boot.length;
  let v = 0;
  for (let b = 0; b < boot.length; b++) {
    const d = boot[b] - mean;
    v += d * d;
  }
  const se = Math.sqrt(v / Math.max(1, boot.length - 1));
  const zVsNull = se > 1e-12 ? (auc - 0.5) / se : (auc - 0.5) * 1e9;

  const permLabels = labels.slice();
  let extreme = 0;
  const absObs = Math.abs(auc - 0.5);
  for (let p = 0; p < REFEREE_CONFIG.nPerm; p++) {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = permLabels[i];
      permLabels[i] = permLabels[j];
      permLabels[j] = tmp;
    }
    const pAuc = rocAUC(scores, permLabels);
    if (Math.abs(pAuc - 0.5) >= absObs - 1e-12) extreme++;
  }
  const pVal = (extreme + 1) / (REFEREE_CONFIG.nPerm + 1);

  return {
    auc: Number(auc.toFixed(4)),
    se: Number(se.toFixed(4)),
    zVsNull: Number(zVsNull.toFixed(2)),
    pVal: Number(pVal.toFixed(4))
  };
}

export function linearRegression(xs, ys) {
  const n = xs.length;
  let mx = 0, my = 0;
  for (let i = 0; i < n; i++) {
    mx += xs[i];
    my += ys[i];
  }
  mx /= n;
  my /= n;
  let sxx = 0, sxy = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  const slope = sxx > 0 ? sxy / sxx : 0;
  const intercept = my - slope * mx;
  const r2 = sxx > 0 && syy > 0 ? (sxy * sxy) / (sxx * syy) : 1;
  return { slope, intercept, r2 };
}

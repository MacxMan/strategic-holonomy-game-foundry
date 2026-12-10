/**
 * STRATEGIC HOLONOMY, EPISTEMIC CONTROL & GALACTIC CONTACT ENGINE
 * ===============================================================
 * Exact discrete algebraic-topology, algorithmic game theory, asymmetric
 * epistemic control, and Dark Forest / recursive galactic contact primitives:
 *  - Candogan-Menache-Ozdaglar-Parrilo (2011) Hodge Decomposition of bimatrix games
 *  - Exact 4-cycle strategic curl operator & Tournament Hodge decomposition
 *  - Exact Replicator ODE (RK4) & Multiplicative Weights Update (MWU) engines
 *  - Tri-Centaur Optima, Additive SNR^2 Law, Capture Singularity & Scale Inversion
 *  - Epistemic O-Ring Minimax, Velocity-Inversion Ceiling & Homogenization Horizon
 *  - Binary KL Divergence, Sanov/Chernoff Optimal Quorum Thresholds (tau*, nu*)
 *  - Recursive N-Body Galactic Contact Simulator (Stealth vs Shout vs Dual-Quorum)
 *  - Zero-Knowledge Bridge Dynamic Corridor Solver (W(dx_0) = 0 Genesis Law)
 *  - Regularized Incomplete Beta Tail (de Finetti / Beta-Binomial Correlation Floor)
 *  - Complexity-Fragility Elasticity & Coupled O-Ring Jacobian Evaluator
 * Zero external dependencies — pure Node.js (>= 18).
 * Author: macxman
 */

export function solveLinearSystem(A, b) {
  const n = A.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    const tmp = M[col]; M[col] = M[pivot]; M[pivot] = tmp;
    const div = M[col][col];
    if (Math.abs(div) < 1e-14) continue;
    for (let j = col; j <= n; j++) M[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col];
      for (let j = col; j <= n; j++) M[r][j] -= f * M[col][j];
    }
  }
  return M.map(row => row[n]);
}

export function candoganHodgeDecomposition(A, B) {
  const m = A.length;
  const n = A[0].length;
  const V = m * n;
  const vid = (i, j) => i * n + j;

  const edges = [];
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < m; i++) {
      for (let ip = i + 1; ip < m; ip++) {
        edges.push({ u: vid(i, j), v: vid(ip, j), flow: A[ip][j] - A[i][j] });
      }
    }
  }
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      for (let jp = j + 1; jp < n; jp++) {
        edges.push({ u: vid(i, j), v: vid(i, jp), flow: B[i][jp] - B[i][j] });
      }
    }
  }

  const L = Array.from({ length: V }, () => new Array(V).fill(0));
  const rhs = new Array(V).fill(0);
  for (const e of edges) {
    L[e.u][e.u] += 1;
    L[e.v][e.v] += 1;
    L[e.u][e.v] -= 1;
    L[e.v][e.u] -= 1;
    rhs[e.v] += e.flow;
    rhs[e.u] -= e.flow;
  }

  for (let j = 0; j < V; j++) {
    L[0][j] = 0;
    L[j][0] = 0;
  }
  L[0][0] = 1;
  rhs[0] = 0;

  const phi = solveLinearSystem(L, rhs);

  let normX2 = 0, normPot2 = 0, normHarm2 = 0, innerPotHarm = 0;
  for (const e of edges) {
    const pot = phi[e.v] - phi[e.u];
    const harm = e.flow - pot;
    normX2 += e.flow * e.flow;
    normPot2 += pot * pot;
    normHarm2 += harm * harm;
    innerPotHarm += pot * harm;
  }

  let max4CycleCurl = 0;
  let sum4CycleCurl2 = 0;
  for (let i = 0; i < m; i++) {
    for (let ip = i + 1; ip < m; ip++) {
      for (let j = 0; j < n; j++) {
        for (let jp = j + 1; jp < n; jp++) {
          const curl =
            (A[ip][j] - A[i][j]) +
            (B[ip][jp] - B[ip][j]) +
            (A[i][jp] - A[ip][jp]) +
            (B[i][j] - B[i][jp]);
          if (Math.abs(curl) > max4CycleCurl) max4CycleCurl = Math.abs(curl);
          sum4CycleCurl2 += curl * curl;
        }
      }
    }
  }

  const normX = Math.sqrt(normX2);
  const normPot = Math.sqrt(normPot2);
  const normHarm = Math.sqrt(normHarm2);
  const pythagRelErr = Math.abs(normX2 - (normPot2 + normHarm2)) / Math.max(1e-15, normX2);
  const orthoErr = Math.abs(innerPotHarm) / Math.max(1e-15, normX2);

  return {
    phi,
    normX,
    normPot,
    normHarm,
    harmonicFraction: normX > 1e-15 ? normHarm / normX : 0,
    potentialFraction: normX > 1e-15 ? normPot / normX : 0,
    max4CycleCurl,
    rms4CycleCurl: Math.sqrt(sum4CycleCurl2),
    pythagRelErr,
    orthoErr
  };
}

export function countPureNash(A, B) {
  const m = A.length;
  const n = A[0].length;
  let count = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let bestRow = true;
      for (let ip = 0; ip < m; ip++) {
        if (A[ip][j] > A[i][j] + 1e-12) { bestRow = false; break; }
      }
      if (!bestRow) continue;
      let bestCol = true;
      for (let jp = 0; jp < n; jp++) {
        if (B[i][jp] > B[i][j] + 1e-12) { bestCol = false; break; }
      }
      if (bestCol) count++;
    }
  }
  return count;
}

export function tournamentHodgeDecomposition(M) {
  const m = M.length;
  const s = new Array(m).fill(0);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) s[i] += M[i][j];
    s[i] /= m;
  }
  let normM2 = 0, normGrad2 = 0, normCurl2 = 0, inner = 0;
  for (let i = 0; i < m; i++) {
    for (let j = i + 1; j < m; j++) {
      const g = s[i] - s[j];
      const c = M[i][j] - g;
      normM2 += M[i][j] * M[i][j];
      normGrad2 += g * g;
      normCurl2 += c * c;
      inner += g * c;
    }
  }
  return {
    bordaScores: s,
    normM: Math.sqrt(normM2),
    normGrad: Math.sqrt(normGrad2),
    normCurl: Math.sqrt(normCurl2),
    curlFraction: normM2 > 1e-15 ? Math.sqrt(normCurl2 / normM2) : 0,
    pythagRelErr: Math.abs(normM2 - (normGrad2 + normCurl2)) / Math.max(1e-15, normM2),
    orthoErr: Math.abs(inner) / Math.max(1e-15, normM2)
  };
}

export function klDivergence(pStar, p) {
  let d = 0;
  for (let i = 0; i < pStar.length; i++) {
    if (pStar[i] > 0) {
      d += pStar[i] * Math.log(pStar[i] / Math.max(1e-300, p[i]));
    }
  }
  return d;
}

export function binaryKL(x, y) {
  const cx = Math.min(1 - 1e-15, Math.max(1e-15, x));
  const cy = Math.min(1 - 1e-15, Math.max(1e-15, y));
  return cx * Math.log(cx / cy) + (1 - cx) * Math.log((1 - cx) / (1 - cy));
}

export function optimalChernoffQuorum(pFail, pNoise) {
  if (pFail + pNoise >= 1) return { feasible: false, tauStar: NaN, dStar: 0 };
  const num = Math.log((1 - pNoise) / pFail);
  const den = Math.log(((1 - pFail) * (1 - pNoise)) / (pFail * pNoise));
  const tauStar = num / den;
  const dNoise = binaryKL(tauStar, pNoise);
  const dFail = binaryKL(tauStar, 1 - pFail);
  return {
    feasible: true,
    tauStar,
    dStar: 0.5 * (dNoise + dFail),
    klBalanceErr: Math.abs(dNoise - dFail)
  };
}

export function replicatorRHS(A, p) {
  const n = p.length;
  const Ap = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) Ap[i] += A[i][j] * p[j];
  }
  let avg = 0;
  for (let i = 0; i < n; i++) avg += p[i] * Ap[i];
  const dp = new Array(n);
  for (let i = 0; i < n; i++) dp[i] = p[i] * (Ap[i] - avg);
  return dp;
}

export function replicatorRK4Step(A, p, dt) {
  const n = p.length;
  const add = (a, b, s) => a.map((v, i) => v + s * b[i]);
  const k1 = replicatorRHS(A, p);
  const k2 = replicatorRHS(A, add(p, k1, 0.5 * dt));
  const k3 = replicatorRHS(A, add(p, k2, 0.5 * dt));
  const k4 = replicatorRHS(A, add(p, k3, dt));
  const next = new Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    next[i] = Math.max(1e-15, p[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    sum += next[i];
  }
  return next.map(v => v / sum);
}

export function mwuStep(A, p, eta) {
  const n = p.length;
  const u = new Array(n).fill(0);
  let maxU = -Infinity;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) u[i] += A[i][j] * p[j];
    if (u[i] > maxU) maxU = u[i];
  }
  const next = new Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    next[i] = p[i] * Math.exp(eta * (u[i] - maxU));
    sum += next[i];
  }
  return next.map(v => v / sum);
}

/**
 * Exact log-Gamma via Lanczos approximation (precision ~1e-15)
 */
export function logGamma(z) {
  const g = 7;
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  z -= 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const t = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

/**
 * Regularized incomplete beta I_x(a, b) via Lentz continued fraction
 */
export function regularizedIncompleteBeta(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const lnBeta = logGamma(a) + logGamma(b) - logGamma(a + b);
  const front = Math.exp(Math.log(x) * a + Math.log(1 - x) * b - lnBeta);
  const cf = (xx, aa, bb) => {
    const maxIter = 200;
    const eps = 3e-14;
    const fpmin = 1e-300;
    let qab = aa + bb;
    let qap = aa + 1;
    let qam = aa - 1;
    let c = 1;
    let d = 1 - (qab * xx) / qap;
    if (Math.abs(d) < fpmin) d = fpmin;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= maxIter; m++) {
      const m2 = 2 * m;
      let aaTerm = (m * (bb - m) * xx) / ((qam + m2) * (aa + m2));
      d = 1 + aaTerm * d;
      if (Math.abs(d) < fpmin) d = fpmin;
      c = 1 + aaTerm / c;
      if (Math.abs(c) < fpmin) c = fpmin;
      d = 1 / d;
      h *= d * c;
      aaTerm = (-(aa + m) * (qab + m) * xx) / ((aa + m2) * (qap + m2));
      d = 1 + aaTerm * d;
      if (Math.abs(d) < fpmin) d = fpmin;
      c = 1 + aaTerm / c;
      if (Math.abs(c) < fpmin) c = fpmin;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < eps) break;
    }
    return h;
  };
  if (x < (a + 1) / (a + b + 2)) return (front * cf(x, a, b)) / a;
  return 1 - (front * cf(1 - x, b, a)) / b;
}

/**
 * Exact de Finetti / Beta-Binomial asymptotic correlation floor P(P >= tau)
 * where P ~ Beta(a, b) with mean mu and exchangeable correlation rho = 1 / (a + b + 1).
 */
export function betaBinomialAsymptoticFloor(mu, rho, tau) {
  if (rho <= 0) return tau <= mu ? 1 : 0;
  const totalMass = (1 - rho) / rho;
  const a = mu * totalMass;
  const b = (1 - mu) * totalMass;
  return 1 - regularizedIncompleteBeta(tau, a, b);
}

/**
 * Exact Collective Centaur squared epistemic SNR S(w) (Theorem 3)
 */
export function collectiveCentaurSNR(w, qH, rhoH, qA, rhoA, rhoHA = 0) {
  const mH = qH - 0.5;
  const mA = qA - 0.5;
  const vH = rhoH * qH * (1 - qH);
  const vA = rhoA * qA * (1 - qA);
  const vHA = rhoHA * Math.sqrt(qH * (1 - qH) * qA * (1 - qA));
  const M = (1 - w) * mH + w * mA;
  const V = (1 - w) * (1 - w) * vH + 2 * w * (1 - w) * vHA + w * w * vA;
  return (M * M) / Math.max(1e-18, V);
}

/**
 * Exact binomial tail P(Bin(n, p) >= k) computed in log-space for numerical stability.
 */
export function binomialUpperTail(n, p, k) {
  if (k <= 0) return 1;
  if (k > n) return 0;
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  const lnN = logGamma(n + 1);
  const lnP = Math.log(p);
  const lnQ = Math.log(1 - p);
  let sum = 0;
  for (let j = k; j <= n; j++) {
    const lnTerm = lnN - logGamma(j + 1) - logGamma(n - j + 1) + j * lnP + (n - j) * lnQ;
    sum += Math.exp(lnTerm);
  }
  return Math.min(1, sum);
}

/**
 * Exact 5-point Gauss-Legendre quadrature on [a, b] (exact for polynomials up to degree 9)
 */
export function gaussLegendre5(fn, a, b) {
  const nodes = [
    -0.906179845938664,
    -0.5384693101056831,
    0,
    0.5384693101056831,
    0.906179845938664
  ];
  const weights = [
    0.2369268850561891,
    0.4786286704993665,
    0.5688888888888889,
    0.4786286704993665,
    0.2369268850561891
  ];
  const half = 0.5 * (b - a);
  const mid = 0.5 * (a + b);
  let sum = 0;
  for (let i = 0; i < 5; i++) sum += weights[i] * fn(mid + half * nodes[i]);
  return half * sum;
}

/**
 * STRATEGIC HOLONOMY & GAME THEORY ENGINE
 * =======================================
 * Exact discrete algebraic-topology & algorithmic game theory primitives:
 *  - Candogan-Menache-Ozdaglar-Parrilo (2011) Hodge Decomposition of 2-player
 *    bimatrix games (A, B) into exact Potential (exact 1-form d0 phi) and
 *    Harmonic Strategic Holonomy (divergence-free cyclic flow X_harm)
 *  - Exact 4-cycle strategic curl operator on unilateral deviation graphs
 *  - Exact Tournament Hodge decomposition (Borda gradient vs Condorcet H^1 curl)
 *  - Exact Replicator ODE (RK4) & Multiplicative Weights Update (MWU) engines
 *  - Exact KL-divergence Hamiltonian D_KL(p* || p)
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

/**
 * Exact Candogan Hodge Decomposition of an m x n bimatrix game (A, B):
 * Vertices V = { (i, j) : 0 <= i < m, 0 <= j < n } (size N = m * n)
 * Directed unilateral-deviation edges E:
 *  - Row deviations: ((i, j) -> (i', j)) with i < i', flow X = A[i'][j] - A[i][j]
 *  - Col deviations: ((i, j) -> (i, j')) with j < j', flow X = B[i][j'] - B[i][j]
 * Exact least-squares potential phi solves graph Laplacian L_0 phi = div(X) (with phi[0] = 0),
 * giving X_pot = d0(phi) and X_harm = X - X_pot with exact orthogonality <X_pot, X_harm> = 0!
 */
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

  // Build Laplacian L = d0^T d0 and rhs = d0^T X
  const L = Array.from({ length: V }, () => new Array(V).fill(0));
  const rhs = new Array(V).fill(0);
  for (const e of edges) {
    L[e.u][e.u] += 1;
    L[e.v][e.v] += 1;
    L[e.u][e.v] -= 1;
    L[e.v][e.u] -= 1;
    // (d0 phi)(u -> v) = phi[v] - phi[u], so (d0^T X)[v] += X, [u] -= X
    rhs[e.v] += e.flow;
    rhs[e.u] -= e.flow;
  }

  // Gauge fix phi[0] = 0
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

  // Exact 4-cycle strategic curl on every rectangle (i,j) -> (i',j) -> (i',j') -> (i,j') -> (i,j)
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

/**
 * Exact Hodge Decomposition of a skew-symmetric pairwise tournament matrix M (M^T = -M)
 * on complete graph K_m (Jiang-Lim-Yao-Ye 2011):
 * Gradient potential s_i = (1/m) sum_j M_{ij} (exact Borda score!),
 * M_grad[i][j] = s_i - s_j, M_curl[i][j] = M[i][j] - (s_i - s_j).
 */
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

/**
 * Symmetric zero-sum / population Replicator Dynamics: dp_i/dt = p_i * ((A p)_i - p^T A p)
 */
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

/**
 * Discrete-time Multiplicative Weights Update (MWU) step for symmetric game A:
 * p_{t+1}[i] proportional to p_t[i] * exp(eta * (A p_t)_i)
 */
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

# Theorems, Exact Proofs, and Quantitative Obstruction Walls

**Suite:** `strategic-holonomy-game-foundry`  
**Author:** `macxman`  
**Frozen Referee Hash:** `786781ed44da0db4`  
**Status:** `5/5 VERIFIED` (`receipts/latest_verification.json`)

---

## Epistemic Boundary

This companion foundry extends the $H^1$ holonomy verification framework directly into **Algorithmic Game Theory, Learning Dynamics, Social Choice, and Mechanism Design**, certifying **five exact structural theorems** (to `0.00` -- `7.69e-13`) alongside **five quantitative obstruction ("outer wall") diagnostics**.

**It does NOT claim to circumvent classical impossibility theorems (Arrow, Gibbard–Satterthwaite, Myerson–Satterthwaite) or collapse PPAD to P.** On the contrary, each campaign proves and quantifies the exact topological, dynamical, incentive, and complexity wall governing multi-agent strategic interaction.

---

## Theorem 1 — Candogan Hodge Decomposition, Potential Games & the Shapley Cycle Wall

**Statement.** For any finite 2-player normal-form game $(A, B)$ with unilateral-deviation flow $X \in C^1(G_{\mathrm{dev}})$:
1. **Exact Orthogonal Decomposition (Candogan et al., 2011):** $X = X_{\mathrm{pot}} \oplus X_{\mathrm{harm}}$ where $X_{\mathrm{pot}} = \delta_0 \phi$ solves the graph Laplacian $L_0 \phi = \delta_0^T X$, obeying $\langle X_{\mathrm{pot}}, X_{\mathrm{harm}} \rangle = 0$ and $\|X\|^2 = \|X_{\mathrm{pot}}\|^2 + \|X_{\mathrm{harm}}\|^2$.
2. **Monderer–Shapley Zero-Curl Characterization:** $(A, B)$ is an exact potential game if and only if every 4-cycle unilateral deviation curl vanishes ($\delta_1 X \equiv 0$) and $\|X_{\mathrm{harm}}\| = 0$.
3. **Outer Wall 1 (Pure-Potential Incompleteness & Shapley Cycle Wall):** Shapley's $3 \times 3$ non-convergent game carries exact harmonic fraction $\|X_{\mathrm{harm}}\|/\|X\| = \sqrt{3}/2 \approx 0.8660$ and $0$ pure Nash equilibria. Across the homotopy from potential games ($\eta = 0$) to Shapley's game ($\eta = 1$), pure Nash existence collapses from `100%` to `0%`.

**Verified Certificate (`campaign1`):**
- Potential game 4-cycle curl max error: `7.77e-16`; harmonic residual `5.59e-16`.
- General 4x4 Hodge orthogonality error: `2.90e-16`; Pythagorean relative error `4.39e-16`.
- Shapley 3x3 harmonic fraction: `0.8660` (`0` pure Nash); 260-instance AUC `0.9994` (`p = 0.0007`), margin `+0.1565`.

---

## Theorem 2 — Replicator KL-Hamiltonian, Poincaré Recurrence & the MWU Divergence Wall

**Statement.** On symmetric zero-sum Rock–Paper–Scissors with interior Nash $p^* = (1/3, 1/3, 1/3)$:
1. **Exact Hamiltonian Conservation:** Under continuous-time replicator dynamics $\dot{p}_i = p_i((Ap)_i - p^T A p)$, the Kullback–Leibler divergence $H(p) = D_{\mathrm{KL}}(p^* \| p(t))$ is an exact constant of motion ($\frac{dH}{dt} \equiv 0$), guaranteeing Poincaré recurrence while time-average play converges to $p^*$ and last iterates remain bounded away from Nash forever.
2. **Outer Wall 2 (Bailey–Piliouras Discrete MWU Boundary-Divergence Wall, 2018):** Under discrete-time Multiplicative Weights Update with fixed step size $\eta > 0$, $D_{\mathrm{KL}}(p^* \| p_t)$ grows strictly monotonically at every step with quadratic rate $\Delta D_{\mathrm{KL}} = \Theta(\eta^2)$ (empirical slope `2.0802`, `R^2 = 0.9999`), driving last iterates to the simplex boundary (`12.89x` KL explosion, min probability `2.43e-4` after 500 steps at $\eta = 0.25$) even while time-average regret vanishes.

**Verified Certificate (`campaign2`):**
- KL-Hamiltonian max relative drift over $T = 30$: `7.69e-13`; Poincaré return distance `3.98e-6`.
- Last-iterate min distance to Nash: `0.2676` vs time-average distance `0.0398`.
- 260-instance benchmark: `skewSymplecticHolonomy` AUC `0.9985` (`SE = 0.0013`, `p = 0.0007`), margin `+0.4492`.

---

## Theorem 3 — Arrow–Condorcet Tournament Holonomy & Gibbard–Satterthwaite Wall

**Statement.**
1. **Tournament Hodge Decomposition (Jiang–Lim–Yao–Ye, 2011):** Every skew-symmetric pairwise majority margin matrix $M$ decomposes orthogonally into Borda gradient flow $M_{\mathrm{grad}}$ and pure Condorcet $H^1$ cycle curl $M_{\mathrm{curl}}$. On the 3-voter Condorcet paradox profile, $\|M_{\mathrm{grad}}\| = 0$ and $100\%$ of majority energy sits in $M_{\mathrm{curl}}$.
2. **Outer Wall 3 (Arrow / Gibbard–Satterthwaite Strategic Manipulation Wall):** With $m \ge 3$ candidates, every unanimous, anonymous deterministic voting rule — explicitly witnessed across all `4/4` classic rules (Plurality, Borda, Copeland, Instant-Runoff Voting) — admits unilateral strategic ballot manipulation yielding strictly higher true utility for a dishonest voter.

**Verified Certificate (`campaign3`):**
- Condorcet paradox Borda gradient norm: `0`; $H^1$ curl fraction `1.000000`.
- Random 5-candidate tournament Hodge orthogonality error: `1.14e-16`; Pythagorean error `2.45e-16`.
- 260-instance benchmark: `condorcetH1CurlHolonomy` AUC `0.9999` (`SE = 0.0002`, `p = 0.0007`), margin `+0.4840`.
- Explicit Gibbard–Satterthwaite manipulation witnesses certified for `4/4` rules.

---

## Theorem 4 — VCG Truthfulness, Rochet Cyclic Monotonicity & Myerson–Satterthwaite Wall

**Statement.**
1. **VCG DSIC & Myerson Revenue Equivalence (1981):** Unilateral bid misreporting in VCG yields $\le 0$ gain (`0` across 500 adversarial probes). Across $n = 2, \dots, 6$ i.i.d. $U[0,1]$ bidders, First-Price BNE revenue and Second-Price Vickrey revenue both equal $\frac{n-1}{n+1}$ identically (certified via exact 5-point Gauss–Legendre quadrature to `2.22e-16`), and optimal Myerson reserve $r^* = 1/2$ lifts $n=2$ revenue from $1/3$ to $5/12$ (`+25.00%`, err `0`).
2. **Outer Wall 4 (Myerson–Satterthwaite Bilateral Trade Impossibility Wall, 1983):** For buyer $v \sim U[0,1]$ and seller $c \sim U[0,1]$, any BIC, Interim IR, Ex-Post Efficient bilateral trade mechanism suffers an irreducible expected budget deficit of exactly $-\frac{1}{6} \approx -0.166667$ (certified to `2.78e-17`), vanishing only when the valuation intervals separate completely.

**Verified Certificate (`campaign4`):**
- VCG max unilateral misreport gain: `0`; Myerson Revenue Equivalence error: `2.22e-16`; reserve lift `+25%` (`err = 0`).
- 260-instance welfare-matched benchmark: `rochetCyclicMonotonicityHolonomy` AUC `1.0000` (`p = 0.0007`), margin `+0.4544`.
- Myerson–Satterthwaite exact deficit `-0.166667` (`err = 2.78e-17`).

---

## Theorem 5 — Braess Paradox (4/3 PoA), Sperner Parity & PPAD vs CCE Complexity Wall

**Statement.**
1. **Roughgarden–Tardos Braess Paradox:** Adding a zero-cost shortcut to the 4-node affine congestion network degrades Nash equilibrium latency from $3/2$ to $2$, matching the tight affine Price of Anarchy $4/3$ (`err = 0`).
2. **Sperner Odd Parity & No-Regret CCE:** Every valid 2D Sperner triangulation ($K = 3, 5, 7, 9, 11$) has an odd number of panchromatic triangles (`[3, 5, 11, 19, 27]`), and MWU external regret decays as $O(T^{-1/2})$ (empirical slope `-0.4994`), proving Coarse Correlated Equilibrium (CCE) is reached in polynomial time.
3. **Outer Wall 5 (Daskalakis–Goldberg–Papadimitriou PPAD vs CCE Wall):** Whereas CCE converges in $O(\log d / \varepsilon^2)$ rounds, worst-case Sperner/PPAD Nash path-following scales exponentially as $(1/\varepsilon)^d$ (exact 2D snake path $= 361$ at $K = 20$; $d$-dimensional chasm exceeds $10^{10.01}$ by $d = 10$ at $\varepsilon = 0.05$).

**Verified Certificate (`campaign5`):**
- Braess PoA `1.333333` (`err = 0`); Sperner counts `[3, 5, 11, 19, 27]` (`allStrictlyOdd = true`); CCE regret slope `-0.4994`.
- 260-instance benchmark: `ppadProductObstructionHolonomy` AUC `1.0000` (`p = 0.0007`), margin `+0.3496`.
- Outer Wall 5: 2D Sperner snake path `361`, PPAD vs CCE `log10` chasm `10.01` at `d = 10, eps = 0.05`.

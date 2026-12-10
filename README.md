# Strategic Holonomy Game Foundry

Zero-dependency, deterministic companion verification suite extending discrete **`H^1` strategic holonomy** across **Algorithmic Game Theory, Learning Dynamics, Social Choice, and Mechanism Design**, certifying **five exact structural theorems** and **five quantitative obstruction ("outer wall") diagnostics**.

- **Author:** `macxman`
- **Status:** `5/5 VERIFIED` (`ALL_VERIFIED`)
- **Frozen Referee Hash:** `786781ed44da0db4`
- **Runtime:** ~2.5 seconds on Node.js >= 18 (zero external packages)
- **Preprint & Proofs:** [`docs/THEOREMS_AND_PROOFS.md`](docs/THEOREMS_AND_PROOFS.md) | [`docs/strategic_holonomy_game_obstructions.tex`](docs/strategic_holonomy_game_obstructions.tex)

---

## Epistemic Boundary (Read First)

This companion foundry certifies **exact Hodge-theoretic, Hamiltonian, social-choice, mechanism-design, and complexity invariants** (to `0.00` -- `7.69e-13`), **norm- and welfare-matched statistical benchmarks** (260 instances, 1,500 bootstrap resamples, 1,500 permutation draws per campaign), and **five quantitative outer walls**.

**It does NOT claim to bypass classical impossibility theorems (Arrow, Gibbard-Satterthwaite, Myerson-Satterthwaite) or collapse PPAD into P.** Every campaign deliberately constructs and measures the explicit mathematical wall governing strategic interaction.

---

## Quick Verification

```bash
node scripts/run_all.mjs
```

Running the unified harness executes all five independent campaigns, verifies frozen referee hash consistency (`786781ed44da0db4`), writes `receipts/latest_verification.json`, and exits non-zero if any exact identity, statistical threshold, or outer-wall check fails.

---

## Verified Campaigns & Outer Walls

| # | Campaign | Exact Certificate | Holonomy AUC (Margin) | Quantitative Outer Wall | Status |
|---|---|---|---|---|---|
| 1 | **Candogan Hodge & Shapley** | 4-cycle curl `7.77e-16`, ortho `2.90e-16`, Shapley harm `0.8660` | `0.9994` (`+0.1565`) | Potential-to-Shapley homotopy collapses pure Nash existence from `100%` to `0%` | `VERIFIED` |
| 2 | **Replicator KL & MWU Wall** | KL drift `7.69e-13`, Poincare return `3.98e-6`, avg `0.0398` | `0.9985` (`+0.4492`) | Bailey-Piliouras MWU divergence: `O(eta^2)` slope `2.0802`, `12.89x` KL explosion | `VERIFIED` |
| 3 | **Arrow-Condorcet Holonomy** | Condorcet grad `0`, `H^1` curl `1.0000`, ortho `1.14e-16` | `0.9999` (`+0.4840`) | Gibbard-Satterthwaite wall: `4/4` rules (Plurality, Borda, Copeland, IRV) manipulated | `VERIFIED` |
| 4 | **VCG & Myerson-Satterthwaite** | VCG gain `0`, RevEquiv `2.22e-16`, reserve lift `+25%` (`0`) | `1.0000` (`+0.4544`) | Myerson-Satterthwaite wall: exact bilateral deficit `-1/6` (`-0.166667`, err `2.78e-17`) | `VERIFIED` |
| 5 | **Braess PoA & PPAD vs CCE** | Braess PoA `4/3` (`0`), Sperner odd `[3..27]`, CCE `-0.4994` | `1.0000` (`+0.3496`) | PPAD vs CCE wall: 2D snake path `361` (`K=20`), `10^10.01` chasm at `d = 10, eps = 0.05` | `VERIFIED` |

All five campaigns achieve permutation `p = 0.0007` under the frozen referee protocol (`minAUC = 0.85`, `minBaselineMargin = 0.10`, `maxPVal = 0.005`, `requireOuterWall = true`).

---

## Repository Layout

```text
strategic-holonomy-game-foundry/
├── .github/workflows/verify.yml
├── CITATION.cff
├── LICENSE
├── README.md
├── package.json
├── docs/
│   ├── THEOREMS_AND_PROOFS.md
│   └── strategic_holonomy_game_obstructions.tex
├── receipts/
│   └── latest_verification.json
├── scripts/
│   └── run_all.mjs
└── src/
    ├── core/
    │   ├── gameTheoryEngine.mjs
    │   └── refereeStats.mjs
    ├── campaign1_candogan_hodge_potential_games.mjs
    ├── campaign2_poincare_recurrence_mwu_divergence.mjs
    ├── campaign3_arrow_condorcet_social_choice_holonomy.mjs
    ├── campaign4_vcg_myerson_satterthwaite_budget_wall.mjs
    └── campaign5_ppad_nash_vs_cce_complexity_wall.mjs
```

---

## Individual Campaign Commands

```bash
npm run verify:all
npm run campaign1
npm run campaign2
npm run campaign3
npm run campaign4
npm run campaign5
```

## License

MIT License. Copyright (c) 2026 `macxman`.

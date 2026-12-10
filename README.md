# Strategic Holonomy Game Foundry

**Rise, Crash, Loop, and Reckoning:** a zero-dependency, deterministic verification foundry uniting discrete **`H^1` strategic holonomy** with a **17-theorem Epistemic Control & Dark Forest / Galactic Contact Deterrence framework** along a single continuous parameter—**verifiable provenance (`gamma` in `[0, 1]`)**.

- **Author:** `macxman`
- **Status:** `5/5 VERIFIED` (`ALL_VERIFIED`)
- **Frozen Referee Hash:** `52c91c7b89661a2a`
- **Runtime:** ~2.7 seconds on Node.js >= 18 (zero external packages)
- **Full Proofs & ArXiv Preprint:** [`docs/THEOREMS_AND_PROOFS.md`](docs/THEOREMS_AND_PROOFS.md) | [`docs/strategic_holonomy_game_obstructions.tex`](docs/strategic_holonomy_game_obstructions.tex)

---

## The Five-Act Arc (Why This Repo Rises, Crashes, and Loops)

```text
  ACT I   [THE RISE, gamma > 0]       Tri-Centaur Optima (mu_C*, w*, phi*), Additive SNR^2,
          │                           Giant's Paradox & H^1 Hodge Potential Integration
          │                           --> First Crack: Capture Singularity c* = 20% & Shapley Cycle Wall
          ▼
  ACT II  [THE CRASH, gamma -> 0]     Velocity-Inversion Ceiling (0.0073 at z=50), Capability-Gap
          │                           Homogenization (10.74x faster collapse), O-Ring 100% Corner Attack,
          │                           & Discrete MWU O(eta^2) Boundary Explosion (11.17x KL)
          ▼
  ACT III [THE DARK FOREST, gamma=0]  Dead-Man's Broadcast Deterrence, KL-Optimal Dual Quorums,
          │                           Stealth-vs-Deterrence Horizon & 64-Civ Galactic Contact Sim
          │                           (100% Dual-Quorum survival vs 10.9% Stealth & 0% Shout)
          │                           --> Attribution Singularity (a*_attr = 0.50): provenance is inescapable
          ▼
  ACT IV  [THE LOOP BACK, 0 -> >0]    Zero-Knowledge Bridge (W(dx_0) = 0) widens trust 0 -> 1 in 5 epochs,
          │                           Sybil-Duality transparency log, & Re-Entry to Public Square
          │                           --> Double Wall: 4/4 Gibbard-Satterthwaite & -1/6 Bilateral Deficit
          ▼
  ACT V   [THE RECKONING]             Breaking our own idealizations: 5.30% Beta-Binomial floor (K -> inf),
                                      Fanatic Bridge Freeze (phi_F > 16.67%), Complexity Crash past K_peak=19.58,
                                      Coupled O-Ring det J < 0 Lock-In, & 10^10.05 PPAD vs CCE Chasm
```

Every act builds a rigorous survival or coordination victory, pushes it straight into its exact mathematical breaking point, and hands the survivor to the next act—closing the loop from public square (`gamma > 0`) down to Dark Forest blackout (`gamma = 0`), back up through the Zero-Knowledge Bridge (`gamma > 0`), and finally auditing the entire cycle against its own hidden assumptions.

---

## Epistemic Boundary (Read First)

This foundry certifies **exact analytical phase boundaries, cohomological Hodge identities, Chernoff quorum laws, and deterministic simulations** (with algebraic identities verified to `0.00` -- `2.62e-12`), **matched-null statistical benchmarks** (`260` instances, `1,500` bootstrap resamples, `1,500` permutation draws per act under frozen hash `52c91c7b89661a2a`), and **five explicit outer walls**.

**It does NOT claim to bypass classical impossibility theorems (Arrow, Gibbard-Satterthwaite, Myerson-Satterthwaite), collapse PPAD into P, or establish empirical calibration of human/LLM covariance matrices.** Every act deliberately maps the exact boundary where its own guarantees break.

---

## Quick Verification

```bash
node scripts/run_all.mjs
```

Running the unified harness executes all five acts, verifies frozen referee hash consistency (`52c91c7b89661a2a`), writes `receipts/latest_verification.json`, and exits non-zero if any exact theorem, simulation check, statistical threshold, or outer-wall check fails.

---

## Five-Act Verification Summary

| Act | Campaign | Exact Certificates | Referee AUC (Margin) | Quantitative Outer Wall | Status |
|---|---|---|---|---|---|
| I | **The Rise (`gamma > 0`)** | 4-cycle curl `8.88e-16`, Shapley `0.8660`, Additive `SNR^2` err `8.88e-16` (`3.3843`), Giant's Paradox `4.20 -> 1.61`, Fed `6.70x` | `1.0000` (`+0.4673`) | Capture Singularity `c* = 20%` (`r=4`) flips AI to drag; Shapley homotopy kills pure Nash `100% -> 0%` | `VERIFIED` |
| II | **The Crash (`gamma -> 0`)** | Velocity ceiling err `1.11e-16` (`0.0073` at `z=50`), Homog `10.74x` faster, O-Ring corner err `0`, RPS KL drift `2.62e-12` | `1.0000` (`+0.2454`) | Over-hardening Layer 1 gives `0` gain; discrete MWU `O(eta^2)` slope `2.08`, `11.17x` KL explosion | `VERIFIED` |
| III | **The Dark Forest (`gamma = 0`)** | `K*_deter` `0` err, Dual KL balance `3.89e-16` / `2.22e-16`, 64-civ Galactic Sim: Dual `100%` vs Stealth `10.9%` vs Shout `0%` | `1.0000` (`+0.4846`) | Attribution Singularity `a*_attr = 0.50`: impossible even at `K = 10,000` beacons (provenance inescapable) | `VERIFIED` |
| IV | **The Loop Back (`0 -> >0`)** | ZK Bridge `W(dx_0)=0` reaches `x=1.0` in `5` epochs, Sybil `-0.50` vs `+25`, Condorcet curl `1.0000`, VCG `0`, Myerson `3.33e-16` | `1.0000` (`+0.4804`) | `W(dx_0) > 0` freezes contact; re-entry hits `4/4` Gibbard-Satterthwaite & `-1/6` (`2.78e-17`) trade deficit | `VERIFIED` |
| V | **The Reckoning (Stress Walls)** | `rho=0.10` floor `5.30%` (`K -> inf`), `L=23` stacks restore exp decay, `K_peak=19.58` (elast `1.0000`), Braess `4/3`, CCE `-0.4999` | `1.0000` (`+0.4575`) | Fanatic freeze `phi_F > 16.67%` (`1409` rounds at `Lambda=0.999`), `det J = -0.08` Lock-In, `10^10.05` PPAD chasm | `VERIFIED` |

All five acts achieve permutation `p = 0.0007` under the frozen referee protocol (`minAUC = 0.85`, `minBaselineMargin = 0.10`, `maxPVal = 0.005`, `requireOuterWall = true`).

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
    ├── campaign1_rise_tri_centaur_hodge.mjs
    ├── campaign2_crash_velocity_oring_mwu.mjs
    ├── campaign3_dark_forest_contact_deterrence.mjs
    ├── campaign4_loop_zk_bridge_mechanisms.mjs
    └── campaign5_reckoning_adversarial_stress_walls.mjs
```

---

## Individual Act Commands

```bash
npm run verify:all
npm run campaign1   # Act I: The Rise (Tri-Centaur, Additive SNR^2 & H^1 Hodge)
npm run campaign2   # Act II: The Crash (Velocity, Homogenization, O-Ring & MWU)
npm run campaign3   # Act III: The Dark Forest (Dual Quorums & 64-Civ Galactic Contact Sim)
npm run campaign4   # Act IV: The Loop Back (ZK Bridge, Sybil Duality & Civic Loops)
npm run campaign5   # Act V: The Reckoning (Correlation, Fanatics, K_peak & PPAD Wall)
```

## License

MIT License. Copyright (c) 2026 `macxman`.

# Authoritative code paths

1. `getAreaContext` (`assets/app.js:802`) — raw values, fallbacks, territorial composites and eight KPI.
2. `blendScenarioWeights` (`assets/app.js:892`) — declared profile plus scenario target blending.
3. `portfolioLock` (`assets/app.js:882`) — lock-in and sunk-investment penalty.
4. `scorePortfolioForSubzone` (`assets/app.js:905`) — fit, effects, grouped aggregation, deterministic downside and risk.
5. `analyticalValue` (`assets/app.js:1084`) — full-precision field access with display fallback.
6. `assignFullPrecisionRanks` (`assets/app.js:1088`) — descending analytical rank and `1e−10` tie policy.
7. `buildDynamicScenarioData` (`assets/app.js:1110`) — six-alternative run, regret, dominance and preferred sets.
8. `applyBudgetFeasibility` (`assets/app.js:663`) — constrained exclusions, 6-point risk penalty and admissible re-ranking.
9. `getRawScenarioData` / `getScenarioData` (`assets/app.js:630`, `:718`) — branch selection between legacy precomputed and active dynamic data.

Non-authoritative projections: all files under `assets/explainability/`, UI formatting/renderers, RDF/typed-record exporters and AI support functions. They may expose or compare results but cannot determine a score or rank.


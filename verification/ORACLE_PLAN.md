# Proposed independent oracle architecture

The oracle will be Python and will not import JavaScript production logic or explainability modules.

```text
verification/
  schemas/execution_input.schema.json
  extract_execution_inputs.js       # data extraction only; no scoring
  audit_oracle/
    README.md
    models.py                        # typed manifest/result structures
    context.py                       # KPI/context formulas independently transcribed
    interventions.py                 # fit and contribution formulas
    scoring.py                       # grouped score/downside/risk
    ranking.py                       # precision/tie/preferred-set policy
    constraints.py                   # budget feasibility
    reference_engine.py              # orchestration and intermediate output
  compare_engine_vs_oracle.py
  invariants.py
  verify_all.py
```

Boundary rules:

- shared JSON data and schemas are permitted;
- no import, evaluation or translation of `scorePortfolioForSubzone` is permitted inside Python;
- engine and oracle receive the same canonical input manifest;
- extraction records raw source inputs and declared parameters, not downstream computed scores;
- comparisons begin at the first independently computed intermediate;
- missing authoritative intermediates are reported, never reconstructed from display fields;
- discrepancies create frozen fixtures before any production correction.

Planned oracle output follows the verification specification but uses honest names `downside_proxy` and `lower_tail_proxy`, with explicit aliases to current engine fields.


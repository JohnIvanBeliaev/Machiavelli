# Exact proposed implementation manifest — after review only

No authoritative model file is proposed for modification during verification implementation.

## Create

- `verification/schemas/execution_input.schema.json`
- `verification/extract_execution_inputs.js`
- `verification/audit_oracle/{README.md,models.py,context.py,interventions.py,scoring.py,ranking.py,constraints.py,reference_engine.py}`
- `verification/compare_engine_vs_oracle.py`
- `verification/invariants.py`
- `verification/property_tests.py`
- `verification/verify_all.py`
- `verification/gold_cases/G01…G16/{input.json,expected.json,HAND_CALCULATION.md}`
- `verification/mutations/` with eight one-defect operators and fixtures
- `verification/historical_cases/` for display ties, formatting rank loss, stochastic naming, cross-alternative contamination and weight realisation
- `verification/reports/latest_verification_report.md` (generated)

## Read only

- `assets/app.js`
- `assets/data/*.js`
- `assets/explainability/*.js`
- existing frozen evaluation manifests/exports

## Possible later instrumentation, only if required and separately approved

- extend `trace-collector.js` to expose missing already-computed intermediates;
- add extraction-only hooks to `app.js` without changing formulas.

No scoring rule, coefficient, scenario, rank rule, feasibility rule, ontology class, revision frontier or AI prompt will be changed by Phase 0.


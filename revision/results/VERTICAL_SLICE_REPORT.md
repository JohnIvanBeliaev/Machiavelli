# Phase 2 vertical-slice patch report

## 1. Selected case

RVS_QTSZ12_CLIMATE_TO_BALANCED_BASELINE: Verified non-tie priority transition; original winner has four components and clean traces.

## 2. State transition

- State A: `Climate-first / baseline`; preferred: `Deep green`.
- State B: `Balanced / baseline`; preferred fixed bundle: `Balanced`.
- Original `Deep green` moved from rank 1 to rank 4; risk 31.1590 -> 31.8546.

## 3. A-vs-B contrastive margin

- A: `Deep green`; B: `Balanced`.
- Margin before: 5.335164.
- Margin after: -8.418075.
- Delta margin: -13.753239.
- Reconciliation residual: 0.000e+0; valid: `true`.

## 4. Intervention structural states and decision roles

| Intervention | Structural status | Decision role | Weighted shift |
|---|---|---|---:|
| Shading + trees | KEPT | SUPPORT_WEAKENED | -7.689578 |
| Green corridors | KEPT | SUPPORT_WEAKENED | -6.526174 |
| Cool roof | KEPT | SUPPORT_WEAKENED | -2.257698 |
| District cooling | KEPT | SUPPORT_STRENGTHENED | 11.459523 |

## 5. Generated bounded candidates

| Candidate | Operation | Bundle | Risk | Rank | Feasible | Preferred |
|---|---|---:|---:|---:|---|---|
| deep_green__R01 | UNCHANGED | 4 | 31.8546 | 4 | true | NOT_PREFERRED |
| deep_green__R02 | REMOVE Shading + trees | 3 | 23.1724 | 4 | true | NOT_PREFERRED |
| deep_green__R03 | REMOVE Green corridors | 3 | 26.8644 | 4 | true | NOT_PREFERRED |
| deep_green__R04 | REMOVE Cool roof | 3 | 25.6084 | 4 | true | NOT_PREFERRED |
| deep_green__R05 | REMOVE District cooling | 3 | 18.3493 | 5 | true | NOT_PREFERRED |
| deep_green__R06 | SWAP Shading + trees -> HVAC upgrade | 4 | 31.5975 | 4 | true | NOT_PREFERRED |
| deep_green__R07 | SWAP Shading + trees -> Smart controls | 4 | 43.8261 | 1 | true | PREFERRED |
| deep_green__R08 | SWAP Shading + trees -> Envelope retrofit | 4 | 38.1323 | 4 | true | NOT_PREFERRED |
| deep_green__R09 | SWAP Green corridors -> HVAC upgrade | 4 | 35.6624 | 4 | true | NOT_PREFERRED |
| deep_green__R10 | SWAP Green corridors -> Smart controls | 4 | 47.8910 | 1 | true | PREFERRED |
| deep_green__R11 | SWAP Green corridors -> Envelope retrofit | 4 | 42.1972 | 1 | true | PREFERRED |
| deep_green__R12 | SWAP Cool roof -> HVAC upgrade | 4 | 33.6256 | 4 | true | NOT_PREFERRED |
| deep_green__R13 | SWAP Cool roof -> Smart controls | 4 | 45.8543 | 1 | true | PREFERRED |
| deep_green__R14 | SWAP Cool roof -> Envelope retrofit | 4 | 40.1604 | 2 | true | NOT_PREFERRED |
| deep_green__R15 | SWAP District cooling -> HVAC upgrade | 4 | 23.8574 | 4 | true | NOT_PREFERRED |
| deep_green__R16 | SWAP District cooling -> Smart controls | 4 | 36.5143 | 4 | true | NOT_PREFERRED |
| deep_green__R17 | SWAP District cooling -> Envelope retrofit | 4 | 31.6745 | 4 | true | NOT_PREFERRED |

## 6. Minimum-distance accepted revision set

- Outcome: `REVISION_SET_FOUND`.
- Minimum distance: 1.
- Complete accepted set: `deep_green__R07`, `deep_green__R10`, `deep_green__R11`, `deep_green__R13`.
- Human selection required: `true`.

No score-based tie-break selects a single design. Every tied minimum-distance accepted candidate is returned for human review.

## 7. Verification

All 17 candidate traces pass structural validation when validTraces equals candidate count. Independent-oracle verification is recorded separately in `candidate_verification.json`.

## 8. Boundaries

- `max_bundle_size = 4` is an experimental search-space boundary, not a professional planning rule.
- Priority-weighted paths are model-defined accounting, not evidence of real-world causal effect.
- ADJUST remains disabled.
- Physical translation remains `NOT_AVAILABLE`.

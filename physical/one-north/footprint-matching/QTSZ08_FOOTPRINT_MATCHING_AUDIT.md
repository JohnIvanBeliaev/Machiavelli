# QTSZ08 runtime records × machine-extracted footprints

## Boundary and method

This is a shadow-mode spatial audit. It does not change Machiavelli inputs, ranking, risk, or intervention eligibility.

- Runtime population: **270** building-like records assigned to `QTSZ08` in `assets/data/map-data.js`.
- Footprint source rows scanned: **9,678,497**.
- Candidate polygons in the declared QTSZ08 search envelope: **10,875**.
- Join rule: exact point-in-polygon only.
- Forbidden operations: nearest-neighbour assignment, name-based rescue, polygon aggregation, extent substitution, and intervention-eligibility assignment.

The candidate search envelope is the runtime-point bounding box padded by `0.01°` on every side. Counts below are exact for that declared candidate scope.

## Coverage and cardinality

| Result | Records | Share of 270 |
|---|---:|---:|
| At least one containing polygon | 102 | 37.7778% |
| Unmatched | 168 | 62.2222% |
| Exactly one containing polygon | 102 | 37.7778% |
| Multiple containing polygons | 0 | 0% |
| Clean one engine point ↔ one polygon | 30 | 11.1111% |
| Engine points on polygons shared with other runtime records | 72 | 26.6667% |

The 102 matched records resolve to only **46 unique polygons**. Of those, **16 polygons contain multiple runtime points**. Therefore point-in-polygon coverage must not be read as 102 independently identified physical buildings.

## Confidence distribution

For the 46 unique matched polygons:

| Statistic | Confidence |
|---|---:|
| Minimum | 0.6836 |
| P25 | 0.84475 |
| Median | 0.8790 |
| P75 | 0.91415 |
| P90 | 0.9360 |
| Maximum | 0.9545 |
| Mean | 0.87101 |

Confidence bands: 2 below 0.75; 12 from 0.75 to below 0.85; 14 from 0.85 to below 0.90; and 18 at or above 0.90.

## Source-family breakdown

| Runtime source family | Records | PIP matched | Clean high-confidence candidates | Total GFA m2 | Matched GFA m2 | Matched GFA |
|---|---:|---:|---:|---:|---:|---:|
| BEBR 2024 | 15 | 7 | 0 | 718,324 | 228,999 | 31.8796% |
| District model `Z*` | 2 | 2 | 1 | 40,951 | 40,951 | 100.0000% |
| District model `B*` | 246 | 90 | 18 | 2,891,471 | 1,094,515 | 37.8532% |
| Legacy BCA | 7 | 3 | 0 | 187,510 | 77,929 | 41.5599% |

## GFA coverage

- Runtime GFA total: **3,838,256 m2**.
- GFA represented by records with any PIP match: **1,442,394 m2 (37.5794%)**.
- Because no point has multiple containing polygons, single-polygon GFA coverage is the same.
- GFA represented by clean high-confidence canonical candidates: **382,402 m2 (9.9629%)**.

This is record-level GFA coverage, not footprint-derived GFA and not proof that a runtime record and polygon describe the same physical extent.

## High-confidence canonical-building candidates

The audit yields **19 candidates** using only this rule: exactly one containing polygon; that polygon contains exactly one runtime point; footprint confidence `>= 0.85`.

These are candidates for manual identity/extent verification, not accepted canonical buildings. The full list with IDs, names, GFA, polygon area, confidence, and footprint IDs is in `canonical-candidates.csv` and `qtsz08-footprint-audit.json`.

## Galaxis regression

Galaxis remains the golden regression case:

- engine record: `138522_159`;
- containing footprint: `6PH58Q2Q+2644`;
- confidence: `0.8765`;
- footprint area: `2,362.3753 m2`;
- regression result: **PASS**.

The population audit adds a crucial constraint: the same polygon also contains runtime records `B1165` and `B1168`. Galaxis is therefore preserved as a known **shared-polygon golden case**, not promoted to the clean canonical-candidate list. Its previously observed 2,362 m2 versus 8,419.54 m2 extent discrepancy also remains unresolved.

## Outputs

- `qtsz08-footprint-audit.json`: complete audit, including every unmatched record, shared polygon, and canonical candidate.
- `unmatched-records.csv`: all 168 unmatched runtime records.
- `canonical-candidates.csv`: all 19 clean high-confidence candidates.
- `tools/audit_qtsz08_footprint_matches.py`: reproducible population join.
- `tools/validate_qtsz08_footprint_audit.py`: population and Galaxis regression guard.

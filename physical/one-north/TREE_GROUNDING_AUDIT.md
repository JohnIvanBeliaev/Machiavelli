# One North tree grounding audit

## Authoritative observed boundary

- Source dataset: Trees.sg CSV, 696,228 rows in the existing aggregate build metadata.
- Spatial assignment: point-in-polygon against URA MP2019 subzone QTSZ08.
- Model-ready QTSZ08 count: 6,134 tree point records.
- The current authoritative build performs no duplicate-removal step. Therefore `duplicates removed = 0`; this is a documented pipeline property, not a claim that the source contains no repeated identifiers.
- Invalid coordinates reported by the aggregate build: 0 globally.

## Transformation and epistemic status

The 6,134 records become aggregate quantities, then `maturity_score`, then `tree_shade_proxy_score = 0.600`, and finally `input.treeShade`. The last two are model proxies, not physical measurements. No canopy polygon, canopy area, shadow geometry, solar position, or measured shade-area source is present.

## Reconciliation

| Stage | Count/value | Status |
|---|---:|---|
| Source CSV rows | 696,228 | REPORTED metadata |
| Invalid-coordinate rows | 0 | DERIVED by current build |
| Assigned to One North | 6,134 | DERIVED by PIP |
| Removed as duplicates | 0 | no deduplication in authoritative pipeline |
| Model-ready tree records | 6,134 | DERIVED |
| Trees per hectare | 30.62 | DERIVED |
| Tree shade proxy | 0.600 | MODEL_PROXY |
| Physical canopy/shade area | unavailable | NOT_AVAILABLE |

## Stop-gate conclusion

The available evidence supports a reproducible subzone count and the exact model transformation to `treeShade`. It does not support tree-level canopy geometry or physically simulated shade. Those remain outside this implementation slice.

# One North building / GFA audit — first pass

## Finding that blocks direct grounding

The candidate file `One-North_Buildings_with_Adjusted_Floors.csv` contains 231 unique object rows and useful footprint, height and floor fields. However, its `GFA_Calculated_sqm` field is dimensionally invalid:

`GFA_Calculated_sqm = Building_FootprintArea_sqm × Building_Height_m`

This equality holds for every populated calculated-GFA row within numerical tolerance. The result has units of cubic metres, not square metres. The labelled sum is 11,375,186.09 “m²”; a diagnostic `footprint × floors` calculation gives 3,268,140.08 m², a factor of 3.48 lower. Neither value is promoted to authoritative GFA.

Only 30 rows contain `GFA_BCA_sqm`, with a reported sum of 969,735 m². The remaining footprint objects require source and transformation verification.

## Current engine inventory

The current `MAP_DATA` assigns 270 building-like point records to QTSZ08 and aggregates all 270 into:

- `building_count = 270`;
- `total_gfa = 3,838,256 m²`;
- `median_eui = 73.7 kWh/m²/yr`.

Those 270 records are heterogeneous:

| Record family | Count | GFA sum in current map |
|---|---:|---:|
| BEBR 2024-style records | 15 | 718,324 m² |
| historical district model, `Z*` | 2 | 40,951 m² |
| historical district model, `B*` | 246 | 2,891,471 m² |
| augmented legacy BCA, `BCALEG_*` | 7 | 187,510 m² |

The 17-record One North baseline previously described in `E.districts` corresponds to 15 BEBR-style records plus two `Z*` records, whereas the current subzone runtime uses the full 270-record aggregate. Therefore “17 BCA buildings” and “270 BCA-linked buildings” are not interchangeable claims.

## Current computational consequence

`getAreaContext()` consumes the subzone summary as follows:

- median EUI becomes the EUI KPI;
- total GFA divided by subzone area becomes `gfaIntensity`;
- `gfaIntensity` contributes to `builtFormHeat` and `anthropogenicHeat`;
- these feed Heat and downstream intervention fits/effects;
- building count also controls the deterministic EUI interval spread and uncertainty proxy.

Thus mixed or invalid GFA provenance can reach Heat, uncertainty, risk and rank through more than one model-defined path. No numerical correction is made in this audit.

## Epistemic classification

- BCA workbook GFA fields: `SOURCE_REPORTED`, subject to row-level matching.
- Point-in-subzone assignment: `DERIVED_SPATIAL_JOIN`.
- URA zoning GPR: `SOURCE_REPORTED_ATTRIBUTE` after `DERIVED_SPATIAL_JOIN`.
- `footprint × floors`: `DERIVED_FLOOR_AREA_PROXY`, diagnostic only until floor provenance is established.
- `footprint × height` labelled as GFA: `INVALID_UNIT / NOT_ADMISSIBLE`.
- Complete One North footprint and GFA baseline: `NOT_AVAILABLE` at this stage.

## Required remediation before execution linkage

1. Produce row-level lineage from each of the 270 runtime records to its source table and source row.
2. Separate source-reported GFA from model-derived GFA.
3. Reconcile the 231 footprint objects against point records using stable identity plus spatial matching.
4. Validate floor counts and establish the intended floor-area formula.
5. Rebuild a shadow baseline and compare it against the frozen execution without changing `app.js`.

Until these checks pass, building/GFA evidence must not be presented as a verified physical baseline.

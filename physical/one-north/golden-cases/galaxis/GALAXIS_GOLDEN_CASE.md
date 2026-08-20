# Galaxis physical-building golden case

## Outcome

Galaxis is now represented as a typed physical evidence record bound in shadow mode to the frozen One North execution `mx-mt0b6m3l-4`. The model and its numerical outputs are unchanged.

The case verifies four facts without silently collapsing unlike entities:

- the engine and candidate table agree on reported GFA: **68,839 m2**;
- the engine coordinate is inside a machine-extracted footprint polygon of **2,362.38 m2** (`confidence = 0.8765`);
- the adjusted table reports **8,419.54 m2** as `Building_FootprintArea_sqm`;
- the reported footprint extents are not yet semantically reconciled.

The likely interpretation is that the polygon and table describe different extents, such as a tower/building mass and a wider building or development footprint. This is a hypothesis, not an asserted fact. The record therefore remains `PARTIALLY_GROUNDED_EXTENT_UNRECONCILED`.

## Admitted and rejected values

| Item | Status | Numerical model edge |
|---|---|---:|
| BCA GFA 68,839 m2 | source-reported; cross-source match | existing preprocessing only |
| BCA EUI 128.3 kWh/m2/yr | source-reported | existing preprocessing only |
| 2,362.38 m2 polygon | spatially linked machine footprint | forbidden |
| 8,419.54 m2 table footprint | lineage unverified | forbidden |
| 62 m / 18 floors | lineage unverified | forbidden |
| `GFA_Calculated_sqm = 522,011.52` | rejected: dimension is m3 | forbidden |
| 100 m height grid | scenario input, not building observation | forbidden |

## Execution boundary

The physical record links to `mx-mt0b6m3l-4` as `EVIDENCE_MEMBER_OF_EXECUTION_CONTEXT`. It does not claim that the geometry directly changes `risk` or `rank`, and it does not invent a per-building runtime contribution. Geometry remains map/provenance evidence until an explicit, validated physical-to-model transformation is authorized.

## Files

- `physical-building.json`: typed record, epistemic statuses, provenance, and shadow execution binding.
- `footprint-candidates.geojson`: the 144 machine footprints in the local audit window, ordered by point-to-boundary distance.
- `verification.json`: executable checks and the unresolved semantic-extent condition.
- `tools/build_galaxis_golden_case.py`: deterministic extraction/build step.
- `tools/validate_galaxis_golden_case.py`: regression guard.

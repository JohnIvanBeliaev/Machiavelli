# Physical revision grounding — Section 23 stop-gate report

## Delivered

1. An append-only, content-hashed `ExecutionStore` with addressable execution IDs.
2. Verification bound to `case_id`, SHA-256 `engine_hash`, canonical `configuration_hash`, trace validation and the frozen independent-oracle outputs.
3. Tests for overwrite rejection, record tampering, fake configuration PASS, engine/version binding and deterministic numerical replay.
4. A One North tree baseline with explicit epistemic statuses.
5. An executable transformation contract from tree point records to `input.treeShade`.
6. A physical-to-computational link from baseline `tree_shade_proxy_score = 0.600` to the selected winning Balanced execution and its downstream trace nodes.

## Selected execution

- Case: `QTSZ08__Balanced__baseline`.
- Alternative: `Balanced`.
- Execution ID: `mx-mt0b6m3l-4`.
- Formal risk rank: 1.
- Stored record hash: `72c173a696741432f5f533285ab64e767a375e56f78f04e1e2002a449c3950de`.
- Engine hash: `b2e2095a8c7702856eca30212c3b1123154ef403acbf2412aedb2f124b10cc76`.

## What is now defensible

For this frozen case, a reviewer can reopen an immutable execution by ID, validate its identity and engine binding, compare its outputs with the frozen oracle, and follow the exact model-defined path from One North's tree aggregate through `input.treeShade` to downstream contributions, scores and rank.

## What is not claimed

- The tree shade score is not measured physical shade or canopy area.
- Source-level duplicate absence has not been established; the authoritative aggregation performs no deduplication.
- This slice does not ground buildings, energy, carbon, mobility or economics.
- No LLM, agent authority, scoring formula or alternative bundle was changed.

## Stop gate

Section 23 is complete at the tree vertical-slice level. Per the specification, implementation stops before building grounding, design agents, LLM wiring or any model-calculation change.

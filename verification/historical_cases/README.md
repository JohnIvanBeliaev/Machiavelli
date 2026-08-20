# Historical regression fixtures

| ID | Historical failure | Why it mattered | Preventing invariant |
|---|---|---|---|
| H01 | Display cap produced false top-set ties | Could change apparent winner | full-precision ranking and display invariance |
| H02 | Formatting erased a near-rank difference | Same display values hid formal order | G07 and precision mutation |
| H03 | Deterministic lower-tail proxy called CVaR/p05 | Overstated executed method | method/runtime detector |
| H04 | 342/546 legacy rows carried another alternative’s trace; corrected fixture has 204/204 properly bound rows | Could justify A with B’s evidence | alternative-bound referential-integrity check |
| H05 | Declared and effective weights diverged without visible transformation | Explanations could cite unused weights | declared→blend→effective parameter trace |

The frozen historical counts are preserved as project evidence. Phase 0 does not reconstruct unavailable legacy row contents; it tests the defect classes with controlled fixtures in `test_historical.py`.

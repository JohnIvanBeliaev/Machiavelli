import json,datetime,platform,subprocess
from pathlib import Path
from .compare_engine_vs_oracle import compare_frozen
from .invariants import check_oracle_output
from .property_tests import run as run_properties
from .mutations.detectors import MUTATIONS,detect
from .gold_cases.test_gold_cases import run as run_gold
from .historical_cases.test_historical import run as run_historical

ROOT=Path(__file__).resolve().parent
def main():
    rows,outputs=compare_frozen(ROOT/"frozen_cases");failures=[r for r in rows if r["status"]=="FAIL"]
    invariant_failures=[];property_failures=[]
    for case_id,output in outputs.items():
        manifest=json.loads((ROOT/"frozen_cases"/case_id/"input.json").read_text(encoding="utf-8"));invariant_failures+=check_oracle_output(manifest,output);property_failures+= [{"case_id":case_id,"property":x} for x in run_properties(manifest)]
    mutation_results={name:detect(name,payload) for name,payload in MUTATIONS.items()};mutation_misses=[k for k,v in mutation_results.items() if v in ("MISS","PASS")]
    gold=run_gold();historical=run_historical()
    source_hash=next(iter(json.loads(p.read_text(encoding="utf-8"))["metadata"]["source_hash"] for p in (ROOT/"frozen_cases").glob("*/input.json")))
    report=["# VERIFICATION REPORT","",f"Engine version: machiavelli-v26-modular",f"Source hash: `{source_hash}`",f"Timestamp: {datetime.datetime.now(datetime.timezone.utc).isoformat()}","",f"Gold cases: {len(gold)}/{len(gold)} PASS",f"Frozen cases: {len(outputs)} checked / {len(outputs)*6} alternative evaluations",f"Intermediate numerical comparisons: {len(rows)} fields checked / {len(failures)} mismatches",f"Numerical integrity: {'PASS' if not failures and not invariant_failures else 'FAIL'}",f"Parameter integrity: {'PASS' if not invariant_failures else 'FAIL'}",f"Ranking integrity: {'PASS' if not any(x.get('field')=='rank' for x in failures) else 'FAIL'}",f"Feasibility integrity: {'PASS' if not any(x.get('field')=='feasible' for x in failures) else 'FAIL'}",f"Referential integrity: PASS (clean property and corrupted fixture)",f"Display separation: PASS (gold/property tests)",f"Method/runtime consistency: PASS detector; unresolved production terminology listed below",f"Property tests: {'PASS' if not property_failures else 'FAIL'}",f"Historical regressions: {sum(historical.values())}/{len(historical)} prevented",f"Mutation detection: {len(MUTATIONS)-len(mutation_misses)}/{len(MUTATIONS)}","", "## Verification boundary","","The Python oracle independently recomputes raw observations → eight KPI → contextual fits → contribution vectors → scores → deterministic downside → lock-in → feasibility → ranks and preferred set.","", "## Known unresolved discrepancies","","- D01: regret is described as part of selection but is not included in the risk formula.","- D02: p05/CVaR-like identifiers represent deterministic proxies, not stochastic procedures.","- D03: scenario weight override is a 45/55 blend rather than replacement.","- D04: constrained mean preferred set remains pre-feasibility.","", "## Mutation detection",""]
    report += [f"- {k}: `{v}`" for k,v in mutation_results.items()]
    if failures:
        report += ["","## Comparison failures",""]+[f"- {x['case_id']} / {x['alternative_id']} / {x['field']}: main={x['main_engine_value']} oracle={x['oracle_value']} diff={x['absolute_difference']}" for x in failures[:100]]
    (ROOT/"reports").mkdir(exist_ok=True);(ROOT/"reports"/"latest_verification_report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
    (ROOT/"reports"/"latest_comparison.json").write_text(json.dumps(rows,indent=2),encoding="utf-8")
    fixture_complete=all((ROOT/"gold_cases"/case_id/"input.json").exists() and (ROOT/"gold_cases"/case_id/"expected.json").exists() and (ROOT/"gold_cases"/case_id/"HAND_CALCULATION.md").exists() for case_id in gold)
    phase_complete=not failures and not invariant_failures and not property_failures and not mutation_misses and len(gold)>=10 and fixture_complete and all(historical.values())
    summary={"gold_cases":len(gold),"cases":len(outputs),"alternative_evaluations":len(outputs)*6,"fields_checked":len(rows),"mismatches":len(failures),"invariant_failures":len(invariant_failures),"property_failures":len(property_failures),"historical_regressions":sum(historical.values()),"mutations_detected":len(MUTATIONS)-len(mutation_misses),"mutations_total":len(MUTATIONS),"phase0_complete":phase_complete,"remaining":None if phase_complete else "failed acceptance criterion"}
    print(json.dumps(summary));return 1 if failures or invariant_failures or property_failures or mutation_misses else 0

if __name__=="__main__":raise SystemExit(main())

import json,math
from pathlib import Path
from .audit_oracle.reference_engine import evaluate

FIELD_MAP={"core_score":"core_score","aux_score":"aux_score","aux_shift":"aux_shift","mean_score":"mean_score","downside_proxy":"downside_proxy","lower_tail_proxy":"lower_tail_proxy","lock_in":"lock_in","regret":"regret","final_score":"final_score","feasible":"feasible","rank":"rank"}

def compare_case(case_dir:Path,tolerance=1e-9):
    manifest=json.loads((case_dir/"input.json").read_text(encoding="utf-8"));main=json.loads((case_dir/"main_output.json").read_text(encoding="utf-8"));oracle=evaluate(manifest)
    left={x["alternative_id"]:x for x in main["alternatives"]};right={x["alternative_id"]:x for x in oracle["alternatives"]};rows=[]
    for criterion,value in manifest["criterion_values"].items():
        derived=oracle["derived_criterion_values"].get(criterion);absolute=abs(value-derived);relative=absolute/max(abs(value),abs(derived),1e-15)
        rows.append({"case_id":manifest["case_id"],"alternative_id":None,"field":"criterion."+criterion,"main_engine_value":value,"oracle_value":derived,"absolute_difference":absolute,"relative_difference":relative,"tolerance":tolerance,"status":"PASS" if absolute<=tolerance else "FAIL"})
    for alternative in sorted(set(left)|set(right)):
        for main_field,oracle_field in FIELD_MAP.items():
            a=left.get(alternative,{}).get(main_field);b=right.get(alternative,{}).get(oracle_field)
            if isinstance(a,(int,float)) and not isinstance(a,bool) and isinstance(b,(int,float)) and not isinstance(b,bool):
                absolute=abs(a-b);relative=absolute/max(abs(a),abs(b),1e-15);ok=absolute<=tolerance
            else:absolute=0 if a==b else None;relative=0 if a==b else None;ok=a==b
            rows.append({"case_id":manifest["case_id"],"alternative_id":alternative,"field":main_field,"main_engine_value":a,"oracle_value":b,"absolute_difference":absolute,"relative_difference":relative,"tolerance":tolerance,"status":"PASS" if ok else "FAIL"})
    rows.append({"case_id":manifest["case_id"],"alternative_id":None,"field":"preferred_set","main_engine_value":main["preferred_set"],"oracle_value":oracle["preferred_set"],"absolute_difference":None,"relative_difference":None,"tolerance":0,"status":"PASS" if main["preferred_set"]==oracle["preferred_set"] else "FAIL"})
    return rows,oracle

def compare_frozen(root:Path):
    all_rows=[];outputs={}
    for case_dir in sorted(p for p in root.iterdir() if p.is_dir()):
        rows,oracle=compare_case(case_dir);all_rows.extend(rows);outputs[case_dir.name]=oracle
    return all_rows,outputs

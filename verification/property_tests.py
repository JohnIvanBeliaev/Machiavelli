import copy
from .audit_oracle.reference_engine import evaluate

def run(manifest):
    failures=[];a=evaluate(manifest);b=evaluate(copy.deepcopy(manifest))
    if a!=b:failures.append("deterministic_replay")
    perm=copy.deepcopy(manifest);perm["alternatives"]={k:perm["alternatives"][k] for k in reversed(list(perm["alternatives"]))};p=evaluate(perm)
    av={x["alternative_id"]:(x["final_score"],x["rank"]) for x in a["alternatives"]};pv={x["alternative_id"]:(x["final_score"],x["rank"]) for x in p["alternatives"]}
    if av!=pv:failures.append("permutation_invariance")
    display=copy.deepcopy(a)
    for item in display["alternatives"]:item["display"]={"mean":0,"risk":0}
    if [(x["alternative_id"],x["rank"]) for x in a["alternatives"]]!=[(x["alternative_id"],x["rank"]) for x in display["alternatives"]]:failures.append("display_invariance")
    changed=copy.deepcopy(manifest);names=list(changed["alternatives"]);target=names[1];changed["alternatives"][target]=[];c=evaluate(changed);before={x["alternative_id"]:x for x in a["alternatives"]};after={x["alternative_id"]:x for x in c["alternatives"]}
    for name in names:
        if name!=target and before[name]["mean_score"]!=after[name]["mean_score"]:failures.append("alternative_isolation:"+name)
    return failures

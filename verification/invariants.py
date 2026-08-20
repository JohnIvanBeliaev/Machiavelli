def check_oracle_output(manifest,output,tolerance=1e-9):
    failures=[]
    for item in output["alternatives"]:
        aid=item["alternative_id"];tv=item["transformed_values"];ep=item["effective_parameters"];c=item["contributions"]
        weights=ep["effective_weights"];vector=tv["benefit_vector"]
        core_total=sum(weights[k] for k in ("eui","carbon","heat","access")) or 1
        aux_total=sum(weights[k] for k in ("green","density","equity","economy")) or 1
        core_weighted=sum(vector[k]*weights[k]/core_total for k in ("eui","carbon","heat","access"));aux_weighted=sum(vector[k]*weights[k]/aux_total for k in ("green","density","equity","economy"))
        checks={"core_contribution_reconciliation":abs(core_weighted-c["core_weighted"])<=tolerance,"aux_contribution_reconciliation":abs(aux_weighted-c["aux_weighted"])<=tolerance,"mean_reconciliation":abs(max(0,item["core_score"]+item["aux_shift"])-item["mean_score"])<=tolerance,"risk_reconciliation":abs(item["mean_score"]-item["lock_in"]-.3*(item["mean_score"]-item["downside_proxy"])-item["final_score"])<=tolerance if not manifest.get("constraints",{}).get("budget") or not item["feasible"] or ep.get("feasibility",{}).get("penalty",0)==0 else True,"parameter_realisation":ep["weight_realisation"]["transformation"] in ("identity","linear_blend")}
        for name,ok in checks.items():
            if not ok:failures.append({"case_id":manifest["case_id"],"alternative_id":aid,"invariant":name})
    ranks=[x for x in output["alternatives"] if x["feasible"]]
    if any(x["alternative_id"] in output["preferred_set"] for x in output["alternatives"] if not x["feasible"]):failures.append({"case_id":manifest["case_id"],"invariant":"infeasible_not_preferred"})
    if output["preferred_set"]!=[x["alternative_id"] for x in ranks if x["rank"]==1]:failures.append({"case_id":manifest["case_id"],"invariant":"preferred_set_rank_consistency"})
    return failures

def method_runtime_check(label,execution_evidence):
    stochastic=("monte carlo","cvar","p05 percentile")
    if any(term in label.lower() for term in stochastic) and not execution_evidence.get("stochastic_samples"):
        return "METHOD_RUNTIME_MISMATCH"
    return "PASS"

def referential_integrity(path_nodes,alternative_id):
    return "PASS" if all(node.get("alternative_id",alternative_id)==alternative_id for node in path_nodes) else "REFERENTIAL_INTEGRITY_FAILURE"

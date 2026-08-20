from .scoring import score_alternative
from .ranking import assign_ranks,preferred_set
from .constraints import budget_status
from .context import derive_kpis

def evaluate(manifest):
    results=[score_alternative(name,items,manifest) for name,items in manifest["alternatives"].items()]
    assign_ranks(results,"mean_score")
    mean_ranks={x.alternative_id:x.rank for x in results}
    assign_ranks(results,"final_score")
    best=max(x.final_score for x in results)
    for item in results:item.regret=best-item.final_score
    if manifest.get("constraints",{}).get("budget"):
        defs=manifest["declared_parameters"]["interventions"]
        admissible=[]
        for item in results:
            status=budget_status(manifest["alternatives"][item.alternative_id],defs);item.effective_parameters["feasibility"]=status
            item.feasible=status["admissible"]
            if item.feasible:item.final_score-=status["penalty"];item.display["risk"]=__import__('math').floor(max(0,min(100,item.final_score))*10+.5)/10;admissible.append(item)
            else:item.rank=None;item.regret=None
        assign_ranks(admissible,"final_score")
        best=max((x.final_score for x in admissible),default=0)
        for item in admissible:item.regret=max(0,best-item.final_score)
    for item in results:item.effective_parameters["mean_rank"]=mean_ranks[item.alternative_id]
    ordered=sorted(results,key=lambda x:(x.rank is None,x.rank or 10**9,x.alternative_id))
    return {"case_id":manifest["case_id"],"derived_criterion_values":derive_kpis(manifest),"alternatives":[x.serialise() for x in ordered],"preferred_set":preferred_set(ordered),"metadata":{"scenario_id":manifest["scenario_id"],"priority_profile_id":manifest["priority_profile_id"],"engine_version":"independent-python-oracle-v0.1","input_source_hash":manifest["metadata"]["source_hash"]}}

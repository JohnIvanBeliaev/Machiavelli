from verification.invariants import method_runtime_check,referential_integrity
from verification.mutations.detectors import detect

def run():
    results={}
    results["H01"]=detect("display_authority",{"authoritative":104.2,"display_capped":92})=="DISPLAY_AUTHORITY_FAILURE"
    results["H02"]=detect("precision_ranking",{"authoritative_rank":1,"rounded_rank":2})=="RANKING_INTEGRITY_FAILURE"
    results["H03"]=method_runtime_check("Monte Carlo CVaR",{})=="METHOD_RUNTIME_MISMATCH"
    results["H04"]=referential_integrity([{"alternative_id":"A"},{"alternative_id":"B"}],"A")=="REFERENTIAL_INTEGRITY_FAILURE"
    results["H05"]=detect("parameter_realisation",{"declared":.30,"effective":.247,"transformation":None})=="PARAMETER_REALISATION_FAILURE"
    assert all(results.values()),results
    return results

if __name__=="__main__":print(run())

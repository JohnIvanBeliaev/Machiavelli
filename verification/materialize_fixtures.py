import json
from pathlib import Path
ROOT=Path(__file__).resolve().parent
GOLD={
"G01":({"operation":"basic_weighted_score","values":[20,10],"weights":[.5,.5],"scale":4},{"result":60},"(20 × .5 + 10 × .5) × 4 = 60."),
"G02":({"operation":"bounded_aux_shift","core":60,"aux":20,"cap":5.5},{"raw_shift":-6,"shift":-5.5,"mean":54.5},".85×60 + .15×20 − 60 = −6; clamp gives −5.5; mean is 54.5."),
"G03":({"operation":"effective_weight","declared":10,"target":20,"alpha":.55},{"effective":15.5},".45×10 + .55×20 = 15.5."),
"G04":({"operation":"downside","mean":50,"uncertainty":10,"lock":0},{"p05_proxy":40,"lower_tail_proxy":37.2,"risk":47},"p=50−10=40; tail=40−.28×10=37.2; risk=50−.3×10=47."),
"G05":({"operation":"downside_floor","mean":4,"uncertainty":10,"lock":0},{"p05_proxy":0,"risk":2.8},"p=max(0,4−10)=0; risk=4−.3×4=2.8."),
"G06":({"operation":"exact_tie","scores":{"B":10,"A":10}},{"ranks":{"A":1,"B":1},"preferred_set":["A","B"]},"Equal full-precision scores are tied; name ordering only orders the set."),
"G07":({"operation":"near_tie","scores":{"A":10.04,"B":10.03},"display_decimals":1},{"display":{"A":10,"B":10},"ranks":{"A":1,"B":2}},"Both display as 10.0, but 10.04 > 10.03 at full precision."),
"G08":({"operation":"feasibility","interventions":[{"name":"D","capex":"vhigh"}]},{"feasible":False},"Any very-high-capex intervention violates the constrained rule."),
"G09":({"operation":"feasibility_penalty","interventions":[{"name":"H","capex":"high"}]},{"feasible":True,"penalty":6},"Exactly one high-capex intervention remains admissible and subtracts six risk points."),
"G10":({"operation":"display_cap","authoritative":104.2,"cap":92},{"authoritative":104.2,"display":92},"Display=min(104.2,92)=92; authoritative value remains 104.2.")}
HIST={
"H01_display_cap_tie":({"scores":{"A":104.2,"B":98.1},"legacy_authority":"display_cap"},{"legacy_preferred":["A","B"]},{"corrected_preferred":["A"]}),
"H02_format_rank_loss":({"scores":{"A":10.04,"B":10.03},"decimals":1},{"legacy_ranks":{"A":1,"B":1}},{"corrected_ranks":{"A":1,"B":2}}),
"H03_stochastic_label":({"runtime":{"stochastic_samples":0}},{"legacy_label":"Monte Carlo CVaR p05"},{"corrected_label":"deterministic lower-tail proxy"}),
"H04_cross_alternative_lineage":({"selected_alternative":"A"},{"legacy_rows":546,"contaminated_rows":342},{"corrected_rows":204,"contaminated_rows":0}),
"H05_weight_realisation":({"declared":.30,"effective":.247},{"transformation":None},{"required":"explicit declared → transformation → effective chain"})}
def write():
    for case_id,(inp,expected,calc) in GOLD.items():
        d=ROOT/"gold_cases"/case_id;d.mkdir(parents=True,exist_ok=True);(d/"input.json").write_text(json.dumps(inp,indent=2),encoding="utf-8");(d/"expected.json").write_text(json.dumps(expected,indent=2),encoding="utf-8");(d/"HAND_CALCULATION.md").write_text(f"# {case_id}\n\n{calc}\n",encoding="utf-8")
    for case_id,(inp,legacy,corrected) in HIST.items():
        d=ROOT/"historical_cases"/case_id;d.mkdir(parents=True,exist_ok=True);(d/"legacy_input_or_fixture.json").write_text(json.dumps(inp,indent=2),encoding="utf-8");(d/"legacy_output.json").write_text(json.dumps(legacy,indent=2),encoding="utf-8");(d/"corrected_output.json").write_text(json.dumps(corrected,indent=2),encoding="utf-8")
    print(json.dumps({"gold":len(GOLD),"historical":len(HIST)}))
if __name__=="__main__":write()

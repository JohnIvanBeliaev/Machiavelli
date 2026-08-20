def budget_status(interventions, definitions):
    high=sum(definitions.get(name,{}).get("capex")=="high" for name in interventions)
    vhigh=sum(definitions.get(name,{}).get("capex")=="vhigh" for name in interventions)
    reasons=[]
    if len(interventions)>3: reasons.append("more than 3 interventions")
    if vhigh: reasons.append("contains very-high capex")
    if high>1: reasons.append("more than one high-capex intervention")
    return {"admissible":not reasons,"reasons":reasons,"penalty":6 if high==1 else 0}

import math
from .models import AlternativeResult

KPI=("eui","carbon","heat","green","access","density","equity","economy")
CORE=("eui","carbon","heat","access");AUX=("green","density","equity","economy")
def clamp(v,lo,hi): return max(lo,min(hi,v))
def round_js(v,n=1):
    scale=10**n
    return math.floor(v*scale+0.5)/scale
def share(obj,keys):
    total=sum(float(v or 0) for v in (obj or {}).values())
    if not total:return 0.0
    return sum(float(v or 0) for k,v in (obj or {}).items() if any(x in str(k).upper() for x in keys))/total

def effective_weights(base,scenario):
    target=scenario.get("weight_override")
    if not target:return dict(base),{"transformation":"identity","alpha":None}
    alpha=clamp(scenario.get("weight_mix",.55),0,1)
    out={k:round_js(float(base.get(k,0))*(1-alpha)+float(target.get(k,base.get(k,0)))*alpha,3) for k in KPI}
    return out,{"transformation":"linear_blend","alpha":alpha,"declared":base,"scenario_target":target}

def lock_penalty(interventions,summary,scenario):
    locked=[name for name in interventions if scenario["definitions"].get(name,{}).get("lock")]
    penalty=15 if len(locked)>=2 else 7 if len(locked)==1 else 0
    sunk=clamp(float(summary.get("green_mark_high_award_share") or 0)*.65+float(summary.get("green_mark_bca_share") or 0)*.35,0,1)
    if locked and sunk>.25: penalty+=round_js(sunk*4,1)
    if scenario["meta"].get("lock_penalty_multiplier") is not None: penalty=round_js(penalty*scenario["meta"]["lock_penalty_multiplier"],1)
    level="high" if penalty>=15 else "medium" if penalty>=7 else "low"
    return penalty,level,sunk,locked

def score_alternative(name,interventions,manifest):
    k=manifest["criterion_values"];ctx=manifest["context"];s=ctx["summary"] or {};ext=(ctx.get("spatial") or {}).get("external") or {}
    params=manifest["declared_parameters"];sc=params["scenario"] or {};defs=params["interventions"]
    weights,wtrace=effective_weights(params["priority_weights"],sc)
    core_total=sum(weights.get(x,0) for x in CORE) or 1;aux_total=sum(weights.get(x,0) for x in AUX) or 1
    eui_stress=clamp(k["eui"]/(params["city_stats"].get("median") or 174),.45,2.4)
    heat_stress=clamp((k["heat"]-28.4+params["density_to_heat_coefficient"]*(clamp(k["density"],0,1)*10)+(sc.get("heat_add") or 0))/3.2,.2,2.2)
    shade=clamp(float(s.get("tree_shade_proxy_score") or 0),0,1);maturity=clamp(float(s.get("tree_maturity_score") or 0),0,1)
    readiness=clamp(float(s.get("green_mark_readiness_score") or 0),0,1);gm_high=clamp(float(s.get("green_mark_high_award_share") or 0),0,1);gm_bca=clamp(float(s.get("green_mark_bca_share") or 0),0,1)
    old=clamp(float(ext.get("hdb_old_stock_share") or 0),0,1);market=clamp(float(ext.get("resale_market_pressure") or 0),0,1);aircon=clamp(float(ext.get("bca_aircon_share_mean") or 0),0,1);occupancy=clamp(float(ext.get("bca_occupancy_mean") or 0),0,1);chiller=clamp(float(ext.get("bca_chiller_age_norm") or 0),0,1);water=clamp(float(ext.get("bca_watercooled_share") or 0),0,1);coverage=clamp(float(ext.get("bca_disclosure_coverage_share") or 0),0,1)
    bca=clamp(.42*coverage+.30*aircon+.18*occupancy+.10*chiller,0,1.25)
    retrofit_base=clamp(1-(.55*gm_high+.30*gm_bca),.25,1);retrofit=clamp(.48*retrofit_base+.22*old+.18*chiller+.12*aircon,.25,1.2)
    gap=clamp((24-k["green"])/24+(1-shade)*.22+(1-maturity)*.12+(sc.get("green_gap_bonus") or 0),0,1.7)
    density=clamp(k["density"],0,1);hdb=clamp(max(float(s.get("hdb_building_count") or 0)/140,float(s.get("residential_energy_exposure_score") or 0)),0,1);household=clamp((float(s.get("ses_electricity_kwh_month") or 0)-320)/360,0,1)
    mixed=clamp(share(s.get("zoning_counts"),["COMMERCIAL","BUSINESS","WHITE","RESIDENTIAL"])+share(s.get("typology_counts"),["MIXED","OFFICE","RETAIL"]),0,1.4)
    vector={x:0.0 for x in KPI};fits={};by_intervention={}
    for intervention in interventions:
        meta=defs.get(intervention,{}) ;fit=1.0
        if intervention=="District cooling": fit=clamp(.40+.28*density+.22*share(s.get("zoning_counts"),["BUSINESS","COMMERCIAL","WHITE"])+.16*clamp(float(s.get("total_gfa") or 0)/800000,0,1)+.20*bca+.10*market-.22*hdb,.35,1.35)
        if intervention=="Mixed-use zoning": fit=clamp(.30+.34*mixed+.28*density+.20*market-.38*share(s.get("zoning_counts"),["ROAD","PARK","WATERBODY","RESERVE"]),.20,1.28)
        if intervention in ("HVAC upgrade","Envelope retrofit","Smart controls"): fit=clamp(fit*(.68+.24*retrofit+.16*bca)*(.92+.16*readiness),.45,1.22)
        if intervention=="HVAC upgrade": fit=clamp(fit*(.90+.22*aircon+.14*chiller),.45,1.30)
        if intervention=="Envelope retrofit": fit=clamp(fit*(.92+.20*old+.10*market),.45,1.25)
        if intervention=="Smart controls": fit=clamp(fit*(.92+.18*occupancy+.10*aircon),.45,1.25)
        if intervention=="District cooling": fit=clamp(fit*(1-.18*gm_high)*(.90+.20*water+.12*aircon),.30,1.20)
        if intervention=="Shading + trees": fit=clamp(.66+.34*gap+.18*hdb+.14*(1-maturity),.65,1.35)
        if intervention=="Green corridors": fit=clamp(.66+.26*gap+.14*hdb+.14*(1-shade),.65,1.30)
        eui=abs(min(0,(meta.get("eui_pct") or [0,0])[1]));heat=abs(min(0,(meta.get("heat_delta") or [0,0])[1]));green=(meta.get("green_delta") or [0,0])[1]
        direct={"eui":eui*eui_stress*fit,"carbon":eui*eui_stress*fit,"heat":heat*11*heat_stress*fit,"green":green*7*gap*fit}
        for key,value in direct.items():vector[key]+=value
        if meta.get("access_bonus"):vector["access"]+=meta["access_bonus"]*100*fit
        if meta.get("equity_bonus"):vector["equity"]+=meta["equity_bonus"]*100*(.65+hdb)*fit
        if intervention=="Mixed-use zoning":vector["density"]+=18*fit;vector["economy"]+=14*fit
        if intervention=="District cooling":vector["economy"]+=7*fit
        fits[intervention]=fit;by_intervention[intervention]=direct
    boosts={x:1 for x in KPI};boosts.update(sc.get("kpi_boost") or {})
    for key in KPI:vector[key]*=boosts.get(key,1) or 1
    vector["heat"]*=((1.18 if manifest["scenario_id"]=="extreme" else 1.08 if manifest["scenario_id"]=="hot_year" else 1)+.08*household)
    vector["eui"]*=1.08 if manifest["scenario_id"]=="extreme" else 1.04 if manifest["scenario_id"]=="hot_year" else 1
    core_weighted=sum(vector[x]*(weights.get(x,0)/core_total) for x in CORE);aux_weighted=sum(vector[x]*(weights.get(x,0)/aux_total) for x in AUX)
    multiplier=sc.get("score_multiplier")
    if multiplier is None:multiplier={"baseline":1,"hot_year":.92,"extreme":.84,"constrained":.96}.get(manifest["scenario_id"],1)
    multiplier=multiplier or 1
    core=max(0,core_weighted*4*multiplier);aux=max(0,aux_weighted*4*multiplier);raw_shift=.85*core+.15*aux-core;shift=clamp(raw_shift,-5.5,5.5);mean=max(0,core+shift)
    lock,level,sunk,locked=lock_penalty(interventions,s,{"definitions":defs,"meta":sc})
    uncertainty=clamp(4+32/max(6,ctx.get("eui_n") or 6)+(2.5 if level=="high" else 0)+(3 if float(s.get("building_count") or 0)<10 else 0)+(sc.get("uncertainty_add") or 0),5,18)
    p05=max(0,mean-uncertainty);tail=max(0,p05-uncertainty*.28);risk=mean-lock-.3*(mean-p05)
    return AlternativeResult(name,{"benefit_vector":vector,"eui_stress":eui_stress,"heat_stress":heat_stress,"green_gap":gap,"uncertainty":uncertainty},{"effective_weights":weights,"weight_realisation":wtrace,"scenario_multiplier":multiplier,"lock_level":level,"sunk_score":sunk,"locked":locked},{"fits":fits,"by_intervention":by_intervention,"core_weighted":core_weighted,"aux_weighted":aux_weighted},core,aux,shift,mean,p05,tail,lock,0,risk,True,None,{"mean":round_js(clamp(mean,0,92),1),"risk":round_js(clamp(risk,0,100),1)})

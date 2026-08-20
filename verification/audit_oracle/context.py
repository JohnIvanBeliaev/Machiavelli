import math
from .scoring import clamp,round_js,share

def finite_number(value):
    try:
        number=float(value)
        return number if math.isfinite(number) else None
    except (TypeError,ValueError):return None
def median(values):
    values=sorted(x for x in (finite_number(v) for v in values) if x is not None)
    if not values:return None
    m=len(values)//2
    return values[m] if len(values)%2 else (values[m-1]+values[m])/2
def ext_num(ext,key):return finite_number((ext or {}).get(key))

def derive_kpis(manifest):
    raw=manifest["raw_observations"];s=raw["summary"] or {};bs=raw["buildings"] or [];ext=raw["external"] or {};city=manifest["declared_parameters"]["city_stats"]
    building_eui=median([b.get("eui") for b in bs]);eui=s.get("median_eui") or building_eui or city["median"]
    carbon=s.get("median_carbon") or round_js(eui*.402,1)
    access=median([b.get("access_score") for b in bs]);access=.72 if access is None else access
    # JS maps invalid/missing green_score to zero before taking the median.
    green=median([(finite_number(b.get("green_score")) or 0)*100 for b in bs]);green=(18 if s.get("urban_type")=="mixed urban fabric" else 8) if green is None else green
    ndvi=clamp(ext_num(ext,"ndvi_mean") or 0,0,1);shade=clamp(float(s.get("tree_shade_proxy_score") or 0),0,1);maturity=clamp(float(s.get("tree_maturity_score") or 0),0,1);readiness=clamp(float(s.get("green_mark_readiness_score") or 0),0,1)
    tree_green=shade*28+maturity*6
    if float(s.get("tree_count") or 0)>0:green=round_js(clamp(green*.55+tree_green*.45,0,38),1)
    if ndvi>0:green=round_js(clamp(green*.72+ndvi*100*.28,0,46),1)
    gpr=float(s.get("median_gpr") or 0);hdb=clamp(max(float(s.get("hdb_building_count") or 0)/140,float(s.get("residential_energy_exposure_score") or 0)),0,1);height=clamp((ext_num(ext,"hdb_mean_max_floor") or 0)/40,0,1)
    density=clamp(math.log1p(gpr)/math.log(15),0,1);density=clamp(density*.82+height*.18,0,1)
    health=median([b.get("health_score") for b in bs]);health=.68 if health is None else health
    old=clamp(ext_num(ext,"hdb_old_stock_share") or 0,0,1);market=clamp(ext_num(ext,"resale_market_pressure") or 0,0,1)
    equity=round_js(clamp(.42*health+.34*access+.14*clamp(green/30,0,1)+.10*hdb,0,1),3)
    coverage=clamp(ext_num(ext,"bca_disclosure_coverage_share") or 0,0,1);aircon=clamp(ext_num(ext,"bca_aircon_share_mean") or 0,0,1);occupancy=clamp(ext_num(ext,"bca_occupancy_mean") or 0,0,1);chiller=clamp(ext_num(ext,"bca_chiller_age_norm") or 0,0,1)
    commercial=clamp(.42*coverage+.28*aircon+.20*occupancy+.10*chiller,0,1.15)
    economy=round_js(clamp(.26*density+.26*share(s.get("typology_counts"),["OFFICE","RETAIL","HOTEL","MIXED"])+.22*share(s.get("zoning_counts"),["COMMERCIAL","BUSINESS","WHITE"])+.12*readiness+.08*market+.06*commercial,0,1),3)
    household=clamp((float(s.get("ses_electricity_kwh_month") or 0)-320)/360,0,1);gfa=clamp(math.log1p(float(s.get("total_gfa") or 0)/max(1,float(s.get("area_sqm") or 1)))/math.log(10),0,1.15)
    hard=clamp(share(s.get("zoning_counts"),["ROAD","COMMERCIAL","HOTEL","WHITE","BUSINESS","INDUSTRIAL","UTILITY","TRANSPORT"]),0,1);cool=clamp(share(s.get("zoning_counts"),["PARK","WATERBODY","RESERVE","SPORTS & RECREATION"]),0,1);intensive=clamp(share(s.get("typology_counts"),["OFFICE","RETAIL","HOTEL","INDUSTRIAL","MIXED","COMMERCIAL","BUSINESS"]),0,1)
    eui_norm=clamp((eui-city["p25"])/max(1,city["p90"]-city["p25"]),0,1.25);hdb_intensity=clamp(float(s.get("hdb_blocks_per_sqkm") or 0)/220,0,1)
    mitigation=clamp(.38*shade+.16*maturity+.18*clamp(green/30,0,1)+.14*clamp(float(s.get("large_tree_share") or 0)*2.2,0,1)+.14*ndvi,0,1.15)
    built=clamp(.35*density+.25*clamp(gpr/10,0,1)+.20*gfa+.20*hard-.10*cool,0,1.2);anthro=clamp(.44*eui_norm+.18*intensive+.18*gfa+.12*commercial+.08*aircon,0,1.35);vulnerability=clamp(.36*hdb+.27*household+.17*hdb_intensity+.20*old,0,1.1)
    heat_base=clamp(.37*built+.33*anthro+.20*vulnerability-.22*mitigation-.08*cool,0,1.25);lst_mean=ext_num(ext,"lst_mean_c");lst_p90=ext_num(ext,"lst_p90_c");mean_norm=None if lst_mean is None else clamp((lst_mean-29.5)/13,0,1.25);p90_norm=mean_norm if lst_p90 is None else clamp((lst_p90-31.5)/15,0,1.35);heat_risk=heat_base
    if mean_norm is not None:heat_risk=clamp(.54*heat_base+.30*mean_norm+.10*(mean_norm if p90_norm is None else p90_norm)+.06*commercial-.08*ndvi,0,1.35)
    tail=max(0,lst_p90-lst_mean) if lst_mean is not None and lst_p90 is not None else 0;heat=round_js(28.2+4.8*heat_risk+.08*tail,1)
    return {"eui":round_js(eui,1),"carbon":round_js(carbon,1),"heat":heat,"green":round_js(green,1),"access":round_js(access,3),"density":round_js(density,3),"equity":equity,"economy":economy}

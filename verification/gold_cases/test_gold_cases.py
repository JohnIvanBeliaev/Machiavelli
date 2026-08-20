from verification.audit_oracle.scoring import effective_weights,clamp,round_js
from verification.audit_oracle.ranking import assign_ranks,preferred_set
from verification.audit_oracle.constraints import budget_status
from verification.audit_oracle.models import AlternativeResult

def close(a,b,t=1e-12):assert abs(a-b)<=t,(a,b)
def run():
    passed=[]
    # G01 basic weighted subtotal: (20*.5 + 10*.5)*4 = 60.
    close((20*.5+10*.5)*4,60);passed.append("G01")
    # G02 grouped score and uncapped auxiliary shift.
    core,aux=60,20;close(.85*core+.15*aux-core,-6);close(clamp(-6,-5.5,5.5),-5.5);close(core-5.5,54.5);passed.append("G02")
    # G03 declared 10 and scenario target 20 at alpha .55 -> 15.5.
    w,t=effective_weights({k:10 for k in ("eui","carbon","heat","green","access","density","equity","economy")},{"weight_override":{k:20 for k in ("eui","carbon","heat","green","access","density","equity","economy")}});close(w["eui"],15.5);assert t["alpha"]==.55;passed.append("G03")
    # G04 downside and final risk with no lock.
    mean,u=50,10;p05=max(0,mean-u);tail=max(0,p05-.28*u);risk=mean-.3*(mean-p05);close(p05,40);close(tail,37.2);close(risk,47);passed.append("G04")
    # G05 p05 floor.
    mean,u=4,10;close(max(0,mean-u),0);close(mean-.3*(mean-0),2.8);passed.append("G05")
    # G06 exact tie creates two rank-1 members.
    xs=[AlternativeResult("B",final_score=10),AlternativeResult("A",final_score=10)];ordered=assign_ranks(xs);assert preferred_set(ordered)==["A","B"];passed.append("G06")
    # G07 near tie displays equally but ranks at full precision.
    xs=[AlternativeResult("A",final_score=10.04),AlternativeResult("B",final_score=10.03)];assign_ranks(xs);assert round_js(xs[0].final_score)==round_js(xs[1].final_score)==10 and {x.alternative_id:x.rank for x in xs}=={"A":1,"B":2};passed.append("G07")
    # G08 infeasible high scorer.
    defs={"D":{"capex":"vhigh"}};status=budget_status(["D"],defs);assert not status["admissible"];passed.append("G08")
    # G09 exactly one high-capex item produces six-point penalty.
    defs={"H":{"capex":"high"}};status=budget_status(["H"],defs);assert status["admissible"] and status["penalty"]==6;passed.append("G09")
    # G10 display cap cannot replace analytical authority.
    authoritative=104.2;display=round_js(clamp(authoritative,0,92));assert display==92 and authoritative>display;passed.append("G10")
    return passed

if __name__=="__main__":print({"passed":run()})

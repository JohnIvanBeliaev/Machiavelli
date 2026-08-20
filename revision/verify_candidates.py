import json
import sys
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from verification.audit_oracle.reference_engine import evaluate
files=sorted((ROOT/'revision'/'results'/'oracle_inputs').glob('*.json'))
fields=['core_score','aux_score','aux_shift','mean_score','downside_proxy','lower_tail_proxy','lock_in','final_score']
mismatches=[]
for file in files:
    payload=json.loads(file.read_text(encoding='utf-8'))
    oracle=evaluate(payload['manifest'])
    expected={x['alternative_id']:x for x in oracle['alternatives']}
    actual={x['alternative_id']:x for x in payload['engine']['alternatives']}
    for alt,left in actual.items():
        right=expected[alt]
        for field in fields:
            a,b=left.get(field),right.get(field)
            if a is None or b is None:
                if a != b:mismatches.append([file.name,alt,field,a,b])
            elif abs(a-b)>1e-8:mismatches.append([file.name,alt,field,a,b])
        for field in ['feasible','rank']:
            if left.get(field)!=right.get(field):mismatches.append([file.name,alt,field,left.get(field),right.get(field)])
    if payload['engine']['preferred_set']!=oracle['preferred_set']:
        mismatches.append([file.name,'RUN','preferred_set',payload['engine']['preferred_set'],oracle['preferred_set']])
report={'candidate_executions':len(files),'alternative_evaluations':len(files)*6,'fields_checked':len(files)*6*(len(fields)+2)+len(files),'mismatches':len(mismatches),'details':mismatches[:20]}
(ROOT/'revision'/'results'/'candidate_verification.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
print(json.dumps(report))
raise SystemExit(1 if mismatches else 0)

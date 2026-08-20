import re,json,sys
from pathlib import Path
def validate(text):
    errors=[]
    if not re.search(r'a mx:ModelExecution\s*;\s*mx:configurationHash\s+',text):errors.append('MISSING_CONFIGURATION_HASH')
    node_lines=[x for x in text.splitlines() if x.startswith('mx:node_')]
    edge_lines=[x for x in text.splitlines() if x.startswith('mx:edge_')]
    ids=[];subjects=set()
    for line in node_lines:
        subjects.add(line.split()[0]);m=re.search(r'mx:nodeId "([^"]+)"',line)
        if not m:errors.append('MISSING_NODE_ID')
        else:ids.append(m.group(1))
        if 'mx:execution ' not in line:errors.append('NODE_MISSING_EXECUTION')
    if len(ids)!=len(set(ids)):errors.append('DUPLICATE_NODE_ID')
    for literal in re.findall(r'mx:value "([^"]+)"\^\^xsd:double',text):
        try:float(literal)
        except ValueError:errors.append('INVALID_NUMERIC_LITERAL')
    for line in edge_lines:
        if 'mx:source ' not in line:errors.append('EDGE_MISSING_SOURCE')
        for endpoint in re.findall(r'mx:(?:source|target) (mx:node_[^ ;]+)',line):
            if endpoint not in subjects:errors.append('EDGE_ENDPOINT_NOT_IN_EXECUTION')
    return sorted(set(errors))
def main():
    root=Path(__file__).parent/'fixtures';results={p.name:validate(p.read_text(encoding='utf-8')) for p in sorted(root.glob('*.ttl'))}
    assert results['valid.ttl']==[],results['valid.ttl']
    corrupt=[v for k,v in results.items() if k!='valid.ttl'];assert len(corrupt)==6 and all(v for v in corrupt),results
    print(json.dumps({'valid_graphs':1,'valid_violations':0,'corruptions_detected':sum(bool(x) for x in corrupt),'corruptions_total':6,'details':results}))
if __name__=='__main__':main()

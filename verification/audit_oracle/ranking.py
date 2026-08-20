TIE_EPSILON=1e-10

def assign_ranks(items, field="final_score"):
    ordered=sorted(items,key=lambda x:(-getattr(x,field),x.alternative_id))
    previous=None; rank=0
    for index,item in enumerate(ordered):
        value=getattr(item,field)
        if previous is None or abs(value-previous)>TIE_EPSILON: rank=index+1
        item.rank=rank;previous=value
    return ordered

def preferred_set(items): return [item.alternative_id for item in items if item.feasible and item.rank==1]

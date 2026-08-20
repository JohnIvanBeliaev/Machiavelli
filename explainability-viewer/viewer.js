(function(){
  'use strict';
  const GRAPH='../execution/graphs/mx-mt0b6m3l-4.verified-graph.json';
  const layers=['evidence','physical','proxy','execution','model','intervention','aggregation','evaluation','verification','ai'];
  const stageNames={evidence:'SOURCE / EVIDENCE',physical:'PHYSICAL',proxy:'MODEL PROXY',execution:'EXECUTION IDENTITY',model:'EXECUTED MODEL',intervention:'INTERVENTIONS',aggregation:'AGGREGATION',evaluation:'RISK / RANK',verification:'VERIFICATION',ai:'BOUNDED AI'};
  const svg=document.getElementById('graph'),detail=document.getElementById('detail'),counts=document.getElementById('counts');
  let graph,currentView='overview',selected=null;
  const ns='http://www.w3.org/2000/svg';
  function el(tag,attrs,parent){const x=document.createElementNS(ns,tag);Object.entries(attrs||{}).forEach(([k,v])=>x.setAttribute(k,v));if(parent)parent.appendChild(x);return x;}
  function short(value){if(value===null||value===undefined)return '';if(typeof value==='number')return Number.isInteger(value)?String(value):String(Math.round(value*10000)/10000);return String(value).slice(0,22);}
  function adjacency(edges,reverse){const map=new Map();edges.forEach(e=>{const key=reverse?e.target:e.source,val=reverse?e.source:e.target;if(!map.has(key))map.set(key,[]);map.get(key).push(val)});return map;}
  function walk(starts,edges,reverse){const map=adjacency(edges,reverse),seen=new Set(starts),queue=[...starts];while(queue.length){(map.get(queue.shift())||[]).forEach(id=>{if(!seen.has(id)){seen.add(id);queue.push(id)}})}return seen;}
  function numericalEdges(){return graph.edges.filter(e=>e.numerical)}
  function viewSet(){
    const byId=new Map(graph.nodes.map(n=>[n.id,n]));
    if(currentView==='all')return new Set(graph.nodes.map(n=>n.id));
    if(currentView==='tree'){
      const set=walk(['proxy.treeShade'],numericalEdges(),false);['source.trees_sg_qtsz08','physical.tree_points_qtsz08','physical.trees_per_ha'].forEach(x=>set.add(x));return set;
    }
    if(currentView==='risk')return walk(['rank.formalRisk'],numericalEdges(),true);
    if(currentView==='galaxis'){
      const seeds=['source.bca.galaxis','physical.galaxis','geometry.galaxis.machine_footprint','extent.galaxis.reported_footprint','conflict.galaxis.extent','verification.footprint_audit'];return new Set(seeds);
    }
    if(currentView==='ai')return new Set(graph.nodes.filter(n=>n.layer==='ai'||n.layer==='verification'||n.class==='ModelExecution').map(n=>n.id));
    const keep=graph.nodes.filter(n=>n.layer!=='model'||/^(input\.|derived\.|kpi\.|aggregate\.|risk\.|rank\.|constraint\.)/.test(n.id));
    return new Set(keep.filter(n=>n.class!=='ExecutedContribution'||n.id.startsWith('aggregate.')).map(n=>n.id));
  }
  function render(){
    const visible=viewSet(),onlyNumerical=document.getElementById('numericalOnly').checked,showLabels=document.getElementById('labels').checked;
    let nodes=graph.nodes.filter(n=>visible.has(n.id));
    let edges=graph.edges.filter(e=>visible.has(e.source)&&visible.has(e.target)&&(!onlyNumerical||e.numerical));
    const groups=Object.fromEntries(layers.map(x=>[x,[]]));nodes.forEach(n=>groups[n.layer].push(n));
    layers.forEach(layer=>groups[layer].sort((a,b)=>a.id.localeCompare(b.id)));
    const activeLayers=layers.filter(x=>groups[x].length),colW=190,maxRows=Math.max(...activeLayers.map(x=>groups[x].length),1);
    const width=Math.max(1040,activeLayers.length*colW+90),height=Math.max(560,maxRows*58+100);
    svg.setAttribute('viewBox',`0 0 ${width} ${height}`);svg.style.height=Math.min(Math.max(height,570),1500)+'px';svg.replaceChildren();
    const defs=el('defs',{},svg),marker=el('marker',{id:'arrow',viewBox:'0 0 10 10',refX:'8',refY:'5',markerWidth:'5',markerHeight:'5',orient:'auto-start-reverse'},defs);el('path',{d:'M 0 0 L 10 5 L 0 10 z',fill:'context-stroke'},marker);
    const pos=new Map();activeLayers.forEach((layer,ci)=>{const x=55+ci*colW;el('text',{x,y:28,class:'stage-label'},svg).textContent=stageNames[layer];el('line',{x1:x,y1:40,x2:x,y2:height-25,class:'stage-line'},svg);groups[layer].forEach((n,ri)=>pos.set(n.id,{x,y:72+ri*58}))});
    const selectionEdges=selected?edges.filter(e=>e.source===selected||e.target===selected):[];
    const selectedReach=selected?new Set([...walk([selected],edges,false),...walk([selected],edges,true)]):null;
    edges.forEach(e=>{const a=pos.get(e.source),b=pos.get(e.target);if(!a||!b)return;const dx=Math.max(24,Math.abs(b.x-a.x)*.45),d=`M${a.x},${a.y} C${a.x+Math.sign(b.x-a.x||1)*dx},${a.y} ${b.x-Math.sign(b.x-a.x||1)*dx},${b.y} ${b.x},${b.y}`;const klass=['edge',e.numerical?'numerical':'',selected&&(e.source===selected||e.target===selected)?'highlight':'',selected&&!selectedReach.has(e.source)&&!selectedReach.has(e.target)?'dim':''].join(' ');el('path',{d,class:klass,'marker-end':'url(#arrow)'},svg)});
    nodes.forEach(n=>{const p=pos.get(n.id),g=el('g',{class:['node',selected===n.id?'selected':'',selected&&selectedReach&&!selectedReach.has(n.id)?'dim':'',selectedReach&&selectedReach.has(n.id)?'highlight':'',(n.class==='UnresolvedExtent'||n.meta.map_only)?'blocked':''].join(' '),'data-layer':n.layer},svg);g.addEventListener('click',()=>{selected=n.id;render()});el('circle',{cx:p.x,cy:p.y,r:18},g);if(showLabels){const t=el('text',{x:p.x,y:p.y+29,'text-anchor':'middle'},g);t.textContent=n.label.length>28?n.label.slice(0,27)+'…':n.label;const v=el('text',{x:p.x,y:p.y+42,'text-anchor':'middle',class:'value'},g);v.textContent=short(n.value)}});
    counts.textContent=`${nodes.length} nodes · ${edges.length} edges${onlyNumerical?' · numerical only':''}`;
    if(selected){const n=graph.nodes.find(x=>x.id===selected),out=graph.edges.filter(e=>e.source===selected),inc=graph.edges.filter(e=>e.target===selected);detail.innerHTML=`<strong>${n.label}</strong><span><code>${n.id}</code> · ${n.class} · value ${escapeHtml(short(n.value)||'—')} · ${inc.length} incoming / ${out.length} outgoing · ${escapeHtml(JSON.stringify(n.meta))}</span>`}else detail.innerHTML='<strong>Select a node</strong><span>Click any node to inspect its value, epistemic class, and reachable paths.</span>';
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  document.getElementById('views').addEventListener('click',e=>{if(!e.target.dataset.view)return;currentView=e.target.dataset.view;selected=null;document.querySelectorAll('#views button').forEach(b=>b.classList.toggle('active',b===e.target));document.getElementById('numericalOnly').checked=currentView==='tree'||currentView==='risk';render()});
  document.getElementById('numericalOnly').addEventListener('change',render);document.getElementById('labels').addEventListener('change',render);document.getElementById('reset').addEventListener('click',()=>{selected=null;render()});
  function initialize(data){graph=data;document.getElementById('subtitle').textContent=`${graph.execution_id} · ${graph.summary.nodes} nodes · graph ${graph.graph_hash.slice(0,12)}`;document.getElementById('legend').innerHTML=layers.map(x=>`<span><i style="background:var(--${x})"></i>${stageNames[x]}</span>`).join('');render()}
  if(window.MACHIAVELLI_VERIFIED_GRAPH)initialize(window.MACHIAVELLI_VERIFIED_GRAPH);
  else fetch(GRAPH).then(r=>{if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.json()}).then(initialize).catch(error=>{document.getElementById('subtitle').textContent=`Unable to load graph: ${error.message}`});
})();

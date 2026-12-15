'use strict';
(async()=>{
const host=document.querySelector('[data-city-map]');if(!host)return;
const selected=host.dataset.district||'',NS='http://www.w3.org/2000/svg';
const S=(tag,attrs={},text)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;return e};
const rect=(g,x,y,w,h,fill,extra={})=>g.append(S('rect',{x,y,width:w,height:h,fill,...extra}));
const line=(g,x1,y1,x2,y2,stroke,width=1,extra={})=>g.append(S('line',{x1,y1,x2,y2,stroke,'stroke-width':width,...extra}));
const label=(g,x,y,text,attrs={})=>g.append(S('text',{x,y,'font-family':'system-ui,sans-serif','font-size':12,fill:'#f1f5eb',...attrs},text));
const data=await fetch('/city-map/districts.json').then(r=>{if(!r.ok)throw Error('district data');return r.json()});
let catalogOK=false;try{const c=await fetch('/independents/catalog.json').then(r=>{if(!r.ok)throw Error('catalog');return r.json()});if(!Array.isArray(c.games))throw Error('catalog');data.find(d=>d.id==='independents').items=c.games.map(g=>({name:g.title,status:'Published',href:'/independents/'+encodeURIComponent(g.developer.slug)+'/'+encodeURIComponent(g.slug)+'/'}));catalogOK=true}catch{}
const scale=42,pad=30,X=x=>pad+x*scale,Y=y=>pad+y*scale;
const svg=S('svg',{viewBox:'0 0 984 564',role:'group','aria-label':'Labor City interactive top-down district map'});
const defs=S('defs'),pattern=S('pattern',{id:'city-grid',width:14,height:14,patternUnits:'userSpaceOnUse'});pattern.append(S('path',{d:'M14 0H0V14',fill:'none',stroke:'#73907a','stroke-opacity':.10}));defs.append(pattern);svg.append(defs);
rect(svg,0,0,984,564,'#18231d');rect(svg,0,0,984,564,'url(#city-grid)');
const ground=S('g');svg.append(ground);rect(ground,pad-12,pad-12,22*scale+24,12*scale+24,'#2c3c32',{stroke:'#51675a','stroke-width':1,rx:5});
for(let y=0;y<12;y++)for(let x=0;x<22;x++){
const road=y===5||(y<5&&(x===7||x===14))||(y>=6&&x===10);
if(road){rect(ground,X(x),Y(y),scale,scale,'#343c39');if(y===5)line(ground,X(x),Y(y)+21,X(x+1),Y(y)+21,'#788078',1,{'stroke-dasharray':'5 7'});else line(ground,X(x)+21,Y(y),X(x)+21,Y(y+1),'#788078',1,{'stroke-dasharray':'5 7'})}
}
function tree(g,x,y,c){rect(g,x+2,y+3,8,8,'#141e18',{opacity:.55,rx:2});rect(g,x,y,8,8,c,{rx:2});rect(g,x+2,y+1,3,3,'#d0dfbb',{opacity:.25})}
function house(g,x,y,w,h,c,kind){
rect(g,x+4,y+5,w,h,'#101713',{opacity:.65,rx:2});rect(g,x,y,w,h,c,{stroke:'#131b16','stroke-width':1.3,rx:2});
rect(g,x+3,y+3,w-6,h-6,c,{stroke:'#f1f5eb','stroke-opacity':.27,'stroke-width':1});
if(kind==='arcade'){rect(g,x+8,y+8,w-16,h-16,'#f4ede1',{rx:2});rect(g,x+w/2-5,y+5,10,h-10,'#85b2a7');rect(g,x+5,y+h/2-4,w-10,8,'#d79786');rect(g,x+w/2-5,y+h/2-4,10,8,'#aca0ca')}
else if(kind==='lab'){rect(g,x+6,y+6,w-12,h-12,'#27342e',{rx:3});rect(g,x+9,y+9,w-18,h-18,c,{opacity:.7,rx:2});line(g,x+6,y+h/2,x+w-6,y+h/2,'#e6dfef',1)}
else{line(g,x+w/2,y+4,x+w/2,y+h-4,'#1b2920',2);rect(g,x+5,y+5,8,7,'#f1f5eb',{opacity:.23});rect(g,x+w-13,y+h-12,8,7,'#1b2920',{opacity:.4})}
}
for(const d of data){
const a=S('a',{href:'/'+d.id+'/',tabindex:0,class:'zone'+(selected&&selected!==d.id?' inactive':''),'aria-label':d.name+', '+(d.id==='independents'&&!catalogOK?'catalog unavailable':d.items.length+' projects')});if(selected===d.id)a.setAttribute('aria-current','page');
a.append(S('title',{},d.name+' — '+d.desc));
const x=X(d.x)+3,y=Y(d.y)+3,w=d.w*scale-6,h=d.h*scale-6;
rect(a,x,y,w,h,'#23352b',{rx:4});rect(a,x,y,w,h,d.color,{opacity:.09,rx:4});rect(a,x,y,w,h,'none',{class:'boundary',stroke:d.color,'stroke-width':selected===d.id?2.5:1.3,rx:4});
rect(a,x+6,y+6,w-12,32,d.color,{opacity:.13,rx:2});
label(a,x+14,y+26,d.name,{'font-size':16,'font-weight':750,fill:d.color});
label(a,x+w-13,y+25,d.id==='independents'&&!catalogOK?'—':String(d.items.length).padStart(2,'0'),{'font-family':'monospace','font-size':13,'text-anchor':'end',fill:d.color});
const cols=Math.floor((w-18)/70),rows=Math.floor((h-52)/57),plots=[];
for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)plots.push([x+9+c*70,y+45+r*57]);
for(let i=0;i<plots.length;i++){
const [px,py]=plots[i],item=d.items[i];rect(a,px,py,64,51,'#26382e',{stroke:d.color,'stroke-opacity':.4,'stroke-dasharray':item?'none':'3 4',rx:2});
if(item){house(a,px+10,py+5,44,29,d.id==='arcade'?'#e4dcca':d.color,d.id);label(a,px+32,py+45,item.name.length>13?item.name.slice(0,12)+'…':item.name,{'font-size':9,'text-anchor':'middle','font-weight':650})}
else{rect(a,px+5,py+5,54,41,'#2b3c31',{opacity:.65,rx:2});if(i%3===1){tree(a,px+12,py+10,'#66846c');tree(a,px+39,py+28,'#577760')}else{line(a,px+26,py+25,px+38,py+25,d.color,1,{opacity:.45});line(a,px+32,py+19,px+32,py+31,d.color,1,{opacity:.45})}}
}
if(d.items.length>plots.length)label(a,x+w-8,y+h-8,'+'+(d.items.length-plots.length)+' more',{'font-size':10,'text-anchor':'end',fill:d.color});
svg.append(a);
}
host.replaceChildren(svg);const caption=document.createElement('div');caption.className='map-caption';const left=document.createElement('span');left.textContent='CITY GRID / TOP-DOWN · SELECT ANY DISTRICT';const right=document.createElement('span');right.textContent=catalogOK?'BUILT LOTS = REAL PROJECTS · EMPTY LOTS = EXPANSION':'INDEPENDENT CATALOG UNAVAILABLE';caption.append(left,right);host.append(caption);
for(const d of data){const key=document.querySelector('[data-district-id="'+d.id+'"] small');if(key)key.textContent=d.id==='independents'&&!catalogOK?'Catalog unavailable':d.items.length+(d.id==='independents'?' approved games':' projects')+' · '+d.desc}
})().catch(()=>{const n=document.querySelector('[data-map-status]');if(n)n.textContent='Map unavailable. Explore using the district links.'});
'use strict';
(async()=>{
const host=document.querySelector('[data-concept-map]');if(!host)return;
const src='/concept-map/city-art.webp',img=new Image();img.src=src;
try{await img.decode()}catch{
  const s=document.createElement('script');s.src='/concept-map/map-fallback.js';document.head.append(s);
  const n=document.createElement('p');n.className='art-pending';n.textContent='Illustrated city artwork pending installation; showing the interactive development map.';host.before(n);return;
}
const selected=host.dataset.district||'',NS='http://www.w3.org/2000/svg';
const S=(tag,a={},t)=>{const e=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(a))e.setAttribute(k,v);if(t!==undefined)e.textContent=t;return e};
const regions=[
{id:'arcade',name:'The Arcade',color:'#E7A1F5',shape:'75,315 164,229 372,240 472,322 501,411 387,496 251,476 130,423',label:[283,295]},
{id:'lab',name:'The Lab',color:'#7BDDE9',shape:'379,230 510,154 723,156 855,236 893,345 777,408 645,365 501,411 472,322',label:[706,208]},
{id:'forge',name:'The Forge',color:'#E9B78A',shape:'855,236 995,158 1198,181 1384,298 1428,408 1325,485 1110,478 990,399 893,345',label:[1135,289]},
{id:'commons',name:'The Commons',color:'#C3F784',shape:'501,411 645,365 777,408 893,345 990,399 1019,500 878,618 720,655 579,572 387,496',label:[700,487]},
{id:'independents',name:'The Independents',color:'#F0D683',shape:'1019,500 1110,478 1325,485 1434,540 1435,726 1245,825 1070,756 921,742 878,618',label:[1196,554]},
{id:'numora',name:'Numora',color:'#DFA8DB',shape:'17,615 131,486 251,476 387,496 579,572 620,675 502,795 332,828 147,775',label:[302,574],href:'https://labor.city/numora/'}
];
const svg=S('svg',{viewBox:'0 125 1448 961',role:'group','aria-label':'Illustrated interactive Labor City map',class:'illustrated-city'}),defs=S('defs');
const filter=S('filter',{id:'desaturate'});filter.append(S('feColorMatrix',{type:'saturate',values:0}));defs.append(filter);
for(const r of regions){const clip=S('clipPath',{id:'zone-'+r.id});clip.append(S('polygon',{points:r.shape}));defs.append(clip)}svg.append(defs);
const picture=(attrs={})=>S('image',{href:src,x:0,y:0,width:1448,height:1086,...attrs});
svg.append(picture(selected?{filter:'url(#desaturate)'}:{}));
for(const r of regions){const active=selected===r.id||(selected==='arcade'&&r.id==='numora');if(selected&&active)svg.append(picture({'clip-path':'url(#zone-'+r.id+')'}));
const a=S('a',{href:r.href||'/'+r.id+'/',tabindex:0,class:'art-region'+(active?' active':''),'aria-label':r.name});if(active&&!r.href)a.setAttribute('aria-current','page');
a.append(S('title',{},r.name),S('polygon',{points:r.shape,class:'art-hit',fill:'transparent',stroke:r.color,'stroke-width':active?3:0,'stroke-linejoin':'round'}));svg.append(a)}
host.replaceChildren(svg);const note=document.createElement('div');note.className='map-note';note.textContent='ILLUSTRATED CITY · CLICK OR TAP ANY DISTRICT · CONCEPT ART, NOT A LITERAL COUNT OF PROJECTS';host.append(note);
try{const d=await fetch('/concept-map/districts.json').then(r=>r.json());const c=await fetch('/independents/catalog.json').then(r=>r.json());d.find(x=>x.id==='independents').items=c.games;for(const x of d){const a=document.querySelector('[data-id="'+x.id+'"] small');if(a)a.textContent=x.desc+' · '+x.items.length+(x.id==='independents'?' approved games':' projects')}}catch{}
})().catch(()=>{const n=document.querySelector('[data-map-status]');if(n)n.textContent='Map unavailable. Use district links.'});

'use strict';
const urlParams=new URLSearchParams(location.search);
let landing=urlParams.get('name'),active=-1,viewerTicket=0,variantData=[],restoreFocus=null;
const queryIds=['search','cross','comp','alt','geo'];
const linkName=r=>r.official_name||r.name;
const fullURL=r=>'invariants.html?name='+encodeURIComponent(linkName(r));
const loadBase64=async b=>new Response(new Blob([Uint8Array.from(atob(b),x=>x.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
function script(url){return new Promise((resolve,reject)=>{const el=mk('script');el.src=url;el.onload=()=>{el.remove();resolve()};el.onerror=()=>{el.remove();reject(Error('File unavailable: '+url))};document.head.append(el)})}
async function variants(r){
 if(!cache.has(r.chunk)){
  const task=loadGzip(r.chunk);
  cache.set(r.chunk,task);task.catch(()=>cache.delete(r.chunk));
  if(cache.size>24)cache.delete(cache.keys().next().value)
 }
 return (await cache.get(r.chunk))[r.id]
}
function current(r,vs){const j=vs.findIndex(v=>v.id===getChoice(r));return j<0?0:j}
function setChoice(r,id){choice.set(r.id,id);try{sessionStorage.setItem('nlt-v-'+r.id,id)}catch{}}
function remember(r){try{let v=sessionStorage.getItem('nlt-v-'+r.id);if(v)choice.set(r.id,v)}catch{}}
function meta(r){return r.crossings+' crossings · '+r.components+' components'}
function updateCount(){
 $('count').textContent=selected.size.toLocaleString('en')+' selected';
 if(selected.size>500)$('count').textContent+=' · Max 500 per PDF';
 $('export').disabled=!selected.size||selected.size>500||printing;
 $('clear').disabled=!selected.size;$('selectPage').disabled=$('selectAll').disabled=!filtered.length
}
function selectLink(r,on){
 if(on)selected.add(r.id);else selected.delete(r.id);
 for(const t of $('grid').children)if(t.dataset.id===r.id){t.classList.toggle('chosen',on);t.querySelector('input').checked=on}
 updateCount()
}
function filter(){
 let q=$('search').value.trim().toLowerCase(),exact=landing&&q===landing.toLowerCase();
 filtered=index.filter(r=>(!q||(exact?linkName(r).toLowerCase()===q:[r.name,r.official_name,...r.ht_names].filter(Boolean).some(n=>n.toLowerCase().includes(q))))&&
 (!$('cross').value||r.crossings===Number($('cross').value))&&(!$('comp').value||r.components===Number($('comp').value))&&
 (!$('alt').value||(r.alternation||'unknown')===$('alt').value)&&(!$('geo').value||(r.geometry||'unknown')===$('geo').value));
 page=0;render()
}
function onPage(){return filtered.slice(page*PAGE,(page+1)*PAGE)}
function controls(r,vs,onChange){
 const box=mk('div','variants');const num=mk('span','variantnum');
 function button(text,label,step){
  const b=mk('button','',text);b.title=label;b.setAttribute('aria-label',label);
  b.onclick=()=>{const v=step===0?r.default:vs[(current(r,vs)+vs.length+step)%vs.length].id;setChoice(r,v);refresh();onChange()};return b
 }
 const prev=button('‹','Previous variant',-1),next=button('›','Next variant',1),reset=button('↺','Restore default variant',0);reset.className='reset';
 function refresh(){
  const k=current(r,vs);num.textContent=vs.length?(k+1)+' / '+vs.length:'—';prev.disabled=next.disabled=vs.length<2;
  reset.disabled=!vs.length||vs[k].id===r.default
 }
 box.append(prev,num,next,reset);refresh();return box
}
function tile(r,vs,pos){
 const t=mk('article','tile'+(selected.has(r.id)?' chosen':''));t.dataset.id=r.id;
 const top=mk('div','top'),h=mk('h2'),a=mk('a','link-name',linkName(r)),cb=mk('input');
 a.href=fullURL(r);a.title='Full invariant record for '+linkName(r);h.append(a);
 cb.type='checkbox';cb.checked=selected.has(r.id);cb.setAttribute('aria-label','Select '+r.name+' for print');cb.onchange=()=>selectLink(r,cb.checked);top.append(h,cb);
 const d=mk('button','draw');d.title='Enlarge diagram';d.setAttribute('aria-label','Enlarge '+linkName(r));d.onclick=()=>openView(pos,false,d);
 function display(){
  const v=vs[current(r,vs)];if(!v){d.textContent='No verified drawing';cb.disabled=d.disabled=true;return}
  d.replaceChildren(drawing(v.svg));d.dataset.variant=v.id;d.title='Enlarge · '+v.method
 }
 const nav=controls(r,vs,display),inspect=mk('button','inspect','Invariants');
 inspect.setAttribute('aria-label','View invariants for '+linkName(r));inspect.onclick=()=>openView(pos,true,inspect);
 nav.append(inspect);t.append(top,mk('div','meta',meta(r)),d,nav);display();return t
}
async function render(){
 const ticket=++epoch,entries=onPage(),start=page*PAGE;
 $('prev').disabled=page===0;$('next').disabled=(page+1)*PAGE>=filtered.length;
 $('pageinfo').textContent='Page '+(page+1).toLocaleString('en')+' of '+Math.max(1,Math.ceil(filtered.length/PAGE)).toLocaleString('en');
 $('status').textContent=filtered.length?((start+1).toLocaleString('en')+'–'+(start+entries.length).toLocaleString('en')+' of '+filtered.length.toLocaleString('en')+' links'):'No matches';
 updateCount();
 const result=await Promise.all(entries.map(async(r,i)=>{try{remember(r);return tile(r,await variants(r),start+i)}catch(e){return mk('article','tile error',r.name+': '+e.message)}}));
 if(ticket!==epoch)return;
 if(!result.length){
  const box=mk('div','emptyresults','No link matches these filters. ');
  const a=mk('a','','Search the full link index');a.href='names.html?name='+encodeURIComponent($('search').value.trim());box.append(a);result.push(box)
 }
 $('grid').replaceChildren(...result)
}
// Load at most one data script at a time. A new selection cannot steal an earlier response.
const dataCache=new Map();let serial=Promise.resolve();
function loadGroup(folder,n){
 const [prefix,number]=n.split('_'),url='invariants/'+folder+'/'+prefix+'_'+Math.floor((Number(number)-1)/256)+'.js';
 if(!dataCache.has(url)){
  const task=serial.then(async()=>{let raw;window.accept=b=>{raw=b};try{await script(url);if(!raw)throw Error('Empty data');return await loadBase64(raw)}finally{delete window.accept}});
  serial=task.catch(()=>dataCache.delete(url));dataCache.set(url,task);
  if(dataCache.size>10)dataCache.delete(dataCache.keys().next().value)
 }
 return dataCache.get(url).then(group=>group[n])
}
function expression(s){
 const d=mk('div','expression');
 for(const term of s.replace(/[()]/g,'').replace(/\^-/g,'^~').match(/[+-]?[^+-]+/g)||[]){
  const x=mk('span');for(const part of term.matchAll(/([aqxvz])(?:\^(~?\d+))?|([0-9]+|[+-])/g)){
   if(part[1]){x.append(mk('i','',part[1]));if(part[2])x.append(mk('sup','',part[2].replace('~','−')))}
   else x.append(part[3]==='-'?'− ':part[3]==='+'?'+ ':part[3])
  }d.append(x)
 }return d
}
async function inspect(r,stamp){
 const stats=$('stats');stats.textContent='Loading invariants…';$('side').scrollTop=0;
 const n=linkName(r);
 try{
  const [t,raw]=await Promise.all([loadGroup('table',n),loadGroup('tf01',n).catch(()=>null)]);
  if(stamp!==viewerTicket)return;
  const line=(a,b)=>{const row=mk('div','entry');row.append(mk('span','',a),mk('b','',b));stats.append(row)};
  stats.replaceChildren(mk('h3','','Invariants'));
  line('Geometry',({h:'Hyperbolic',s:'Seifert fibered',j:'JSJ'})[t[3]]);line('Determinant',t[4]);line('Volume',t[5]?'≈ '+t[5]:'N/A');
  stats.append(mk('h3','','Conway · ∇(z)'),expression(t[7]),mk('h3','','Jones · V(q²)'),expression(t[8]));
  const title=mk('h3','tf-title','Homomorphisms to affine groups');
  title.append(mk('span','version','TF01'));stats.append(title);
  try{stats.append(TF01.createTable(TF01.decode(raw)))}
  catch{stats.append(mk('div','affine-error','TF01 data unavailable.'))}
  stats.append(mk('div','note','The polynomials use the oriented representative. See the full record for all five polynomials, definitions and diagram codes.'))
 }catch(e){if(stamp===viewerTicket)stats.textContent='Unable to load the invariant summary.'}
}
function drawLarge(){
 const r=filtered[active],v=variantData[current(r,variantData)];
 if(!v){$('canvas').textContent='No verified drawing';$('method').textContent='';return}
 $('canvas').replaceChildren(drawing(v.svg));$('canvas').dataset.variant=v.id;const permalink=mk('a','','Diagram URL');
 permalink.href='index.html?name='+encodeURIComponent(linkName(r))+'&variant='+encodeURIComponent(v.id);
 permalink.title='Open this drawing directly, or copy its address';
 $('method').replaceChildren(v.method+' · ',permalink)
}
function side(on){
 $('toggle').setAttribute('aria-expanded',String(on));$('side').hidden=!on;$('viewer').classList.toggle('split',on);
 if(on)inspect(filtered[active],viewerTicket)
}
async function openView(pos,on,origin){
 if(pos<0||pos>=filtered.length)return;
 const stamp=++viewerTicket;active=pos;
 if(origin)restoreFocus=origin.classList.contains('inspect')?'.inspect':'.draw';
 const r=filtered[pos];remember(r);
 $('viewerTitle').textContent=linkName(r);$('viewerMeta').textContent=meta(r)+(r.ht_names.length?' · '+r.ht_names.join(', '):'');
 $('pick').checked=selected.has(r.id);$('before').disabled=!pos;$('after').disabled=pos+1===filtered.length;
 $('full').href=fullURL(r);$('canvas').textContent='Loading diagram…';$('controls').replaceChildren();$('method').textContent='';
 if(!$('viewer').open)$('viewer').showModal();
 $('viewer').scrollTop=0;side(on);
 try{let vs=await variants(r);if(stamp!==viewerTicket)return;variantData=vs;
 $('controls').replaceChildren(controls(r,vs,drawLarge));drawLarge()
 }catch(e){if(stamp===viewerTicket)$('canvas').textContent='Unable to load this drawing.'}
}
$('help').onclick=()=>$('about').showModal();
$('toggle').onclick=()=>side($('side').hidden);
$('before').onclick=()=>openView(active-1,!$('side').hidden);
$('after').onclick=()=>openView(active+1,!$('side').hidden);
$('pick').onchange=()=>selectLink(filtered[active],$('pick').checked);
$('closeView').onclick=()=>$('viewer').close();
$('viewer').addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
  event.preventDefault();
  if(event.shiftKey)$('controls').querySelectorAll('button')[event.key==='ArrowLeft'?0:1]?.click();
  else $(event.key==='ArrowLeft'?'before':'after').click()
 }
});
$('viewer').onclose=async()=>{
 ++viewerTicket;page=Math.floor(active/PAGE);await render();
 const target=$('grid').children[active%PAGE]?.querySelector(restoreFocus||'.draw');target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest'})
};
for(const id of ['viewer','about'])$(id).addEventListener('click',e=>{
 const r=$(id).getBoundingClientRect();if(e.target===$(id)&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))$(id).close()
});
$('prev').onclick=()=>{if(page>0){page--;render()}};
$('next').onclick=()=>{if((page+1)*PAGE<filtered.length){page++;render()}};
for(const id of queryIds)$(id).addEventListener(id==='search'?'input':'change',()=>{if(id==='search')landing=null;filter()});
$('selectPage').onclick=()=>{onPage().filter(r=>r.variant_count>0).forEach(r=>selected.add(r.id));render()};
$('selectAll').onclick=()=>{filtered.filter(r=>r.variant_count>0).forEach(r=>selected.add(r.id));render()};
$('clear').onclick=()=>{selected.clear();render()};
(async()=>{
 try{
 index=await loadGzip('data/index.json.gz');
 byId=new Map(index.map(r=>[r.id,r]));
 for(const [id,key] of [['cross','crossings'],['comp','components']]){
  const el=$(id);el.add(new Option('All',''));for(const v of [...new Set(index.map(r=>r[key]))].sort((a,b)=>a-b))el.add(new Option(v,v))
 }
 if(landing)$('search').value=landing;
 filter();
 if(landing&&filtered.length===1&&urlParams.has('variant')){
  const r=filtered[0],id=urlParams.get('variant'),vs=await variants(r);
  if(filtered.length!==1||filtered[0]!==r)return;
  if(!vs.some(v=>v.id===id)){$('status').textContent='Drawing unavailable. Showing the link record.';return}
  setChoice(r,id);await openView(0,false)
 }
 }catch(e){$('status').textContent=e.message+' · Check the data files.'}
})();

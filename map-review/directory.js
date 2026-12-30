(()=>{
'use strict';

const catalogue=[];
const index=new Map(clips.map(row=>[row[1],row]));
const assigned=new Set();
const groupsByClip=new Map();
const format=([,key,title,desc,how,,duration])=>['days.html#'+key,title,duration.toFixed(1)+'초','영상 플레이 '+desc+' '+how];
for(const [area,title,keys,tags] of shelves){
 const rows=[];
 for(const k of keys.split(' ')){
   if(index.has(k)&&!assigned.has(k)){
    assigned.add(k);rows.push(format(index.get(k)));groupsByClip.set(k,title);
   }
 }
 if(rows.length)catalogue.push([area,title,rows,tags]);
}
// 새 영상을 올리는 날 별도의 분류 작업을 기다리지 않고 목록에 넣는다.
for(const group of new Set(clips.filter(r=>!assigned.has(r[1])).map(r=>r[0]))){
 const fresh=clips.filter(r=>r[0]===group&&!assigned.has(r[1]));
 catalogue.unshift(['새 영상',group,fresh.map(format)]);
}
catalogue.push(...sectionsIndex);
const $=id=>document.getElementById(id);
const home=!!$('filter'),input=$('query');
const node=(tag,txt)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;return e};
const crop=str=>str.normalize('NFC').toLowerCase().replace(/[\s·.,!?…–\-]/g,'');
const params=new URLSearchParams(location.search);
const areas=['전체',...new Set(catalogue.map(t=>t[0]))];
let area=home&&areas.includes(params.get('area'))?params.get('area'):'전체';
function row([href,title,label]){
 const a=node('a');a.href=href;
 const badge=node('small',label);
 if(label.endsWith('초'))badge.className='length';
 a.append(node('span',title),badge);return a;
}
function draw(){
 const raw=input.value.trim();
 const tokens=raw.split(/\s+/).filter(Boolean).map(crop);
 const search=tokens.length>0;
 if(!home){
   $('results').hidden=!search;
   document.body.classList.toggle('finding',search);
   if(!search){$('shelves').replaceChildren();return;}
 }else{
   $('highlights').hidden=search||area!=='전체';
   for(const b of $('filter').children)b.setAttribute('aria-pressed',String(b.textContent===area));
   const address=new URL(location.href);
   for(const [key,value] of [['q',raw],['area',area==='전체'?'':area]]){
    if(value)address.searchParams.set(key,value);else address.searchParams.delete(key);
   }
   if(address.href!==location.href)history.replaceState(null,'',address);
 }
 const sections=[];let count=0;
 for(const [kind,name,rows,extra=''] of catalogue){
  if(area!=='전체'&&area!==kind)continue;
  const group=crop([name,extra,kind.includes('·')?'':kind].join(' '));
  const matches=rows.filter(([,title,label,words])=>{
   const txt=group+crop([title,label,words||''].join(' '));
   return tokens.every(t=>txt.includes(t));
  });
  if(!matches.length)continue;
  if(search)matches.sort((a,b)=>Number(crop(b[1]).includes(crop(raw)))-Number(crop(a[1]).includes(crop(raw))));
  const section=node('section');
  const title=node('h3',name);title.append(node('small',matches.length));
  section.dataset.area=kind;
  section.dataset.match=String(search&&matches.some(r=>crop(r[1]).includes(crop(raw)))?1:0);section.append(title,...matches.map(row));sections.push(section);count+=matches.length;
 }
 if(search)sections.sort((a,b)=>b.dataset.match-a.dataset.match);
 if(!count){
  const empty=node('p','일치하는 항목이 없어요. 더 짧은 단어로 검색하거나 분야를 초기화해 보세요.');
  empty.className='empty';sections.push(empty);
 }
 $('clearAll').hidden=!search&&area==='전체';
 $('scope').textContent=search?'검색 결과':area==='전체'?'전체 목차':area;
 $('hits').textContent=count+'개';
 $('shelves').replaceChildren(...sections);
}
function reset(){
 input.value='';area='전체';draw();
}
function recent(){
 const seen=new Set();
 for(const [,key,title,,,,duration] of clips){
  const topic=groupsByClip.get(key)||index.get(key)[0];
  if(seen.has(topic))continue;
  const card=node('a'),photo=new Image(),pic=node('div');
  card.href='days.html#'+key;photo.alt='';photo.width=1280;photo.height=720;
  photo.src='days/'+key+'.jpg';pic.append(photo,node('span','▶ '+duration.toFixed(1)+'초'));
  card.append(pic,node('small',topic),node('b',title));$('featured').append(card);
  seen.add(topic);if(seen.size===4)break;
 }
}
if(home){
 input.value=params.get('q')||'';
 document.querySelector('.queue').textContent='▶ 새 영상 '+latest.length+'편 이어보기';
 recent();
 for(const a of areas){
   const b=node('button',a);
   b.onclick=()=>{area=a;draw();window.scrollTo(0,0)};
   $('filter').append(b);
 }
}else{
 window.addEventListener('hashchange',()=>{playing=false;reset()});
 let playing=false;
 input.addEventListener('input',()=>{
  if(input.value.trim()&&!document.body.classList.contains('finding')){
   playing=!film.paused;if(playing)film.pause();
  }
 });
 function resume(){
  if(playing&&film.paused)film.play().catch(()=>{});
  playing=false;
 }
 input.addEventListener('input',()=>{if(!input.value.trim())resume()});
 $('clearAll').addEventListener('click',resume);
 input.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing)resume()});
 $('results').addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.pathname!==location.pathname)return;
  playing=false;reset();
  if(a.hash===location.hash){e.preventDefault();$('restart').click();window.scrollTo(0,0)}
 });
}
input.addEventListener('input',()=>{draw();if(home)window.scrollTo(0,0)});
input.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if(e.key==='Escape'){e.preventDefault();reset()}
 if(e.key==='Enter'&&input.value.trim())$('shelves').querySelector('a')?.click();
});
$('clearAll').onclick=()=>{reset();input.focus()};
window.addEventListener('pageshow',e=>{if(e.persisted)draw()});
draw();
})();
'use strict';
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q));
const rooms=sections.flatMap(([,choices])=>choices);
let density=available.includes(2)?2:available[0];
const image=(id,side)=>{
  return 'x'+density+'/'+id+'-'+side+'.png';
};
const picture=$('.picture'), handles=$('#divider'), zoom=$('#zoom'), picker=$('#menu'), view=$('.scroll');
const pad=n=>String(n).padStart(2,'0'), limit=(n,max)=>Math.min(max,Math.max(0,n));
let idx=0, which='new', focus=0, scene, scale=1, version;
function crop(el,src,zone,ratio) {
  const [,cx,cy,w]=zone, h=w/ratio;
  const img=new Image();
  img.alt='';
  if(el.classList.contains('mini')){
    img.loading='lazy';
    img.fetchPriority='low';
  }
  img.src=src;
  el.style.aspectRatio=String(ratio);
  img.style.width=(640/w*100)+'%';
  img.style.left=(-limit(cx-w/2,640-w)*100/w)+'%';
  img.style.top=(-limit(cy-h/2,360-h)*100/h)+'%';
  el.replaceChildren(img);
}
function makeList(node) {
  for (const [title,screens] of sections) {
    const group=document.createElement('h3');
    group.textContent=title;
    node.append(group);
    for(const [id,name,,zones] of screens){
      const a=document.createElement('a'), mini=document.createElement('span');
      a.href='#'+id;
      mini.className='mini';
      crop(mini,image(id,'new'),zones[0],1.55);
      a.append(mini,name);
      a.onclick=()=>{if(picker.open)picker.close()};
      node.append(a);
    }
  }
}
const regions=()=>density===3&&special[scene[0]]?special[scene[0]]:scene[3];
const buttons=(key,value)=>all('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===String(value)));
function area(k){
  focus=k;
  buttons('area',k);
  all('[data-zoom]').forEach(b=>{
    b.setAttribute('aria-label',regions()[k][0]+(b.dataset.zoom==='old'?' 기존':' 수정안')+' 확대');
    crop(b.querySelector('.crop'),image(scene[0],b.dataset.zoom),regions()[k],k===0&&['day','night','sunset','rain'].includes(scene[0])?1.54:2.14);
  });
}
function mode(v){
  which=v;
  buttons('mode',v);
  picture.dataset.mode=v;
  picture.classList.toggle('pairing',v==='pair');
  handles.disabled=v!=='swipe';
  handles.setAttribute('aria-valuetext','왼쪽 기존 '+handles.value+'%, 오른쪽 수정안 '+(100-handles.value)+'%');
}
function reveal(){
  const id=location.hash.slice(1);
  idx=Math.max(0,rooms.findIndex(p=>p[0]===id));
  scene=rooms[idx];
  for(const d of all('dialog[open]'))d.close();
  $('h1').textContent=scene[1];
  document.title=scene[1]+' · 화면 검토실';
  $('.explain').textContent=scene[2];
  $('.number').textContent=pad(idx+1)+' / '+rooms.length;
  for(const a of all('nav a')){
    if(a.hash==='#'+scene[0])a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  const here=$('#nav a[aria-current]'), list=$('#nav');
  if(here.offsetTop<list.scrollTop||here.offsetTop+here.offsetHeight>list.scrollTop+list.clientHeight){
    list.scrollTop+=here.getBoundingClientRect().top-list.getBoundingClientRect().top-list.clientHeight/2;
  }
  for(const side of ['old','new']){
    const img=$('#'+side);
    img.alt=scene[1]+(side==='old'?' 기존':' 수정안');
    img.src=image(scene[0],side);
  }
  $('.regions').replaceChildren(...regions().map(([name],i)=>{
    const b=document.createElement('button');
    b.dataset.area=i;
    b.textContent=name;
    b.onclick=()=>area(i);
    return b;
  }));
  area(0);
  mode(which);
  window.scrollTo(0,0);
}
function step(by){location.hash=rooms[(idx+by+rooms.length)%rooms.length][0]}
function expand(side,k,at){
  const old=view.querySelector('img');
  const center=at||[Math.max(0,view.scrollLeft+view.clientWidth/2-old.offsetLeft)/scale,Math.max(0,view.scrollTop+view.clientHeight/2-old.offsetTop)/scale];
  scale=k;
  version=side;
  const label=scene[1]+(side==='old'?' · 기존':' · 수정안');
  $('#zoom strong').textContent=label;
  old.width=640*k;old.height=360*k;
  old.alt=label;
  old.src=image(scene[0],side);
  buttons('k',k);buttons('view',side);
  if(!zoom.open)zoom.showModal();
  view.scrollLeft=center[0]*k-view.clientWidth/2;
  view.scrollTop=center[1]*k-view.clientHeight/2;
}
for(const k of available){
 const b=document.createElement('button');
 b.textContent=360*k+'p';
 b.dataset.size=k;
 b.onclick=()=>{
   const keep=focus;
   density=k;
   buttons('size',density);
   reveal();
   area(keep);
 };
 $('.render').append(b);
}
buttons('size',density);
$('.render').hidden=available.length<2;
all('nav').forEach(makeList);
$('.total').textContent=rooms.length+'개';
$('#meta').textContent='테스트 농장 · '+rooms.length+'개 화면';
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
$('.menu').onclick=()=>{
  picker.showModal();
  picker.querySelector('a[aria-current]').scrollIntoView({block:'center'});
};
handles.oninput=()=>{picture.style.setProperty('--at',handles.value+'%');mode('swipe')};
all('[data-mode]').forEach(b=>b.onclick=()=>mode(b.dataset.mode));
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target!==d)return;
 const r=d.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()};
});
$('#expand').onclick=()=>expand(which==='old'?'old':'new',2,[320,180]);
all('[data-zoom]').forEach(b=>b.onclick=()=>expand(b.dataset.zoom,4,regions()[focus].slice(1,3)));
all('[data-view]').forEach(b=>b.onclick=()=>expand(b.dataset.view,scale));
all('[data-k]').forEach(b=>b.onclick=()=>expand(version,Number(b.dataset.k)));
view.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  view.setPointerCapture(e.pointerId);
  view.classList.add('drag');
  const x=e.clientX+view.scrollLeft,y=e.clientY+view.scrollTop;
  view.onpointermove=e=>{view.scrollLeft=x-e.clientX;view.scrollTop=y-e.clientY};
};
view.onlostpointercapture=()=>{view.classList.remove('drag');view.onpointermove=null};
window.onhashchange=reveal;
window.onkeydown=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.target===handles||$('dialog[open]'))return;
  if(e.key==='ArrowRight')step(1);
  if(e.key==='ArrowLeft')step(-1);
};
reveal();

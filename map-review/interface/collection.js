'use strict';
// Individual layers, separate from the shots of the composited UI.
const collection=$('#collection'), drawer=$('#drawings');
const groups=['메뉴 아이콘','지도 간판','풍경 시계','가방과 지도','창과 단추','큰 그림'];
const labels={yard:'목공소 뜰',paddock:'목장 풀밭',post:'편지',pan:'조리법',thread:'재봉실',flame:'벼림',dyes:'염료',bird:'입양',crate:'보관함',spade:'광산',bracket:'모루',screen:'전체 화면',lens:'화면 확대',type:'글과 창 크기',sync:'화면 찢김 막기',flash:'번쩍임',resume:'더 할래요',cabin:'처음 화면으로',door:'게임 끄기',music:'음악',volume:'소리',wind:'바람과 물',foot:'발소리',run:'달리기',pause:'일시 정지',sling:'새총',speech:'대화',bench:'제작',sort:'정리',hat:'모자',ring:'반지',boots:'신발',more:'다음 대사',end:'대화 끝',crest:'첫 화면 간판',workshop:'작업대'};
function sectionOf(key,w){
  if(w>100)return 5;
  if(key.startsWith('book/간판_'))return 1;
  if(key.startsWith('시계_'))return 2;
  if(key.startsWith('표_')||key.startsWith('book/표_')||key==='돈'||key==='book/새것'||key.startsWith('+')&&w<=16)return 0;
  if(key.startsWith('고리_')||key.startsWith('칸')||key.startsWith('+')||key.startsWith('book/')&&!key.includes('갈피'))return 3;
  return 4;
}
const sheets=stamps.map(([key,w,h,old,now])=>({
  name:labels[key.slice(1)]||key.replace(/^book\//,'').replace(/^(간판|시계|표)_/,'').replaceAll('_',' '),
  group:sectionOf(key,w), w,h,old,now
}));
function populate(){
  const idx=+$('#which-group').value;
  const list=sheets.filter(a=>a.group===idx);
  const space=drawer.clientWidth-36;
  const cols=idx===5?1:Math.max(1,Math.floor(space/(idx===2?485:298)));
  const tileWidth=Math.floor((space-12*(cols-1))/cols)-20;
  drawer.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';
  drawer.replaceChildren();
  for(const {name,w,h,old,now} of list){
    const item=document.createElement('article'),label=document.createElement('h3');
    const stack=old&&tileWidth<4*w+22;
    const k=Math.max(1,Math.min(5, Math.floor((tileWidth/(old&&!stack?2:1)-10)/w)));
    label.textContent=name;
    const info=document.createElement('small');
    info.textContent=w+' × '+h+' px';
    label.append(info);
    item.append(label);
    const block=document.createElement('div');
    if(stack)block.style.flexDirection='column';
    for(const [what,png] of [['기존',old],[old?'수정안':'새 그림',now]]){
      if(!png)continue;
      const side=document.createElement('figure');
      const cap=document.createElement('figcaption');
      cap.textContent=what;
      side.append(cap);
      for(const z of k===1?[1]:[1,k]){
        const cell=document.createElement('div'),pic=new Image();
        pic.src=png;pic.width=w*z;pic.height=h*z;pic.alt=name+' '+what+' '+z+'배';
        cell.append(pic);cell.dataset.ratio=z+'×';
        side.append(cell);
      }
      block.append(side);
    }
    item.append(block);drawer.append(item);
  }
}
groups.forEach((s,i)=>$('#which-group').add(new Option(s+' · '+sheets.filter(a=>a.group===i).length,i)));
const drawingsKey=new URLSearchParams(location.search).get('art');
function drawingsLink(value){
 const dest=new URL(location.href);
 if(value===null)dest.searchParams.delete('art');else dest.searchParams.set('art',value);
 history.replaceState(null,'',dest);
}
$('#which-group').onchange=()=>{
 populate();drawer.scrollTop=0;
 drawingsLink($('#which-group').value);
};
collection.addEventListener('close',()=>drawingsLink(null));
$('#collection-open').onclick=()=>{collection.showModal();populate()};
$('#background').onclick=()=>{
  const dark=drawer.classList.toggle('dark');
  $('#background').setAttribute('aria-pressed',String(dark));
};
window.addEventListener('resize',()=>{if(collection.open)populate()});
if(groups.some((name,i)=>String(i)===drawingsKey)){
 $('#which-group').value=drawingsKey;
 $('#collection-open').click();
}

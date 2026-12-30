'use strict';
const $=q=>document.querySelector(q);
const tabs={
 bag:['가방','표_가방','pins','이 칸은 그대로','칸을 눌러 고정한 다음 정리해 보세요. 고정한 묶음은 수량까지 그대로 둡니다. 빈칸도 고정할 수 있어요.'],
 pull:['수확','root','talents','쑥, 한 줄 뽑기','수확을 시작하고 흰 바늘이 노란 칸에 들어올 때 한 번 더 누르세요. 가만히 두어도 한 줄을 끝까지 뽑습니다.'],
 mat:['멍석','+crate','pins','딸기만 골라 담기','손에 들 견본을 고르세요. 하나만 집으면 같은 품목 중 가장 좋은 것부터, 모두 담으면 그 품목만 바구니로 갑니다.'],
 skill:['솜씨','표_솜씨','talents','오늘의 특기','한 번에 하나만 쓸 수 있어요. 원할 때 바꾸거나 다시 눌러 해제하세요. 수확과 낚시에서 차이를 느껴 보세요.'],
 style:['꾸미기','+hat','mirror','다시 입고 싶은 옷','머리와 옷 색을 고른 뒤 차림을 저장하세요. 다른 차림으로 바꾼 뒤에도 번호를 누르면 돌아옵니다.'],
 gear:['장비','pair','mirror','좋아하는 색은 그대로','신발을 바꾸고 차림을 불러와 보세요. 신발 색과 장비 효과를 따로 고를 수 있습니다. 연습장에서는 신발마다 수확 범위도 달라집니다.'],
 fish:['낚시','fish','talents','첨벙, 그 순간에','물고기가 뛰어올랐다가 물에 닿을 때 한 번 더 누르면 줄을 더 감습니다. 노란 칸이 착수 전후의 기회예요.'],
 bee:['양봉','bee','plans','벌이 들르는 밭','첫 꽃은 튤립으로 두고 세 칸 안에 다른 종류의 꽃을 놓아 보세요. 꿀은 그대로여도 벌이 들르는 밭이 달라집니다.']
};
const names={berry:'딸기',root:'파스닙',rock:'돌',wood:'나무',fish:'물고기','+spade':'삽'};
const spec=['빠른 수확','힘 모으기','물결 읽기'];
const boots=[['가죽 장화',1,1],['운동화',1,0],['툰드라 장화',2,1]];
const dyes=['밤색','먹색','꿀색','장미색','풀색','파랑'];
const title=([k,n,g])=>names[k]+(g?' 금별':'')+' '+n+'개';
const heap=()=>[['berry',0],['root',1],['berry',1],['berry',0],['root',0],['root',0]];
function start(){
 return {look:[0,4,0,true,false],delivered:false,harvested:false,saved:[null,null,null],berryCap:false,boot:1,focus:-1,
 bag:[['root',7],['berry',2],null,['rock',3],['berry',8],['+spade',1],['wood',5],null,['root',4],['rock',6],null,['berry',3]],
 pins:[1],left:6,heap:heap(),hand:'berry',basket:[],slow:true,plot:layout(0),undo:null}
}
function layout(mode){
 const path=[[0,1],[4,1]],crops=[],hit=new Set();
 if(mode)path.push(mode===1?[7,1]:[4,3]);
 for(let i=1;i<8;i++)for(let j=0;j<4;j++){
  if((i===4&&(j===1||j===3))||(i===7&&j===1))continue;
  crops.push([i,j]);
  for(let l=1;l<path.length;l++){
   const [a,b]=path[l-1],[x,y]=path[l],n=2*Math.max(x-a,y-b);
   for(let h=1;h<n;h++){
    if(Math.abs(i-Math.round(a+(x-a)*h/n))+Math.abs(j-Math.round(b+(y-b)*h/n))<=1)hit.add(i+','+j)
   }
  }
 }
 return {path,crops,hit,mode}
}
let s=start(), key='', turn=null;
const icon=(k,alt='')=>'<img alt="'+alt+'" src="'+art[k]+'">';
const btn=(id,text,checked,cls='')=>'<button data-do="'+id+'" class="'+cls+'" '+(checked===undefined?'':checked===null?'disabled':'aria-pressed="'+checked+'"')+'>'+text+'</button>';
const row=(...items)=>'<div class="row">'+items.join('')+'</div>';
const openSlot=()=>s.bag.findIndex((v,i)=>!v&&!s.pins.includes(i));
const add=(id,n=1,grade=0)=>{
 const pile=s.bag.find((item,i)=>!s.pins.includes(i)&&item&&item[0]===id&&(item[2]||0)===grade);
 if(pile)pile[1]+=n;
 else if(openSlot()>=0)s.bag[openSlot()]=[id,n,grade];
 else return false;
 s.undo=null;
 return true;
};
const tidy=()=>{
 const free=[],out=[];
 s.undo=structuredClone(s.bag);
 s.bag.forEach((v,i)=>{
  if(s.pins.includes(i))return;
  free.push(i);
  if(!v)return;
  const match=out.find(w=>v[0]===w[0]&&(v[2]||0)===(w[2]||0));
  if(match)match[1]+=v[1];else out.push(v)
 });
 const order=['+spade','root','berry','fish','wood','rock'];
 out.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0])||(b[2]||0)-(a[2]||0));
 free.forEach((slot,j)=>s.bag[slot]=out[j]||null)
};
function show(message=''){
 const active=document.activeElement?.dataset.do;
 const [tab,,screen,hint,text]=tabs[key],n=Object.keys(tabs).indexOf(key)+1;
 for(const a of document.querySelectorAll('nav a')){
  if(a.hash==='#'+key)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current')
 }
 $('#try-combo').hidden=!['gear','pull','skill'].includes(key);
 $('#title').textContent=hint;$('#label').textContent='0'+n+' / 08　'+tab;
 $('#lead').textContent=text;$('#inspect').href='../#'+screen;$('#inspect').textContent=({pins:'가방',talents:'솜씨',mirror:'거울',plans:'목공소'})[screen]+' 화면 비교 ↗';
 $('#talent').textContent='특기 · '+(spec[s.focus]||'선택하기')+' ›';
 const count=s.bag.filter(Boolean).length;
 let body='',summary='가방 <b>'+count+'</b> / 12칸',note='';
 if(key==='bag'){
  const cells=s.bag.map((v,i)=>{
   const pin=s.pins.includes(i);
   return '<button data-do="pin:'+i+'" aria-pressed="'+pin+'" aria-label="'+(i+1)+'번 '+(v?title(v):'빈칸')+' 고정">'+
    (v?icon(v[0])+'<b>'+(v[2]?'★':'')+v[1]+'</b>':'')+(pin?'<i>✓</i>':'')+'</button>'
  });
  body='<div class="slots">'+cells.join('')+'</div>'+row(btn('sort','정리하기',undefined,'go'),btn('undo','되돌리기',s.undo?undefined:null));
  note=s.pins.includes(1)&&s.bag[1]?.[0]==='berry'?'2번 칸에 남겨 둔 딸기는 정리해도 그대로예요.':'체크한 칸은 정리와 도시락 재료에서 빼 둡니다.'
 }else if(key==='skill'){
  body='<div class="choice">'+spec.map((name,i)=>btn('spec:'+i,name+'<small>'+['한 줄을 더 빠르게 뽑아요','당기기 기회가 두 배 이상 길어져요','착수 전후 0.15초에서 0.26초로'][i]+'</small>',s.focus===i)).join('')+'</div>'+
   '<div class="helper"><a href="#pull">한 줄 뽑기 →</a><a href="#fish">줄 감아 보기 →</a></div>';
  note='특기를 아무것도 고르지 않고도 수확하고 낚을 수 있어요.'
 }else if(key==='gear'||key==='style'){
  const [name,defense,immune]=boots[s.boot];
  summary=name+' · 방어 <b>+'+defense+'</b> · 면역 <b>+'+immune+'</b>';
  const shade=i=>'<div class="row shade"><b>'+['머리','웃옷','신발'][i]+'</b>'+colors.map((c,j)=>btn('color:'+i+':'+j,'<span role="img" aria-label="'+dyes[j]+'" style="background:#'+c[3]+'"></span>',s.look[i]===j)).join('')+'</div>';
  const fits=save=>'<div class="fits">'+s.saved.map((v,i)=>btn('wear:'+i,'차림 '+(i+1),v?undefined:null)).join('')+(save?s.saved.map((v,i)=>btn('save:'+i,(i+1)+'번에 저장')).join(''):'')+'</div>';
  if(key==='style'){
   body=shade(0)+shade(1)+shade(2)+row(btn('hat','밀짚모자',s.look[3]===true),...(s.berryCap?[btn('berryHat','딸기 모자',s.look[3]==='berry')]:[]),...(s.delivered?[btn('flowerPin','꽃핀',s.look[4])]:[]),btn('mix',s.berryCap?'무작위':'무작위로 입기'))+fits(true);
   note='차림은 장비의 능력치와 별개로 저장돼요.'
  }else{
   body='<div class="choice">'+boots.map(([b,d,m],i)=>btn('boot:'+i,b+'<small>방어 +'+d+'　면역 +'+m+'</small>',s.boot===i)).join('')+'</div><div style="height:14px"></div>'+shade(2)+fits(false)+'<div class="helper"><a href="#style">꾸미기에서 차림 저장하기 →</a></div>';
   note=dyes[s.look[2]]+' 신발 · '+name+' 착용 중'
  }
 }else if(key==='mat'){
  const eligible=s.heap.some(([id])=>s.hand===id||!s.hand);
  summary='멍석 <b>'+s.heap.length+'</b>개 · 바구니 <b>'+s.basket.length+'</b>개';
  body=row(...['berry','root',''].map(id=>btn('hold:'+id,names[id]||'빈손',s.hand===id)))+
   '<div class="pile">'+(s.heap.map(([k,g])=>'<span>'+icon(k,names[k])+(g?'<b>★</b>':'')+'</span>').join('')||'멍석이 비었어요.')+'</div>'+
   row(btn('single','하나 집기',eligible?undefined:null,'go'),btn('group','모두 담기',eligible?undefined:null))+
   '<div class="helper">'+btn('refill','다시 펼치기')+'<a href="#bag">가방 열기 →</a></div>';
  note=eligible?'하나는 가방에, 여러 개는 바구니에 담아요.':'다른 견본을 고르거나 다시 펼쳐 보세요.'
 }else if(key==='bee'){
  const total=s.plot.hit.size,more=total-layout(0).hit.size;
  summary='튤립 꿀 · 작물 <b>'+total+'</b>칸';
  body='<div class="choice">'+['튤립만','오른쪽에 푸른 재즈','아래에 푸른 재즈'].map((v,i)=>btn('flower:'+i,v+'<small>'+['기본 경로','가로로 세 칸','세로로 두 칸'][i]+'</small>',s.plot.mode===i)).join('')+'</div>';
  note='노란 밭 '+total+'칸'+(more?' (+'+more+'칸)':'')+'에 이틀 동안 벌이 오면 하루치 더 자랍니다.'
 }else{
  const fish=key==='fish',a=fish?(s.focus===2?.26:.15):0;
  const lo=fish?(.8-a)/1.2:(s.focus===1?11:18)/58;
  const hi=fish?(.8+a)/1.2:(s.focus===1?29:26)/58;
  summary=fish?'물고기 <b>'+s.bag.reduce((n,x)=>n+(x?.[0]==='fish'?x[1]:0),0)+'</b>마리':'남은 작물 <b>'+s.left+'</b> / 6개';
  body='<div class="track"><i style="left:'+lo*100+'%;width:'+(hi-lo)*100+'%"></i><b id="cursor"></b></div><div class="scale"><span>시작</span><span>'+(fish?'물에 닿을 때':'뿌리가 버틸 때')+'</span><span>끝</span></div>'+
   '<button id="act" class="go" data-do="act">'+(fish?'낚시 시작':s.left?'수확 시작':'다음 줄 수확')+'</button>'+
   '<div class="helper"><label><input id="slow" type="checkbox" '+(s.slow?'checked':'')+'> ⅓ 속도로 연습</label><a href="#skill">특기 바꾸기 →</a></div>';
  note='버튼을 누르거나 스페이스 키로 시작하세요.'
 }
 $('#game').innerHTML=body;$('#summary').innerHTML=summary;$('#note').textContent=message||note;
 if(active)$('#game').querySelector('[data-do="'+active+'"]')?.focus({preventScroll:true});
 picnic();draw(performance.now());
}
function interact(action){
 const [verb,a,b]=action.split(':');
 const i=Number(a),j=Number(b);
 let msg='';
 switch(verb){
 case 'pin':{
  const was=s.pins.includes(i);
  s.pins=was?s.pins.filter(v=>v!==i):[...s.pins,i];s.undo=null;
  msg=(i+1)+'번 칸 '+(s.bag[i]?title(s.bag[i]):'빈자리')+(was?' 고정 해제':' 고정');break
 }
 case 'sort':{
  const before=s.bag.filter(Boolean).length;
  tidy();
  msg='고정한 '+s.pins.length+'칸 유지 · 빈자리 '+(before-s.bag.filter(Boolean).length)+'칸 더 확보';break
 }
 case 'undo':if(s.undo){s.bag=s.undo;s.undo=null;msg='정리 직전으로 돌아왔어요.'}break;
 case 'spec':s.focus=s.focus===i?-1:i;msg=s.focus<0?'특기를 해제했어요.':spec[i]+' 선택 · '+(i===2?'낚시':'수확')+'에서 시험해 보세요.';break;
 case 'boot':s.boot=i;msg=boots[i][0]+' 착용 · '+dyes[s.look[2]]+' 유지';break;
 case 'color':s.look[i]=j;msg=['머리','웃옷','신발'][i]+' · '+dyes[j]+' 선택';break;
 case 'flowerPin':if(s.delivered)s.look[4]=!s.look[4];break;
 case 'hat':s.look[3]=s.look[3]!==true;break;
 case 'berryHat':if(s.berryCap)s.look[3]=s.look[3]==='berry'?false:'berry';break;
 case 'mix':s.look=[0,1,2].map(()=>Math.floor(Math.random()*6)).concat(!s.look[3],s.look[4]);break;
 case 'save':s.saved[i]=s.look.slice();msg=(i+1)+'번에 지금 차림을 저장했어요.';break;
 case 'wear':if(s.saved[i]){s.look=s.saved[i].slice();msg='차림 '+(i+1)+' 복원 · '+boots[s.boot][0]+' 효과 유지'}break;
 case 'hold':s.hand=a;break;
 case 'refill':s.heap=heap();s.basket=[];msg='연습용 멍석과 바구니를 처음 상태로 돌렸어요.';break;
 case 'single':
 case 'group':{
  const available=s.heap.filter(([k])=>!s.hand||s.hand===k);
  if(!available.length)return;
  if(verb==='single'){
   const take=s.hand?available.sort((a,b)=>a[1]-b[1]).pop():available.pop();
   const [item,grade]=take;
   if(!add(item,1,grade)){msg='가방을 정리하고 다시 집어 보세요.';break}
   s.heap.splice(s.heap.indexOf(take),1);msg='가방에 '+title([item,1,grade])+' 담았어요.'
  }else{
   s.basket.push(...available);s.heap=s.heap.filter(v=>!available.includes(v));
   msg='바구니에 '+(names[s.hand]||'남은 작물')+' '+available.length+'개를 담았어요.'
  }
  break
 }
 case 'flower':s.plot=layout(i);break;
 case 'act':return actionPress(performance.now())
 }
 show(msg)
}
function actionPress(now){
 const fish=key==='fish';
 if(!turn){
  const item=fish?'fish':'root';
  if(openSlot()<0&&!s.bag.some((v,i)=>!s.pins.includes(i)&&v?.[0]===item&&!v[2])){
   $('#note').textContent='가방을 정리하거나 빈칸의 고정을 풀어 주세요.';return
  }
  if(!fish){s.left=6;$('#summary b').textContent=6;}
  turn={t:now,unit:(s.slow?3000:1000)/60,pos:0,hit:false,checked:false,until:fish?72:58};
  $('#slow').disabled=true;
  const reward=$('#picnic button');if(reward)reward.disabled=true;
  $('#act').textContent=fish?'줄 감기':'한 번 더 당기기';
  $('#note').textContent='흰 바늘이 노란 칸에 들어오면 다시 누르세요.';
 }else if(!turn.checked){
  const elapsed=(now-turn.t)/turn.unit;
  turn.checked=true;
  turn.hit=fish?Math.abs(48-elapsed)<=(s.focus===2?15.6:9):elapsed>=(s.focus===1?11:18)&&elapsed<(s.focus===1?29:26);
  if(turn.hit)turn.until=fish?Math.max(49,elapsed+3):elapsed+15;
  $('#note').textContent=turn.hit?'딱 맞았어요!':'괜찮아요. 그대로 이어 갑니다.';
  $('#act').textContent=fish?'줄 감는 중':'뽑는 중';
 }
}
function animate(now){
 if(turn){
  const ticks=(now-turn.t)/turn.unit,fish=key==='fish';
  turn.pos=Math.min(1,ticks/(fish?72:58));
  $('#cursor').style.left=100*turn.pos+'%';
  if(ticks>=turn.until){
   const hit=turn.hit;
   if(fish){
    add('fish');turn=null;
    show((hit?'착수에 맞춰 한 번 더 감았어요!':'천천히 감았어요.')+' 물고기 한 마리가 가방에 들어갔어요.')
   }else{
    const step=s.focus===0?5:7;
    const remain=Math.max(0,5-Math.floor((ticks-turn.until)/step));
    if(s.left!==remain){
     add('root',s.left-remain);s.left=remain;
     $('#summary b').textContent=remain;
     $('#act').textContent='한 줄 뽑는 중';
     turn.checked=true;
    }
    if(!remain){
     s.harvested=true;const seconds=(turn.until+step*5)/60;turn=null;
     show((hit?'힘껏 당겼어요! ':'한 줄 끝! ')+'파스닙 6개 · 실제 속도로 '+seconds.toFixed(2)+'초')
    }
   }
  }
 }
 if(!Combo.visible()&&(turn||((key==='bee'||key==='fish')&&!quiet.matches)&&now-last>48||now-last>180))draw(now);
 requestAnimationFrame(animate)
}
let last=-1;
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
function draw(now){
 last=now;
 const idle=quiet.matches&&!turn?700:now;
 scene(key,s,idle,turn)
}
function navigate(){
 const id=location.hash.slice(1);
 turn=null;
 if(id==='combo'){Combo.open(key||'bag');return}
 Combo.close();
 key=Object.hasOwn(tabs,id)?id:'bag';
 if(window.scrollY > 50)window.scrollTo(0,0);
 show()
}
$('nav').innerHTML=Object.entries(tabs).map(([id,[name,img]])=>'<a href="#'+id+'">'+icon(img)+name+'</a>').join('');
$('#game').onclick=e=>{
 const target=e.target.closest('[data-do]');
 if(target&&!target.disabled)interact(target.dataset.do)
};
$('#game').onchange=e=>{if(e.target.id==='slow')s.slow=e.target.checked};
$('#reset').onclick=()=>{s=start();Combo.reset();turn=null;show('연습을 처음부터 다시 시작합니다.')};
window.addEventListener('keydown',e=>{
 if(Combo.visible()||e.code!=='Space'||!['pull','fish'].includes(key)||e.target.matches('input,button:not(#act)'))return;
 e.preventDefault();if(!e.repeat)actionPress(performance.now())
});
window.addEventListener('hashchange',navigate);
back.decode().then(()=>{ground();navigate();requestAnimationFrame(animate)}).catch(e=>{
 $('#note').textContent='들판을 불러오지 못했어요. 페이지를 새로고침해 주세요.';
 console.error(e)
});

// This optional request uses nothing outside this tab.
const groceries=[['root',0,'한 줄 수확','pull'],['berry',1,'금별 딸기','mat'],['fish',0,'물고기','fish']];
function locate(){
 return groceries.map(([k,g])=>s.bag.findIndex((v,i)=>!s.pins.includes(i)&&v?.[0]===k&&(v[2]||0)===g))
}
function picnic(){
 const page=$('#picnic');
 if(s.delivered){
  page.innerHTML='<div class="mission">'+icon('brooch')+'<div><strong>소풍 도시락 완성</strong><p>답례로 받은 꽃핀을 꾸미기에서 달거나 뺄 수 있어요.</p></div><a href="#style">꾸미기 →</a></div>';
  return
 }
 const ids=locate(),done=ids.map((j,i)=>j>=0&&(i!==0||s.harvested));
 const need=groceries.map(([id,g,label,target],i)=>{
  const pinned=ids[i]<0&&s.bag.some(x=>x?.[0]===id&&(x[2]||0)===g);
  const text=pinned&&(!i?s.harvested:true)?'고정 풀기':label;
  return '<a class="'+(done[i]?'got':'')+'" href="#'+(text==='고정 풀기'?'bag':target)+'">'+icon(id)+(done[i]?'✓ ':'')+text+'</a>'
 });
 page.innerHTML='<div class="mission">'+icon('brooch')+'<div><strong>소풍 도시락 <small>선택 과제</small></strong><p>한 줄을 수확한 뒤 세 재료를 하나씩 써서 꽃핀을 받으세요.</p></div><button '+(done.every(Boolean)?'':'disabled')+'>만들기</button></div><div class="needs">'+need.join('')+'</div>';
}
$('#picnic').onclick=e=>{
 if(!e.target.closest('button')||turn||s.delivered)return;
 const items=locate();
 if(items.includes(-1)||!s.harvested)return;
 for(const i of items)if(--s.bag[i][1]===0)s.bag[i]=null;
 s.undo=null;s.delivered=true;s.look[4]=true;
 if(key==='style')show('꽃핀을 받았어요. 마음에 들면 차림에 저장해 보세요.');
 else location.hash='style'
};

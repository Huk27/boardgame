'use strict';
const Combo=(()=>{
 const root=document.querySelector('#combo'), el=q=>root.querySelector(q);
 const {plots,count,plan,board,type,wet,dirs,go}=Furrows;
 const shoes=['leather','runner','tundra'],marks=['rush','burst','ripple'];
 const titles=[
  ['양옆으로 잇기','양끝에서 펼치기','넓은 물길'],
  ['한 줄 달리기','끝에서 펼치기','굽은 물길'],
  ['두 갈래 잇기','나비 날개','두 갈래 물길']
 ];
 const tips=[
  '가운데에서 시작해 보세요. 툰드라 장화와 힘 모으기를 고르면 양쪽에서 십자로 퍼져요.',
  '양옆의 세로줄은 운동화로, 맨 아래 가로줄은 가죽 장화로 한 번에 뽑을 수 있어요.',
  '아래 가로줄은 따로 남겨 두세요. 위쪽 딸기 무리 사이에서 툰드라 장화로 힘을 모아 보세요.',
  '위쪽 젖은 흙에서 오른쪽을 향해 운동화와 물결 읽기를 써 보세요. 나머지는 힘을 모아 거둬 보세요.',
  '맨 아래 한가운데에서 위를 보세요. 툰드라 장화와 힘 모으기로 열 개를 뽑을 수 있어요.'
 ];
 const orientations=['위','오른쪽','아래','왼쪽'];
 const field=el('#points'),book=el('#book');
 let index=0, rounds=[],records={},best=[], playing=false, frame=0;
 const now=()=>rounds[index];
 const visible=()=>!root.hidden;
 const say=text=>{el('#outcome').textContent=text};
 const total=()=>Object.keys(records).length;
 const choice=(k,label,picture)=>'<button type="button" data-id="'+k+'">'+icon(picture)+label+'</button>';
 function createRound(i){
  const b=board(i);
  return {b,soilMap:b.slice(),dir:plots[i][3],at:plots[i][2],history:[],flight:null}
 }
 function build(){
  el('#shoes').innerHTML=boots.map(([label],i)=>choice(i,label,shoes[i])).join('');
  el('#talents').innerHTML=spec.map((label,i)=>choice(i,label,marks[i])).join('');
  el('.plots').innerHTML=plots.map(([name],i)=>'<button data-id="'+i+'">'+name+'<sup></sup></button>').join('');
  field.innerHTML=Array.from({length:42},(_,i)=>'<button data-id="'+i+'"></button>').join('')
 }
 function open(from){
  turn=null;
  if(!rounds.length){
   build();rounds=plots.map((_,i)=>createRound(i));
   if(s.focus===-1)s.focus=0;
  }
  el('#return').href='#'+from;
  $('#day').hidden=$('#day-header').hidden=true;
  root.hidden=false;window.scrollTo(0,0);
  document.title='장비와 솜씨 · 농장의 하루';
  update('흰 화살표가 출발점이에요. 다른 작물을 누르거나 방향을 돌려 보세요.')
 }
 function close(){
  if(book.open)book.close();
  cancelAnimationFrame(frame);playing=false;if(rounds.length)now().flight=null;
  root.hidden=true;
  $('#day').hidden=$('#day-header').hidden=false;
  document.title='농장의 하루 · 손으로 해 보기'
 }
 function reset(){
  close();index=0;rounds=[];records={};best=[]
 }
 function info(r){
  el('#shape-label').textContent=['왼쪽과 오른쪽 한 칸씩','정면으로 두 칸 더','앞 대각선 양쪽 한 칸씩'][s.boot];
  const name=s.focus<0?'기본 동작':titles[s.boot][s.focus];
  let body=s.focus<0?'신발만으로 닿는 노란 칸을 확인하세요.':[
   '처음과 같은 작물이 이어지면 각 갈래로 최대 두 칸 더 거둡니다.',
   '끝까지 닿은 갈래마다 십자로 퍼집니다. 겹치는 작물은 한 번만 거둬요.',
   '젖은 흙의 작물을 따라 세 걸음 안에서 최대 다섯 개를 더 거둡니다.'
  ][s.focus];
  el('#skill-info').innerHTML='<b>'+name+'</b>'+body;
  el('#bare').textContent=s.focus<0?'특기 없이 연습 중':'특기 끄기';
  el('#bare').disabled=s.focus<0||playing;
  el('#bearing').textContent=orientations[r.dir];
 }
 function update(message=''){
  const r=now(),left=count(r.b),n=r.history.length,goal=plots[index][1];
  r.plan=plan(r.b,r.at,r.dir,s.boot,s.focus);
  const {base,extra}=r.plan;
  const won=!left&&goal&&n<=goal;
  if(!left&&!playing){
   const prize=won&&!s.berryCap;
   if(prize)s.berryCap=true;
   best[index]=Math.min(best[index]||Infinity,n);
   message=(won?'★ 목표 달성! ':goal?'수확 완료! ':'연습 끝! ')+n+'번에 모두 거뒀어요. '+(won?'다른 밭에도 도전해 보세요.':'같은 밭에서 기록을 줄여 보세요.')
   if(prize)message='★ 목표 달성! 딸기 모자를 받았어요. 꾸미기에서 착용할 수 있어요.'
  }
  el('#harvest-report').hidden=playing||left>0;
  if(!left&&!playing){
   el('#harvest-report strong').textContent=won?'★ 목표 달성!':'수확 완료!';
   el('#harvest-report span').textContent=plots[index][0]+' · '+n+'번에 '+count(r.soilMap)+'개 수확';
  }
  el('#prize').hidden=!s.berryCap||playing||left>0;
  for(const button of el('.plots').children){
   const i=+button.dataset.id,current=i===index;
   button.classList.toggle('current',current);
   button.setAttribute('aria-pressed',String(current));
   button.querySelector('sup').textContent=i&&best[i]<=plots[i][1]?'★':'';
  }
  for(const [selector,selected] of [['#shoes',s.boot],['#talents',s.focus]]){
   for(const btn of el(selector).children)btn.setAttribute('aria-pressed',String(+btn.dataset.id===selected))
  }
  el('#objective').textContent=goal?'목표 '+goal+'번 안에 모두 수확':'자유 연습';
  el('#steps').textContent=n+'번 수확'+(best[index]?' · 최고 '+best[index]+'번':'');
  el('#remaining').textContent='남은 작물 '+left+'개';
  el('#basic').textContent=base.length;el('#extra').textContent='+'+extra.length;
  el('#record-total').textContent='발견 '+total()+' / 9';
  for(const cell of field.children){
   const i=+cell.dataset.id,v=r.b[i];
   cell.disabled=v==='.'||playing;
   cell.tabIndex=i===r.at?0:-1;
   const name=v==='.'?'빈칸':names[type(v)]+(wet(v)?' 젖은 흙':'');
   cell.setAttribute('aria-label',(1+Math.floor(i/7))+'행 '+(1+i%7)+'열 '+name);
   cell.setAttribute('aria-pressed',String(r.at===i))
  }
  info(r);
  for(const b of root.querySelectorAll('.plots button,.options button,#retry,#open-book,#tip'))b.disabled=playing;
  el('#undo-step').disabled=!n||playing;el('#turn').disabled=!left||playing;
  el('#jump').disabled=playing;
  el('#jump').textContent=playing?'수확 중…':!left?(index===plots.length-1?'연습 밭으로':'다음 밭 →'):'발 구르기 · '+(base.length+extra.length)+'개';
  if(!message&&left){
   message=extra.length?'민트색 칸에서 '+extra.length+'개를 더 거둘 수 있어요.':s.focus<0?'특기를 선택하면 닿는 칸이 어떻게 달라지는지 보세요.':[
    '같은 종류의 작물이 연달아 있는 줄을 찾으세요.',
    '빈칸에서는 힘이 끊겨요. 작물이 모인 곳을 고르세요.',
    '물빛 표시가 이어진 곳에 노란 칸을 맞춰 보세요.'
   ][s.focus]
  }
  say(message);
  Meadow.draw(r,performance.now())
 }
 function step(){
  if(playing)return;
  const r=now(),{base,extra}=r.plan;
  if(!count(r.b)){index=(index+1)%plots.length;update();return}
  const id=s.boot*3+s.focus;
  const hit=base.length+extra.length;
  const first=extra.length&&!records[id];
  const record=extra.length&&records[id]&&records[id]<hit;
  if(extra.length)records[id]=Math.max(records[id]||0,hit);
  r.history.push({b:r.b.slice(),dir:r.dir,at:r.at,focus:s.focus,boot:s.boot});
  const items=[...base,...extra].map(i=>[i,r.b[i],extra.includes(i)]);
  for(const [i] of items)r.b[i]='.';
  r.at=r.b.findIndex(c=>c!=='.');
  const t=performance.now();
  r.flight={start:t,items};playing=true;
  update('작물이 바구니로 날아갑니다.');
  function next(stamp){
   if(!quiet.matches&&stamp-t<490+47*items.length){
    Meadow.draw(r,stamp);frame=requestAnimationFrame(next);
    return
   }
   playing=false;r.flight=null;
   const harvested=extra.length?'기본 '+base.length+'개와 특기 '+extra.length+'개를 거뒀어요.':'신발만으로 '+base.length+'개를 거뒀어요.';
   update((first?'새 조합 발견! ':record?'최고 기록! ':'')+harvested)
  }
  frame=requestAnimationFrame(next);
 }
 function undo(){
  const r=now(),before=r.history.pop();
  if(!before)return;
  r.b=before.b;r.dir=before.dir;r.at=before.at;
  s.boot=before.boot;s.focus=before.focus;update('직전 수확과 그때 사용한 조합을 복원했어요.')
 }
 function recordBook(){
  const head=spec.map(s=>'<span>'+s+'</span>').join('');
  let list='<span>최고 수확</span>'+head;
  for(let i=0;i<3;i++){
   list+='<span>'+icon(shoes[i])+boots[i][0]+'</span>';
   for(let j=0;j<3;j++){
    const n=3*i+j,amount=records[n];
    list+='<button class="'+(amount?'got':'')+'" data-pair="'+n+'" aria-label="'+boots[i][0]+' '+spec[j]+(amount?' '+amount+'개':' 미발견')+'" aria-pressed="'+(s.boot===i&&s.focus===j)+'">'+(amount?amount+'개':'?')+'</button>'
   }
  }
  el('#records').innerHTML=list;
  el('#best').innerHTML=plots.slice(1).map(([title,goal],k)=>'<div><span>'+title+' · 목표 '+goal+'번</span><b>'+(best[k+1]?(best[k+1]<=goal?'★ ':'')+best[k+1]+'번':'—')+'</b></div>').join('');
  book.showModal()
 }
 function select(id){
  if(playing||now().b[id]==='.')return;
  now().at=id;update()
 }
 el('#prize').addEventListener('click',()=>{if(s.berryCap)s.look[3]='berry'});
 root.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn||playing||btn.disabled)return;
  const i=Number(btn.dataset.id);
  if(btn.hasAttribute('data-pair')){
   const n=+btn.dataset.pair;
   s.boot=Math.floor(n/3);s.focus=n%3;book.close();update();return
  }
  if(btn.parentElement===field){select(i);return}
  if(btn.parentElement===el('.plots')){index=i;update();return}
  if(btn.parentElement===el('#shoes')){s.boot=i;update();return}
  if(btn.parentElement===el('#talents')){s.focus=i;update();return}
  switch(btn.id){
   case 'bare':s.focus=-1;update();break;
   case 'jump':step();break;
   case 'undo-step':undo();break;
   case 'retry':rounds[index]=createRound(index);update('지금 밭을 다시 심었어요.');break;
   case 'tip':say(tips[index]);break;
   case 'turn':now().dir=(now().dir+1)%4;update();break;
   case 'open-book':recordBook();break;
   case 'close-book':book.close();break;
  }
 });
 document.addEventListener('keydown',e=>{
  if(!visible()||book.open||playing||e.altKey||e.metaKey||e.ctrlKey)return;
  const d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);
  if(e.code==='KeyR')el('#turn').click();
  if(e.code==='KeyZ')el('#undo-step').click();
  if(e.code==='Space'&&!e.repeat&&(field.contains(e.target)||e.target===document.body)){
   e.preventDefault();step()
  }
  const r=now();
  if(d>=0&&r.at>=0){
   e.preventDefault();
   let at=go(r.at,dirs[d]);
   while(at>=0&&r.b[at]==='.')at=go(at,dirs[d]);
   if(at>=0){select(at);field.children[at].focus({preventScroll:true})}
  }
 });
 return {open,close,visible,reset};
})();

import {modes,names,titles,kit,perks,jobs,tiles,X,Y,start,vein,exposed,mine,stance,tick,treasure,arrow,landing,battle,action,enemy,mob,threats} from './model.js';
import {draw,icon} from './art.js';
const $=q=>document.querySelector(q);
const $all=q=>[...document.querySelectorAll(q)];
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const scene=$('#scene'),stage=$('#points'),dialog=$('dialog');
const blank={wins:{},book:[]};
let notes=blank;
try{notes=JSON.parse(sessionStorage.getItem('trail-record-v1'))||blank}catch{}
const visits=[0,0,0],rounds=new Map(),outfits=[[0,0],[0,2],[0,1]];
let j,s,undo,aim=-1,changed=-100,last=0,slow=false;
const key=()=>j+'-'+s.level;
const metric=(q,n)=>q===0?(n/10).toFixed(1)+'초':n+(q===1?'번':'턴');
const score=()=>j===0?Math.ceil(s.time*10):s.turn;
const count=()=>Object.keys(notes.wins).length;
const hold=d=>d===1?'↓':arrow(2-d);
const objective=()=>[jobs[0][s.level][0]+' 낚기','광석 '+s.goal+'개 캐기','모든 적 쓰러뜨리기'][j];
const extra=()=>['상자까지 건지고 줄 지키기','기운을 다 쓰기 전에 마치기','피해 없이 승리하기'][j];
const best=()=>notes.wins[key()];
const pointName=p=>(Y(p)+1)+'행 '+(X(p)+1)+'열 ';
function button(parent,title,cb,id=''){
 const el=document.createElement('button');el.textContent=title;
 if(id)el.id=id;
 el.onclick=cb;parent.append(el);return el;
}
function choose(parent,source,n,pick,pics=false){
 const el=$(parent);el.replaceChildren();
 source.forEach(([title,detail],i)=>{
  const b=button(el,title,()=>pick(i));b.title=detail;b.setAttribute('aria-pressed',i===n);
  if(pics){
   const art=document.createElement('canvas');art.width=art.height=24;
   b.prepend(art);icon(art,j,i)
  }
 })
}
function open(q,l=visits[q]){
 pause();aim=-1;j=q;visits[q]=l;
 const id=j+'-'+l;
 if(!rounds.has(id))rounds.set(id,{state:start(modes[j],l,...outfits[j]),history:[]});
 const r=rounds.get(id);
 s=r.state;undo=r.history;
 outfits[j]=[s.gear,s.skill];
 $all('nav a').forEach((a,i)=>i===j?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('h1').textContent=titles[j];
 document.title=names[j]+' · '+titles[j]+' | 농장 밖으로';
 if($('#back'))$('#back').href='../../../#'+modes[j];
 scene.setAttribute('aria-label',titles[j]+' · '+jobs[j][l][0]);
 choose('#jobs',jobs[j],l,i=>open(j,i));
 build();render()
}
function reset(){
 rounds.delete(key());open(j,s.level)
}
function setKit(g,k){
 if(s.gear===g&&s.skill===k)return;
 outfits[j]=[g,k];
 if(s.end){reset();return}
 if((s.mode==='fish'&&s.time>0)||(j>0&&s.turn>0)){
  pause();
  popup('조합 바꾸기','<p>같은 도전을 새 조합으로 처음부터 시작할까요? 지금까지 세운 기록은 남아요.</p>');
  const back=[s.gear,s.skill];outfits[j]=back;
  button($('#paper'),'새 조합으로 시작',()=>{dialog.close();outfits[j]=[g,k];reset()},'apply');
  return;
 }
 reset()
}
function build(){
 const act=$('#actions');act.replaceChildren();stage.replaceChildren();
 $('#time').hidden=j!==0;stage.hidden=j===0;
 if(j===0){
  ['← 왼쪽','↓ 아래','→ 오른쪽','감기'].forEach((name,i)=>{
   const b=button(act,name,()=>control(i),'key'+i);b.setAttribute('aria-keyshortcuts',['ArrowLeft','ArrowDown','ArrowRight','Space'][i]);
   if(i===3)b.className='go';
  });
  button(act,'상자',()=>control(4),'treasure');
 }else{
  for(const p of tiles){
   const b=button(stage,'',()=>select(p));
   b.onmouseenter=()=>aim=p;b.onmouseleave=()=>aim=-1;
   b.onfocus=()=>aim=p;b.onblur=()=>aim=-1;
  }
  if(j===1){
   button(act,'',rotate,'rotate');button(act,'',strike,'strike').className='go'
  }else{
   button(act,'대기',()=>fight(s.pos),'wait');
   button(act,'',()=>fight('block'),'block').className='go';
  }
 }
 choose('#gear',kit[j],s.gear,g=>setKit(g,s.skill),true);
 choose('#skill',perks[j],s.skill,k=>setKit(s.gear,k));
 $('#bare').textContent=s.skill<0?'특기 켜기':'특기 끄기';
 $('#attribute').textContent=[['미리 버티기','쉬자마자 감기','착수 감기'],['정면 두 칸','좌우 한 칸씩','앞 대각선'],['밀치기','발 묶기','충격파']][j][s.gear];
 const a=kit[j][s.gear],k=perks[j][s.skill];
 $('#combo strong').textContent=a[0]+(k?' × '+k[0]:' 기본기');
 $('#combo p').textContent=a[1];
 $('#combo p+p').textContent=k?['고유 능력이 발동하면 ','','반격할 때 '][j]+k[1]:'장비의 고유 능력만 사용해요.';
 $('#goal').textContent=objective();
 $('#bonus').textContent='★ '+extra();
 $('#tip').textContent=jobs[j][s.level][1]+' '+[
  '두 번 연속 미리 버티면 다음 휴식이 길어져요. 줄을 32 이상 감았다면 쉴 때 보물을 건질 수 있어요.',
  '연한 테가 보이는 돌을 고르세요. 노랑은 기본 범위, 민트는 특기, 주황은 폭발이에요. 광석 2개를 함께 캐면 기운 +1.',
  '빨강은 다음 공격, 민트는 이동, 파랑은 두 칸 돌진, 노랑은 공격이에요. 빨간 칸에서 피하거나 막은 뒤 적을 눌러 반격하세요.'
 ][j];
 $('#undo').onclick=j===0?()=>{slow=!slow;render()}:rewind;
 $('#reset').onclick=reset;
}
function control(n){
 if(s.end)return;
 if(!s.running){s.running=true;last=performance.now()}
 stance(s,n);render()
}
function pause(){
 if(s?.running){s.running=false;render()}
}
function select(p){
 if(s.end)return;
 if(j===1&&exposed(s,p)){s.at=p;render()}
 else if(j===2)fight(p)
}
function rotate(){if(!s.end){s.dir=(s.dir+1)%4;render()}}
function play(fn){
 if(s.end)return;
 undo.push(structuredClone(s));
 fn();changed=performance.now();finish();render()
}
function strike(){if(exposed(s,s.at))play(()=>mine(s))}
function fight(p){
 if(p==='block'?!s.guard:action(s,p))play(()=>battle(s,p))
}
function rewind(){
 if(!undo.length)return;
 s=undo.pop();rounds.get(key()).state=s;changed=-1000;render()
}
function finish(){
 if(s.end!=='win')return;
 const old=best();
 notes.wins[key()]={score:Math.min(old?.score??Infinity,score()),star:s.star||!!old?.star};
 const id=[j,s.gear,s.skill].join('-');
 if(s.procs&&s.skill!==-1&&!notes.book.includes(id))notes.book.push(id);
 try{sessionStorage.setItem('trail-record-v1',JSON.stringify(notes))}catch{}
}
function render(){
 $('#journal').textContent='모험 수첩 '+count()+'/9';
 $('#best').textContent=best()?(best().star?'★ ':'')+'최고 '+metric(j,best().score):'첫 도전';
 $('#undo').textContent=j===0?(slow?'속도 ×0.6':'속도 ×1'):'↶ 한 수 무르기';
 $('#undo').disabled=j>0&&!undo.length;
 $('#result').hidden=!s.end;
 $('#actions').hidden=!!s.end;
 $('#time').hidden=j!==0||!!s.end;
 $('#points').hidden=j===0||!!s.end;
 if(s.end){
  const won=s.end==='win';
  $('#result strong').textContent=won?(s.star?'★ ':'')+['낚아 올렸어요!','광맥을 찾았어요!','유적을 지켰어요!'][j]:j===0?'줄이 끊어졌어요':'잠시 숨을 고르세요';
  $('#result p').textContent=won?metric(j,score())+' · '+(s.star?extra()+' 성공':s.procs&&s.skill>=0?'조합을 수첩에 기록했어요.':'다른 조합도 시도해 보세요.'):j===0?'달릴 때는 감기를 멈추고 반대 방향으로 버티세요.':'막기와 돌진을 번갈아 써 보세요. 한 수 무를 수도 있어요.';
  $('#next').textContent=won?(s.level===2?'다음 장소':'다음 도전'):'조작법';
  $('#next').onclick=()=>{if(!won)return guide();if(s.level<2)open(j,s.level+1);else location.hash=modes[(j+1)%3]};
 }
 if(j===0)water();else land();
 $('#log').textContent=s.log;
 draw(scene,s,performance.now()/1000,(performance.now()-changed)/1000,aim)
}
function status(a,b){
 $('#signal').textContent=a;$('#detail').textContent=b
}
function stats(html){
 if($('#stats').innerHTML!==html)$('#stats').innerHTML=html
}
function water(){
 const bar=(title,v)=>'<span'+(title==='장력'&&v>=70?' class="risk"':'')+'>'+title+' '+Math.floor(v)+'<i><u style="width:'+Math.floor(v)+'%"></u></i></span>';
 stats(bar('감은 줄',s.pull)+bar('장력',s.line)+'<em>'+(s.spare?'여분 +1':'미끄럼 '+s.slips+'/2')+'</em>');
 const rest=s.phase==='rest',jump=s.phase==='jump',bait=treasure(s);
 let tip=(s.phase==='cue'?'물고기 ':'도주 ')+arrow(s.dir)+'  ·  '+hold(s.dir)+' 버티기';
 if(rest)tip='쉬는 중  ·  지금 감기!';
 if(jump)tip=s.left<=landing(s)?'지금 다시 감기!':'점프  ·  물에 닿을 때 감기';
 if(s.lock>0)tip='상자 건지는 중';
 if(s.end)tip=s.chest?'상자를 건졌어요':'도전 종료';
 status(!s.running&&!s.end?((s.time||s.stance!==-1)?'멈춤 · '+tip:hold(s.dir)+' 버티기로 시작'):tip,s.end?'':s.left.toFixed(1)+'초'+(s.chest?' · 보물 확보':s.chain?' · 버티기 1/2':''));
 $('#time i').style.width=100*Math.max(0,s.left/s.span)+'%';
 $('#treasure').disabled=!rest||!bait||s.lock>0;
 $('#treasure').textContent=s.chest?'확보':'상자';
 for(let i=0;i<4;i++){
  const el=$('#key'+i);el.setAttribute('aria-pressed',s.stance===i);
  el.disabled=s.lock>0&&s.running;
  el.classList.toggle('guide',!s.end&&s.lock<=0&&(rest?i===3:jump?i===3&&s.left<=landing(s):i===2-s.dir));
 }
 $('#reset').textContent=s.running?'일시 정지':'처음부터';
 $('#reset').onclick=s.running?pause:reset;
 if($('#log').textContent!==s.log)$('#log').textContent=s.log
}
function land(){
 const mineMode=j===1,plan=mineMode?vein(s):null,red=mineMode?null:threats(s);
 if(mineMode){
  const energy=s.limit-s.turn+s.refund;
  stats('<b>광석 '+s.ore+' / '+s.goal+'</b><em>'+(energy>=0?'기운 '+energy:'자유 채굴')+'</em>곡괭이질 '+s.turn+'번');
  status('예상 광석 +'+plan.ore+(plan.ore>=2?' · 기운 +1':''),'깨질 돌 '+plan.broken.length+'개 · 특기 '+plan.extra.length+'칸');
  $('#rotate').textContent='↻ '+['위','오른쪽','아래','왼쪽'][s.dir];
  $('#strike').textContent='곡괭이질 · '+plan.broken.length+'개';
  $('#strike').disabled=s.at<0
 }else{
  stats('<b>체력 '+s.hp+' / 6</b><em>반격 '+s.power+'회'+(s.shield?' · 방패':'')+'</em>적 '+s.foes.length+'마리 · '+s.turn+'턴');
  status(red.has(s.pos)?'위험!  피하거나 막기':s.power?'노란 적에게 반격':'이동 또는 공격',[...new Set(s.foes.map(m=>m.act))].join(' · '));
  $('#block').textContent=s.guard?'막기 '+s.guard+'턴 후':'막기';$('#block').disabled=!!s.guard;
  $('#wait').textContent='한 턴 대기'
 }
 for(const [p,b] of [...stage.children].entries()){
  let info;
  if(mineMode){
   const r=s.rocks[p];
   info=r.hp?({s:'돌',c:'구리',a:'청옥',b:'불꽃통'})[r.k]+' · 내구도 '+r.hp:'빈칸';
   b.disabled=!exposed(s,p);b.setAttribute('aria-pressed',p===s.at)
  }else{
   const m=mob(s,p),a=action(s,p);
   info=(m?enemy[m.type]+' 체력 '+m.h+' · '+m.act+' ':'')+({walk:'이동',dash:'돌진',hit:'공격',wait:'제자리 대기'}[a]||'')+(red.has(p)?' · 위험':'');
   b.disabled=!a
  }
  b.title=info;b.setAttribute('aria-label',pointName(p)+info)
 }
}
function popup(title,body){
 pause();$('dialog h2').textContent=title;$('#paper').innerHTML=body;dialog.showModal();dialog.scrollTop=0;
}
function guide(){
 const info=[
  ['← ↓ → 중 하나를 눌러 시작하세요. 물고기가 달릴 방향과 반대쪽을 고르면 장력이 줄어요. 잠수 예고 ↑에는 ↓로 버티세요.','쉬는 중에는 감기(스페이스)를 누르세요. 한 번 누르면 계속 감으니 다음 예고가 오면 바꿔 주세요. 줄이 70쯤 감기면 물고기가 뛰어요. 물에 닿을 때 감기를 다시 누르세요.','장력 100에 두 번 닿으면 줄이 끊어져요. 32 이상 감았을 때 쉬는 틈에 상자(B)를 누르면 0.85초를 써서 보물을 얻어요. P로 멈추고 아무 동작으로 다시 시작해요.'],
  ['바닥이나 빈칸과 닿은 돌을 고르고 방향을 돌리세요(R). 곡괭이질(스페이스)을 해야 기운을 써요. 금이 가는 길은 빈칸에서 끊겨요.','주황 광석은 한 번, 푸른 광석은 두 번 치면 깨져요. 불꽃통은 상하좌우를 쳐요. 특기로 두 번 치는 건 시작점을 제외한 갈래예요.','한 번에 광석을 둘 이상 캐면 기운 1을 되찾아요. 기운이 모자라도 계속 캘 수 있어요. Z로 한 수 물러요.'],
  ['민트 칸을 눌러 한 칸 걷거나 파랑 칸으로 두 칸 돌진하세요. 방향키로 한 칸, Shift와 함께 두 칸 움직여요. 적이 가로막으면 돌진할 수 없어요.','노란 테가 있는 적을 누르면 공격해요. 빨간 칸이 적의 다음 공격이에요. 빨강 밖으로 나가거나 막기(스페이스)를 쓰면 다음 공격이 반격이 돼요.','밀거나 묶으면 예고한 공격이 끊겨요. 벽이나 다른 적에게 밀면 추가 피해 2. 돌진과 막기는 사용 후 두 턴 동안 쉴 필요가 있어요. Z로 한 수 물러요.']
 ][j];
 popup(names[j]+' 조작법',info.map((v,i)=>'<p><strong>'+(i+1)+'</strong>　'+v+'</p>').join('')+'<h3>별 도전</h3><p>'+extra()+'</p>')
}
function journal(){
 let body='<p>도전 '+count()+'/9 · 별 '+Object.values(notes.wins).filter(w=>w.star).length+'/9 · 조합 '+notes.book.length+'/27</p><p>특기를 발동하고 성공하면 조합에 완료 표시가 남아요. 장소 이름을 누르면 그 도전으로 돌아갑니다.</p>';
 for(let a=0;a<3;a++){
  body+='<h3>'+titles[a]+'</h3><p>'+jobs[a].map(([name],l)=>{
   const rec=notes.wins[a+'-'+l];
   return '<a href="#'+modes[a]+'" data-job="'+l+'">'+(rec?.star?'★ ':'')+name+(rec?' '+metric(a,rec.score):'')+'</a>'
  }).join('　')+'</p><table><tr><th>'+names[a]+'</th>'+perks[a].map(([k])=>'<th>'+k+'</th>').join('')+'</tr>';
  kit[a].forEach(([k],g)=>{
   body+='<tr><th>'+k+'</th>'+[0,1,2].map(p=>notes.book.includes([a,g,p].join('-'))?'<td class="done">완료</td>':'<td>·</td>').join('')+'</tr>';
  });
  body+='</table>';
 }
 popup('모험 수첩',body);
 for(const a of $all('#paper a'))a.onclick=e=>{
  e.preventDefault();dialog.close();
  const k=modes.indexOf(a.hash.slice(1));
  visits[k]=+a.dataset.job;
  if(k===j)open(k);else location.hash=modes[k]
 }
}
$('#bare').onclick=()=>setKit(s.gear,s.skill===-1?0:-1);
$('#guide').onclick=guide;$('#journal').onclick=journal;$('#close').onclick=()=>dialog.close();
$('#retry').onclick=reset;
function route(){if(dialog.open)dialog.close();open(Math.max(0,modes.indexOf(location.hash.slice(1))))}
window.addEventListener('hashchange',route);
window.addEventListener('blur',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||dialog.open||e.repeat)return;
 const key=e.key.toLowerCase();
 if(j!==0&&key==='z'){rewind();return}
 if(s.end)return;
 const dir=['arrowup','arrowright','arrowdown','arrowleft'].indexOf(key);
 if(key===' '&&e.target.matches('button:focus-visible')&&!e.target.closest('#actions'))return;
 if(j===0){
  if(key==='p'){pause();return}
  if(!['arrowleft','arrowdown','arrowright',' ','b'].includes(key))return;
  control(['arrowleft','arrowdown','arrowright',' ','b'].indexOf(key))
 }else if(key===' ')j===1?strike():fight('block');
 else if(j===1&&key==='r')rotate();
 else if(j===2&&dir>=0){
  const p=s.pos+[-7,1,7,-1][dir]*(e.shiftKey?2:1);
  if(Math.abs(X(s.pos)-X(p))<=2)fight(p)
 }else return;
 e.preventDefault()
});
function frame(now){
 if(!last)last=now;
 if(now-last>=40){
  if(s.running){
   let remaining=Math.min(.2,(now-last)/1000)*(slow?.6:1);
   while(remaining>0){tick(s,Math.min(1/60,remaining));remaining-=1/60}
   if(s.end){finish();render()}else water()
  }
  if(!document.hidden&&!dialog.open&&(!quiet.matches||s.running||now-changed<500)){
   draw(scene,s,quiet.matches?0:now/1000,quiet.matches?1:(now-changed)/1000,aim)
  }
  last=now;
 }
 requestAnimationFrame(frame)
}
route();requestAnimationFrame(frame)

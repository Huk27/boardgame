import {events,posters,beats} from './inputs.js';
const rooms={
 furnace:['9층 · 화로왕','돌진 뒤에 한 번 더','첫 돌진을 옆으로 흘리면 화로왕이 돌아서서 집게를 휘둘러요. 부채꼴 뒤로 구른 다음 초록색 원이 떴을 때 반격하면 피해가 두 배예요.',[['1단계','발밑에 불이 붙으면 걷던 길을 벗어나세요.'],['체력 절반','불길이 멀어졌다가 돌아옵니다. 안쪽으로 구른 뒤 보스 곁에 붙으세요.']]],
 pounce:['5층 · 슬라임','한 발 앞을 노리는 점프','슬라임이 뛰기 직전의 걸음을 보고 착지할 곳을 골라요. 원이 뜨고 나면 방향을 바꿔도 조준은 그대로예요.',[['보통 회피','한 번 더 뛰니 두 번째 착지까지 조심하세요.'],['저스트 회피','닿기 직전에 구르면 다음 점프가 끊겨요.']]],
 bank:['5층 · 박쥐와 바위게','둘이 부딪히게 유도하기','박쥐가 옆으로 크게 돌며 돌진할 자리를 잡아요. 바위게를 등지고 서서 두 줄 사이에 박쥐와 게가 나란히 놓일 때까지 기다려 보세요.',[['Space','선이 멈추면 옆으로 구르세요.'],['좌클릭','두 마리가 누운 동안 따라가서 공격하세요.']]],
 pincer:['5층 · 바위게','집게 뒤가 빈다','바위게는 옆걸음으로 바짝 다가와 껍질을 닫아요. 예고한 부채꼴 안을 집게로 한 번에 쓸어냅니다.',[['D + Space','집게를 지나 등 뒤로 구르세요.'],['좌클릭','초록색 원이 보이면 껍질이 열린 거예요.']]],
 salvo:['75층 · 해골','첫 발을 피하고 두 번째는 반사','해골은 뼈를 한 번 던지고 옆으로 움직여 다시 겨눠요. 처음부터 회전베기를 쓰면 두 번째 뼈가 날아올 때 기술이 돌아오지 않아요.',[['W','첫 번째 조준선에서 벗어나세요.'],['우클릭','두 번째 뼈가 가까워지면 회전베기로 돌려보내세요.']]],
 echoes:['55층 · 유령','발밑에 남은 두 개의 잔상','유령이 옆으로 흐르며 조금 전 서 있던 두 곳을 차례로 터뜨려요. 첫 번째 원에서 피한 다음 바로 되돌아가지 마세요.',[['D → S','두 원을 벗어나도록 꺾어 걸어요.'],['좌클릭','유령이 멈추면 거리를 좁혀 반격하세요.']]],
 zigzag:['55층 · 먼지 정령','두 번 흔들고 한 번 덮친다','먼지 정령이 양옆을 번갈아 찍고 마지막에 발밑으로 뛰어들어요. 뛰어오를 때마다 착지할 자리가 새로 정해집니다.',[['이동','첫 두 번은 걸어서 피하세요.'],['A + Space','세 번째 착지에 맞춰 구르고 돌아서서 베세요.']]],
 ambush:['95층 · 그림자','스치고 돌아서서 베기','그림자는 옆으로 파고든 뒤 등 뒤까지 길게 찔러요. 지나친 다음 몸을 돌려 다시 한 번 공격합니다.',[['S + Shift','첫 번째 직선에서 빠르게 벗어나세요.'],['Space','두 번째 부채꼴이 차오르면 상대를 향해 구르세요.']]],
 horn:['6층 · 황동뿔','광석은 황동뿔에게 맡기기','좁은 길 끝에서 황동뿔이 잠시 뒤로 물러납니다. 광석 하나를 사이에 두고 서 보세요. 돌진하던 황동뿔이 광석을 깨고 넘어져요.',[['곡괭이','가까운 돌만 먼저 캐세요.'],['검','열린 길로 내려가 쓰러진 황동뿔을 노리세요.']]],
 tide:['7층 · 물비늘','두 갈래 물살 사이로','물비늘은 가운데가 빈 두 갈래 물살을 쏩니다. 다리의 빈 곳으로 옮겨 간 다음엔 한 발로 중앙을 노려요.',[['첫 발','두 줄 사이로 들어가세요.'],['우클릭','다시 겨눈 한 발은 회전베기로 받아칠 수 있어요.']]],
 rooted:['8층 · 울림꽃','광맥을 깨면 공격이 멈춘다','울림꽃은 걷는 길을 따라 세 번 꽃을 피워요. 바닥의 점선을 따라 연결된 광석을 캐면 남은 공격까지 한 번에 끊겨요.',[['곡괭이','점선이 닿은 광석을 깨세요.'],['S + Shift','꽃이 잠들면 새로 생긴 다리를 건너세요.']]]
};
const $=s=>document.querySelector(s);
const tabs=[...document.querySelectorAll('nav a')],buttons=[...document.querySelectorAll('.inputs kbd')];
const video=$('video'),speed=$('#speed'),ids=Object.keys(rooms);
let current,rate=1;
function showKeys(seconds){
 if(current==='furnace'){
   const buttons=[...$('#beats').children];
   const chosen=buttons.findLast(el=>Number(el.dataset.start)<=seconds);
   for(const el of buttons){
     if(el===chosen)el.setAttribute('aria-current','true');
     else el.removeAttribute('aria-current');
   }
 }
 const tick=Math.floor(seconds*60+0.001);
 let bits=0;
 for(const [from,value] of events[current]){
   if(from>tick)break;
   bits=value;
 }
 for(let i=0;i<buttons.length;i++){
   // Keep taps visible for 100 ms, even when the input lasted just one game tick.
   const mask=1<<i;
   const on=(bits&mask)||events[current].some(([from,value])=>from<=tick&&tick-from<6&&(value&mask));
   buttons[i].classList.toggle('lit',!!on);
 }
}
function animate(){if(!video.paused)showKeys(video.currentTime);requestAnimationFrame(animate)}
function updateSpeed(){
 video.defaultPlaybackRate=video.playbackRate=rate;
 speed.textContent='속도 '+rate+'×';
 speed.title=rate===1?'절반 속도로 보기':'실제 속도로 보기';
}
function play(){video.play().catch(()=>{})}
function change(){
 current=location.hash.slice(1)||'furnace';
 if(!Object.hasOwn(rooms,current)){location.reload();return}
 const active=ids.indexOf(current);
 for(const key of buttons.slice(8))key.hidden=!(current==="horn"||current==="rooted");
 const [tag,title,text,list]=rooms[current];
 tabs.forEach((tab,i)=>i===active?tab.setAttribute('aria-current','page'):tab.removeAttribute('aria-current'));
 $('#tag').textContent=tag;$('h1').textContent=title;$('#how').textContent=text;
 const keys=$('.keys');keys.replaceChildren();
 for(const [button,action] of list){
  const k=document.createElement('kbd'),label=document.createElement('span');
  k.textContent=button;label.textContent=action;keys.append(k,label);
 }
 const note=document.createElement('span');note.className='note';
 note.textContent=['furnace','horn','tide','rooted'].includes(current)?'광산에 입장한 뒤 생성된 지형과 적을 그대로 녹화했어요.':'동작 비교를 위해 실제 광산에 시험용 적을 배치하고 체력을 조정했어요.';
 const links=$('#beats');
 links.replaceChildren();
 $('#compare').hidden=current!=='furnace';
 if(current==='furnace')for(const [tick,label] of beats){
   const jump=document.createElement('button');
   jump.textContent=label;
   jump.dataset.start=String(tick/60);
   jump.onclick=()=>{video.currentTime=tick/60;play()};
   links.append(jump);
 }
 keys.append(note);
 $('#next').textContent='다음  ·  '+tabs[(active+1)%tabs.length].textContent+'  →';
 video.setAttribute('aria-label',tag+' 플레이 녹화');
 video.poster='hunt/'+posters[current];video.src='hunt/'+current+'.mp4';
 showKeys(0);updateSpeed();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play();
}
video.addEventListener('seeked',()=>showKeys(video.currentTime));
video.addEventListener('loadedmetadata',updateSpeed);
speed.onclick=()=>{rate=rate===1 ? 0.5 : 1;updateSpeed()};
$('#again').onclick=()=>{video.currentTime=0;play()};
$('#next').onclick=()=>location.hash=ids[(ids.indexOf(current)+1)%ids.length];
addEventListener('hashchange',change);
change();animate();

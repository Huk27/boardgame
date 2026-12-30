import {events,posters} from './inputs.js';
const rooms={
 runthrough:['9층  ·  화로왕','구르고, 돌아서서 베기','돌진을 옆으로 피한 뒤 보스를 향해 검을 휘두릅니다. 초록색 원이 뜨면 피해가 두 배예요. 불씨가 날아올 때는 회전베기로 걷어낼 수 있어요.',[['Shift','달리기'],['Space','이동 방향으로 회피'],['좌클릭','누르고 있으면 연속 베기'],['우클릭','회전베기']]],
 farmwalk:['농장  ·  물뿌리개','걸음을 멈추지 않고 물 주기','오른쪽으로 걸으며 아랫줄에 물을 줍니다. 뿌리기 시작한 칸에 물이 닿고 다음 동작부터 새로 겨눈 칸으로 넘어가요. 물뿌리개를 손에 든 채로도 구를 수 있어요.',[['D','오른쪽으로 걷기'],['좌클릭','커서로 겨눈 칸에 물 주기'],['A + Space','왼쪽으로 구르기'],['A + Shift','빠르게 돌아가기']]],
 square:['마을  ·  주민 만나기','무기를 든 채로 말 걸기','마을에서도 같은 키로 달리고 구릅니다. 가까이 있는 주민을 우클릭하면 대화가 먼저 열려요. 검을 가방에 넣을 필요가 없습니다.',[['D + Shift','오른쪽으로 달리기'],['D + Space','앞으로 구르기'],['우클릭','주민에게 말 걸기']]],
 strafe:['5층  ·  검','뒷걸음질하며 공격하기','처음엔 왼쪽으로 물러나면서 오른쪽 슬라임을 벱니다. 그다음엔 마우스를 반대로 돌려 뒤따라오는 적을 노려요. 세 번째 베기에는 검기가 나갑니다.',[['WASD','여덟 방향 이동'],['마우스','공격 방향 지정'],['좌클릭','이동 중에도 연속 공격']]],
 timing:['45층  ·  검','닿기 직전에 구르기','슬라임이 뛰었다가 내려올 때 오른쪽으로 굴러요. 타이밍이 맞으면 적의 동작이 잠깐 느려져요. 돌아서서 반격하면 피해가 두 배예요.',[['D + Space','오른쪽으로 회피'],['A + 좌클릭','되돌아가며 반격']]],
 turnback:['75층  ·  검','날아온 뼈를 되돌리기','뒤쪽의 슬라임과 앞에서 날아오는 뼈를 한 번에 상대해요. 검을 돌리면 슬라임이 밀려나고 해골이 자신이 던진 뼈에 맞습니다.',[['우클릭','회전베기와 투사체 반사'],['D + 좌클릭','거리를 좁히며 베기']]],
 drive:['45층  ·  단검','찌른 뒤 적을 관통하기','가까운 적을 먼저 찔러 표식을 남겨요. 두 적이 겹치는 방향으로 관통하면 표식이 터져서 첫 번째 적이 더 큰 피해를 받습니다.',[['좌클릭','찌르기로 표식 쌓기'],['우클릭','마우스 방향으로 관통'],['A + S + Space','대각선으로 빠져나오기']]],
 impact:['5층  ·  둔기','두 마리를 한 번에 넘어뜨리기','바위게 뒤에 슬라임이 있는 순간을 노려 땅을 내려칩니다. 충격파에 밀린 바위게가 슬라임과 부딪혀 둘 다 넘어져요.',[['우클릭','앞으로 뻗는 지반 파쇄'],['D + 좌클릭','다가가서 후속 공격']]]
};
const $=s=>document.querySelector(s);
const tabs=[...document.querySelectorAll('nav a')],buttons=[...document.querySelectorAll('.inputs kbd')];
const video=$('video'),speed=$('#speed'),ids=Object.keys(rooms);
let current,rate=1;
function showKeys(seconds){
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
 current=location.hash.slice(1)||'runthrough';
 if(!Object.hasOwn(rooms,current)){location.reload();return}
 const active=ids.indexOf(current);
 const [tag,title,text,list]=rooms[current];
 tabs.forEach((tab,i)=>i===active?tab.setAttribute('aria-current','page'):tab.removeAttribute('aria-current'));
 $('#tag').textContent=tag;$('h1').textContent=title;$('#how').textContent=text;
 const keys=$('.keys');keys.replaceChildren();
 for(const [button,action] of list){
  const k=document.createElement('kbd'),label=document.createElement('span');
  k.textContent=button;label.textContent=action;keys.append(k,label);
 }
 const note=document.createElement('span');note.className='note';
 note.textContent=current==='farmwalk'?'시험 농장에 작물을 심고 물을 준 뒤 남은 물의 양도 확인했어요.':current==='square'?'이동과 대화를 이어서 볼 수 있게 시험용으로 주민을 마을 길에 배치했어요.':active===0?'시험 농장의 광산에서 보스가 등장할 때부터 처치할 때까지 녹화했어요.':'동작을 비교할 수 있게 시험 농장의 광산에서 적과 광석의 위치, 적 체력을 정해 두었어요.';
 keys.append(note);
 $('#next').textContent='다음  ·  '+tabs[(active+1)%tabs.length].textContent+'  →';
 video.setAttribute('aria-label',tag+' 플레이 녹화');
 video.poster='motion/'+posters[current]+'.webp';video.src='motion/'+current+'.mp4';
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

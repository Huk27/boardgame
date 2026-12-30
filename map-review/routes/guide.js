const rooms={
 fork:['6층  ·  두 갈래 갱도','광석 사이로 길을 낼까?','왼쪽으로 돌아가면 바로 아래층으로 갈 수 있어요. 가운데로 가면 구리를 챙길 수 있지만 좁은 길에서 황동뿔과 마주칩니다.','황동뿔','돌진을 비켜 보세요. 광석에 부딪히면 돌이 깨지고 황동뿔은 넘어집니다.',3],
 ferry:['7층  ·  물결 나루','어느 다리를 건널까?','가운데 섬을 거쳐 양쪽 다리 중 하나를 고르세요. 섬의 돌을 남겨 두면 공격을 막는 엄폐물이 됩니다.','물비늘','물 위로 세 갈래 탄을 쏘고 옆으로 움직여요. 검을 돌리면 가까이 온 탄을 지울 수 있습니다.',1],
 bloom:['8층  ·  울림 광맥','곡괭이로 다리 놓기','꽃과 연결된 광석을 캐면 물 위로 다리가 올라옵니다. 오른쪽으로 길게 돌아가거나, 두 광맥을 캐고 수로를 가로지르세요.','울림꽃','발밑에 남은 원이 잠시 뒤 터집니다. 분홍색 선 끝의 광맥을 캐면 꽃이 잠들어요.',3],
 crown:['9층  ·  왕관의 용광로','화로왕의 약점을 노리세요','돌진이 끝나면 초록색 원이 나타납니다. 그때 공격하면 피해가 두 배예요. 체력이 절반 이하로 떨어지면 충격파와 불씨가 함께 날아옵니다.','화로왕','충격파가 바깥으로 퍼질 때 안쪽을 파고드세요. 처치하면 정동석과 광석을 얻고 10층으로 가는 계단이 열립니다.',2]
};
const $=s=>document.querySelector(s);
const nav=[...document.querySelectorAll('nav a')],ids=Object.keys(rooms);
const movie=$('video'),plan=$('#plan'),toggle=$('#switch'),speed=$('#speed');
let rate=2,active,onMap=false;
function playback(){
 movie.defaultPlaybackRate=movie.playbackRate=rate;
 speed.textContent=rate===2?'속도 1×':'속도 0.5×';
 speed.title=rate===2?'절반 속도로 보기':'보통 속도로 보기';
}
function play(){movie.play().catch(()=>{});}
function mode(map,resume=false){
 onMap=map;
 movie.hidden=speed.hidden=$('#again').hidden=map;
 plan.hidden=!map;
 toggle.textContent=map?'전투 영상 ▶':'전체 지도';
 $('.bar span').textContent=map?'누르면 확대':'본편 녹화 · 무음';
 if(map)movie.pause();else if(resume||!matchMedia('(prefers-reduced-motion: reduce)').matches)play();
}
function change(){
 const id=location.hash.slice(1)||'fork';
 if(!Object.hasOwn(rooms,id)){location.reload();return}
 active=ids.indexOf(id);
 const [tag,title,how,enemy,tactic,poster]=rooms[id];
 nav.forEach((link,i)=>i===active?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current'));
 $('#tag').textContent=tag;$('h1').textContent=title;$('#how').textContent=how;
 $('.enemy b').textContent=enemy;$('.enemy p').textContent=tactic;
 $('#next').textContent='다음  ·  '+nav[(active+1)%nav.length].textContent+'  →';
 const path='routes/'+id;
 $('#plan img').src=path+'-map.webp';$('#plan img').alt=tag+'의 전체 지형';
 movie.poster=path+'-'+poster+'.webp';movie.src=path+'.mp4';
 movie.setAttribute('aria-label',tag+' 실제 게임 녹화');
 playback();mode(onMap);
}
toggle.onclick=()=>mode(!onMap,true);
plan.onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(plan.requestFullscreen&&document.fullscreenEnabled)await plan.requestFullscreen();
 else window.open($('#plan img').src,'_blank','noopener');
};
movie.addEventListener('loadedmetadata',playback);
speed.onclick=()=>{rate=rate===2?1:2;playback()};
$('#again').onclick=()=>{movie.currentTime=0;play()};
$('#next').onclick=()=>{location.hash=ids[(active+1)%ids.length]};
addEventListener('hashchange',change);
change();

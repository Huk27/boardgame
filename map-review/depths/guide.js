const scenes={
 cavern:['56층 · 자연 생성','박쥐가 길을 막았을 때','주황색 선이 박쥐의 돌진 경로예요. 옆으로 빠질 틈이 좁아 회전베기로 먼저 밀어냈어요. 다시 다가오면 그대로 검을 휘두릅니다.','WASD|이동','Space|회전베기','C|연속 베기',2],
 descent:['45층에서 46층으로','사다리를 찾아서','슬라임을 베고 오른쪽 철광석으로 걸어갑니다. 곡괭이로 마지막 돌을 깨면 아래층으로 가는 사다리가 나타나요.','C|공격과 채굴','2|곡괭이 선택','X|사다리 이용',2],
 cutlass:['검 · 기본 공격','세 번째 베기는 더 멀리','검을 연달아 세 번 휘두르면 검기가 앞으로 날아갑니다. 칼이 닿지 않는 거리에서도 일직선에 선 적을 맞힐 수 있어요.','C|길게 눌러 연속 베기',1],
 riposte:['검 · 회전베기','등 뒤를 베며 뼈를 반사하기','왼쪽 슬라임이 뛰고 오른쪽 해골이 뼈를 던집니다. 뼈가 다가올 때 검을 돌리면 슬라임을 밀어내면서 뼈를 해골에게 되돌려 보냅니다.','Space|회전베기','X|기존 방어',2],
 pierce:['단검 · 그림자 관통','찌른 적을 뚫고 반대편으로','먼저 찔러 보라색 표식을 남긴 뒤 적 둘을 관통합니다. 표식이 있던 적은 더 큰 피해를 입어요. 앞에 돌이 있으면 그 앞에서 멈춥니다.','C|찌르기','Space|관통',2],
 quake:['망치 · 지반 파쇄','앞줄을 밀어 뒷줄까지 넘어뜨리기','좁은 길에 두 마리가 일렬로 섰을 때 지면을 내리칩니다. 밀린 바위게가 슬라임에 부딪히면 둘 다 넘어져요. 적을 광석에 부딪히면 곡괭이 한 번에 캘 수 있어요.','C|밀어치기','Space|지반 파쇄',2],
 flank:['먼지 정령과 유령','두 번째 착지를 피하세요','먼지 정령이 옆으로 뛴 뒤 다시 덮칩니다. 유령은 처음 서 있던 자리에 폭발을 남겨요. 두 원을 벗어나면 다음 한 방이 강해집니다.','WASD|이동','C|회피 후 반격',1],
 shade:['그림자 괴물 · 연속 공격','돌진이 끝나도 한 번 더','선을 따라 파고든 뒤 멈춘 자리에서 한 번 더 휘두릅니다. 여기서는 제자리에 서 있다가 맞았어요. 돌진할 때 옆으로 빠지고, 두 번째 원이 사라지면 파고드세요.','WASD|공격 범위 이탈',2]
};
const query=s=>document.querySelector(s);
const tabs=[...document.querySelectorAll('nav a')],ids=Object.keys(scenes);
const movie=query('video'),speed=query('#speed');
let rate=2,active;
function setRate(){
 movie.defaultPlaybackRate=movie.playbackRate=rate;
 speed.textContent=rate===2?'속도 1×':'속도 0.5×';
 speed.title=rate===2?'절반 속도로 보기':'보통 속도로 보기';
}
function play(){movie.play().catch(()=>{});}
function view(){
 const id=location.hash.slice(1)||'cavern';
 if(!Object.hasOwn(scenes,id)){location.reload();return;}
 active=ids.indexOf(id);
 const [tag,title,how,...keys]=scenes[id],poster=keys.pop();
 tabs.forEach((a,i)=>i===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 query('#tag').textContent=tag;
 query('#note').textContent=id==='descent'?'마지막 한 번의 채굴로 사다리가 나오는 상황을 재현하려고 적의 체력과 남은 돌 수를 조정했습니다.':id==='cavern'?'테스트 캐릭터의 시작 위치만 정하고 지형, 광석, 몹 배치와 능력치는 그대로 두었습니다.':'동작을 보여 주기 위해 테스트 광산에서 적의 위치와 체력, 광석 배치 등을 조정했습니다.';
 query('h1').textContent=title;
 query('#how').textContent=how;
 query('.keys').replaceChildren(...keys.map(pair=>{
  const [key,label]=pair.split('|'),row=document.createElement('div'),kbd=document.createElement('kbd');
  kbd.textContent=key;row.append(kbd,label);return row;
 }));
 query('#next').textContent='다음  ·  '+tabs[(active+1)%tabs.length].textContent+'  →';
 movie.poster='depths/'+id+'-'+poster+'.webp';
 movie.src='depths/'+id+'.mp4';
 movie.setAttribute('aria-label',title+' 플레이 녹화');
 setRate();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play();
}
movie.addEventListener('loadedmetadata',setRate);
speed.onclick=()=>{rate=rate===2?1:2;setRate()};
query('#again').onclick=()=>{movie.currentTime=0;play()};
query('#next').onclick=()=>{location.hash=ids[(active+1)%ids.length]};
addEventListener('hashchange',view);
view();

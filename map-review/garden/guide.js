const rooms=[
 ['court','첫 번째 전장','뿔벌레를 튕겨 <br>봉인을 깨세요','뿔벌레 쪽으로 움직이며 돌진하세요. 날아간 벌레가 다른 벌레에 부딪히면 충격이 이어져 분홍 봉인을 깹니다.'],
 ['river','두 번째 전장','날아오는 탄을 <br>되돌려 주세요','나방의 탄을 향해 돌진하면 가까운 봉인으로 되돌아갑니다. 왼쪽 봉인을 깨면 다리가 열려요. 물길을 바로 뛰어넘어도 돼요.'],
 ['dragon','보스 전장','이무기가 벽에 <br>부딪히는 순간','이무기가 잠수하면 붉은 원에서 빠져나오세요. 마지막 비늘은 탄을 튕겨도 깨지지 않아요. 이무기가 지쳤을 때 머리로 돌진하세요.'],
 ['night','60초 기록 도전','한 번에 몇 개까지 <br>깨뜨릴 수 있을까요?','60초 동안 봉인을 최대한 많이 깨세요. 세 개를 깨면 위치가 바뀌고, 다음 무리가 합류해요. 네 번 연쇄하면 생명 하나를 회복합니다.']
];
const $=s=>document.querySelector(s);
const movie=$('video'),panel=$('#theater'),play=$('#play'),wide=$('#full');
let current=0,game=null;
const expanded=()=>!!document.fullscreenElement||panel.classList.contains('wide');
function fit(){
 wide.querySelector('span').textContent=expanded()?'원래 크기':'크게 보기';
 if(game)game.focus()
}
async function bigger(){
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(panel.requestFullscreen&&!panel.classList.contains('wide')){
  try{await panel.requestFullscreen();return}catch{}
 }
 panel.classList.toggle('wide');fit()
}
function video(){
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)movie.play().catch(()=>{});
}
function back(){
 if(game)game.remove();
 game=null;movie.hidden=false;
 document.body.classList.remove('playing');
 $('#exit').hidden=true;$('#toggle').hidden=false;
 $('#kind').textContent='실제 플레이 녹화 · 느린 재생';
 if(expanded())bigger();
 video()
}
function select(){
 const key=location.hash.slice(1);
 if(key&&!rooms.some(x=>x[0]===key)){location.replace('guide.html'+location.hash);return}
 current=Math.max(0,rooms.findIndex(x=>x[0]===key));
 if(game)back();
 const [id,where,title,how]=rooms[current];
 for(const a of document.querySelectorAll('nav a')){
  if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 $('.where').textContent=where;
 $('h1').innerHTML=title;
 $('#how').textContent=how;
 movie.poster='garden/open'+current+'.png?v=2';
 movie.src='garden/garden'+current+'.mp4?v=2';
 movie.setAttribute('aria-label',where+' 실제 플레이 녹화');
 video()
}
$('#toggle').onclick=()=>movie.paused?movie.play():movie.pause();
movie.onclick=$('#toggle').onclick;
movie.onplay=()=>$('#toggle').textContent='Ⅱ  일시정지';
movie.onpause=()=>$('#toggle').textContent='▶  영상 재생';
movie.onerror=()=>$('#toggle').textContent='영상 대신 첫 장면';
wide.onclick=bigger;
play.onclick=()=>{
 if(game)return;
 movie.pause();movie.hidden=true;
 document.body.classList.add('playing');
 $('#exit').hidden=false;$('#toggle').hidden=true;
 $('#kind').textContent='직접 플레이';
 game=document.createElement('iframe');
 game.title='반월정원 직접 플레이';game.allow='fullscreen';
 game.src='garden/play.html?arena='+current+'&v=2';
 $('.display').append(game);
 game.focus();
 if(!expanded()&&matchMedia('(max-height:540px) and (orientation:landscape)').matches)bigger();
 else if(!expanded())panel.scrollIntoView({block:'center'})
};
$('#exit').onclick=back;
window.addEventListener('hashchange',select);
document.addEventListener('fullscreenchange',fit);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('wide'))bigger()});
select();

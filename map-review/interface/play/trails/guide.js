// Each panel is an unmodified frame from the game. Focus points keep the action in view on small screens.
const pages={
 gather:['채집','나비가 다음 꽃을 알려줘요','나비를 따라 한 번 더 주우면 다음 요리의 노란 구간이 넓어져요.',[
  [1,'들나물 줍기','발밑에 자란 들나물을 주워 보세요. 근처에 더 주울 게 있으면 다음 자리를 알려줘요.','나비 찾기',55,53],
  [2,'나비 따라가기','오른쪽 노란 꽃 위에 파란 나비가 앉았어요. 노란 화살표가 사라지기 전에 꽃을 주우세요.','꽃 줍기',70,41],
  [3,'꽃도 한 송이','방금 주운 꽃이 가방에 들어갔어요. 이대로 부엌에 가면 불을 맞추기가 더 쉬워져요.','요리 보러 가기',52,45]
 ],'cook'],
 wood:['벌목','옆 나무를 남길 수 있어요','나무를 베어 두면 다음 요리의 노란 구간이 넓어져요.',[
  [1,'방향 보기','도끼를 들면 넘어질 방향이 보여요. 뒤 나무에도 민트색 화살표가 떠서 둘 다 넘어질 자리예요.','한 그루만 선택',64,55],
  [2,'한 그루만 선택','Ctrl을 누르면 뒤쪽 화살표가 사라져요. 그대로 도끼를 휘두르세요.','앞 나무 베기',62,55],
  [4,'한 그루만 베기','앞 나무는 그루터기만 남았고 오른쪽 나무는 살아 있어요. 같은 자리에서 Ctrl을 놓으면 어떻게 될까요?','둘 다 베면?',65,52],
  [6,'같이 베기','이번에는 Ctrl 없이 벴어요. 앞 나무가 뒤 나무까지 밀어 넘어뜨렸어요.','처음부터 보기',65,56]
 ]],
 cook:['요리','불을 맞추면 은별 요리가 돼요','평소처럼 만들려면 아래쪽 ‘만들기’만 누르면 돼요.',[
  [1,'불 올리기','계란 프라이를 골랐어요. ‘불 올리기’를 누르면 여기서도 직접 타이밍을 맞춰 볼 수 있어요.','불 올리기',48,18],
  [3,'노란 띠에서 꺼내기','흰 표시가 노란 띠 안에 들어왔을 때 ‘꺼내기’를 딱 한 번 누르세요.','꺼내기',30,18],
  [4,'은별 요리 완성','달걀 한 개로 은별 계란 프라이를 만들었어요. 타이밍을 놓쳐도 기본 요리는 완성돼요.','처음부터 보기',29,18]
 ]],
 fish:['낚시','달릴 때 버티고, 쉴 때 감아요','물고기가 뛰어올랐다가 물에 닿는 순간 다시 감으면 더 가까이 끌어올 수 있어요.',[
  [1,'버티기','물고기가 달아나면 감기를 멈추고 반대 방향을 눌러 버티세요.','줄 감기',34,46],
  [2,'줄 감기','움직임이 느려지면 도구 버튼을 눌러 줄을 감으세요.','뛰어오른 순간',35,39],
  [3,'다시 감기','물고기가 물 위로 튀어 올랐어요. 물에 닿는 순간 도구 버튼을 다시 눌러요.','끌어올리기',35,28],
  [5,'무지개송어를 낚았어요','물가에서 도구 버튼을 한 번 더 눌러 건졌어요. 이번에는 28cm예요.','처음부터 보기',48,55]
 ]],
 mine:['채광','돌 하나를 깨면 광맥까지 금이 가요','이 장면에서는 일반 곡괭이에 ‘광맥 읽기’를 골랐어요.',[
  [1,'첫 돌 고르기','노란 테가 직접 칠 돌이에요. 민트색 테를 따라가면 위쪽 광석까지 금이 이어져요.','곡괭이질',60,46],
  [2,'금이 번지는 순간','첫 돌을 깨면 옆 돌도 한 번씩 맞아요. 따로 휘두를 필요는 없어요.','결과 보기',60,50],
  [3,'광석 줍기','위쪽 광석까지 깨졌어요. 주변을 걸어 다니며 떨어진 재료를 주우세요.','처음부터 보기',64,47]
 ]],
 fight:['전투','원 밖으로 피한 뒤 반격하세요','장검으로 반격하면 적을 뒤로 밀어낼 수 있어요.',[
  [1,'위험한 거리','슬라임이 가까이 오면 주황색 원이 생겨요. 원 밖으로 빠르게 한 걸음 물러나세요.','뒤로 피하기',54,55],
  [2,'반격 준비','발밑에 민트색 선이 나타났어요. 선이 사라지기 전에 다시 다가가서 공격하세요.','장검 휘두르기',50,58],
  [3,'밀어내기','반격이 들어가면 슬라임이 뒤로 밀려요. 다시 거리를 벌릴 수 있어요.','처음부터 보기',57,52]
 ]],
 harvest:['수확','한 번에 여러 칸을 거둬요','이 장면에서는 운동화에 ‘힘 모으기’를 골랐어요.',[
  [1,'거둘 자리 보기','익은 작물 앞에서 Ctrl을 누르세요. 테가 생긴 작물을 한꺼번에 거둘 수 있어요.','발 구르기',63,54],
  [2,'발 구르기','Ctrl을 누른 채 만지기 버튼을 한 번 누르면 작물이 바구니로 날아와요.','밭 확인하기',59,43],
  [3,'남은 자리 확인','테가 있던 자리만 비었어요. 남은 작물 쪽으로 몸을 돌려 다음 줄을 거두세요.','처음부터 보기',61,55]
 ]]
};
const $=q=>document.querySelector(q);
const dialog=$('dialog');
// Optional timing practice. The still frames and enlarged view always show the engine capture.
let fire=null,raf=0;
function extinguish(){
 fire=null;cancelAnimationFrame(raf);$('#heat').hidden=true;
}
function cookPractice(){
 show(1);fire=performance.now();
 $('#num').textContent='웹 체험';
 $('#how').textContent='흰 표시가 노란 띠에 들어오면 꺼내세요. 놓치면 다음에 돌아올 때 누르면 돼요.';
 $('#heat').hidden=false;
 function sweep(time){
  if(fire===null)return;
  const center=Math.abs(1200-(time-fire)%2400)/12;
  $('#heat i').style.left=center+'%';raf=requestAnimationFrame(sweep)
 }
 sweep(fire)
}
function takeOut(){
 const distance=Math.abs(1200-(performance.now()-fire)%2400);
 if(Math.abs(distance-600)<=240){
  show(2);$('#what').textContent='성공! 은별 요리 완성'
 }else{
  $('#how').textContent='지금은 노란 띠 밖이에요. 한 번 더 눌러 보세요.';
  $('#what').textContent='다시 도전'
 }
}
let key,part=0,rows;
const url=n=>'scenes/'+key+'-'+n+'.webp';
for(const [k,[name]] of Object.entries(pages)){
 const link=document.createElement('a');link.textContent=name;link.href='#'+k;$('nav').append(link)
}
function show(i){
 extinguish();
 $('#pot').hidden=key!=='cook'||i===2;
 $('#pot').setAttribute('aria-label',i===0?'불 올리기':'꺼내기');
 part=i;const [photo,label,caption,next,x,y]=rows[i];
 const img=$('#scene');
 img.style.setProperty('--at',x+'% '+y+'%');img.alt=label+' — '+caption;
 img.src=url(photo);
 $('#what').textContent=label;$('#how').textContent=caption;
 $('#num').textContent=(i+1)+' / '+rows.length;
 $('#next').textContent=next+(i===rows.length-1&&!pages[key][4]?' ↻':' →');
 $('#prev').disabled=i===0;
 [...$('#strip').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
}
function open(){
 if(dialog.open)dialog.close();
 const k=location.hash.slice(1);
 key=Object.hasOwn(pages,k)?k:'gather';
 const [name,title,tip,list]=pages[key];rows=list;
 $('main').classList.toggle('cook',key==='cook');
 document.title=name+' · 실제 게임 화면';
 $('h1').textContent=title;$('#tip').textContent=tip;
 for(const a of document.querySelectorAll('nav a')){
  if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 const strip=$('#strip');strip.replaceChildren();
 rows.forEach(([n,what,,,x,y],j)=>{
  const b=document.createElement('button'),thumb=document.createElement('span'),photo=document.createElement('img');
  b.innerHTML='<span><small>0'+(j+1)+'</small>'+what+'</span>';b.onclick=()=>show(j);
  thumb.className='zoom';photo.src=url(n);photo.alt='';
  photo.style.objectPosition=x+'% '+y+'%';photo.style.transformOrigin=x+'% '+y+'%';
  thumb.append(photo);b.prepend(thumb);strip.append(b)
 });
 const more=$('#practice'),lab=['fish','mine','fight'].includes(key);
 more.href=lab?'practice.html#'+key:key==='harvest'?'../#combo':'#'+({gather:'wood',wood:'cook',cook:'gather'}[key]);
 more.textContent=lab||key==='harvest'?'웹 연습장 열기 →':({gather:'벌목',wood:'요리',cook:'채집'}[key])+' 장면 보기 →';
 show(0)
}
function move(d){
 const i=part+d;
 if(i>=rows.length&&pages[key][4])location.hash=pages[key][4];
 else if(i>=0)show(i%rows.length)
}
$('#prev').onclick=()=>move(-1);
function advance(){
 if(key==='cook'&&part===0)return cookPractice();
 if(fire!==null)return takeOut();
 move(1)
}
$('#next').onclick=advance;
$('#pot').onclick=advance;
$('#screen').onclick=()=>{
 if(fire!==null)show(part);
 const img=$('dialog img');
 img.src=$('#scene').src;img.alt=$('#scene').alt;
 $('dialog p').textContent=rows[part][2];
 dialog.showModal();
 dialog.scrollLeft=dialog.scrollWidth*rows[part][4]/100-dialog.clientWidth/2;
 dialog.scrollTop=Math.max(0,img.clientHeight*rows[part][5]/100-dialog.clientHeight/2)
};
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
window.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(['ArrowRight','ArrowLeft'].includes(e.key)){move(e.key==='ArrowRight'?1:-1);e.preventDefault()}
});
window.addEventListener('hashchange',open);
open();

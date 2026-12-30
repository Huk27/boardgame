// Each panel is an unmodified frame from the game. Focus points keep the action in view on small screens.
const pages={
 duel:['기본 조작','C를 꾹 누르고, 피할 땐 WASD','게임에서는 C 대신 마우스 왼쪽 버튼을 꾹 눌러도 돼요. 화면 왼쪽 아래에서 전투를 재생해 보세요.',[
  [1,'등 뒤의 슬라임','캐릭터는 왼쪽을 보고 있고 슬라임은 오른쪽에 있어요. 몸을 먼저 돌릴 필요가 없어요.','C 누르기',51,48],
  [2,'자동으로 돌아서기','검이 닿는 거리의 적을 향해 돌아섰어요. 계속 누르면 다음 공격도 이어져요.','계속 누르기',51,48],
  [3,'첫 타격','슬라임이 처음 찍은 자리에 곧 떨어져요. C를 누른 채 S로 아래로 움직여 보세요.','아래로 피하기',51,48],
  [4,'걷기로 끊기','검을 거두고 원 밖으로 나왔어요. 움직임을 멈추면 누르고 있던 공격이 이어져요.','슬라임 상대하기',51,49]
 ],'slime'],
 slime:['슬라임','슬라임은 처음 찍은 곳에 떨어져요','주황색 원이 차면 뛰어올라요. 착지할 때 원 안에 있으면 맞아요.',[
  [1,'어디에 떨어질까?','발밑에 원이 생겼어요. 지금 움직여도 슬라임은 처음 겨냥했던 곳으로 뛰어요.','아래로 피하기',53,49],
  [2,'점프','슬라임이 공중에 떠 있어요. 원 밖으로 나왔으니 되돌아갈 준비를 해요.','착지 보기',51,48],
  [3,'반격 기회','헛짚은 슬라임의 발밑이 민트색으로 바뀌었어요. 가까이 가서 한 번 베어 보세요.','다가가서 베기',50,44],
  [4,'밀어내기','검으로 반격해 슬라임을 멀리 날렸어요. 반격은 방어력을 계산하기 전에 공격력이 두 배가 돼요.','박쥐 상대하기',50,41]
 ],'wing'],
 wing:['박쥐','박쥐를 바위게 쪽으로 유인해요','박쥐의 돌진 방향은 한 번 정해지면 바뀌지 않아요. 다른 몹을 박쥐와 일직선에 두면 돼요.',[
  [1,'일직선에 서기','오른쪽 박쥐가 나를 겨냥했어요. 내 왼쪽에는 바위처럼 웅크린 게가 있어요.','아래로 피하기',53,49],
  [2,'길 비켜 주기','내가 옆으로 빠져도 박쥐는 표시된 길을 따라 날아가요. 그 끝에 바위게가 있어요.','충돌 보기',51,45],
  [3,'둘이 꽈당','박쥐가 바위게에 부딪혀 둘 다 넘어졌어요. 이때는 가까이 가도 안전해요.','틈을 타서 베기',48,45],
  [4,'반격','둘이 쓰러진 틈에 검을 휘둘렀어요. 박쥐 한 마리만 있어도 돌진을 흘리면 반격할 수 있어요.','바위게 상대하기',48,45]
 ],'shell'],
 shell:['바위게','한 발 물러서서 껍질이 열릴 때를 노려요','껍질을 닫았을 때는 검이 튕겨요. 곡괭이로 바꿀 필요 없이 집게를 피하고 검으로 칠 수 있어요.',[
  [1,'바위가 움직여요','바위처럼 보이던 게가 집게를 휘두를 준비를 해요. 이번 원은 게를 중심으로 생겨요.','뒤로 물러나기',52,48],
  [2,'사거리 밖으로','게는 달려들지 않아요. 원 밖에서 집게를 한 번 휘두를 때까지 기다리세요.','잠깐 기다리기',54,48],
  [3,'껍질이 열렸어요','집게가 빗나가서 바위 아래 맨몸이 드러났어요. 지금이 다가갈 때예요.','파고들어 베기',54,48],
  [4,'빈틈에 한 방','같은 검으로 껍질 아래를 맞혔어요. 반격을 놓쳤다면 다음에 열릴 때 다시 노려 보세요.','처음으로',51,48]
 ],'duel'],
 neighbor:['주민 교류','카르멘의 수프에 이름을 붙여 주세요','오늘 인사를 나눈 뒤 빈손으로 한 번 더 말을 걸어 보세요. 질문을 건네는 주민은 여덟 명이에요.',[
  [1,'주점에서 만나기','카르멘이 새 수프를 만들었어요. 메뉴판에 뭐라고 쓸지 같이 정해 봐요.','말 걸기',48,52],
  [2,'이름 짓기','어떤 이름이 더 맛있게 들리나요? 그림 속 대답을 눌러 보세요.','두 그릇째',43,67],
  [3,'메뉴판에 적기','카르멘이 ‘두 그릇째’를 메뉴판에 적기로 했어요. 손님들은 뭐라고 할까요?','다음 날 만나기',48,74]
 ],'fond'],
 fond:['호감도','어제 한 말이 오늘의 이야기가 돼요','어느 답을 골라도 똑같이 가까워져요. 다음 날을 놓쳐도 나중에 다시 얘기할 수 있어요.',[
  [1,'이웃 수첩','카르멘의 하트가 하나예요. 이웃 탭에 ‘그때 이야기 듣기’가 보이면 인사 후 한 번 더 말을 걸어요.','뒷이야기 듣기',72,40],
  [2,'다시 만난 날','‘두 그릇째’라는 이름 덕분에 손님들이 두 그릇씩 먹고 갔대요.','하트 확인하기',45,74],
  [3,'하트가 둘','이야기를 마치고 호감도가 조금 올라 두 번째 하트가 찼어요. 선물은 쓰지 않았어요.','데이트 보기',74,53]
 ],'outing'],
 outing:['연애','두 사람의 산책길','사귀거나 약혼한 사이에 하루 한 번, 상대가 야외에서 한가할 때 산책을 제안할 수 있어요.',[
  [1,'해변에서 만나기','애비게일과 인사를 나눴어요. 한 번 더 말을 걸어 둘이 시간을 보내 볼까요?','데이트 제안하기',48,51],
  [2,'함께 걷기','같이 걷거나 이 자리에서 쉴 수 있어요. 애비게일과 어떻게 시간을 보낼까요?','걷기',49,68],
  [3,'발맞추기','애비게일이 뒤따라와요. 몇 걸음 앞서서 잠깐 기다려 주세요.','기다리기',43,51],
  [5,'둘만의 산책길','두 사람이 가까워지자 애비게일이 이 길을 우리 둘이 아는 길이라고 불러 줬어요.','결혼 생활 보기',45,48]
 ],'family'],
 family:['결혼 생활','아침에 오늘 할 일을 나눠요','정오 전 집이나 농장에서 배우자와 대화해 보세요. 하루 한 번 부탁할 수 있어요.',[
  [1,'아침 인사','오늘은 셰인과 농장에 나왔어요. 아직 밭에 물을 못 줬고 점심도 못 챙겼어요.','부탁하기',48,45],
  [2,'일 나누기','셰인이 한 가지를 맡겠대요. 오늘은 어떤 도움이 필요하세요?','물 주기',48,69],
  [3,'물 주기','셰인이 마른 작물에 물을 줬어요. 이미 젖은 칸은 건너뛰고 최대 열두 칸을 돌봐요.','밭 살펴보기',49,74],
  [4,'촉촉해진 밭','두 줄의 흙이 짙어졌어요. 아낀 시간에 다른 일을 하러 갈 수 있어요.','주점으로 돌아가기',49,33]
 ],'neighbor'],
 pasture:['축산','소와 풀밭에서 쉬어 가세요','소 한 마리당 하루 한 번, 일반 우유에만 은별이 붙어요.',[
  [1,'문 열기','아침에 외양간의 큰 문을 열었더니 소들이 따라 나왔어요.','소와 걷기',45,38],
  [2,'풀밭으로 걷기','소들이 줄지어 따라와요. 맨 뒤의 소도 풀밭에 들어오게 조금 더 걸어요.','잠깐 멈추기',42,48],
  [3,'풀밭에서 쉬기','잠시 멈추니 소 세 마리가 풀을 뜯고 우유에 은별이 붙었어요.','우유 짜기',29,44],
  [4,'은별 우유','오늘 짤 우유가 일반 우유에서 은별 우유로 바뀌었어요. 이걸로 치즈를 만들어 볼까요?','치즈 만들기',55,96]
 ],'dairy'],
 dairy:['가공','붙여 놓으면 한 번에 꺼내요','혼자 할 때만 위아래와 양옆까지 꺼내요. 가방이 꽉 차면 완성품은 기계에 남아요.',[
  [1,'기계 놓기','치즈 착제기 옆에 마요네즈 기계를 붙여 두고 은별 우유와 달걀을 준비했어요.','재료 넣기',58,50],
  [2,'완성 기다리기','우유와 달걀을 각 기계에 넣었어요. 둘 다 완성될 때까지 기다려요.','완성 확인하기',58,46],
  [3,'하나만 누르기','기계 위에 치즈와 마요네즈가 떴어요. 왼쪽 치즈만 꺼내 보세요.','치즈 꺼내기',57,40],
  [4,'둘 다 수거','옆 기계의 마요네즈도 같이 들어왔어요. 은별 우유로 만든 치즈에는 은별이 붙었어요.','기계 만들기',54,96]
 ],'craft'],
 craft:['제작','남은 나무로 뭘 만들까요?','목재를 10개 이상 쓰는 물건을 만들면 나무 길이나 울타리를 하나 더 받아요.',[
  [1,'치즈 착제기 만들기','남은 나무로 만들 물건을 골라 보세요. 그림 속 버튼도 누를 수 있어요.','울타리',76,76],
  [3,'울타리도 완성','치즈 착제기와 울타리 한 칸이 가방에 들어왔어요. 목재는 착제기에 필요한 45개만 썼어요.','농장에 놓기',80,74],
  [4,'울타리 잇기','외양간 앞 울타리에서 비어 있던 한 칸을 새 울타리로 이었어요.','소 보러 가기',50,57]
 ],'pasture'],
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
const pathRows=[pages.craft[3][0],
 [5,'나무 길도 완성','치즈 착제기와 나무 길 한 칸이 가방에 들어왔어요. 목재는 착제기에 필요한 45개만 썼어요.','농장에 놓기',71,74],
 [6,'나무 길 잇기','외양간 앞에 놓인 나무 길에서 비어 있던 한 칸을 채웠어요.','소 보러 가기',50,57]
];
const variants={
 neighbor:[...pages.neighbor[3].slice(0,2),['rain-2','메뉴판에 적기','카르멘이 ‘비 오는 날’을 메뉴에 올렸어요. 맑은 날에도 잘 팔릴까요?','다음 날 만나기',48,75]],
 fond:[pages.fond[3][0],['rain-3','다시 만난 날','날이 맑아도 손님들이 ‘비 오는 날’을 찾았대요. 카르멘이 어제 고른 이름을 기억해 줬어요.','하트 확인하기',48,75],pages.fond[3][2]],
 outing:[...pages.outing[3].slice(0,2),['restdate-2','나란히 쉬기','평소라면 달리자고 할 애비게일도 오늘은 곁에서 쉬고 싶대요.','기운 확인하기',48,76],['restdate-3','잠깐의 휴식','호감도가 오르고 기운을 20까지 회복해요. 오늘의 데이트는 여기까지예요.','결혼 생활 보기',47,50]],
 family:[...pages.family[3].slice(0,2),['meal-2','도시락 받기','셰인이 계란 프라이를 챙겨 줬어요. 가방에 빈칸이 있어야 받을 수 있어요.','가방 확인하기',46,75],['meal-3','점심 준비 끝','아래 도구 줄에 계란 프라이가 들어왔어요. 대신 오늘은 내가 밭에 물을 줘야 해요.','주점으로 돌아가기',52,94]]
};
let rainy=false;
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
const url=n=>'interface/play/trails/scenes/'+(typeof n==='string'?n:key+'-'+n)+'.webp';
const combat=['duel','slime','wing','shell'];
const groups=[combat,['neighbor','fond','outing','family'],['pasture','dairy','craft'],['gather','wood','cook'],['harvest','fish','mine','fight']];
function tabs(){
 const nav=$('nav'),list=groups.find(g=>g.includes(key));
 if(nav.dataset.list===list[0])return;
 nav.dataset.list=list[0];nav.replaceChildren();
 $('.brand span').textContent=list===groups[0]?'농장의 하루':'최신 화면으로';
 for(const k of list){
  const link=document.createElement('a');link.textContent=pages[k][0];link.href='#'+k;nav.append(link)
 }
}
const reel=$('#reel');
function endReel(){
 reel.pause();
 reel.hidden=$('#endReel').hidden=true;
 $('#watch').hidden=!combat.includes(key);
}
$('#watch').onclick=()=>{
 reel.src='interface/play/trails/scenes/'+key+'.mp4';
 reel.hidden=$('#endReel').hidden=false;
 $('#watch').hidden=true;
 reel.muted=true;
 reel.play().catch(()=>{if(!reel.hidden)endReel()})
};
$('#endReel').onclick=endReel;
function standStill(){
 show(0);
 const caption={
  slime:'그 자리에 떨어진 슬라임에게 맞았어요. 이번에는 원 밖으로 걸어 나가 보세요.',
  wing:'박쥐가 바위게에 닿기 전에 나부터 들이받았어요. 이번에는 아래로 비켜 보세요.',
  shell:'집게에 맞았어요. 다음에는 바위게가 몸을 내밀기 전에 원 밖으로 나가세요.'
 }[key];
 $('#scene').src=url(5);
 $('#scene').alt=caption;
 $('#what').textContent='그대로 있으면 맞아요';
 $('#how').textContent=caption;
 $('#num').textContent='다른 결과';
 $('#next').textContent='다시 해 보기 ↻';
 $('#path').hidden=true;
 $('#prev').disabled=false;
 $('#strip button').setAttribute('aria-pressed',false);
 part=-1
}
function show(i){
 extinguish();
 endReel();
 $('main').classList.toggle('combat',combat.includes(key));
 const dodge=combat.includes(key)&&key!=='duel'&&i===0;
 $('main').classList.toggle('profile',key==='fond'&&i!==1);
 $('main').classList.toggle('making',key==='craft'&&i<2);
 const craftPick=key==='craft'&&i===0;
 const reply=i===1&&['neighbor','outing','family'].includes(key);
 const choice=craftPick||reply||dodge;
 $('#answers').hidden=!reply;
 if(reply){
  $('#answers').dataset.mode=key;
  const names={neighbor:['두 그릇째','비 오는 날'],outing:['같이 걷자','여기서 쉬자'],family:['밭에 물 주기','도시락 싸기']}[key];
  $('#first').setAttribute('aria-label',names[0]);
  $('#second').setAttribute('aria-label',names[1])
 }
 $('#path').textContent=dodge?'그대로 있기':craftPick?'나무 길 →':key==='neighbor'?'비 오는 날':key==='outing'?'쉬기':'도시락';
 $('#path').hidden=!choice;
 $('#parts').hidden=!craftPick;
 $('#prev').hidden=craftPick||dodge;
 $('#next').classList.toggle('choice',choice);
 $('#pot').hidden=key!=='cook'||i===2;
 $('#pot').setAttribute('aria-label',i===0?'불 올리기':'꺼내기');
 part=i;const [photo,label,caption,next,x,y]=rows[i];
 const img=$('#scene');
 img.style.setProperty('--at',x+'% '+y+'%');img.alt=label+' — '+caption;
 img.src=url(photo);
 $('#what').textContent=label;$('#how').textContent=caption;
 $('#num').textContent=(i+1)+' / '+rows.length;
 $('#next').textContent=reply?next:next+(i===rows.length-1&&!pages[key][4]?' ↻':' →');
 $('#prev').disabled=i===0;
 $('#practice').hidden=i!==rows.length-1||!['harvest','fish','mine','fight'].includes(key);
 [...$('#strip').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
}
function open(){
 if(dialog.open)dialog.close();
 const k=location.hash.slice(1);
 if(/^(maps|basket|edges)-[0-9]+$/.test(k)){
  location.replace('map.html#'+k);
  return
 }
 key=Object.hasOwn(pages,k)?k:'duel';
 const [name,title,tip,list]=pages[key];rows=key==='fond'&&rainy?variants.fond:list;
 window.scrollTo(0,0);
 $('main').classList.toggle('menu',['cook','craft','dairy','pasture','neighbor','fond','outing','family'].includes(key));
 document.title=name+' · 농장의 하루';
 $('h1').textContent=title;$('#tip').textContent=tip;
 tabs();
 for(const a of document.querySelectorAll('nav a')){
  if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 renderStrip();
 const more=$('#practice');
 more.href=key==='harvest'?'interface/play/#combo':'interface/play/trails/practice.html#'+key;
 more.textContent=name+' 연습하기 →';
 show(0)
}
function renderStrip(){
 const strip=$('#strip');strip.replaceChildren();
 rows.forEach(([n,what],j)=>{
  const b=document.createElement('button');
  b.innerHTML='<small>'+(j+1)+'</small><span>'+what+'</span>';
  b.onclick=()=>show(j);
  strip.append(b)
 });
}
function craft(path){
 rows=path?pathRows:pages.craft[3];
 renderStrip();show(1);
}
function reply(other){
 if(key==='neighbor')rainy=other;
 rows=other?variants[key]:pages[key][3];
 renderStrip();show(2)
}
$('#first').onclick=()=>reply(false);
$('#second').onclick=()=>reply(true);
$('#later').onclick=()=>show(0);
$('#path').onclick=()=>combat.includes(key)?standStill():key==='craft'?craft(true):reply(true);
$('#plank').onclick=()=>craft(true);
$('#fence').onclick=()=>craft(false);
function move(d){
 if(part<0)return show(0);
 const i=part+d;
 if(i>=rows.length&&pages[key][4])location.hash=pages[key][4];
 else if(i>=0)show(i%rows.length)
}
$('#prev').onclick=()=>move(-1);
function advance(){
 if(key==='craft'&&part===0)return craft(false);
 if(['neighbor','outing','family'].includes(key)&&part===1)return reply(false);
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
 $('dialog p').textContent=$('#how').textContent;
 dialog.showModal();
 dialog.scrollLeft=dialog.scrollWidth*rows[Math.max(0,part)][4]/100-dialog.clientWidth/2;
 dialog.scrollTop=Math.max(0,img.clientHeight*rows[Math.max(0,part)][5]/100-dialog.clientHeight/2)
};
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
window.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(!reel.hidden){if(e.key==='Escape')endReel();return}
 if(key==='duel'&&!e.repeat&&((part<2&&e.code==='KeyC')||(part===2&&e.code==='KeyS'))){
  advance();e.preventDefault();return
 }
 if(['ArrowRight','ArrowLeft'].includes(e.key)){move(e.key==='ArrowRight'?1:-1);e.preventDefault()}
});
window.addEventListener('hashchange',open);
open();

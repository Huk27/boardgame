"use strict";
const clips=[
["주점과 이웃","neighbor","카르멘의 접시 받기","주점에서 카르멘에게 인사하고 빈손으로 다시 말을 걸어요. 초록 원으로 달려가고 노랗게 좁혀지는 순간 X를 누르면 한 점 더 받아요.","방향키로 이동 · X로 정확히 받기",[[0,"주점에서 대화"],[3.9,"첫 접시"],[8.5,"세 번째 접시"],[13.6,"마지막 접시"],[15.2,"오늘의 기록"]],17.57],
["주점과 이웃","fond","다음 날, 내 몫의 피자","세 접시 이상 받으면 다음 날부터 주점에서 간식을 받을 수 있어요. 여섯 개를 놓치지 않고 세 번 이상 정확히 받으면 피자가 나와요.","다음 날 인사 후 한 번 더 말 걸기",[[0,"이웃 수첩"],[2.6,"카르멘의 답례"],[5.8,"가방 확인"]],7.43],
["모닥불과 길 안내","salad","샐러드에서 바닷가까지","시계 아래 오늘의 소식을 누르면 다음 출구를 알려 줘요. 바닷가에서는 남은 채집물 중 가장 가까운 곳이 표시돼요. 하나를 줍자 여섯이 다섯으로 줄어요.","샐러드 들고 X · 오늘의 소식 클릭",[[0,"함께 먹기"],[4.76,"다음 날 아침"],[6.09,"방향 켜기"],[7.4,"바닷가에서 줍기"]],11.23],
["모닥불과 길 안내","sashimi","회 한 접시와 산 호수","회 한 접시를 나누고 자면 큰 물고기가 뛰는 곳을 알게 돼요. 오늘의 소식을 켠 채 산에 가면 물 위에 표시가 떠요.","회 들고 X · 물 위의 표시로 던지기",[[0,"모닥불 저녁"],[4.76,"다음 날 아침"],[7.4,"호숫가"],[8.2,"낚싯대 던지기"]],10.87],
["모닥불과 길 안내","cheese","치즈를 나눈 뒤 광산 6층","5층까지 가 본 농부가 치즈를 나누면 바로 아래층의 광맥을 알게 돼요. 광맥이 드러나면 안내가 저절로 꺼져요.","치즈 들고 X · 다음 날 광산으로",[[0,"치즈 나누기"],[4.76,"다음 날 아침"],[7.4,"6층 진입"]],10.47],
["농장과 공방","watering","한 줄로 이어지는 물길","가운데 스프링클러 하나를 조작하면 밭이 이어진 세 대가 함께 돌아요. 빈 줄 너머의 밭은 그대로 말라 있어요.","Ctrl + X · 연결된 설비 켜고 끄기",[[0,"갈라진 밭"],[0.93,"세 대 함께 켜기"],[3,"빈 줄 너머 확인"]],4.6],
["농장과 공방","planting","심자마자 물 주기","농사 2단계에서 씨앗을 심으면 근처 스프링클러가 한 번 돌아요. 줄뿌리기로 심은 두 칸이 함께 젖고 씨앗 두 개가 줄어요.","씨앗 들고 X · 농사 2단계",[[0,"씨앗 다섯 개"],[0.9,"두 칸에 심기"],[2,"급수 확인"]],3.83],
["농장과 공방","harvest","발을 맞춰 연속 수확","장화와 수확 특기를 조합해요. 표시된 범위에서 한 번에 거두고 수확물이 따라오는 모습을 볼 수 있어요.","Ctrl로 범위 확인 · X로 수확",[[0,"범위 보기"],[1.02,"수확 시작"]],2.67],
["농장과 공방","pasture","젖소 세 마리의 소풍","외양간 문을 연 뒤 소들이 따라올 때까지 걸어요. 풀밭에서 잠시 멈췄다가 우유통을 들면 은별 우유를 얻어요.","풀밭까지 걷기 · 멈춘 뒤 착유",[[0,"외양간"],[2.7,"같이 걷기"],[5,"풀밭에 멈추기"],[6.55,"우유 짜기"]],7.77],
["농장과 공방","dairy","우유와 달걀을 한꺼번에","은별 우유를 치즈로 만들고 옆 기계의 마요네즈도 같이 거둬요. 가공 시간을 건너뛰어 재료와 완성품을 비교했어요.","기계에 재료 넣기 · 완성품 수거",[[0,"재료 준비"],[1.1,"가공 시작"],[2.4,"완성 확인"],[3.1,"함께 수거"]],4.2],
["농장과 공방","craft","치즈 착제기와 울타리","치즈 착제기를 만들 때 함께 만들 물건을 골라요. 제작을 마친 뒤 농장에 울타리를 세워요.","제작 탭 · 나무 울타리 선택",[[0,"제작대"],[1,"함께 만들기"],[2,"완성품"],[3.1,"울타리 놓기"]],3.97],
["농장과 공방","path","이번엔 나무 길","같은 재료에서 나무 길을 선택한 경우예요. 가방으로 들어온 길 한 칸으로 농장의 빈자리를 채워요.","제작 탭 · 나무 길 선택",[[0,"나무 길 만들기"],[1.45,"길 잇기"]],2.37],
["주점과 이웃","outing","애비게일과 나란히","바닷가에서 같이 걷자고 제안해요. 앞서 걷던 농부가 멈추면 애비게일이 길을 찾아 곁에 와요.","같이 걷자 선택 · 해변을 걷기",[[0,"만나기"],[1.97,"같이 걷자"],[4.1,"발맞추기"],[7.4,"둘만의 길"]],9.67],
["주점과 이웃","pause_date","해변에서 잠깐 쉬기","이번에는 여기서 쉬자고 해요. 나란히 쉬며 기운을 20까지 회복해요.","여기서 쉬자 선택",[[0,"둘의 시간"],[2.5,"잠시 쉬기"]],7.4],
["주점과 이웃","family","셰인과 아침 일 나누기","아침에 배우자에게 밭일을 부탁해요. 작물이 자라는 마른 밭 열두 칸이 물을 받아 색이 변해요.","정오 전 · 밭에 물 주기 선택",[[0,"마른 밭"],[1.96,"부탁하기"],[3.42,"물 주기"],[7.3,"젖은 흙"]],8.2],
["주점과 이웃","meal","오늘은 도시락으로","물을 주는 대신 도시락을 부탁해요. 가방에는 달걀 프라이가 하나 들어오고 밭은 직접 돌볼 몫으로 남아요.","정오 전 · 도시락 싸기 선택",[[0,"아침의 선택"],[2.5,"도시락 받기"]],7.4],
["숲과 물가","gather","들나물의 향 따라가기","첫 들나물을 줍고 나면 반짝임이 다음 자리를 알려 줘요. 걸어가서 두 번째 들나물을 주워요.","줍기 · 다음 자리로 이동",[[0,"첫 자리"],[1.06,"다음 향"],[2.37,"두 번째 줍기"]],3.23],
["숲과 물가","wood","한 그루만 벨까, 같이 넘길까","Ctrl을 누르면 뒤의 나무를 남겨요. 같은 배치를 다시 준비하고, 이번에는 도끼만 휘둘러 두 그루를 함께 넘겨요.","Ctrl + 도끼 · 도끼만 사용",[[0,"넘어질 방향"],[1.05,"한 그루만"],[5.55,"같은 자리에서 다시"],[7.6,"연쇄"]],10.2],
["숲과 물가","grove","이어 베기","채집 특기에서 이어 베기를 고른 뒤 나무가 쓰러질 방향을 봐요. 줄지어 선 네 번째 나무까지 닿아요.","이어 베기 · 도끼 사용",[[0,"네 그루 확인"],[0.97,"첫 도끼질"],[3,"다음 나무로"]],6.2],
["숲과 물가","basket","넓은 바구니","같은 자리에 들나물 네 개를 놓고 한 번만 주워요. 두 칸 떨어진 들나물까지 담고 범위 밖 하나는 남겨요.","넓은 바구니 · X 한 번",[[0,"네 자리"],[1.08,"한 번에 담기"]],3.37],
["숲과 물가","clue","숲길 읽기","숨은 들나물을 가리키는 나비가 보여요. 숲길 읽기를 고르면 다음 단서가 더 자주 오고 하루에 두 번 더 만날 수 있어요.","나비 따라 이동 · X로 줍기",[[0,"단서 찾기"],[2.2,"숲길 따라 걷기"],[3.65,"다가가서 줍기"]],4.9],
["숲과 물가","cook","달걀 하나, 은별 하나","불을 올리고 표시가 노란 띠 안에 왔을 때 다시 눌러요. 달걀 한 개를 써서 은별 달걀 프라이를 완성해요.","불 올리기 · 노란 띠에서 클릭",[[0,"달걀 고르기"],[1,"불 조절"],[1.6,"은별 완성"]],3.37],
["숲과 물가","fish","입질부터 물 밖까지","산 호수로 찌를 던져요. 달아날 때 줄을 풀고 힘이 빠지면 감아요. 물고기가 뛰고 난 뒤 물가로 끌어올려요.","도구 버튼을 눌렀다 놓으며 줄 조절",[[0,"던지기"],[3.06,"힘겨루기"],[5.9,"줄의 긴장"],[8.55,"뛰어오르기"],[11.9,"끌어올리기"]],13.03],
["솜씨와 차림","skills","다섯 분야의 특기","도구를 바꾸지 않고 다섯 창을 오가며 특기를 따로 골라요. 마지막에 농사로 돌아가 처음 고른 특기가 유지되는지 확인해요.","솜씨 창 · 분야 선택 후 특기 클릭",[[0,"농사"],[1.18,"채집"],[2.7,"낚시"],[4.23,"채광"],[5.77,"전투"],[7.3,"다시 농사로"]],8.83],
["솜씨와 차림","inventory","정리해도 그대로인 두 칸","가방에서 두 칸을 고정한 뒤 정리를 눌러요. 다른 물건만 빈자리로 모이고 고정한 물건은 자리를 지켜요.","Ctrl + 클릭 · 정리",[[0,"정리 전"],[0.8,"첫 칸 고정"],[1.55,"두 번째 고정"],[2.45,"정리"]],3.83],
["솜씨와 차림","looks","거울에 저장한 옷차림","신발 색을 바꾼 뒤 두 번째 칸에 차림을 기억해요. 다른 모습으로 바꾸고 돌아선 뒤 저장해 둔 차림을 다시 불러와요.","거울 · 신발 색과 차림 저장",[[0,"거울 앞"],[0.76,"신발 색"],[2.46,"두 번째 칸"],[3.33,"다른 차림"],[5.93,"불러오기"]],7.6],
["광산과 전투","mine","곡괭이 한 번이 닿는 곳","돌결을 미리 확인하고 앞의 돌을 쳐요. 금이 이어지는 방향을 따라 주변 바위가 깨져요.","곡괭이 · 도구 사용",[[0,"돌결 보기"],[1.06,"내리치기"]],2.23],
["광산과 전투","fight","착지를 비켜서 반격하기","슬라임이 뛰기 전에 옆으로 빠져요. 착지 직후 다시 접근해서 검으로 반격해요.","왼쪽으로 피하기 · 접근 후 공격",[[0,"착지 예고"],[1.04,"반격 기회"]],2.2],
["광산과 전투","starter","첫 검으로 피할 시간","초반 장비로도 연속 공격 사이에 빠져나갈 시간이 있는지 보는 장면이에요. 첫 공격은 아래쪽으로, 다음은 오른쪽으로 피합니다.","기본 검 · 방향 전환",[[0,"첫 예고"],[1.02,"두 번째 예고"]],3.3],
["광산과 전투","corridor","좁은 길에서 여럿 상대하기","여러 적이 모여도 한꺼번에 덮치지 않게 공격 순서를 나눴어요. 먼저 달려드는 적을 보며 옆으로 빠질 수 있어요.","통로에서 오른쪽으로 이동",[[0,"통로에 모인 적"],[0.8,"옆으로 빠지기"],[3,"다음 공격"]],6.07],
["광산과 전투","blade","9층 · 검","적의 움직임에 맞춰 걸으며 검을 휘둘러요. 적이 달려들고 난 뒤 짧은 틈을 노려요.","검 · 이동하며 공격",[[0,"거리 좁히기"],[2.6,"마무리"]],5.23],
["광산과 전투","gavel","49층 · 둔기","한 번에 큰 피해를 주는 둔기예요. 적의 공격과 다음 공격 사이에 들어가 묵직하게 때립니다.","둔기 · 공격 간격 읽기",[[0,"접근"],[3.5,"빈틈 노리기"]],7],
["광산과 전투","knife","89층 · 단검","사거리가 짧은 단검으로 바짝 붙어 연속 공격해요. 발밑에 예고가 뜨면 방향을 바꿔요.","단검 · 근접 연타",[[0,"첫 접근"],[3.7,"연속 공격"]],7.07],
["광산과 전투","furnace","보스 · 불길 사이로","돌진과 넓은 공격을 피한 뒤 파고들어요. 바닥에 남는 불길과 뒤따르는 파동까지 이어지는 한 판이에요.","구르기 · 방향 조절 · 반격",[[0,"첫 대치"],[3,"돌진 이후"],[6.5,"불길과 파동"],[9.1,"결착"]],12.27]
];
const $=id=>document.getElementById(id), film=$('film');
const groups=[...new Set(clips.map(c=>c[0]))];
const order=groups.flatMap(g=>clips.filter(c=>c[0]===g));
const ids=order.map(c=>c[1]);
const stills='outing family pasture dairy craft gather wood cook harvest fish mine fight'.split(' ');
const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const link=(key,name)=>{const a=document.createElement('a');a.href='#'+key;a.textContent=name;return a};
let selected=-1,slow=false;
function start(){
 const promise=film.play();
 if(promise)promise.catch(()=>{});
}
function loadClip(){
 const i=ids.indexOf(location.hash.slice(1));
 selected=i<0?0:i;
 const [group,key,title,desc,how,chapters]=order[selected];
 const groupClips=order.filter(c=>c[0]===group);
 const next=order[(selected+1)%order.length];
 $('groups').replaceChildren(...groups.map(g=>{
   const a=link(order.find(c=>c[0]===g)[1],g);
   if(g===group)a.setAttribute('aria-current','page');
   return a;
 }));
 $('list').replaceChildren(...groupClips.map(([,id,caption,,,,duration],j)=>{
   const a=link(id,'');
   const img=new Image();img.src='days/'+id+'.jpg';img.alt='';img.width=1280;img.height=720;
   const text=document.createElement('b');text.textContent=caption;
   const num=document.createElement('small');num.textContent=(id===key?'선택한 영상':'0'+(j+1))+'  ·  '+duration.toFixed(1)+'초';
   text.append(num);a.append(img,text);
   if(id===key)a.setAttribute('aria-current','true');
   return a;
 }));
 $('counter').textContent=(groupClips.indexOf(order[selected])+1)+' / '+groupClips.length;
 $('category').textContent=group;
 $('total').textContent=order.length+'편';
 $('where').textContent=group+'  /  '+order[selected][6].toFixed(1)+'초';
 $('name').textContent=title;$('desc').textContent=desc;$('how').textContent=how;
 $('next').href='#'+next[1];$('next').textContent='이어서  '+next[2]+' →';
 $('still').hidden=!stills.includes(key);$('still').href='guide.html#'+key;
 $('link').textContent='링크 복사';
 $('detail').textContent=group==='모닥불과 길 안내'?'모닥불 체험의 F5로 잠자리에 들고 F6으로 소식을 들은 곳까지 이동했습니다. 밤 정산과 지역 간 이동은 생략했습니다.':key==='fond'?'시험 농장에서 실제로 잠들고 다음 날 주점으로 이동해 앞 영상에서 얻은 보상을 받았습니다.':'';
 $('chapters').replaceChildren(...chapters.map(([at,label])=>{
  const b=document.createElement('button'),t=document.createElement('span');
  t.textContent=time(at);b.append(t,label);b.dataset.at=at;
  b.onclick=()=>{film.currentTime=at;start()};
  return b;
 }));
 document.title=title+' · 농장의 하루';
 film.setAttribute('aria-label',title);film.poster='days/'+key+'.jpg';
 film.src='days/'+key+'.mp4';film.muted=true;film.playbackRate=slow ? 0.5 : 1;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start();
 if(i>=0)window.scrollTo(0,0);
}
film.addEventListener('timeupdate',()=>{
 const parts=Array.from($('chapters').children);
 parts.forEach((b,i)=>b.classList.toggle('on',film.currentTime>=+b.dataset.at&&(!parts[i+1]||film.currentTime<+parts[i+1].dataset.at)));
});
$('restart').onclick=()=>{film.currentTime=0;start()};
$('slow').onclick=()=>{slow=!slow;film.playbackRate=slow ? 0.5 : 1;$('slow').setAttribute('aria-pressed',String(slow))};
$('loop').onclick=()=>{film.loop=!film.loop;$('loop').setAttribute('aria-pressed',String(film.loop))};
$('link').onclick=async()=>{
 const u=new URL(location.href);u.hash=ids[selected];
 try{await navigator.clipboard.writeText(u.href);$('link').textContent='복사 완료'}
 catch{prompt('이 영상의 주소를 복사하세요',u.href)}
};
window.addEventListener('hashchange',loadClip);
window.addEventListener('keydown',e=>{
 if(e.target===film||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();location.hash=ids[(selected+(e.key==='ArrowRight'?1:-1)+order.length)%order.length]
 }
});
loadClip();

// All positions are tile indices. A round owns its equipment, undo and progress.
export const modes=['fish','mine','fight'];
export const names=['낚시','채광','전투'];
export const titles=['물안개 호수','반딧불 광산','황혼의 유적'];
export const kit=[
 [['대나무대','물고기가 달리기 전에 반대로 버티고 끝까지 유지하면 장력이 30 줄어요.'],['유리섬유대','쉬기 시작한 뒤 0.5초 안에 감으면 거리를 5 더 좁혀요.'],['이리듐대','뛰어오른 물고기가 물에 닿는 순간 감으면 0.9초 더 쉬어요.']],
 [['쐐기 곡괭이','선택한 돌에서 앞으로 두 칸까지 금이 가요.'],['넓은 곡괭이','선택한 돌의 양옆을 함께 쳐요.'],['갈퀴 곡괭이','앞쪽 대각선 두 갈래에 금을 내요.']],
 [['장검','주변 8칸에 피해 3. 반격하면 2 더 주고 한 칸 밀어요.'],['단검','피해 2. 직선 두 칸까지 닿고 반격으로 2 더 주며 한 턴을 묶어요.'],['전투 망치','주변 8칸에 피해 3. 반격하면 두 칸 밀고 적 주변에도 피해 2를 줘요.']]
];
export const perks=[
 [['재빨리 감기','거리를 6 더 좁혀요.'],['여분의 줄','줄이 터질 때 한 번 버텨요. 한 번분만 비축해요.'],['물결 읽기','쉬는 틈이 0.6초 늘고 착수 판정도 넓어져요.']],
 [['길게 잇기','각 갈래가 한 칸 더 뻗어요. 빈칸에 닿으면 멈춰요.'],['두 번 치기','금이 전해진 돌을 두 번 쳐서 단단한 광석도 깨요.'],['광맥 읽기','금이 간 곳과 맞닿은 광석 최대 두 곳을 더 쳐요.']],
 [['연속 반격','반격을 한 번 더 쓸 수 있어요. 최대 두 번까지 모아요.'],['무릎 꺾기','적의 다음 행동을 한 번 더 막아요.'],['빈틈 읽기','다음에 받을 피해 한 번을 흡수해요.']]
];
export const jobs=[
 [['은빛 송어','크게 돌고 길게 쉬어요.'],['노을 잉어','잠수한 뒤 반대로 꺾어요.'],['달빛 연어','짧게 두 번씩 내달려요.']],
 [['구리 굴','불꽃통을 터뜨려 길을 내세요.'],['쌍둥이 수정','두 번 쳐야 하는 청색 광석이 많아요.'],['별똥별 심층','흩어진 광맥을 이으세요.']],
 [['이끼 정원','젤리가 다가온 뒤 주변을 쳐요.'],['보초의 회랑','보초의 긴 광선과 젤리의 협공을 피하세요.'],['돌왕의 뜰','돌왕이 십자와 넓은 폭발을 번갈아 써요.']]
];
export const W=7,H=5,tiles=Array.from({length:W*H},(_,i)=>i);
export const X=i=>i%W,Y=i=>Math.floor(i/W);
export const offset=(p,x,y)=>X(p)+x>=0&&X(p)+x<W&&Y(p)+y>=0&&Y(p)+y<H?p+x+y*W:-1;
export const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
const near=p=>dirs.map(([x,y])=>offset(p,x,y)).filter(i=>i>=0);
const dist=(p,q)=>Math.max(Math.abs(X(q)-X(p)),Math.abs(Y(q)-Y(p)));
const step=(p,q)=>[Math.sign(X(q)-X(p)),Math.sign(Y(q)-Y(p))];
const sign=i=>i===1?'↑':i===0?'←':'→';
export const arrow=sign;
export function start(mode,level=0,gear=0,skill=0){
 const s={mode,level,gear,skill,turn:0,end:'',procs:0,fx:[],log:'',star:false};
 if(mode==='fish'){
  Object.assign(s,{phase:'cue',run:0,stance:-1,pull:6,line:0,chain:0,spare:false,extra:0,slips:0,
   running:false,time:0,leaped:false,chest:false,lock:0,timed:false});
  cue(s);
  s.log='물고기와 반대 방향으로 버티다가 쉴 때 감으세요. 선택한 동작은 유지돼요.';
 }else if(mode==='mine'){
  const layouts=[
   ['.c.c.c.','scscssc','sbcsbcs','ssassss','sssbsss'],
   ['cac.cac','cscscsc','sbsabss','csssssc','sss.sss'],
   ['ac.c.ca','scasacs','cbs.sbc','ascccsa','sssbsss']
  ];
  s.rocks=[...layouts[level].join('')].map(k=>({k,hp:k==='.'?0:k==='a'?2:1}));
  Object.assign(s,{at:level===1?30:31,dir:0,ore:0,limit:[6,7,8][level],goal:[8,11,14][level],refund:0});
  s.log='맨 아래 돌부터 시작해요. 밝은 테를 누르고 금이 갈 방향을 돌려 보세요.';
 }else{
  const set=[
   [['jelly',17,7],['jelly',15,6]],
   [['jelly',16,8],['eye',4,9],['jelly',20,6]],
   [['king',10,20],['eye',1,8],['jelly',19,6]]
  ];
  Object.assign(s,{pos:24,hp:6,power:0,shield:false,guard:0,dash:0,foes:set[level].map(([type,p,h])=>({type,p,h,max:h,freeze:0,beat:0}))});
  intentions(s);
  s.log='적을 눌러 때리거나 밝은 칸으로 이동하세요. 빨간 칸에서 벗어나면 반격을 얻어요.';
 }
 return s;
}

// The fish announces each change of course. Selecting a stance keeps it until changed.
const paths=[[0,2,1,2],[1,0,2,1,2,0],[2,0,1,0,2,1]];
function phase(s,k,len){s.phase=k;s.left=len;s.span=len}
function cue(s){
 s.dir=paths[s.level][s.run%paths[s.level].length];
 phase(s,'cue',[1.65,1.32,1.05][s.level]);
}
function rest(s){
 phase(s,'rest',[2.25,2,1.8][s.level]+s.extra);
 s.extra=0;s.caught=false;
}
function rod(s){
 s.procs++;
 if(s.skill===0)s.pull+=6;
 if(s.skill===1)s.spare=true;
 const extra=(s.skill===2?.6:0)+(s.gear===2?.9:0);
 if(s.phase==='rest'){s.left+=extra;s.span+=extra}else s.extra+=extra;
 s.log=kit[0][s.gear][0]+' 발동'+(s.skill>=0?' · '+perks[0][s.skill][0]:'');
}
function reel(s,timed){
 if(s.caught)return;
 s.caught=true;
 if(timed){s.pull+=5;s.log='착수 성공! 남은 거리가 5 줄었어요.'}
 if(s.gear===1){s.pull+=5;rod(s)}
 if(timed&&s.gear===2)rod(s);
}
export const landing=s=>s.skill===2?.46:.29;
export const treasure=s=>s.pull>=32&&!s.chest;
export function stance(s,n){
 if(!s.running||s.end||s.lock>0)return;
 if(n===4){
  if(treasure(s)&&s.phase==='rest'){
   s.chest=true;s.lock=.85;s.stance=-1;s.log='보물 상자 확보! 0.85초 동안 손이 묶여요.';
  }
  return;
 }
 s.stance=n;
 if(n===3){
  if(s.phase==='rest'&&s.span-s.left<=.5)reel(s,s.landed&&s.span-s.left<=landing(s));
  if(s.phase==='jump'&&s.left<=landing(s))s.timed=true;
 }else s.timed=false;
}
export function tick(s,dt){
 if(!s.running||s.end)return;
 s.time+=dt;s.left-=dt;s.lock=Math.max(0,s.lock-dt);
 const right=s.stance===2-s.dir, winding=s.stance===3;
 if(s.phase==='cue'){
  s.line-=dt*8;
  if(s.left<=0){s.read=right;phase(s,'run',[1.65,1.5,1.35][s.level])}
 }else if(s.phase==='run'){
  s.line+=dt*(winding?62:right?-25:s.stance<0?22:37)*(1+s.level*.12);
  s.pull+=dt*(winding?4:right?0:-3);
  if(s.left<=0){
   s.run++;s.chain=s.read&&right?s.chain+1:0;
   if(s.chain&&s.gear===0){s.line-=30;rod(s)}
   if(s.chain>=2){s.chain=0;s.extra+=.75;s.log='두 번 연속 버텼어요. 다음 휴식이 0.75초 늘어요.'}
   s.landed=false;
   if((s.level===2&&s.run%2)||(s.level===1&&s.dir===1))cue(s);else rest(s);
  }
 }else if(s.phase==='rest'){
  s.line-=dt*29;
  if(winding)s.pull+=dt*[15,14,13][s.level];
  if(s.left<=0)cue(s);
 }else if(s.phase==='jump'&&s.left<=0){
  s.landed=true;rest(s);
  if(s.timed&&winding)reel(s,true);
 }
 s.pull=Math.max(0,Math.min(100,s.pull));s.line=Math.max(0,s.line);
 if(s.line>=100){
  s.chain=0;s.line=28;s.stance=-1;
  if(s.spare){s.spare=false;s.log='여분의 줄이 버텨 줬어요.'}
  else{
   s.slips++;s.pull=Math.max(0,s.pull-14);s.log='줄이 한 번 미끄러졌어요. 한 번 더 미끄러지면 놓쳐요.';
   if(s.slips>=2){s.end='lose';s.running=false;return}
  }
 }
 if(!s.leaped&&s.pull>=70){
  s.leaped=true;s.timed=false;phase(s,'jump',1.55);
  s.log='물에 닿을 때 감기를 다시 눌러 보세요.';
 }
 if(s.pull>=100&&s.phase!=='jump'){s.end='win';s.star=s.chest&&!s.slips;s.running=false}
}

// Break from the open face. Simulate powder chains on a copy for an exact preview.
export function exposed(s,p){
 return p>=0&&!!s.rocks[p].hp&&(Y(p)===H-1||near(p).some(i=>!s.rocks[i].hp));
}
export function vein(s,skill=s.skill){
 const hits={},base=new Set(),blast=new Set();
 if(exposed(s,s.at)){
  const d=dirs[s.dir],r=dirs[(s.dir+1)%4],v=s.gear===0?[d]:[-1,1].map(z=>r.map((a,i)=>a*z+(s.gear===2?d[i]:0)));
  hits[s.at]=1;base.add(s.at);
  for(const [x,y] of v){
   let p=s.at;
   for(let i=0;i<(s.gear===0?2:1)+(skill===0?1:0);i++){
    p=offset(p,x,y);
    if(p<0||!s.rocks[p].hp)break;
    hits[p]=skill===1?2:1;
    if(i<(s.gear===0?2:1))base.add(p);
   }
  }
  if(skill===2){
   const q=[...base];let left=2;
   while(q.length&&left){
    const p=q.shift();
    for(const j of [s.dir,(s.dir+1)%4,(s.dir+3)%4,(s.dir+2)%4]){
     const i=offset(p,...dirs[j]);
     if(i<0||hits[i]||!s.rocks[i].hp||!'ca'.includes(s.rocks[i].k))continue;
     hits[i]=1;q.push(i);if(!--left)break;
    }
   }
  }
 }
 const extra=Object.keys(hits).map(Number).filter(i=>!base.has(i)||hits[i]>1&&s.rocks[i].hp>1);
 const q=Object.keys(hits).map(Number);
 while(q.length){
  const i=q.shift();
  if(s.rocks[i].k!=='b'||blast.has(i))continue;
  blast.add(i);
  for(const p of near(i)){
   if(!s.rocks[p].hp)continue;
   hits[p]=(hits[p]||0)+1;
   if(!blast.has(p))q.push(p);
  }
 }
 const broken=Object.keys(hits).map(Number).filter(i=>hits[i]>=s.rocks[i].hp);
 const ore=broken.filter(i=>'ac'.includes(s.rocks[i].k)).length;
 return {base,extra,hits,broken,ore,blast};
}
export function mine(s){
 if(s.end||!exposed(s,s.at))return;
 const {hits,extra,broken,ore,blast}=vein(s);
 s.turn++;s.ore+=ore;s.fx=broken;
 if(extra.length)s.procs++;
 for(const i in hits)s.rocks[i].hp=Math.max(0,s.rocks[i].hp-hits[i]);
 if(ore>=2)s.refund++;
 s.log=(blast.size?'불꽃통 '+blast.size+'개 폭발! ':'')+(extra.length?perks[1][s.skill][0]+' · ':'')+'돌 '+broken.length+'개, 광석 '+ore+'개'+(ore>=2?' · 두 개 이상 캐서 기운 +1':'');
 const options=tiles.filter(p=>exposed(s,p));
 options.sort((a,b)=>dist(s.at,a)-dist(s.at,b));
 s.at=options[0]??-1;
 if(s.ore>=s.goal){s.end='win';s.star=s.turn<=s.limit+s.refund}
}

// Enemies commit to cells before the player moves. A push cancels the marked blow.
export const enemy={jelly:'젤리',eye:'수정 보초',king:'돌왕'};
export const mob=(s,p)=>s.foes.find(m=>m.h>0&&m.p===p);
const free=(s,p)=>p>=0&&!mob(s,p)&&p!==s.pos;
function intentions(s){
 for(const m of s.foes){
  const aligned=p=>X(p)===X(m.p)||Y(p)===Y(m.p);
  const aim=s.pos, lane=Math.abs(X(m.p)-X(aim))>=Math.abs(Y(m.p)-Y(aim));
  m.red=[];m.hit=2;
  if(m.freeze){m.act='기절';continue}
  if(m.type==='eye'){
   if(m.beat%2){m.act='충전';continue}
   m.act='광선';m.hit=1;
   m.red=tiles.filter(p=>lane?Y(p)===Y(aim):X(p)===X(aim));
  }else if(m.type==='king'&&m.beat%3!==1){
   m.act=m.beat%3?'폭발':'십자';
   m.red=tiles.filter(p=>m.act==='십자'?aligned(p):dist(p,aim)<=1);
  }else if(dist(m.p,aim)<=1){
   m.act='내리치기';m.red=tiles.filter(p=>p!==m.p&&dist(p,m.p)<=1);
  }else m.act='접근';
 }
}
export const threats=s=>new Set(s.foes.flatMap(m=>m.red));
export function action(s,p){
 if(s.end||p<0||p>=W*H)return '';
 const d=dist(s.pos,p),line=X(s.pos)===X(p)||Y(s.pos)===Y(p);
 if(mob(s,p))return d===1||d===2&&line&&s.gear===1?'hit':'';
 if(p===s.pos)return 'wait';
 if(d===1&&line)return 'walk';
 if(d===2&&!s.dash&&line&&!mob(s,(s.pos+p)/2))return 'dash';
 return '';
}
function attack(s,m,effects){
 const charged=s.power>0;
 let damage=[3,2,3][s.gear];
 if(charged){
  s.power--;s.procs++;
  const [dx,dy]=step(s.pos,m.p);
  if(s.gear!==2)damage+=2;
  if(s.gear===1)m.freeze++;
  else{
   if(s.gear===2){
    for(const other of s.foes)if(other!==m&&dist(m.p,other.p)<=1){other.h-=2;effects.push(other.p)}
   }
   for(let k=0;k<(s.gear===2?2:1);k++){
    const to=offset(m.p,dx,dy);
    if(!free(s,to)){damage+=2;m.freeze++;break}
    m.p=to;
   }
   m.red=[];m.act='밀림';
  }
  if(s.skill===1)m.freeze+=m.freeze?1:2;
  if(s.skill===2)s.shield=true;
 }
 m.h-=damage;
 return (charged?'반격! ':'')+enemy[m.type]+' 피해 '+damage+(m.h<=0?' · 처치':'');
}
function approach(s,m){
 const p=near(m.p).filter(i=>free(s,i)).sort((a,b)=>dist(a,s.pos)-dist(b,s.pos)||Math.abs(a-s.pos)-Math.abs(b-s.pos));
 if(p.length)m.p=p[0];
}
export function battle(s,p){
 const cmd=p==='block'?(s.guard?'':'block'):action(s,p);
 if(!cmd||s.end)return;
 const before=threats(s), inRed=before.has(s.pos),fx=[];
 s.turn++;s.dash=Math.max(0,s.dash-1);s.guard=Math.max(0,s.guard-1);
 let msg='',damage=0;
 if(cmd==='block'){s.guard=2;msg='막기'}
 else if(cmd==='hit'){fx.push(p);msg=attack(s,mob(s,p),fx)}
 else{
  if(cmd==='dash')s.dash=2;
  s.pos=p;msg=cmd==='wait'?'대기':cmd==='dash'?'돌진':'이동';
 }
 const dodge=inRed&&(cmd==='block'||!before.has(s.pos));
 for(const m of s.foes){
  if(m.h<=0)continue;
  if(m.freeze){m.freeze--;continue}
  if(m.red.includes(s.pos)&&cmd!=='block'){
   if(s.shield){s.shield=false;msg+=' · 방패로 흡수'}
   else damage+=m.hit;
  }
  if(m.act==='접근')approach(s,m);
  m.beat++;
 }
 if(dodge){
  s.power=s.skill===0?2:1;
  if(s.skill===0)s.procs++;
  msg+=' · 반격 '+s.power+'회 준비!';
 }
 s.fx=fx;s.foes=s.foes.filter(m=>m.h>0);s.hp=Math.max(0,s.hp-damage);
 s.log=msg+(damage?' · 받은 피해 '+damage:'');
 if(!s.hp)s.end='lose';
 else if(!s.foes.length){s.end='win';s.star=s.hp===6}
 intentions(s);
}

import {X,Y,tiles,vein,exposed,action,threats} from './model.js';
const round=Math.round,sin=Math.sin,cos=Math.cos,ink='292138',cream='fff4cf',sun='ffd36d',ice='86ffdf';
let c;
function box(x,y,w,h,k){
 c.fillStyle='#'+k;c.fillRect(round(x),round(y),round(w),round(h));
}
function line(x,y,a,b,k,w=1){
 let l=Math.max(1,Math.abs(x-a),Math.abs(y-b));
 for(let i=0;i<=l;i++)box(x+(a-x)*i/l,y+(b-y)*i/l,w,w,k)
}
function oval(x,y,w,h,k){
 for(let i=-h;i<=h;i++){
  let a=round(w*Math.sqrt(1-i*i/(h*h+.4)));
  box(x-a,y+i,a*2+1,1,k)
 }
}
function poly(x,y,p,k){
 for(let i=Math.min(...p.filter((_,i)=>i%2));i<Math.max(...p.filter((_,i)=>i%2));i++){
  const edges=[];
  for(let j=0;j<p.length;j+=2){
   let a=p[j],b=p[j+1],u=p[(j+2)%p.length],v=p[(j+3)%p.length];
   if((i<b)===(i<v))continue;
   edges.push(round(a+(u-a)*(i-b)/(v-b)));
  }
  edges.sort((a,b)=>a-b);
  for(let j=0;j<edges.length;j+=2)box(x+edges[j],y+i,edges[j+1]-edges[j],1,k)
 }
}
function stamp(x,y,s,p){
 s.split('/').forEach((r,j)=>[...r].forEach((ch,i)=>{if(p[ch])box(x+i,y+j,1,1,p[ch])}))
}
const shade={x:ink,w:cream,h:sun,b:'834331',o:'ee883e',r:'ac3f33',d:'453156',f:'ffbd80',s:'c77552',t:'516797',u:'9fe2f5',a:'379aac',j:'85c9aa',l:'b4de5c',g:'518449',m:'2e5346'};
function sparkle(x,y,sz=2,k=cream){
 box(x-sz,y,sz*2+1,1,k);box(x,y-sz,1,sz*2+1,k);box(x,y,1,1,cream)
}
function rand(n){let a=sin(n*341.125)*47243;return a-Math.floor(a)}
function bush(x,y,r,night=false){
 const p=night?['252844','353763','475587','498995','79b7ad']:['1a3d42','246050','45804b','7daf47','b8d957'];
 for(let j=0;j<3;j++){
  const a=x+(j-1)*r*.76,b=y+(j===1?-r*.5:0),w=round(r*(j===1?.86:.71));
  oval(a,b,w+1,w,p[0]);oval(a-1,b-2,w,w-1,p[1]);
  oval(a-2,b-3,w-2,w-2,p[2]);
  for(let i=0;i<5;i++){
   let u=a+w*.7*cos(i*.69+3),v=b+w*.6*sin(i*.69+3);
   oval(u,v,round(w*.36),round(w*.32),p[3]);box(u-1,v-2,3,1,p[4])
  }
 }
}
function farmer(x,y,fish=false){
 oval(x,y,9,2,'21203983');
 const pose='.....xxxxxxx...../....xhhhhhhox..../...xhhwwhhhhox.../...xoooooooorx.../...xbbbbbbbbbx.../.xxhhhhhhhhhhoox./xohhhhhhhhhhhooox/.xxbbbbbbbbbbbxx./...xbdfffffbfxx../...xbfffxfffxfx../...xbsffxfffxfx../....xbfsffffffx../.....xbooooobx.../....xhxuuuuaxox../...xhoxaaaatafx../...xfoxuaautxxx../...xsoxtttttx..../....xxxtdtdtx..../.....xxddxddx..../.....xbbxxbbx..../.....xxxx.xxxx...';
 stamp(x-8,y-21,pose,shade);
 if(!fish){line(x+7,y-8,x+14,y-16,ink,3);line(x+7,y-8,x+14,y-16,'90bada',2);line(x+7,y-9,x+14,y-16,cream);line(x+5,y-10,x+10,y-5,sun,2)}
}
function trout(x,y,face,l,t){
 c.save();c.translate(round(x),round(y));c.scale(face,1);
 const [edge,dark,mid,hi]=[['253863','347a9c','57cace','baf6d9'],['59344e','b55447','fc9259','ffe286'],['422e69','7c64c4','d58bd6','ffeabd']][l];
 const w=round(sin(t*9)*2);
 poly(0,w,[-7,-1,-18,-8,-19,-5,-17,0,-19,6,-17,8,-7,2],edge);
 poly(0,w,[-10,0,-17,-5,-15,0,-17,6],mid);
 poly(0,0,[-7,-4,-6,-10,1,-9,6,-4],edge);poly(0,0,[-6,-5,-5,-9,0,-8,3,-5],mid);
 oval(1,0,13,7,edge);oval(1,0,12,6,dark);oval(2,0,11,5,mid);
 oval(2,2,10,3,hi);box(-4,4,10,1,cream);box(-4,-5,8,1,hi);box(3,-4,3,1,cream);
 poly(0,0,[-3,1,3,1,-3,8,-5,7],edge);line(-3,2,-4,5,mid,2);
 box(6,-3,4,4,cream);box(7,-2,3,3,edge);box(7,-2,1,1,cream);
 box(11,2,4,1,edge);box(7,2,3,1,'fc9077');box(-7,-1,2,1,hi);box(-4,-3,2,1,hi);box(-2,-1,2,1,hi);
 c.restore();
}
function chest(x,y){
 oval(x,y+6,11,2,'164568');box(x-9,y-5,18,11,ink);box(x-8,y-7,16,3,ink);box(x-7,y-6,14,11,'b95130');
 box(x-7,y-5,14,3,'fa9036');box(x-7,y-5,14,1,sun);box(x-8,y-1,16,2,ink);
 for(const a of [-6,4])box(x+a,y-6,2,11,'ffc252');
 box(x-2,y-1,5,4,ink);box(x-1,y-1,3,3,sun);box(x,y,1,2,ink);
}
function lake(s,t){
 const l=s.level,sky=[
 ['75c7ed','a3e1f3','ffeabd','8ec3bc','558f98','286778','67cdd2','409aba','327eb2','295489','c4f8db'],
 ['a884be','ffa589','ffdc92','cc8990','9d6081','594579','ed9c82','bb7792','775e98','464579','ffcb89'],
 ['162554','344680','a588b1','464581','333369','1d2453','536ba2','404c8b','303876','192551','9cefe0']
 ][l];
 for(const [a,b,i] of [[0,23,0],[23,17,1],[40,20,2],[58,16,6],[74,25,7],[99,38,8],[137,43,9]])box(0,a,252,b,sky[i]);
 if(l===2)for(let i=0;i<54;i++)box(rand(i+8)*252,rand(i+43)*38,1,1,i%6?sky[2]:cream);
 oval(174,27,14,14,l===2?'95e8e5':sun);oval(174,26,12,12,cream);
 for(let i=0;i<9;i++){
  const x=(i*127+t*1.2)%324-42,y=13+(i*21)%25;
  box(x-15,y,34,2,sky[2]);box(x-6,y-3,15,3,sky[2]);box(x+20,y,6,1,sky[2])
 }
 for(let i=0;i<252;i++){
  const a=round(35+sin(i*.058)*9+cos(i*.1)*4+sin(i*.3)),b=round(47+cos(i*.032)*7+cos(i*.1)*4);
  box(i,a,1,60-a,sky[3]);box(i,b,1,60-b,sky[4]);
 }
 for(let i=0;i<51;i++){
  let x=i*5,y=round(56-12*Math.abs(x-150)/160);
  let h=round(rand(i)*14*(1+cos(x*.028)))+3;
  for(let j=0;j<3;j++)poly(x,y,[-3-j,-h+j*4+7,0,-h+j*4-2,4+j,-h+j*4+7],sky[5]);
  box(x-3,y-h+12,7,h+7,sky[5])
 }
 box(0,59,252,15,sky[6]);box(0,59,252,2,sky[5]);box(0,61,252,1,sky[10]);
 for(let i=0;i<112;i++){
  let y=64+rand(i+300)*112,x=(rand(i+100)*276+sin(t+i)*3)-12;
  box(x,y,rand(i+5)*14+2,1,i%3?'ffffff32':'0a427633');
 }
 for(let i=0;i<37;i++)box(169+sin(t+i*5)*i*.72,64+i*2.4,5+rand(i)*9,1,i%3?sky[10]+'88':sky[10]);
 for(let i=0;i<8;i++)bush(i*10-19,81+sin(i)*3,13,l===2);
 for(const x of [8,48,74]){box(x,97,7,30,ink);box(x+1,100,5,25,'8e563b');box(x+1,112,2,12,'e8864b');box(x-3,126,15,1,sky[10])}
 box(0,99,85,13,ink);box(0,105,84,5,'88432f');box(0,106,84,2,'b56a3d');
 for(let i=0;i<7;i++){box(i*12,94,11,11,'de8844');box(i*12,94,11,2,'ffcb73');box(i*12,103,11,2,'ae5437');box(i*12+3,98,5,1,'edaa55')}
 const p=1-s.left/s.span,dy=s.phase==='jump'?-sin(p*Math.PI)*48:0;
 const x=196-92*s.pull/100+sin(t*1.6)*8+(s.dir-1)*p*13,y=110+sin(t*2)*4+(s.dir===1&&s.phase==='run'?p*20:0);
 oval(x,round(y+10),19,4,'16285777');box(x-13,y+11,18,1,sky[6]);
 line(66,92,82,67,ink,3);line(82,67,103,58,ink,2);line(66,92,82,67,'fdbe66');line(82,67,103,58,cream);
 const k=s.line>75?'ff6856':'fff5dcbf';
 line(104,59,x+(s.dir===2?10:-10),y+dy,k);
 farmer(61,100,true);
 trout(x,y+dy,s.dir===2?1:-1,l,t);
 if(s.phase!=='jump'&&s.phase!=='rest'){
  const angle=[Math.PI,-Math.PI/2,0][s.dir];
  c.save();c.translate(round(x+cos(angle)*29),round(y+dy+sin(angle)*20));c.rotate(angle);
  for(let i=0;i<2;i++){
   box(-8,i?-2:-3,12,i?5:7,i?sun:ink);poly(0,0,i?[1,-7,10,0,1,8]:[0,-9,11,0,0,10],i?sun:ink);
   c.translate(-1,0);
  }
  c.restore();
 }
 if(s.pull>=32&&!s.chest){chest(81,145);sparkle(90,135,round(2+sin(t*5)))}
 for(let i=0;i<10;i++){
  const a=i*29+rand(i)*17,b=160+sin(i*5)*10;
  oval(a,b,8,3,'164449');oval(a,b-1,8,3,'498a4e');box(a-4,b-3,7,1,'9ada69');
  if(i%3===1){oval(a,b-5,4,2,'e86181');oval(a,b-6,3,1,'ffb5b5');box(a-1,b-5,3,1,sun)}
 }
 for(let i=0;i<4;i++){bush(i*17-22,179-i*2,15,l===2);bush(242+i*16,177-i*5,18,l===2)}
 for(let i=0;i<10;i++){
  const a=rand(i+3)*55+(i<5?0:211),b=129+rand(i+9)*35;
  line(a,b,a+3,176,'214849',3);box(a+1,b,1,36,'93c45d');box(a-1,b-3,3,10,'813d35');box(a-1,b-3,1,8,'ed9350')
 }
}
const pos=i=>[30+32*X(i),36+30*Y(i)];
function jewel(x,y,r=1,orange=false){
 const [a,b,d,e]=orange?['68353c','c75431','fc9a45','ffea99']:['352859','256cac','4ad4df','d6fffa'];
 const facet=(pts,k)=>poly(x,y,pts.map(i=>round(i*r)),k);
 facet([-5,-3,-1,-9,4,-7,6,-2,3,6,-4,6],a);
 facet([-4,-3,-1,-8,3,-6,4,-2,2,5,-3,5],b);
 facet([-4,-3,-1,-8,1,-4,-1,4,-3,4],d);
 facet([-3,-4,-1,-8,3,-6,1,-4],e);line(x-3*r,y-3*r,x-3*r,y+1*r,e)
}
function rock(x,y,r,i,t){
 oval(x,y+8,14,4,'151930');
 if(r.k==='b'){
  box(x-9,y-7,18,17,ink);box(x-8,y-6,16,14,'ac3540');box(x-6,y-6,4,14,'f24e35');
  box(x-1,y-6,2,14,'fe7b3a');oval(x,y-6,8,3,'eda655');oval(x,y-7,6,2,'a04430');
  for(const j of [-4,4]){box(x-9,y+j,18,3,ink);box(x-8,y+j,16,2,'edac5e');box(x-6,y+j,6,1,cream)}
  line(x,y-7,x+3,y-12,ink,2);sparkle(x+4,y-13,round(2+.8*sin(t*7)),sun);return
 }
 const k=i%3-1;
 poly(x,y,[-13,2,-9,-6,0,-10,9,-7,14,2,12,9,6,11,-8,11,-13,8],ink);
 poly(x,y,[-12,2,-8,-5,0,-8,8,-6,13,2,11,8,5,9,-8,9,-12,7],'4e4866');
 poly(x,y,[-12,3,-8,-5,0,-8,7,-6,5+k,2,-4+k,7,-11,6],'787691');
 poly(x,y,[-10,1,-8,-5,0,-9,7,-6,3,-3,-5,0],'b5adb5');
 box(x-6,y-5,5,1,'dfd6c7');line(x+6,y-4,x+9,y+1,'948aa0');
 box(x-7,y+6,4,2,'5a5878');
 if(r.k==='c'){
  jewel(x-5,y+1,.83,true);jewel(x+4,y-3,.94,true);jewel(x+5,y+5,.54,true)
 }else if(r.k==='a'){
  jewel(x-5,y-2,.85);jewel(x+3,y-4,1.12);
  if(r.hp===1){line(x+2,y-4,x,y+1,ink,2);line(x,y+1,x+3,y+7,ink,2)}
 }
 if(r.k!=='s'&&sin(i+t*3)>.94)sparkle(x+4,y-8,2)
}
function creature(x,y,m,t){
 oval(x,y+8,11,3,'2c19369c');
 if(m.type==='eye'){
  y+=round(sin(t*4)*1.8);jewel(x-7,y,.87);jewel(x+7,y,.87);
  oval(x,y,9,9,ink);oval(x,y-1,8,7,'ab5882');oval(x,y-2,7,5,'f58976');
  oval(x,y,6,4,ink);oval(x,y,5,3,cream);box(x-2,y-3,5,7,'66305c');box(x-1,y-2,2,3,ice)
 }else{
  const boss=m.type==='king',w=boss?13:10,h=round(8+sin(t*3+m.p));
  const [a,b,d]=boss?['683d86','a461c2','e592e4']:['25684d','5ab44d','c2ec63'];
  box(x-w,y+1,w*2,8,ink);oval(x,y,w,h+1,ink);box(x-w+1,y+1,w*2-2,7,a);oval(x,y,w-1,h,a);
  oval(x-1,y-1,w-2,h-1,b);oval(x-2,y-3,w-4,h-3,d);box(x-5,y-h+2,4,2,cream);
  for(const a of [-4,3]){box(x+a,y-1,2,5,ink);box(x+a,y-1,1,1,cream);box(x+a*1.6,y+4,3,1,'ed8555')}
  if(boss){
   poly(x,y-h,[-8,2,-10,-7,-4,-3,0,-9,4,-3,10,-7,8,2],ink);
   poly(x,y-h,[-7,1,-8,-5,-3,-1,0,-7,4,-1,8,-5,7,1],sun);box(x-1,y-h-3,3,3,'ff5644')
  }
 }
 box(x-10,y+10,20,4,ink);box(x-9,y+11,round(18*m.h/m.max),2,'ff8375');
 if(m.freeze)for(let j=0;j<3;j++)sparkle(x+sin(t*5+j*2)*10,y-10,1,sun)
}
function corners(x,y,k){
 for(const a of [-1,1])for(const b of [-1,1]){
  box(x+(a===-1?-15:9),y+(b===-1?-14:12),7,2,k);box(x+(a===-1?-15:14),y+(b===-1?-14:7),2,7,k);
 }
}
function grid(s,t,age,aim){
 const mine=s.mode==='mine',plan=mine?vein(s):null,red=mine?null:threats(s);
 const floor=mine?[['47344a','523b50'],['2c324b','333854'],['362d49','45365a']][s.level]:[['66704b','717f50'],['656078','746c80'],['635478','685d82']][s.level];
 box(0,0,252,180,mine?'171b33':'382944');
 for(let i=-1;i<14;i++){
  let x=i*21;
  for(let j=0;j<3;j++){
   let a=x+(j%2)*10,y=j*7;
   box(a,y,20,6,mine?'383550':'715979');box(a,y,19,1,mine?'574c65':'b88680');box(a+2,y+1,4,2,'fff4be18');
  }
  if(mine)poly(x,0,[0,0,10,8+round(9*rand(i)),16,2,22,0],'22213b');
  else bush(x,0,9,s.level===2)
 }
 for(const x of [2,43,183,240]){
  if(mine){jewel(x+2,11,.74);jewel(x+10,11,1.16);jewel(x+16,14,.65)}
  else{box(x,0,10,21,'44324f');box(x+1,0,7,20,'9b7580');box(x+1,0,2,19,'d8a786');box(x-2,14,14,4,'d8a786')}
 }
 for(const x of [6,245]){
  if(mine){
   box(x-4,18,10,161,ink);box(x-3,18,8,159,'713f40');box(x-3,18,2,159,'bc7653');
   for(let y=24;y<180;y+=53){box(x-5,y,12,8,ink);box(x-4,y+1,10,5,'726477');box(x-3,y+1,7,1,'cfb094')}
  }else for(let y=32;y<190;y+=23)bush(x,y,12,s.level===2)
 }
 for(const x of [86,166]){
  box(x-1,0,3,14,ink);box(x-5,7,11,12,ink);box(x-4,8,9,8,'fd8739');box(x-2,8,5,8,'ffdf68');box(x-1,10,3,5,cream);
  oval(x,12,13,9,'ffc93823');
 }
 for(const p of tiles){
  const [x,y]=pos(p);
  box(x-16,y-15,32,30,mine?'251d35':'44374e');
  box(x-15,y-14,31,29,floor[(X(p)+Y(p))%2]);
  box(x-15,y-14,30,1,'ffd69a5e');box(x-15,y+13,30,2,'29183957');
  if(!mine){
   box(x-14,y-13,28,1,'ead59825');box(x-14,y-12,1,23,'ead59822');box(x+14,y-12,1,25,'34233744');
   if(p%4===2){
    line(x-6,y-13,x-1,y-9,'191b393d');line(x-1,y-9,x-3,y-6,'191b393d');
    box(x-4,y-7,2,2,'ffcb782f')
   }
   if(p%3===0){
    for(let i=0;i<3;i++)line(x+7+i*2,y+10,x+5+i*3,y+7-i%2*2,'3a5143',2);
    box(x+7,y+6,2,3,'afbe63');box(x+5,y+8,2,1,'ffe387')
   }
  }
  box(x-12+rand(p)*17,y-11+rand(p+2)*21,4,2,'2419292d');
  if(mine){
   if(s.rocks[p].hp)rock(x,y,s.rocks[p],p,t);
   if(!exposed(s,p)&&!plan.hits[p])box(x-16,y-15,32,30,'13193660');
   if(exposed(s,p))corners(x,y,'e4c5a282');
   if(plan.hits[p]){
    const k=plan.extra.includes(p)?ice:plan.base.has(p)?sun:'ff8258';
    box(x-15,y-14,31,28,k+'36');corners(x,y,k);
    if(plan.hits[p]===2)box(x-3,y+9,7,2,ice)
   }
  }else{
   const a=action(s,p);
   if(red.has(p)){
    box(x-15,y-14,31,28,'dd444b88');box(x-15,y+11,31,2,'ff9a74');
    for(let j=-14;j<10;j+=8)line(x+j,y+11,x+j+3,y+8,'ff9770',2)
   }
   if(a==='walk'||a==='dash'){
    corners(x,y,a==='walk'?ice:'8bdaf1');
    oval(x,y,3,2,'19283c');box(x-1,y-1,3,3,a==='walk'?ice:'8bdaf1');
    if(a==='dash'){box(x-5,y-2,11,5,ink);box(x-4,y-1,3,3,'8bdaf1');box(x+2,y-1,3,3,'8bdaf1')}
   }
   if(a==='hit'){corners(x,y,sun);line(x+7,y-8,x+11,y-4,sun,2);line(x+7,y-4,x+11,y-8,sun,2)}
  }
  if(p===aim)corners(x,y,cream)
 }
 if(mine&&s.at>=0){
  const [x,y]=pos(s.at);
  box(x-15,y-14,31,2,cream);box(x-15,y+12,31,2,cream);box(x-15,y-14,2,28,cream);box(x+14,y-14,2,28,cream);
  c.save();c.translate(x,y);c.rotate(s.dir*Math.PI/2);
  poly(0,0,[-7,13,0,4,8,13],ink);poly(0,0,[-5,12,0,7,6,12],sun);c.restore();
 }else if(!mine){
  for(const m of s.foes)creature(...pos(m.p),m,t);
  const [x,y]=pos(s.pos);
  if(s.shield)oval(x,y,14,14,'88ffc45b');
  farmer(x,y+9);for(let i=0;i<s.power;i++)sparkle(x-10+i*16,y-10,3,sun)
 }
 if(age<.46)for(const p of s.fx){
  const [x,y]=pos(p);
  for(let i=0;i<8;i++){
   let r=age*42;box(x+r*cos(i*2),y+r*sin(i*2)-sin(age*7)*8,age<.26?3:2,2,i%2?sun:cream)
  }
 }
}
export function draw(canvas,s,t,age,aim){
 c=canvas.getContext('2d');
 if(s.mode==='fish')lake(s,t);else grid(s,t,age,aim);
}
export function icon(el,j,i){
 c=el.getContext('2d');c.clearRect(0,0,24,24);
 const [d,m,h]=[['994c27','ef9537','ffe082'],['37497d','68a8dc','d1ffff'],['723c95','cc79dc','ffe1f7']][i];
 if(!j){
  line(3,21,16,3,ink,3);line(4,21,16,3,m,2);line(5,19,16,3,h);line(15,3,19,2,h);line(19,2,21,16,'dfebd6');
  oval(11,17,4,4,ink);oval(11,17,3,3,d);oval(10,16,2,2,h);box(10,16,2,2,m);
  box(19,14,4,4,'ff694b');box(19,14,4,2,cream)
 }else if(j===1||i===2){
  line(3,19,16,6,ink,4);line(4,19,16,7,'a04f32',3);line(4,19,16,7,'ffb65d');
  if(j===1){
   poly(0,0,[3,4,10,2,17,4,22,11,21,21,15,11,9,7],ink);
   poly(0,0,[4,4,11,3,17,5,21,12,21,18,16,10,9,6],d);
   poly(0,0,[4,4,11,3,17,5,21,12,13,6],h);
   if(i===2)line(13,6,18,15,m,2)
  }else{
   poly(0,0,[6,8,13,0,24,11,17,19],ink);poly(0,0,[7,8,13,2,22,11,17,17],d);
   line(9,6,18,15,m,2);line(10,5,19,14,h);line(7,7,12,2,sun,2)
  }
  box(11,6,5,5,d);box(11,6,4,3,m);box(11,6,2,2,h)
 }else{
  line(3,19,10,12,ink,4);line(4,19,9,14,d,2);
  poly(0,0,[6,13,17-i*4,2+i*4,23-i*4,1+i*4,22-i*4,7+i*4,11,18],ink);
  poly(0,0,[7,13,17-i*4,3+i*4,22-i*4,2+i*4,21-i*4,7+i*4,11,17],m);
  line(8,13,18-i*4,3+i*4,h,2);line(5,11,13,19,d,3);line(5,11,13,19,sun,2);box(2,19,4,4,sun)
 }
}

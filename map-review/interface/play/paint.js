'use strict';
// Each row is drawn on the same one-pixel grid as the meadow.
const canvas=document.querySelector('#farm'), ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;
const art=Object.fromEntries(stamps.map(([key,w,h,old,fresh])=>[key,fresh]));
const back=new Image();
back.src=art['+yard'];
const palette={
 x:'392338', b:'78382d', r:'b55330', o:'f0782d', h:'ffbe55', y:'ffe88b', w:'fff6da',
 p:'fbe2ac', t:'d69151', s:'934e35', f:'ffc38e', a:'e98660', c:'fc8869',
 g:'73ac3b', l:'c3e650', m:'358744', d:'1e533e', u:'aee4ed', j:'56bcca', n:'346184', k:'25445c',
 e:'e44433', q:'972637', v:'45518a', i:'889edd'
};
const colors=[
 ['栗','612b29','9f4430','d67236','ffb553'],
 ['墨','18233d','2e385c','4e5d80','7c95ad'],
 ['金','a55434','df8536','ffc357','fff0a0'],
 ['苺','872942','bd4560','f07b80','ffb393'],
 ['草','115149','298567','4bbf87','b7ee99'],
 ['蓝','2f467d','4169ab','679de3','b3e3f8']
];
const icons={
 bee:['...xxx.xxx....','..xwuxxuwx....','..xuwxxuwx....','...xxxxxx.....','..xyxxyxxyxx..','.xhyxxyxxyhyx.','xxhyxxyxxyxox.','.xoyxxhxxhhox.','..xoxxhxxoox..','...xxxxxxxx...'],
 brooch:['.....xxx.....','....xcwcx....','...xcheecx...','.xxxeaaexxxx.','xcweeyhhecccx','xcaeyyyhheecx','.xxxehohexxx.','...xeeeeex...','..xccexeecx..','..xaxx.xxex..','...x....xx...'],
 pair:['..xxxx..xxxx..','..xhhx..xhhx..','..xotx..xotx..','..xrrx..xrrx..','..xrox..xrox..','..xrox..xrox..','.xhhox.xhhox..','xhoroxxhorox..','xrrrsxxrrrsx..','xxxxxxxxxxxx..'],
 root:['...dd....ddd...','..dlgd..dlmgd..','.dlgggddlgmd...','..dmmgdgmd.....','...dddgd.ddddd.','..xxddmdgggmd..','.xtthhdxddddd..','xtyywwyyyhx....','xhywwyyyyhtx...','xhywwppppptx...','.xtpppppptr....','..xtpppptr.....','...xtpptr......','....xttr.......','....xtr........','....xx.........'],
 berry:['......dd.......','....ddlgd.ddd..','..ddgllgddggd..','.xccddgddmmd...','xeceeeddggdx...','xewheeeeeecx...','xhececeehheex..','xceeeheeeehex..','xqeheeeheeex...','.xeeeeeeeeqx...','.xqeheehheqx...','..xqeeeeeqx....','...xqqqqxx.....','....xxxx.......'],
 rock:['.....xxxxx....','...xxuuujjx...','..xuwuujjjjx..','.xuwujjnnnnx..','.xuujjjinnnnx.','xujjininiinnx.','xjjinnnnnnnkx.','xnnnnknnkkkx..','.xkkkkkkxxx...','..xxxxxx......'],
 fish:['........xx....','.......xjnx...','....xxxjujjxx.','...xjjjuwuujjx','x.xjnuuwujxjux','xjxnnnjjjjjuux','xnjjnjuuwwwwx.','xkxjnjnppppx..','x..xxnnjxxx...','.....xkx......'],
 wood:['.........xxx...','.......xxhhox..','.....xxhhoorx..','...xxhhoorrsbx.','..xhhhoorrsbbx.','.xxxxxrrsstbx..','xtyyhtxsbbxx...','xybbyhxbxx.....','xyhbhhxx.......','xtyyhtx........','.xxxxx.........']
};
const paint=(x,y,w,h,c,g=ctx)=>{g.fillStyle='#'+c;g.fillRect(Math.round(x),Math.round(y),w,h)};
function patch(x,y,w,h,c){
 for(let i=-h;i<=h;i++){
  const a=Math.round(Math.sqrt(1-(i/(h+.35))**2)*w);
  paint(x-a,y+i,a*2+1,1,c)
 }
}
function pattern(x,y,rows,p=palette,g=ctx){
 rows.forEach((line,i)=>{for(let j=0;j<line.length;j++)if(p[line[j]])paint(x+j,y+i,1,1,p[line[j]],g)})
}
for(const [k,rows] of Object.entries(icons)){
 const pic=document.createElement('canvas');
 pic.width=pic.height=16;
 pattern((16-Math.max(...rows.map(v=>v.length)))>>1,(16-rows.length)>>1,rows,palette,pic.getContext('2d'));
 art[k]=pic.toDataURL();
}
const head=[
'.......xxxxxxxx.......',
'.....xxHHHHHHHHxx.....',
'....xHHJJJJJJJIHHx....',
'...xHHJJJJJHHHHIHHx...',
'..xHJJJHHHHHHHHHHIHx..',
'..xJJHHHHHIHHHHHHHHx..',
'.xHHHHHIHHHIIHHHIHIHx.',
'.xHHHHIHHHaIHIHHIIHHx.',
'.xHHHIHHIafaaIHHHIHIx.',
'.xHHIHIafffffaaIHIIHx.',
'.xIHIaffffffffffaIIHx.',
'.xIIaffbbffffffbbfIIx.',
'.xIfaffxxffffffxxfaxx.',
'.xffaffxwffffffxwfafx.',
'.xaafffxxffffffxxfaax.',
'..xIafccffffffffccIx..',
'..xIIafffffaafffaIIx..',
'.xHHIIxaffffffaxIIHHx.',
'.xIHIIxxxaaaaxxxIIHIx.',
'..xIIx..........xIIx..',
'...xx............xx...'];
const body=[
'.....xxxx..xxxx.....',
'....xYYSxaaxSYYx....',
'...xYYSvSxxSvSYYx...',
'..xYSSviSYYSiSvSYx..',
'..xYSYvYvSSvYvSYSx..',
'.xYSYSvviivvvvSYSYx.',
'.xYYYxviiiiivvxYYYx.',
'.xSSSxviivvivvxSSSx.',
'.xpppxvvvvvvvvxpppx.',
'.xffffxbbhhhbbxffffx.',
'.xffaxvbbhyhbbvxafxx.',
'..xxxvivvvvvvvvxxx..',
'....xvivvvxvvvvx....',
'....xvvvxx.xvvvx....',
'....xvvvx..xvvvx....',
'....xxxxx..xxxxx....',
'....xLLKx..xLLKx....',
'...xLLKKx..xLLKKx...',
'..xLJLLKx..xLJLLKx..',
'..xKKKKKx..xKKKKKx..',
'...xxxxx....xxxxx...'];
function farmer(x,y,look,t,bend=0,scale=1){
 patch(x+1,y,13*scale,2*scale,'69913f');
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 const hair=colors[look[0]], shirt=colors[look[1]], boot=colors[look[2]];
 const p={...palette,H:hair[2],I:hair[1],J:hair[3],S:shirt[2],Y:shirt[3],L:boot[2],K:boot[1]};
 pattern(-10,-21,body,{...p,J:boot[3]});
 if(t%5100>4950){
  const blink=head.slice();
  for(const i of [12,13,14])blink[i]=head[i].replaceAll(/x[w|x]/g,i===13?'xx':'ff');
  pattern(-11,-38+bend,blink,p);
 }else pattern(-11,-38+bend,head,p);
 if(look[3]==='berry')pattern(-13,-46+bend,[
'.............dd...........',
'........ddd.dlgd.dddd.....',
'.......dlgmdlgmdgllgd.....',
'........dglglmmlgmd.......',
'.......xxddlmdddmxxx......',
'.....xxcceedddeeeqqxx.....',
'....xchhhhceeeeeheeeqx....',
'...xchwwccehyceeheeeeqx...',
'..xchwcfceeyeeeeeeheeqx...',
'..xcwcceeeeeeehyeeyeeeqx..',
'.xcceeeheeheeeeyeeeeeeqx..',
'.xceeeeyeeeyeeeeeeqqqqqx..',
'.xeeeeeqqqqqqqqqqqqxxxxx..',
'.xqqqxxxxxxxxxxxxxxxsxxx..',
'..xxxssssssssssssssxx.....',
'.....xxxxxxxxxxxxxx.......'
 ]);
 else if(look[3])pattern(-15,-44+bend,[
'..........xxxxxxxxxx..........',
'........xxhyhyhyhyhhxx........',
'.......xhyhyyhhyyhyyhhx.......',
'......xhyhhhyhyhhyhhoohx......',
'......xhhhhyhyhyhyhhoohx......',
'......xeeeeeeeeeeeeeeqqx......',
'.....xxqqqqqqqqqqqqqqqqxx.....',
'..xxxhhhhyhhhhhhhyhhhhohhxxx..',
'.xhyhhyhyhyyyyyyyyhyhyhyhhoox.',
'xhhhhhhohhhhhhhhhhhhhhoohhhoox',
'.xxoooootttttttttttooooooooxx.',
'...xxxxxxssssssssssssxxxxxx...',
'.........xxxxxxxxxxxx.........']);
 if(look[4])pattern(5,-34+bend,icons.brooch);
 ctx.restore()
}
const stage=document.createElement('canvas');
stage.width=200;stage.height=116;
function ground(){
 ctx.drawImage(back,0,0);
 let seed=121;
 const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
 paint(0,75,200,41,'9ccc4d');
 for(let i=0;i<302;i++)paint(rand(200),75+rand(41),rand(11)+1,1,['acd955','8dc149','b2d951'][rand(3)]);
 for(let i=0;i<55;i++){
  const x=rand(200),y=78+rand(38);
  paint(x-2,y,5,1,'80b337');paint(x,y-1,1,2,'79af3d');paint(x+1,y-2,1,2,'d9ea58');
 }
 for(let y=67;y<116;y++){
  const w=Math.min((y-67)*7,36+Math.round(5*Math.sin(y/6)));
  paint(100-w,y,2*w,1,'d99e56');paint(102-w,y,2*w-4,1,'f2c371');
 }
 for(let i=0;i<132;i++)paint(70+rand(60),73+rand(43),1+rand(4),1,['f9da8d','e5af60','cf9552'][rand(3)]);
 for(const x of [0,164])ctx.drawImage(back,x,78,36,16,x,100,36,16);
 stage.getContext('2d').drawImage(canvas,0,0);
}
function rowOfRoots(left,t){
 for(let i=0;i<6;i++){
  const x=25+i*30;
  patch(x,99,16,6,'79903c');patch(x,97,16,7,'984932');patch(x,95,16,6,'bf703a');
  patch(x-2,93,12,4,'e89a4a');patch(x,95,9,3,'7a412a');
  if(i>=6-left)pattern(x-7,84-(i===6-left?t:0),icons.root)
 }
}
function pool(progress,t){
 for(const [x,y,w,h,c] of [[144,87,51,23,'578640'],[145,86,48,21,'915d3b'],[146,87,47,19,'d69a4e'],[146,87,46,17,'a3e2cb'],[146,88,44,15,'4cbacc'],[147,90,39,11,'3386b9']])patch(x,y,w,h,c);
 for(let i=0;i<25;i++)paint(115+(19*i+Math.round(t/260))%56,77+7*i%22,1+i%7,1,i%3?'61c1d4':'bcebe4');
 for(const [x,y] of [[110,97],[183,77],[170,102]]){patch(x,y,6,2,'376648');patch(x,y-1,5,2,'73b938');paint(x-3,y-2,5,1,'e9f06b')}
 const x=Math.round(166-42*progress),y=80-Math.round(28*Math.sin(Math.min(1,progress*1.5)*Math.PI));
 patch(x,90,7,2,'296f9b');
 ctx.save();ctx.translate(x,y);ctx.scale(-1,1);pattern(-7,-5,icons.fish);ctx.restore();
 for(let i=0;i<43;i++){
  paint(67+i,75-i,2,2,'6b3426');paint(67+i,75-i,1,1,'efaf5e')
 }
 const span=Math.abs(x-110);
 for(let i=0;i<=span;i++)paint(110+i,33+Math.round((y-33)*i/span-5*Math.sin(Math.PI*i/span)),1,1,'fffaea');
}
function bed({path,crops,hit},t){
 const X=a=>24+22*a,Y=b=>64+b*15;
 for(const [x,y] of crops){
  const i=X(x),j=Y(y),lit=hit.has(x+','+y);
  patch(i,j+2,10,6,lit?'ffee87':'7b993e');
  patch(i,j+1,9,5,'88432b');patch(i,j,9,5,lit?'ea9944':'c38146');
  patch(i,j-1,6,2,'723c28');
  pattern(i-6,j-9,['dd.....dddd.','dggd..dlllgd','dlggddllggmd','.dmggdggmmd.','..ddmgmddd..','....dgd.....','....dgd.....','....dmd.....'])
 }
 pattern(12,63,['.........xxxxx.........','.....xxxxhyyhoxxxx.....','...xxhhhhyhhohhoooxx...','..xhhhhhhhooooooooosx..','.xxxxxxxxxxxxxxxxxxxxx.','..xyyyhhhhhhhhhhhhhox..','..xoooooooooooooooosx..','..xbbbbbbbbbbbbbbbbbx..','..xyhhhhhhhhhhhooooox..','..xoooooooooooooooosx..','..xbbbbbbbbbbbbbbbbbx..','..xyhhhhhhhxxxxooooox..','..xooooooooxxxxoooosx..','.xxxxxxxxxxxxxxxxxxxxx.','..xbsx...........xsbx..','..xxxx...........xxxx..']);
 for(const [a,b] of path.slice(1)){
  const x=X(a),y=Y(b);
  patch(x,y+1,7,2,'5c8b39');paint(x-1,y-11,2,12,'225238');
  patch(x-3,y-4,3,2,'397539');patch(x+3,y-6,3,2,'5f9f39');
  for(const [u,v] of [[-4,0],[0,-4],[4,0],[0,4]]){
   patch(x+u,y+v-14,4,4,a===4&&b===1?'953741':'583875');
   patch(x+u,y+v-15,3,3,a===4&&b===1?'ff8365':'ebaff8');
  }
  patch(x,y-14,3,3,'ee8a29');patch(x-1,y-15,2,2,'ffe785')
 }
 const pts=path.map(([x,y])=>[X(x),Y(y)-19]),legs=pts.length-1;
 let phase=Math.abs((t/1700)%(legs*2)-legs);
 for(let i=0;i<legs;i++){
  const [x,y]=pts[i],[a,b]=pts[i+1];
  for(let k=0;k<1;k+=.125)paint(x+(a-x)*k,y+(b-y)*k,2,2,'fff4b2');
  if(phase>=i&&(phase<i+1||phase===legs&&i+1===legs)){
   const u=phase-i;
   pattern(Math.round(x+(a-x)*u)-5,Math.round(y+(b-y)*u+2*Math.sin(t/113))-5,['..kk..kk..','.kuwkkwuk.','.kuukkuuk.','..xxxxxx..','.xyxhxyyx.','xxhxhxhhxx','.xoxoxhox.','..xxxxxx..'])
  }
 }
}
function scene(key,s,t,turn){
 ctx.drawImage(stage,0,0);
 if(key==='bee'){bed(s.plot,t);return}
 if(key==='fish'){
  farmer(59,87,s.look,t);pool(turn?.pos||0,t);return
 }
 if(key==='style'||key==='gear'){
  patch(100,103,43,7,'a07440');
  farmer(100,102,s.look,t,0,2);
  return
 }
 const moving=key==='pull'&&turn;
 farmer(moving?25+30*Math.min(5,6-s.left):100,82,s.look,t,moving&&turn.pos<.52?2:0);
 if(key==='mat'){
  for(let i=0;i<21;i++){
   paint(48,87+i,104,1,['8e4936','c57641','f5b858','e1974c','f9ce73'][i%5]);
   for(let j=0;j<4;j++)paint(52+[0,4,91,95][j],87+i,2,1,'82422e')
  }
  s.heap.forEach(([kind,grade],i)=>{
   const x=100-8*s.heap.length+i*16;
   pattern(x,88,icons[kind]);
   if(grade)pattern(x+7,85,['..x..','.xyx.','xyhyx','.xyx.','..x..'])
  })
 }else{
  rowOfRoots(s.left,moving&&turn.hit?5:0);
  if(key==='bag'){
   pattern(44,62,['..xxxxxxxxxxxxxxxxxxxx..','.xhhhhhhhhhhhhhhhhhhhox.','xhyhhhhhhhhhhhhhhhhhhoox','xohhhhhhhhhhhhhhhhhhooox','xbssssssssssssssssssssbx','xhhhhhhhhhhhhhhhhhhhooox','xhooobooooobbooooobooosx','xhooobooooobbooooobooosx','xxxxxxxxxxxxxxxxxxxxxxxx','xhhhhshhhxyyyyxhhhshoosx','xssssbsssxhbbhxsssbsssbx','xhoooboooxhhhoxooobooosx','xhoooboooxxxxboooobooosx','xhhhhshhhhhhhhhhhhshhhox','xsrrrbsrrrrrrrrrrrbrrrbx','xxxxxxxxxxxxxxxxxxxxxxxx'])
  }
 }
}

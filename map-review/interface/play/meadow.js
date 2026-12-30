'use strict';
const Meadow=(()=>{
 const surface=document.querySelector('#plot'),g=surface.getContext('2d');
 const buffer=document.createElement('canvas');
 buffer.width=216;buffer.height=180;
 const rgb=(x,y,w,h,c)=>paint(x,y,w,h,c,g);
 const sprite=(x,y,data,p=palette)=>pattern(x,y,data,p,g);
 const dot=(x,y,w,h,c)=>{
  for(let i=-h;i<=h;i++){
   const r=Math.round(Math.sqrt(1-(i/(h+.35))**2)*w);
   rgb(x-r,y+i,2*r+1,1,c)
  }
 };
 function glyph(name,size,rows){
  const item=document.createElement('canvas');
  item.width=item.height=size;
  const w=Math.max(...rows.map(r=>r.length));
  if(size<w||rows.length>size)throw Error(name);
  pattern((size-w)>>1,(size-rows.length)>>1,rows,palette,item.getContext('2d'));
  art[name]=item.toDataURL()
 }
 glyph('leather',24,[
 '.........xxxxxxxxxx.',
 '........xyhhhhhhhhox',
 '........xotttttoorsx',
 '........xsssssssssbx',
 '.........xooorrrrbx.',
 '.........xyyhoorrbx.',
 '.........xboobbbbsx.',
 '........xhoooyyrrbx.',
 '........xorrxyyrrbx.',
 '.......xhoorbbbbbbx.',
 '......xhhhoorrrrsbx.',
 '...xxxhooorrrssbsbx.',
 '.xxhhhooorrrssbbsbx.',
 'xhyhhhhoorrrssbbbbx.',
 'xoooooorrrrssbbbbbx.',
 'xrrrsssssbbbbsssssx.',
 'xpppppppppttxpppttx.',
 'xxxxxxxxxxxx.xxxxxx.'
 ]);
 glyph('runner',24,[
 '.............xxx.....',
 '..........xxxwwx..xx.',
 '.........xweewwxxxwxx',
 '........xwceeqwwwwwqx',
 '.......xhhweeeqqeeeqx',
 '......xeeqwweeeeechqx',
 '.....xwwweeeewwwweeqx',
 '...xxeeewwewwuuweeeqx',
 '..xwwceeeewwuuweeeqqx',
 '.xwwwceeeeeeqqqqqqqbx',
 'xwwwwwwwwpppppppwwwwx',
 'xuppppppppppppppptttx',
 '.xxxxxxxxxxxxxxxxxxx.'
 ]);
 glyph('tundra',24,[
 '.........xxx..xxx....',
 '........xwwwxxwwwxxx.',
 '........xupuwwwwwwwux',
 '........xwuuwwuupwuux',
 '.........xxuxxxuxxxx.',
 '.........xujjnnnkvx..',
 '.........xjwujnnkvx..',
 '.........xwjwjnvkvx..',
 '.........xjwujnvkkx..',
 '........xnnjnvvvkkx..',
 '........xwwpppppppx..',
 '.......xujjjnnnnnkx..',
 '.....xxujnnnnvvvkkx..',
 '...xxwwujnnvvvkkkvx..',
 '..xuwujjjnvvvkkvvvx..',
 '.xujjjnvvvvvvvkkvvx..',
 '.xjjnnnkvvkkkkkkkkx..',
 '.xuuuuuuuuujjjuujjx..',
 '..xxxxxxxxxx.xxxxx...'
 ]);
 glyph('rush',16,['.......ddd....','......dglmd...','...dddggmd....','..dglgmd.dddd.','...dmggddglld.','....ddddggmd..','...xhyxxddd...','..xywwyhx.....','.xhywwyhx.....','.xyyyypx......','xhhpptx.......','xttttx........','xxxxx.........']);
 glyph('burst',16,['......xx......','.....xyyx.....','.....xhyx.....','....xhwwyx....','.xxxhywwyhxxx.','xohyywwwwyyhox','.xxxhywwyhxxx.','....xhwwyx....','.....xhyx.....','.....xyyx.....','......xx......']);
 glyph('ripple',16,['......k......','.....kuk.....','.....kwuk....','....kwwuk....','...kwwuujk...','...kwuujjk...','..kwuujjjnk..','..kuuujjnnk..','..kjjjjnnnk..','...knnnnnk...','.kkkkujjkkkk.','kjuuukkkjuuuk','.kkkkkkkkkkk.']);
 const X=i=>36+24*(i%7),Y=i=>42+22*Math.floor(i/7);
 let seed=14;
 const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
 function shrub(x,y,r){
  dot(x+2,y+3,r+1,r-2,'55883c');
  dot(x,y,r,r-1,'214d40');dot(x,y-1,r-1,r-2,'387837');
  dot(x-1,y-3,r-2,r-4,'59a641');dot(x-2,y-4,r-4,r-5,'84c443');
  for(let k=0;k<r;k++)rgb(x-r+3+random(r),y-r+2+random(r-3),random(4)+1,1,random(3)?'acd951':'76b443')
 }
 function flowers(x,y,c){
  rgb(x-1,y-4,2,5,'377d42');rgb(x-3,y-1,6,1,'39713a');
  rgb(x-3,y-2,2,1,'b0e14b');rgb(x+1,y-3,2,1,'b0e14b');
  rgb(x-2,y-6,5,3,c);rgb(x-1,y-7,3,5,c);rgb(x-1,y-5,2,2,'f5a43a');rgb(x-1,y-6,2,1,'ffffbb')
 }
 function landscape(){
  rgb(0,0,216,180,'9bc64b');
  for(let i=0;i<1350;i++)rgb(random(216),random(180),2+random(8),1,['b1dc53','a9d450','90ba43'][random(3)]);
  for(let i=0;i<310;i++){
   let x=random(216),y=random(180);
   rgb(x,y,4,1,'70a63c');rgb(x+1,y-1,1,2,'81b93b');rgb(x+3,y-2,1,2,'e2eb60');
  }
  for(let x=0;x<=220;x+=10)shrub(x,random(5),9+random(4));
  for(let y=15;y<170;y+=14)for(let x of [-2,216])shrub(x+random(8)-4,y,9+random(5));
  for(let y of [11,18]){
   rgb(2,y,212,6,'5f3228');rgb(2,y+1,212,2,'f5be66');rgb(2,y+3,212,2,'c7743b');
  }
  for(let x=8;x<216;x+=25){
   dot(x+1,26,6,1,'649339');rgb(x-3,7,7,20,'703226');
   rgb(x-4,9,9,17,'703226');rgb(x-3,9,7,16,'bf6531');
   rgb(x-3,9,5,16,'e49a45');rgb(x-3,9,7,2,'ffd878');rgb(x-2,8,5,2,'ffeda5');
   rgb(x-1,13,2,2,'843e29');rgb(x-1,20,2,2,'843e29')
  }
  for(let i=0;i<42;i++){
   let x=9+random(10),y=37+random(141);
   if(i%2)x=215-x;
   if(i%3===0){x=8+random(202);y=174+random(8)}
   flowers(x,y,['fff5ce','ff904b','f7d753'][i%3])
  }
  for(let x of [0,10,202,217])shrub(x,18+random(3),11);
  for(let x of [2,18,199,212])shrub(x,178,13);
  rgb(23,33,171,132,'668335');rgb(24,31,168,132,'733e2b');
  // Woven basket at the end of each crop's arc.
  dot(108,22,14,3,'608436');
  sprite(96,2,['.......xxxxxxxxxx.......','......xyyhhhhhhhox......','.....xyxxxxxxxxxxox.....','.....xox........xox.....','.....xox........xox.....','.....xox........xox.....','..xxxxxxxxxxxxxxxxxxxx..','.xyyyyyyyyyyyyyhhhhhoox.','.xrrrrrrrrrrrrrrrrrrrsx.','..xhooohooohhooohooosx..','..xyhhhyhhhyyhhhyhhhtx..','..xsrrrsrrrssrrrsrrrsx..','...xhhhhyhhoyhhoyhhox...','...xooooroooroooroosx...','...xrrrsrrrsrrrsrrrsx...','....xyhhhhhhhhhhhoox....','....xoorsoorssoorrsx....','.....xxxxxxxxxxxxxx.....']);
  buffer.getContext('2d').drawImage(surface,0,0);
 }
 landscape();
 const dry=['974f32','bf703a','d7843e','ec9e4d','ffb95e'];
 const moist=['332e42','5c4850','774f48','886252','b78155'];
 function soil(i,wet,empty){
  const x=X(i),y=Y(i),p=wet?moist:dry;
  rgb(x-12,y-11,24,22,p[0]);rgb(x-11,y-10,22,19,p[1]);
  rgb(x-10,y-10,20,17,p[2]);rgb(x-9,y-10,18,2,p[3]);
  rgb(x-11,y-8,4,4,p[3]);rgb(x+6,y+4,4,2,p[1]);
  for(let j=0;j<6;j++)rgb(x-9+(11*i+j*3)%16,y-8+(7*i+j*7)%16,j%3+1,1,p[(j+1)%5]);
  if(empty)dot(x,y+2,4,2,p[1]);
  else dot(x,y+5,8,3,p[0]);
  if(wet){rgb(x-10,y+6,6,2,'498dcb');rgb(x-9,y+6,4,1,'98f6ff');rgb(x-7,y+8,5,1,'4782b9')}
 }
 function border(i,c,corner){
  const x=X(i)-12,y=Y(i)-11;
  for(const [u,v] of [[1,1],[-1,1],[1,-1],[-1,-1]]){
   const w=corner?7:12,h=corner?7:11;
   const a=x+(u===1?0:24),b=y+(v===1?0:22);
   rgb(a+(u===1?0:-w),b+(v===1?0:-2),w,2,c);
   rgb(a+(u===1?0:-2),b+(v===1?0:-h),2,h,c)
  }
 }
 function crop(i,what,x=X(i),y=Y(i)){
  sprite(x-7,y-8,icons[Furrows.type(what)])
 }
 function draw({b,dir,at,plan,flight,soilMap},now){
  g.drawImage(buffer,0,0);
  for(let i=0;i<42;i++){
   soil(i,Furrows.wet(soilMap[i]),b[i]==='.');
   if(b[i]!=='.')crop(i,b[i])
  }
  if(flight){
   flight.items.forEach(([i,v,isExtra],n)=>{
    const time=now-flight.start-47*n;
    const x=X(i),y=Y(i);
    if(time<0){crop(i,v);return}
    const p=Math.min(1,time/430);
    if(p<.58){
     const d=Math.round(p*24)+3;
     for(const [u,z] of [[1,1],[1,-1],[-1,1],[-1,-1]])rgb(x+u*d,y+z*d-2,2,2,isExtra?'8effef':'ffe78c');
    }
    if(p<1)crop(i,v,Math.round(x+(108-x)*p),Math.round(y+(15-y)*p-4*p*(1-p)*Math.min(26,y/3)));
    else if(time<630){
     rgb(103+(n*3)%11,10-Math.floor((time-430)/30),2,2,'fff6c4')
    }
   });
   return
  }
  if(!plan.base.length)return;
  for(const i of plan.base)border(i,'ffdc61',false);
  for(const i of plan.extra)border(i,'64f9e1',true);
  border(at,'fffbea',false);
  g.save();g.translate(X(at),Y(at));g.rotate(Math.PI/2*dir);
  sprite(-5,-14,['....xxx....','...xywyx...','..xywwwyx..','.xywwwwwyx.','xyyyyyyyyyx','xxxxxxxxxxx']);
  g.restore();
 }
 return {draw};
})();

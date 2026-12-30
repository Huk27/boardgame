'use strict';
// Six rows of seven. Lowercase is dry, capitals are watered, dots are empty.
const Furrows = (() => {
 const cols=7, rows=6;
 const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
 const plots=[
  ['연습 밭',0,31,0,[
   '.b.r.b.',
   'brbRbrb',
   '.rRRRr.',
   'b.RRR.b',
   'rrrRrrr',
   '.b.B.b.'
  ]],
  ['긴 두둑',3,0,2,[
   'r.....b',
   'r.....b',
   'r.....b',
   'r.....b',
   'r.....b',
   'rrrrrrr'
  ]],
  ['갈림길',2,24,0,[
   '.......',
   '..b.r..',
   '.brrrb.',
   '..rbr..',
   '.......',
   'bbbbbbb'
  ]],
  ['개울가',3,3,1,[
   '...BRR.',
   '.RBR.R.',
   '.B...R.',
   '.RR..B.',
   'rR..BRr',
   '.b.....'
  ]],
  ['딸기밭',6,36,0,[
   '.b.b.b.',
   'bbb.bbb',
   '.b.b.b.',
   '..RBR..',
   'rrrBrrr',
   '.RBBBR.'
  ]]
 ];
 const id=(x,y)=>x<0||y<0||x>=cols||y>=rows?-1:y*cols+x;
 const go=(at,[dx,dy])=>id(at%cols+dx,Math.floor(at/cols)+dy);
 const wet=c=>c==='R'||c==='B';
 const type=c=>c.toLowerCase()==='r'?'root':'berry';
 const board=k=>[...plots[k][4].join('')];
 const count=b=>b.filter(v=>v!=='.').length;
 function plan(b,at,dir,gear,focus){
  const base=[], extra=[], tips=[], live=k=>k>=0&&k<b.length&&b[k]!=='.';
  const result={base,extra};
  if(!live(at)||gear<0||gear>2)return result;
  base.push(at);
  const front=dirs[dir], right=dirs[(dir+1)%4], left=dirs[(dir+3)%4];
  const across=[front,right,left,dirs[(dir+2)%4]];
  const arms=[[left,right],[front],[left,right].map(d=>d.map((v,i)=>v+front[i]))][gear];
  const length=gear===1?2:1;
  for(const d of arms){
   let p=at, same=true;
   for(let i=0;i<length;i++){
    p=go(p,d);
    if(!live(p))break;
    base.push(p);
    same=same&&type(b[p])===type(b[at]);
    if(i===length-1)tips.push([p,d,same]);
   }
  }
  const free=k=>live(k)&&!base.includes(k)&&!extra.includes(k);
  if(focus===0){
   for(let [p,d,same] of tips){
    if(!same)continue;
    for(let i=0;i<2;i++){
     p=go(p,d);
     if(!live(p)||type(b[p])!==type(b[at]))break;
     extra.push(p);
    }
   }
  }else if(focus===1){
   for(const [p] of tips)for(const d of across){
    const q=go(p,d);
    if(free(q))extra.push(q);
   }
  }else if(focus===2){
   let edge=base.filter(k=>wet(b[k]));
   for(let i=0;i<3;i++){
    const layer=[];
    for(const p of edge)for(const d of across){
     const q=go(p,d);
     if(!free(q)||!wet(b[q]))continue;
     extra.push(q);
     if(extra.length===5)return result;
     layer.push(q);
    }
    edge=layer;
   }
  }
  return result;
 }
 return {cols,rows,plots,dirs,wet,type,board,count,plan,id,go};
})();

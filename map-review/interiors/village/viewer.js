'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const names = {before:'현재',day:'낮 시안',dusk:'저녁 시안'};
const rooms = groups.flatMap(([group, items]) =>
  items.map(([id,label,title,desc,x,y,span]) => {
    const [w,h] = sizes[id];
    return {id,label,title,desc,x,y,span,group,w,h};
  })
);
const picture = $('.picture'), slider = $('input[type=range]');
const listDialog = $('#roomList'), zoom = $('#zoom'), view = $('#viewport');
let room, index, mode='day', last='day', split=false, scale=1, enlarged;

function element(tag, cls, label) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (label) el.textContent = label;
  return el;
}

function setImage(img, r, time, factor) {
  const src = r.id+'-'+time+'.png';
  img.width = Math.round(r.w*factor);
  img.height = Math.round(r.h*factor);
  if (img.getAttribute('src') !== src) img.src = src;
}

function crop(box,r,time,width,height,factor,lazy=false) {
  const cut = element('span','cut'), img = new Image();
  cut.style.width = width+'px';
  cut.style.height = height+'px';
  if (lazy) img.loading = 'lazy';
  img.alt = '';
  setImage(img,r,time,factor);
  const offset = (center,size,full) => -Math.min(full-size,Math.max(0,Math.round(center*factor-size/2)))+'px';
  img.style.left = offset(r.x,width,img.width);
  img.style.top = offset(r.y,height,img.height);
  cut.append(img);
  box.replaceChildren(cut);
}

function makeList(parent,key) {
  const list = element('nav','list');
  for (const [group,items] of groups) {
    const groupBox = element('details');
    groupBox.setAttribute('name',key);
    const summary = element('summary','',group);
    summary.append(element('small','',String(items.length)));
    groupBox.append(summary);
    for (const r of rooms.filter(item=>item.group===group)) {
      const a = element('a','row');
      a.href = '#'+r.id;
      crop(a,r,'day',48,34,64/r.span,true);
      a.append(r.label);
      a.addEventListener('click',()=>{
        if (listDialog.open) listDialog.close();
      });
      groupBox.append(a);
    }
    list.append(groupBox);
  }
  parent.append(list);
}
makeList($('aside'),'desktop');
makeList(listDialog,'mobile');

function fit() {
  const frame = $('.frame');
  const width = frame.clientWidth-2*parseFloat(getComputedStyle(frame).paddingLeft);
  const factor = Math.min(3,width/room.w,Math.max(515,innerHeight*.66)/room.h);
  picture.style.width = Math.round(room.w*factor)+'px';
  picture.style.aspectRatio = room.w+'/'+room.h;
  const samples = all('.sample');
  const available = samples[0].clientWidth - 2*parseFloat(getComputedStyle(samples[0]).paddingLeft);
  const mag = Math.min(4,available/room.span);
  const height = Math.round(room.span*.59*mag);
  samples.forEach((box,i)=>crop(box,room,i ? last : 'before',Math.round(room.span*mag),height,mag));
}

function update() {
  setImage($('.base'),room,'before',1);
  setImage($('.draft'),room,last,1);
  $('.base').alt = room.title+' 현재 모습';
  $('.draft').alt = room.title+' '+names[last];
  $('.base').hidden = !split && mode!=='before';
  $('.draft').hidden = mode==='before';
  $('.handle').hidden = slider.hidden = $('#hint').hidden = !split;
  picture.classList.toggle('split',split);
  $('#hint').textContent = '왼쪽은 현재 모습, 오른쪽은 '+names[last]+'입니다. 경계선을 좌우로 움직여 보세요.';
  all('[data-time]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.time===mode));
  $('#compare').setAttribute('aria-pressed',split);
  $('[data-detail="new"] span').textContent=names[last];
  fit();
}

function select() {
  if (zoom.open) zoom.close();
  const id = location.hash.slice(1);
  index = Math.max(0,rooms.findIndex(r=>r.id===id));
  room = rooms[index];
  document.title = room.title+' · 마을 실내 24곳';
  $('h1').textContent = room.title;
  $('.paging b').textContent = String(index+1).padStart(2,'0');
  $('#about').textContent = room.desc;
  $('.menu span').textContent = room.group+' · '+(index+1)+' / '+rooms.length;
  for (const a of all('.row')) {
    if (a.hash==='#'+room.id) {
      a.setAttribute('aria-current','page');
      a.parentElement.open = true;
    } else a.removeAttribute('aria-current');
  }
  update();
  reveal($('aside .list'));
}
function reveal(list) {
  const current = list.querySelector('[aria-current]');
  const rect = current.getBoundingClientRect(), box = list.getBoundingClientRect();
  if (rect.top<box.top || rect.bottom>box.bottom) list.scrollTop+=rect.top-box.top-box.height/2;
}
function step(n) {
  location.hash = rooms[(index+n+rooms.length)%rooms.length].id;
}
$('#prev').onclick = ()=>step(-1);
$('#next').onclick = ()=>step(1);
window.addEventListener('keydown',e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || $('dialog[open]') || e.target===slider) return;
  if (e.key==='ArrowRight') step(1);
  if (e.key==='ArrowLeft') step(-1);
});
$('.menu').onclick = ()=>{
  listDialog.showModal();
  reveal($('#roomList .list'));
};
all('[data-time]').forEach(b=>b.onclick=()=>{
  mode = b.dataset.time;
  if (mode==='before') split=false;
  else last=mode;
  update();
});
$('#compare').onclick = ()=>{
  mode=last;
  split=!split;
  update();
};
slider.oninput = ()=>picture.style.setProperty('--at',slider.value+'%');

function magnify(time,factor,point) {
  const center = point || [(view.scrollLeft+view.clientWidth/2)/scale,(view.scrollTop+view.clientHeight/2)/scale];
  scale=factor;
  enlarged=time;
  $('#zoom strong').textContent=room.title;
  setImage($('#large'),room,time,scale);
  $('#large').alt = room.title+' '+names[time];
  all('[data-scale]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.scale)===scale));
  all('[data-pic]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pic===time));
  if (!zoom.open) zoom.showModal();
  view.scrollLeft=center[0]*scale-view.clientWidth/2;
  view.scrollTop=center[1]*scale-view.clientHeight/2;
}
$('#expand').onclick=()=>magnify(mode,Math.min(4,Math.max(2,Math.ceil(picture.clientWidth/room.w)+1)),[room.w/2,room.h/2]);
all('[data-detail]').forEach(b=>b.onclick=()=>magnify(b.dataset.detail==='before'?'before':last,4,[room.x,room.y]));
all('[data-scale]').forEach(b=>b.onclick=()=>magnify(enlarged,Number(b.dataset.scale)));
all('[data-pic]').forEach(b=>b.onclick=()=>magnify(b.dataset.pic,scale));
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick = ()=>d.close();
  d.addEventListener('click',e=>{
    const r=d.getBoundingClientRect();
    if (e.target===d && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) d.close();
  });
});
window.addEventListener('hashchange',select);
window.addEventListener('resize',fit);
select();

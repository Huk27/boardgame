'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const names = {before:'게임 원본',first:'첫 시안',old:'이전 시안',new:'수정안'};
const tabs=$('.house-tabs');
const dirs=tabs ? {first:'',old:'revision/',new:'polished/'} : {old:'',new:'v2/'};
const rooms = groups.flatMap(([group, items]) =>
  items.map(([id,label,title,desc,details]) => {
    const [,x,y,span] = details[0];
    const [w,h] = sizes[id];
    return {id,label,title,desc,x,y,span,details,group,w,h};
  })
);
const picture = $('.picture'), slider = $('input[type=range]');
const listDialog = $('#roomList'), zoom = $('#zoom'), view = $('#viewport');
let room, index, focusArea, mode='new', time='day', split=false, scale=1, enlarged;

function element(tag, cls, label) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (label) el.textContent = label;
  return el;
}

function setImage(img, r, version, factor) {
  const prefix=dirs[version==='thumb'?'new':version] || '';
  const light=version==='thumb'?'day':version==='before'?'before':time;
  const src=prefix+r.id+'-'+light+'.png';
  img.width = Math.round(r.w*factor);
  img.height = Math.round(r.h*factor);
  if (img.getAttribute('src') !== src) img.src = src;
}

function crop(box,r,version,width,height,factor,lazy=false) {
  const cut = element('span','cut'), img = new Image();
  cut.style.width = width+'px';
  cut.style.height = height+'px';
  if (lazy) img.loading = 'lazy';
  img.alt = '';
  setImage(img,r,version,factor);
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
      crop(a,r,'thumb',48,34,64/r.span,true);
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
if (tabs) {
  for (const room of rooms) {
    const link=element('a','house');
    link.href='#'+room.id;
    crop(link,room,'thumb',48,32,64/room.span);
    link.append(room.label);
    tabs.append(link);
  }
} else {
  makeList($('aside'),'desktop');
  makeList(listDialog,'mobile');
}

function fit() {
  const frame = $('.frame');
  const width = frame.clientWidth-2*parseFloat(getComputedStyle(frame).paddingLeft);
  const factor = Math.min(3,width/room.w,Math.max(515,innerHeight*.66)/room.h);
  picture.style.width = Math.round(room.w*factor)+'px';
  picture.style.aspectRatio = room.w+'/'+room.h;
  const samples = all('.sample');
  const available = samples[0].clientWidth - 2*parseFloat(getComputedStyle(samples[0]).paddingLeft);
  const mag = Math.min(4,available/focusArea.span);
  const height = Math.round(focusArea.span*.60*mag);
  samples.forEach((box,i)=>crop(box,focusArea,i?'new':'old',Math.round(focusArea.span*mag),height,mag));
}

function update() {
  const left=mode==='new'?'old':mode;
  setImage($('.base'),room,left,1);
  setImage($('.draft'),room,'new',1);
  $('.base').alt = room.title+' '+names[left];
  $('.draft').alt = room.title+' 수정안';
  $('.base').hidden = !split && mode==='new';
  $('.draft').hidden = !split && mode!=='new';
  const sun=time==='day'?'낮':'저녁';
  $('.handle').hidden = slider.hidden = !split;
  $('#hint').hidden = !split && mode!=='before';
  picture.classList.toggle('split',split);
  $('#hint').textContent = split
    ? '왼쪽은 '+names[left]+', 오른쪽은 수정안입니다. 경계선을 좌우로 움직여 보세요.'
    : '게임 원본은 낮 기준입니다. 아래에서 이전 시안과 수정안을 비교할 수 있습니다.';
  all('[data-time]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.time===time));
  all('[data-version]').forEach(b=>b.setAttribute('aria-pressed',split
    ? b.dataset.version===left||b.dataset.version==='new' : b.dataset.version===mode));
  $('#compare').setAttribute('aria-pressed',split);
  all('[data-detail]').forEach(b=>b.firstElementChild.textContent=names[b.dataset.detail]+' · '+sun);
  fit();
}

function showDetail(i) {
  const [,x,y,span]=room.details[i];
  focusArea={...room,x,y,span};
  all('.details button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  fit();
}

function select() {
  if (zoom.open) zoom.close();
  const id = location.hash.slice(1);
  index = Math.max(0,rooms.findIndex(r=>r.id===id));
  room = rooms[index];
  $('.details').replaceChildren(...room.details.map(([name],i)=>{
    const button=element('button','',name);
    button.onclick=()=>showDetail(i);
    return button;
  }));
  showDetail(0);
  document.title = room.title+(tabs?' · 집 인테리어':' · 마을 실내 24곳');
  $('h1').textContent = room.title;
  $('.paging b').textContent = String(index+1).padStart(2,'0');
  $('#about').textContent = room.desc;
  if (!tabs) $('.menu span').textContent = room.group+' · '+(index+1)+' / '+rooms.length;
  for (const a of all(tabs?'.house':'.row')) {
    if (a.hash==='#'+room.id) {
      a.setAttribute('aria-current','page');
      if (!tabs) a.parentElement.open = true;
    } else a.removeAttribute('aria-current');
  }
  update();
  if (!tabs) reveal($('aside .list'));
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
if (!tabs) $('.menu').onclick = ()=>{
  listDialog.showModal();
  reveal($('#roomList .list'));
};
all('[data-version]').forEach(b=>b.onclick=()=>{
  mode=b.dataset.version;
  split=false;
  update();
});
all('[data-time]').forEach(b=>b.onclick=()=>{
  time=b.dataset.time;
  if (mode==='before'&&!split) mode='new';
  update();
});
$('#compare').onclick = ()=>{
  split=!split;
  if (!split) mode='new';
  update();
};
slider.oninput = ()=>picture.style.setProperty('--at',slider.value+'%');

function magnify(version,factor,point) {
  const center = point || [(view.scrollLeft+view.clientWidth/2)/scale,(view.scrollTop+view.clientHeight/2)/scale];
  scale=factor;
  enlarged=version;
  $('#zoom strong').textContent=room.label+' · '+names[version]+(version==='before'?'':time==='day'?' · 낮':' · 저녁');
  setImage($('#large'),room,version,scale);
  $('#large').alt = room.title+' '+names[version];
  all('[data-scale]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.scale)===scale));
  all('[data-pic]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pic===version));
  if (!zoom.open) zoom.showModal();
  view.scrollLeft=center[0]*scale-view.clientWidth/2;
  view.scrollTop=center[1]*scale-view.clientHeight/2;
}
$('#expand').onclick=()=>magnify(split?'new':mode,Math.min(4,Math.max(2,Math.ceil(picture.clientWidth/room.w)+1)),[room.w/2,room.h/2]);
all('[data-detail]').forEach(b=>b.onclick=()=>magnify(b.dataset.detail,4,[focusArea.x,focusArea.y]));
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

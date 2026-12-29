const KEY='overlap-v1';
// spoken names for screen readers, in the same order as ART
const PARTS=['background','border','pattern','center'];
const NAMES=[['wine','slate','forest','plum','black','gray'],['star','hexagon','beaded','dashed','clover','zigzag'],['leaf','diamond','pinwheel','arrow','ray','circle'],['dot','diamond','ring','square','triangle','cross']];
const $=id=>document.getElementById(id);
const board=$('board');
let s, busy=false, set=ART;
const POP=new Audio('pop.mp3'), WRONG=new Audio('wrong.mp3');
POP.preload=WRONG.preload='auto';
function sound(a){a.currentTime=0;const p=a.play();if(p)p.catch(()=>{})}

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
// columns, rows, layers, pictures per layer. The last entry repeats forever.
const LEVELS=[[5,6,3,4],[5,6,4,4],[5,6,4,5],[5,6,4,6],[5,6,4,6],[6,6,4,6],[6,6,4,6],[6,6,4,6],[6,6,4,6],[6,7,4,6]];
const cfg=n=>{const [c,r,layers,pics]=LEVELS[Math.min(n,LEVELS.length)-1];return {c,r,layers,pics,n:c*r}};
// every picture is dealt an even number of times, so a board can always be cleared
function deal(level){
  const g=cfg(level);
  const layers=ART.map((v,l)=>{
    if(l>=g.layers)return Array(g.n).fill(-1);
    const use=shuffle(range(v.length)).slice(0,g.pics);
    return shuffle(range(g.n/2).flatMap(i=>[use[i%use.length],use[i%use.length]]));
  });
  const tiles=range(g.n).map(i=>layers.map(l=>l[i]));
  // no two tiles may be exact twins. Swapping pictures between tiles keeps every count even.
  const twins=()=>tiles.filter((t,i)=>tiles.findIndex(u=>u.join()===t.join())!==i);
  const swap=(a,b,l)=>{[a[l],b[l]]=[b[l],a[l]]};
  for(let tries=0,d=twins();d.length&&tries<20000;tries++){
    const a=d[Math.random()*d.length|0], b=tiles[Math.random()*g.n|0], l=Math.random()*g.layers|0;
    swap(a,b,l);
    const after=twins();
    if(after.length>d.length)swap(a,b,l);else d=after;
  }
  return tiles;
}
const empty=t=>t.every(v=>v<0);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
function load(){
  const out={level:1,combo:0,best:0,sel:null,skips:0,play:0};
  try{
    const d=JSON.parse(localStorage.getItem(KEY))||{};
    for(const k of ['level','combo','best','skips','play'])if(Number.isInteger(d[k])&&d[k]>0)out[k]=d[k];
    const ok=d.level>0&&Array.isArray(d.tiles)&&d.tiles.length===cfg(out.level).n&&d.tiles.every(t=>Array.isArray(t)&&t.length===4&&t.every((v,l)=>Number.isInteger(v)&&v>=-1&&v<ART[l].length));
    if(ok){
      if(!d.tiles.every(empty))return {...out,tiles:d.tiles,sel:Number.isInteger(d.sel)&&d.tiles[d.sel]?d.sel:null};
      out.level++;
    }
  }catch(e){}
  return {...out,tiles:deal(out.level)};
}
// page color per level. The designs keep their own colors the first time through, then shift.
const PAGES=['#101217','#17101a','#10180f','#0b1519','#181309','#1a1012','#0e1320','#130f1d','#0d1618','#0b0b0f'];
// size the board and tint the colors for the current level
function layout(){
  const g=cfg(s.level), css=document.documentElement.style;
  set=levelSet(s.level);
  const hue=Math.floor((s.level-1)/100)*47%360, bg=PAGES[(s.level-1)%PAGES.length];
  css.setProperty('--hue',hue+'deg');
  css.setProperty('--bg',bg);
  css.setProperty('--c',g.c);
  css.setProperty('--r',g.c/g.r);
  board.replaceChildren(...range(g.n).map(i=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label','Tile '+(i+1));
    b.onclick=()=>tap(i);
    return b;
  }));
}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const anim=(el,frames,opt)=>still?null:el.animate(frames,opt);
const svg=(x,c='')=>`<svg class="${c}" viewBox="0 0 100 100" aria-hidden="true">${x}</svg>`;
function draw(){
  s.tiles.forEach((t,i)=>{
    const b=board.children[i], k=t.join();
    if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=svg(t.map((v,l)=>v<0?'':set[l][v]).join(''));if(still)b.firstChild.pauseAnimations()}
    b.classList.add('tile');
    b.classList.toggle('empty',empty(t));
    b.classList.toggle('sel',s.sel===i);
    b.setAttribute('aria-label',`Tile ${i+1}: `+(empty(t)?'cleared':t.map((v,l)=>v<0?'':(set===ART?NAMES[l][v]:'style '+(v+1))+' '+PARTS[l]).filter(Boolean).join(', ')));
    b.setAttribute('aria-pressed',s.sel===i);
    b.setAttribute('aria-disabled',empty(t));
  });
  for(const k of ['level','combo','best'])$(k).textContent=s[k];
}
// matched pieces pop, then spin and shrink away
function burst(i,pieces){
  const b=board.children[i];
  b.insertAdjacentHTML('beforeend',svg(pieces,'ghost'));
  const g=b.lastElementChild;
  const a=anim(g,[{transform:'none',opacity:1},{transform:'scale(1.15)',opacity:1,offset:.25},{transform:'scale(.1) rotate(120deg)',opacity:0}],{duration:450,easing:'ease-in',fill:'forwards'});
  if(a)a.onfinish=()=>g.remove();else g.remove();
}
const wait=i=>{const c=cfg(s.level).c;return (i%c+(i/c|0))*35};
function dealIn(){[...board.children].forEach((b,i)=>anim(b,[{transform:'scale(.4) rotate(-20deg)',opacity:0},{transform:'none',opacity:1}],{duration:320,delay:wait(i),easing:'cubic-bezier(.2,1.5,.4,1)',fill:'backwards'}))}
function wave(){[...board.children].forEach((b,i)=>anim(b,[{backgroundColor:'transparent'},{backgroundColor:'#00d684',transform:'scale(1.1)'},{backgroundColor:'transparent'}],{duration:420,delay:300+wait(i)}))}
function shake(b){anim(b,[0,-6,6,-4,4,0].map(x=>({transform:`translateX(${x}px) scale(1.08)`})),{duration:320})}
const hint=()=>'Tap a tile, then one that shares any part of its design.';
function tap(i){
  if(busy||empty(s.tiles[i])||s.sel===i)return;
  let miss=false, gone='', from=null;
  if(s.sel===null){s.sel=i;$('msg').textContent='Now tap a tile that shares a picture with it.'}
  else{
    const a=s.tiles[s.sel], b=s.tiles[i];
    const shared=[0,1,2,3].filter(l=>a[l]>=0&&a[l]===b[l]);
    if(shared.length){
      gone=shared.map(l=>set[l][a[l]]).join(''); from=s.sel;
      shared.forEach(l=>a[l]=b[l]=-1);
      if(empty(a)||empty(b))sound(POP);
      s.combo++; s.best=Math.max(s.best,s.combo);
      s.sel=empty(b)?null:i;
      $('msg').textContent=s.sel===null?'Tile cleared. Pick any tile and keep your combo.':'Match. Keep going from this tile.';
    }else{miss=true;sound(WRONG);s.combo=0;s.sel=i;$('msg').textContent='No match, combo reset.'}
  }
  if(s.tiles.every(empty)){
    busy=true; $('msg').textContent=`Level ${s.level} cleared!`;
    setTimeout(()=>{
      s.level++;s.tiles=deal(s.level);s.sel=null;busy=false;save();layout();draw();dealIn();
      $('msg').textContent=s.level===2?'Level 2: centers join in.':`Level ${s.level}. Go!`;
      openMap();
    },1200);
  }
  save(); draw();
  if(gone){burst(from,gone);burst(i,gone)}
  if(miss)shake(board.children[i]);
  if(busy)wave();
}
// restart takes two taps so a stray one doesn't wipe the board
let armed=0;
function disarm(){clearTimeout(armed);armed=0;$('new').textContent='Restart';$('new').classList.remove('confirm')}
$('new').onclick=()=>{
  if(busy)return;
  if(!armed){$('new').textContent='Tap again';$('new').classList.add('confirm');armed=setTimeout(disarm,2500);return}
  disarm();
  s.tiles=deal(s.level);s.sel=null;s.combo=0;save();draw();dealIn();$('msg').textContent='Level restarted.';
};
// one skip for every 5:30 of play; they stack up and are saved. Time only counts while
// the game is on screen and you've tapped in the last 2 minutes, so it can't be left running.
const SKIP_EVERY=330, IDLE=120000;
let lastTap=0, sure=0;
function drawSkip(){
  const left=SKIP_EVERY-s.play, b=$('skip');
  const time=`${left/60|0}:${String(left%60).padStart(2,'0')}`;
  b.textContent=sure?'Tap again':s.skips?`⏭ Skip ×${s.skips} · ${time}`:`⏭ ${time}`;
  b.setAttribute('aria-label',s.skips?`Skip level, ${s.skips} saved`:`Next skip in ${time}`);
  b.classList.toggle('confirm',!!sure);
  b.setAttribute('aria-disabled',!s.skips);
}
function unsure(){clearTimeout(sure);sure=0;drawSkip()}
addEventListener('pointerdown',()=>{lastTap=Date.now()});
addEventListener('keydown',()=>{lastTap=Date.now()});
setInterval(()=>{
  if(document.hidden||busy||!$('map').hidden||Date.now()-lastTap>IDLE)return;
  if(++s.play>=SKIP_EVERY){s.play=0;s.skips++;$('msg').textContent='You earned a skip!'}
  save(); drawSkip();
},1000);
$('skip').onclick=()=>{
  if(busy)return;
  if(!s.skips){$('msg').textContent='No skips yet. Keep playing to earn one.';return}
  if(!sure){sure=setTimeout(unsure,2500);drawSkip();return}
  s.skips--;s.level++;s.tiles=deal(s.level);s.sel=null;s.combo=0;
  disarm();unsure();save();layout();draw();dealIn();$('msg').textContent=`Skipped to level ${s.level}.`;openMap();
};
function openMap(){
  $('mapscroll').innerHTML=mapSvg(s.level);
  $('play').textContent=`Play level ${s.level}`;
  $('map').hidden=false;
  document.querySelector('#map .now').scrollIntoView({block:'center'});
}
$('mapbtn').onclick=()=>{if(!busy)openMap()};
$('play').onclick=()=>{$('map').hidden=true;dealIn()};
$('mapscroll').onclick=e=>{if(e.target.closest('.node.now'))$('play').click()};
s=load(); layout(); draw(); drawSkip();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
dealIn();
$('msg').textContent=hint();

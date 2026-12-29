// the level map: level 1 at the bottom, 10 levels per world, scenery changes as you climb
const WORLDS=[
 ['Space','#0a0e2a','#7fa8ff'],['Monsters','#1d0f33','#9dff57'],['Ice','#0f3552','#bdf1ff'],['Night City','#140b2e','#ff4fd8'],['Mars','#5a1f12','#ff9a62'],
 ['Fiery Hell','#2b0505','#ff5a1f'],['Alien Jungle','#05261a','#3dffb0'],['Robot Factory','#1b222b','#ffd23f'],['Sky Kingdom','#2f6fb5','#ffe27a'],['Black Hole','#030208','#b37bff']
];
const STEP=78, TALL=STEP*10, FULL=TALL*WORLDS.length;
const spot=n=>({x:180+Math.round(105*Math.sin((n-1)*.9)),y:FULL-(n-1)*STEP-STEP/2});
// scenery for one world, 360 wide and TALL high; the same every time
function scenery(w,glow){
  let seed=w*97+13;
  const r=(a,b)=>a+(seed=(seed*16807)%2147483647)/2147483647*(b-a)|0;
  const many=(n,f)=>range(n).map(i=>f(r(15,345),r(30,TALL-30),i)).join('');
  const stars=many(40,(x,y)=>circ(x,y,r(1,3),'#ffffffaa'));
  // things go down the sides, so they don't cover the path
  const sides=f=>range(7).map(i=>f(i%2?r(20,75):r(285,340),60+i*105+r(-20,20),i)).join('');
  const at=(x,y,v)=>`<g transform="translate(${x} ${y})">${v}</g>`;
  const eye=(x,y,s)=>circ(x,y,s,'#fff')+circ(x,y,s/2,'#000');
  return [
   ()=>stars+sides((x,y,i)=>circ(x,y,22,['#4aa3ff','#d9a566','#9b6bff'][i%3])+`<ellipse cx="${x}" cy="${y}" rx="36" ry="9" fill="none" stroke="#ffd166" stroke-width="3" transform="rotate(-20 ${x} ${y})"/>`),
   ()=>stars+sides((x,y,i)=>at(x,y,poly('-20,-14 -14,-34 -4,-18',glow)+poly('20,-14 14,-34 4,-18',glow)+circ(0,0,24,['#7a3fc0','#2f8f4e','#c0447a'][i%3])+eye(-9,-4,7)+eye(9,-4,7)+line('M-10 11Q0 19 10 11','#000',3))),
   ()=>many(60,(x,y)=>circ(x,y,r(1,4),'#ffffffcc'))+sides((x,y)=>at(x,y,poly('-26,30 -10,-30 4,30','#8fdcff')+poly('-4,30 12,-12 28,30','#d8f6ff'))),
   ()=>stars+sides((x,y,i)=>at(x,y,rect(-24,-30,22,75,'#2a1a55')+rect(2,-48,24,93,'#35216b')+range(12).map(k=>rect((k%2?9:-19)+(k%3)*3,-40+k*6.5,5,5,i%2?'#2bf0ff':glow)).join(''))),
   ()=>many(30,(x,y)=>circ(x,y,r(2,7),'#7a2c18'))+sides((x,y,i)=>i%2?at(x,y,circ(0,0,24,'#c65a32')+circ(-7,-6,7,'#8c3418')+circ(9,8,5,'#8c3418')):at(x,y,poly('-36,24 -12,-16 2,-4 14,-22 36,24','#a8431f'))),
   ()=>many(45,(x,y)=>circ(x,y,r(1,4),'#ffb02e'))+sides((x,y)=>at(x,y,line('M0 30C-30 20 -22 -8 -8 -18C-8 -4 4 -6 2 -34C24 -16 32 18 0 30Z','#ff5a1f',5)+circ(0,14,9,'#ffd23f'))),
   ()=>many(35,(x,y)=>circ(x,y,r(1,4),'#3dffb077'))+sides((x,y)=>at(x,y,line('M0 40Q-18 8 0 -16','#1f9a5c',7)+circ(0,-22,15,'#ff4fd8')+circ(0,-22,6,'#ffe27a')+line('M-2 20Q-24 14 -28 -2M-6 2Q14 -4 22 -20','#3dffb0',5))),
   ()=>sides((x,y)=>at(x,y,range(8).map(k=>`<g transform="rotate(${k*45})">${rect(-5,-31,10,12,'#8a97a8')}</g>`).join('')+circ(0,0,22,'#8a97a8')+circ(0,0,8,glow)))+many(20,(x,y)=>rect(x,y,18,4,'#ffd23f55')),
   ()=>sides((x,y)=>at(x,y,circ(-16,4,15,'#fff')+circ(2,-6,20,'#fff')+circ(20,5,14,'#fff')+rect(-18,4,40,15,'#fff')))+many(18,(x,y)=>poly(`${x},${y} ${x-7},${y+15} ${x},${y+13} ${x-3},${y+28} ${x+9},${y+9} ${x+2},${y+10}`,'#ffe27a')),
   ()=>stars+[5,4,3,2,1].map(k=>`<ellipse cx="300" cy="200" rx="${k*26}" ry="${k*11}" fill="none" stroke="${glow}" stroke-width="3" opacity="${1-k*.13}" transform="rotate(-18 300 200)"/>`).join('')+circ(300,200,18,'#000')+many(20,(x,y)=>line(`M${x} ${y}l14 -7`,'#b37bff88',2))
  ][w]();
}
function mapSvg(level){
  const here=Math.min(level,FULL/STEP);
  const worlds=WORLDS.map(([name,bg,glow],w)=>{
    const top=FULL-(w+1)*TALL;
    return `<g transform="translate(0 ${top})">${rect(0,0,360,TALL,bg)}${scenery(w,glow)}${rect(80,TALL-20,200,18,'#000000aa',9)}<text x="180" y="${TALL-7}" class="world" fill="${glow}">WORLD ${w+1} · ${name.toUpperCase()}</text></g>`;
  }).join('');
  const path=line('M'+range(FULL/STEP).map(i=>{const p=spot(i+1);return p.x+' '+p.y}).join(' L'),'#ffffff55',6);
  const nodes=range(FULL/STEP).map(i=>{
    const n=i+1,p=spot(n),glow=WORLDS[i/10|0][2],done=n<level,now=n===here;
    return `<g class="node${now?' now':''}" data-level="${n}">${now?ring(p.x,p.y,31,'#fff',4,'class="pulse"'):''}${circ(p.x,p.y,23,done||now?glow:'#2a2d38')}${ring(p.x,p.y,23,done||now?'#fff':'#6b7080',3)}<text x="${p.x}" y="${p.y+6}" fill="${done||now?'#101217':'#9aa0ae'}">${done?'✓':n}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 360 ${FULL}" role="img" aria-label="Level map, you are on level ${level}">${worlds}${path}${nodes}</svg>`;
}

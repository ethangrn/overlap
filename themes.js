// one design set per level. Each has 4 layers of 6: background, outer ring, middle, center.
// Within a layer the pieces are meant to look alike, so you have to look close.
const turn=(n,v,off=0)=>rot(n,v,off);
const full=c=>rect(0,0,100,100,c);
const oval=(cx,cy,rx,ry,f,more='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${more}/>`;
const dot=(r,f)=>circ(50,50,r,'#000')+circ(50,50,r-3,f);
const star=(n,R,r,f,more='')=>poly(range(n*2).map(i=>{const d=i%2?r:R,a=i*Math.PI/n;return `${(50+d*Math.sin(a)).toFixed(1)},${(50-d*Math.cos(a)).toFixed(1)}`}).join(' '),f,more);

const FLOWERS=[
 [
  full('#14361f')+turn(4,oval(13,13,11,5,'#2f7a45','transform="rotate(45 13 13)"')),
  full('#14361f')+turn(4,oval(9,17,8,4,'#2f7a45')+oval(17,9,4,8,'#2f7a45')),
  full('#14361f')+turn(4,line('M2 30Q4 4 30 2','#3d9157',4)+circ(12,12,4,'#3d9157')),
  full('#3a1c2b')+turn(4,circ(11,11,6,'#8c3f63')+circ(24,6,3,'#8c3f63')+circ(6,24,3,'#8c3f63')),
  full('#1b2440')+turn(4,line('M0 22Q22 22 22 0','#40568f',5)+line('M0 34Q34 34 34 0','#40568f',3)),
  full('#3b2a12')+turn(4,poly('4,4 24,8 8,24','#8a6426'))
 ],
 [5,6,7,8,10,12].map((n,i)=>turn(n,oval(50,15,Math.min(9,56/n),12,['#ff8fc7','#ffd1e8','#ff6b8b','#ffffff','#ffb37a','#d7a6ff'][i],'stroke="#000" stroke-width="1.5"'))),
 [
  turn(4,oval(50,32,9,15,'#ffd23f'),45),
  turn(5,oval(50,32,7,15,'#ffd23f')),
  turn(6,oval(50,32,6,15,'#ffd23f')),
  turn(4,`<path d="M50 50C32 34 40 14 50 25C60 14 68 34 50 50Z" fill="#ff4f79"/>`),
  turn(5,`<path d="M50 50C32 34 40 14 50 25C60 14 68 34 50 50Z" fill="#ff4f79"/>`),
  turn(8,poly('50,18 56,36 50,50 44,36','#9b6bff'))
 ],
 [
  dot(13,'#ffe27a'),
  dot(13,'#ffe27a')+turn(6,circ(50,44,2.2,'#7a4b00')),
  dot(13,'#8a4f1d')+turn(8,circ(50,43,1.8,'#ffd23f')),
  dot(13,'#ff9f1c'),
  dot(13,'#ffffff')+circ(50,50,4,'#ff4f79'),
  dot(13,'#7bd88f')+circ(50,50,4,'#14361f')
 ]
];

const SPACE_SKIES=[
  full('#070b24')+turn(4,circ(10,10,3,'#fff')+circ(24,7,1.8,'#fff')+circ(8,27,1.8,'#fff')),
  full('#070b24')+turn(4,star(4,7,2,'#fff','transform="translate(-37 -37)"')),
  full('#1c0a2e')+turn(4,circ(0,0,24,'#4b2178')+circ(0,0,13,'#6d35a8')),
  full('#2a0d12')+turn(4,line('M3 30L30 3','#8d2f3c',4)+circ(10,10,4,'#8d2f3c')),
  full('#04201f')+turn(4,ring(0,0,18,'#127a72',4)+ring(0,0,29,'#127a72',2)),
  full('#15151c')+turn(4,circ(12,12,8,'#44444f')+circ(9,10,2.5,'#23232b')+circ(15,15,2,'#23232b'))
 ];
// anything wrapped in orbit() circles the planet
const orbit=(sec,v)=>`<g>${v}<animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="${sec}s" repeatCount="indefinite"/></g>`;
const moon=(a,r,f)=>`<g transform="rotate(${a} 50 50)">${circ(50,10,r,f)}</g>`;
const path=ring(50,50,40,'#ffffff55',1.5);
const hoop=(c,tilt,more='')=>oval(50,50,30,9,'none',`stroke="${c}" stroke-width="4" transform="rotate(${tilt} 50 50)" ${more}`);
const globe=(c,v)=>circ(50,50,17,'#000')+circ(50,50,15,c)+v;

const SPACE=[
 SPACE_SKIES,
 [
  path+orbit(7,moon(0,8,'#e6e8f0')),
  path+orbit(7,moon(0,6.5,'#e6e8f0')+moon(180,6.5,'#e6e8f0')),
  path+orbit(7,moon(0,5.5,'#e6e8f0')+moon(120,5.5,'#e6e8f0')+moon(240,5.5,'#e6e8f0')),
  path+orbit(4,line('M22 22A40 40 0 0 1 50 10','#ffb648',5)+circ(50,10,6,'#ffe066')),
  path+orbit(9,[0,180].map(a=>`<g transform="rotate(${a} 50 50)">${rect(39,7,7,7,'#7ad7ff')+rect(47,8,6,5,'#fff')+rect(54,7,7,7,'#7ad7ff')}</g>`).join('')),
  orbit(14,turn(14,circ(50,10,3.2,'#c9a27a')))
 ],
 [
  hoop('#ffd166',-25),
  hoop('#ffd166',25),
  hoop('#ffd166',-25)+hoop('#ffd166',25),
  hoop('#5ee6c5',90),
  hoop('#5ee6c5',0,'stroke-dasharray="9 5"'),
  ring(50,50,23,'#ff7ab6',4,'stroke-dasharray="4 6"')
 ],
 [
  globe('#d9dbe4',circ(45,45,4,'#8b8e9c')+circ(56,55,3,'#8b8e9c')+circ(55,43,2,'#8b8e9c')),
  globe('#e8663d',line('M39 46Q50 52 61 44M42 58Q51 61 58 57','#8c2f16',3)),
  globe('#4aa3ff',circ(45,45,6,'#3fce7a')+circ(56,56,4.5,'#3fce7a')),
  globe('#d9a566',line('M37 45H63M36 53H64','#8a5a22',3.5)),
  globe('#9b6bff',circ(56,45,4.5,'#4b2178')),
  globe('#ffd23f',star(8,12,7,'#ff8a1c'))
 ]
];

const OCEAN=[
 [
  full('#06283d')+turn(4,line('M2 14q6 -8 12 0t12 0','#1c6e8c',4)),
  full('#06283d')+turn(4,circ(10,10,6,'none')+ring(10,10,6,'#1c6e8c',3)+ring(25,7,3,'#1c6e8c',2)),
  full('#063b36')+turn(4,line('M4 4Q18 10 10 18Q4 24 16 30','#14806f',4)),
  full('#063b36')+turn(4,poly('0,30 12,12 30,0 14,4 4,14','#14806f')),
  full('#2b2140')+turn(4,line('M4 28A24 24 0 0 1 28 4M4 18A14 14 0 0 1 18 4','#6750a4',3.5)),
  full('#3d3220')+turn(4,circ(8,8,3,'#a08a58')+circ(20,7,2,'#a08a58')+circ(7,20,2,'#a08a58')+circ(18,18,2.5,'#a08a58'))
 ],
 [6,8,10].flatMap(n=>[
  turn(n,circ(50,11,n===6?7:n===8?6:5,'#9ee7ff')),
  turn(n,poly('44,16 50,4 56,16','#ff9e80'))
 ]),
 [
  star(5,35,13,'#ff7a59'),
  star(5,35,19,'#ff7a59'),
  star(6,35,15,'#ff7a59'),
  turn(6,line('M50 42Q60 32 50 24Q42 20 50 16','#ff66b3',5)),
  turn(8,line('M50 42Q58 32 50 18','#ff66b3',5)),
  turn(8,oval(50,29,5,13,'#5ee6c5'))
 ],
 [
  dot(13,'#fff3d6')+circ(50,50,4,'#d98cae'),
  dot(13,'#fff3d6')+line('M50 50q5 -1 3 -5t-8 0t0 10t12 -2','#b0713f',2.5),
  dot(13,'#fff3d6')+line('M50 60V42M50 60L42 44M50 60L58 44','#d9825b',2.5),
  dot(13,'#3aa0d8')+circ(46,46,3.5,'#fff'),
  dot(13,'#3aa0d8')+circ(45,47,3,'#fff')+circ(55,47,3,'#fff'),
  dot(13,'#ffd23f')+poly('42,50 55,43 55,57','#c2410c')
 ]
];

// levels cycle through these
const THEMES=[ART,SPACE,FLOWERS,OCEAN];

const range=n=>[...Array(n).keys()];
const rect=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const circ=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const poly=(p,f,extra='')=>`<polygon points="${p}" fill="${f}" ${extra}/>`;
const line=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const halo='stroke="#fff" stroke-width="4" stroke-linejoin="round"';

const G='#c4c4c4', U='#768ba7', M='#00d684', P='#a660bc', K='#d349a0', L='#e8a0cd';
const rot=(n,v,off=0)=>range(n).map(i=>`<g transform="rotate(${i*360/n+off} 50 50)">${v}</g>`).join('');
const ring=(x,y,r,c,w,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" ${more}/>`;
const edge='stroke="#000" stroke-width="3"';
const ART=[
 // backgrounds
 [
  rect(0,0,100,100,'#431030')+rot(4,ring(0,0,21,'#902267',6)),
  rect(0,0,100,100,'#293340')+rot(4,poly('0,0 30,0 0,30','#536882')+poly('0,0 14,0 0,14','#a1b0c3')),
  rect(0,0,100,100,'#00321f')+rot(4,circ(9,9,5.5,'#008e58')+circ(23,7,3.5,'#008e58')+circ(7,23,3.5,'#008e58')),
  rect(0,0,100,100,'#25122b')+rot(4,line('M1 18 L18 1','#813f96',5)+line('M1 32 L32 1','#813f96',5)),
  rect(0,0,100,100,'#000000')+rot(4,line('M6 26 V6 H26','#595959',6)),
  rect(0,0,100,100,'#2e2e2e')+rot(4,rect(4,4,13,13,'#8e8e8e')+rect(18,18,8,8,'#8e8e8e'))
 ],
 // outer rings
 [
  `<g fill="none" stroke="${M}" stroke-width="3.5"><rect x="22" y="22" width="56" height="56"/><rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)"/></g>`,
  poly('50,8 86,29 86,71 50,92 14,71 14,29','none',`stroke="${U}" stroke-width="5"`),
  rot(12,circ(50,10,4.5,K)),
  ring(50,50,39,G,7,'stroke-dasharray="15 9.5"'),
  line('M28 28C28 2 72 2 72 28C98 28 98 72 72 72C72 98 28 98 28 72C2 72 2 28 28 28Z',P,4.5),
  poly(range(32).map(i=>{const r=i%2?35:44,a=i*Math.PI/16;return `${50+r*Math.sin(a)},${50-r*Math.cos(a)}`}).join(' '),'none',`stroke="${L}" stroke-width="3"`)
 ],
 // petals
 [
  rot(8,`<ellipse cx="50" cy="29" rx="5" ry="13" fill="${L}"/>`),
  rot(4,poly('50,17 62,34 50,48 38,34',K),45),
  rot(6,`<path d="M50 50C72 44 70 22 53 17C60 31 56 42 50 50Z" fill="${M}"/>`),
  rot(4,poly('50,17 65,34 55,33 55,48 45,48 45,33 35,34',U)),
  rot(12,rect(47.8,19,4.4,18,G,2)),
  rot(6,ring(50,29,9,P,4.5))
 ],
 // centers
 [
  circ(50,50,12,'#000')+circ(50,50,8.5,G),
  poly('50,35 65,50 50,65 35,50',M,edge),
  circ(50,50,13,'#000')+ring(50,50,8,P,5),
  `<rect x="40" y="40" width="20" height="20" fill="${K}" ${edge}/>`,
  poly('50,35 64,61 36,61',L,edge),
  line('M40 40L60 60M60 40L40 60','#000',13)+line('M40 40L60 60M60 40L40 60',U,7)
 ]
];

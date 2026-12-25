/* The five critters, the push buttons and small drawing helpers */
const {P,S,el,poly,line,eye,beast,palm}=ART; const HI='rgba(255,255,255,.55)',SH='rgba(48,20,90,.2)';
const blush=(c,x,y)=>S(c,el(x,y,3,1.8),'rgba(255,80,120,.45)');
function star(c,x,y,R,col,n=5,lw=0){P(c,q=>{for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU-Math.PI/2,r=i%2?R*.45:R;q[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}q.closePath()},col,lw)}
const FIG={
 bomb(c){
  for(const s of[-1,1])P(c,el(s*6+1,14,5,3.2),'#ff8a3d',1.8);
  // fuse
  for(const[w,col]of[[5,INK],[2.4,'#f3dcae']]){c.beginPath();c.moveTo(3,-15);c.bezierCurveTo(4,-24,12,-25,13,-19);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
  star(c,14,-19,7.5,'#ff6a3d',6,1.5);star(c,14,-19,4.2,'#ffe04d',6);
  P(c,el(0,0,15,14.6),'#4b4f9c');S(c,el(-2,8,11.5,5.4),SH);S(c,el(-7,-8,4.6,2.6,-.6),HI);
  P(c,q=>q.roundRect(-3.5,-18,9,5.5,1.8),'#8b93d6',1.8);
  P(c,q=>{q.moveTo(-14.6,3.5);q.quadraticCurveTo(0,12.5,14.6,3.5);q.lineTo(13.6,8.5);q.quadraticCurveTo(0,17,-13.4,8.5);q.closePath()},'#ff5a4e',1.8);
  P(c,poly(-12,7,-22,4,-19.5,9,-23,13,-12,10.5),'#ff5a4e',1.8);
  eye(c,0,-2.5,5.2,'#ff8a00',.1,{noBlink:1,brow:1});eye(c,10,-2.5,4.4,'#ff8a00',.1,{noBlink:1});line(c,2.2,INK,6.6,-7.2,13.8,-9.2);
  P(c,q=>{q.moveTo(2.4,3.2);q.quadraticCurveTo(6.5,4.6,10.6,2.8);q.quadraticCurveTo(9.5,7.8,6.2,7.6);q.quadraticCurveTo(3.4,7.4,2.4,3.2)},'#5a1744',1.4);
 },
 ice(c){
  for(const s of[-1,1])P(c,el(s*6,14.5,5,2.8),'#5aa9ec',1.8);
  P(c,poly(-10,-8,-17,-19,-6,-14,-5,-28,1,-15,8,-25,8,-13,17,-17,11,-7),'#d9fbff',1.9);
  S(c,poly(-5,-26,-1.5,-15,-5,-13),'#8fdcff');S(c,poly(8,-23,7.4,-13,4.6,-13),'#8fdcff');
  P(c,q=>{q.moveTo(-15,4);q.quadraticCurveTo(-16,-12,0,-12);q.quadraticCurveTo(16,-12,15,4);q.quadraticCurveTo(14,15,0,15);q.quadraticCurveTo(-14,15,-15,4)},'#86dcff');
  S(c,el(3,7.5,10,6.4),'#eefcff');S(c,el(-8,-6,4.2,2.2,-.6),'#fff');
  for(const s of[-1,1])P(c,el(s*15.5,4,4,5.4,s*-.5),'#5fc3f5',1.8);
  eye(c,-1.5,-1,5.4,'#7a4df0',.1,{noBlink:1});eye(c,9,-1,4.8,'#7a4df0',.1,{noBlink:1});
  P(c,el(4.6,6.6,2.4,2.8),'#3a2a7a',1.4);blush(c,-7,5);blush(c,13,5);
 },
 crab(c){
  // chest on the back
  P(c,q=>q.roundRect(-17,-15,26,17,2.5),'#b9703a',2.1);S(c,q=>q.rect(-15.5,-8,23,2),'#8f4f27');
  P(c,q=>{q.moveTo(-18.5,-15);q.quadraticCurveTo(-19,-29,-4,-29);q.quadraticCurveTo(11,-29,10.5,-15);q.closePath()},'#d98d4c',2.1);
  for(const x of[-13,2])P(c,q=>q.rect(x,-28+(x<0?1.4:0),4.4,29),'#ffd23e',1.5);
  for(const[x,y]of[[-14,-15],[-8,-16.5],[-2,-15.5],[4,-16.5],[8.5,-15]])P(c,el(x,y,3.4,3.1),'#ffe04d',1.4);
  P(c,q=>q.roundRect(-7.5,-14,6.4,7,1.6),'#fff1b8',1.5);S(c,el(-4.3,-10.5,1.1,1.6),INK);
  for(const x of[-10,-3,5,11])line(c,3.4,INK,x,9,x+(x<0?-4:4),16.5);for(const x of[-10,-3,5,11])line(c,1.4,'#ff7d4d',x,9,x+(x<0?-4:4),16);
  P(c,el(1,6,15,8.6),'#ff8552');S(c,el(0,10.6,11,3.2),SH);S(c,el(-7,1.6,4,1.7,-.3),HI);
  for(const[x,s]of[[-16,-1],[19,1]]){c.save();c.translate(x,2);c.scale(s,1);P(c,el(0,0,5.6,6.2),'#ff6a45',1.9);P(c,poly(-1,-1.5,1.5,-8,5.6,-5),'#fff0d2',1.2);c.restore()}
  for(const x of[3,12])line(c,4,INK,x,0,x+.5,-5);
  eye(c,3,-5.5,4.8,'#12b5a6',.1,{noBlink:1});eye(c,12.4,-5.5,4.4,'#12b5a6',.1,{noBlink:1});
  P(c,q=>{q.moveTo(2,5);q.lineTo(13,5);q.quadraticCurveTo(12,11,7.5,11);q.quadraticCurveTo(3,11,2,5)},'#5a1744',1.5);S(c,q=>q.rect(4.4,5.6,6,1.7),'#fff');
 }};
function txt(c,s,x,y,size,col){c.font=`900 ${size}px "Nunito","Arial Rounded MT Bold",sans-serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=size*.32;c.strokeStyle=INK;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)}
function at(c,x,y,s,fn){c.save();c.translate(x,y);c.scale(s,Math.abs(s));fn(c);c.restore()}
function shard(c,x,y,h,w,r,col='#c9f6ff'){c.save();c.translate(x,y);c.rotate(r);P(c,poly(-w,0,-w*.8,-h*.68,0,-h,w*.8,-h*.62,w,0),col,2.4);S(c,poly(-w*.75,-3,-w*.55,-h*.62,-w*.1,-h*.82,-w*.2,-3),'#fff');c.restore()}
FIG.octo=c=>{
 for(const[x,y,d]of[[-11,10,-1],[-4,12,-1],[5,12,1],[12,10,1]]){c.beginPath();c.moveTo(x*.7,6);c.quadraticCurveTo(x,y+7,x+d*7,y+3);c.lineCap='round';c.lineWidth=8.4;c.strokeStyle=INK;c.stroke();c.lineWidth=4.8;c.strokeStyle='#ff8fc4';c.stroke()}
 P(c,q=>{q.moveTo(-13,7);q.quadraticCurveTo(-19,-17,0,-19);q.quadraticCurveTo(19,-17,13,7);q.quadraticCurveTo(0,13,-13,7)},'#ff7ab8');
 S(c,el(0,7,10.5,2.8),SH);S(c,el(-7,-12,4.4,2.4,-.6),HI);for(const[x,y,r]of[[9,-13,1.8],[12,-8,1.2],[4,-15.5,1.2]])S(c,el(x,y,r,r),'#ffc0de');
 eye(c,-1.5,-3,5.4,'#1f9bff',.1,{noBlink:1});eye(c,8.4,-3,4.7,'#1f9bff',.1,{noBlink:1});P(c,el(4,5,2.6,2.6),'#5a1744',1.5);blush(c,-8,3)};
FIG.jelly=c=>{
 for(const[x,l]of[[-10,9],[-4,13],[3,11],[9,13]]){c.beginPath();c.moveTo(x,3);c.quadraticCurveTo(x-4,3+l*.45,x,3+l*.6);c.quadraticCurveTo(x+4,3+l*.8,x,3+l);c.lineWidth=5.6;c.strokeStyle=INK;c.stroke();c.lineWidth=2.4;c.strokeStyle='#ffe98a';c.stroke()}
 P(c,q=>{q.moveTo(-16,3);q.quadraticCurveTo(-17,-20,0,-20);q.quadraticCurveTo(17,-20,16,3);for(let i=0;i<4;i++)q.quadraticCurveTo(12-i*8,9,8-i*8,3)},'#a184f5');
 S(c,el(-7,-13,4.6,2.4,-.6),HI);S(c,el(0,.6,12,2),SH);
 P(c,poly(1,-31,-6,-21,-1,-21,-3,-13.5,7,-23.5,1.5,-23.5,5,-31),'#ffe04d',1.8);
 eye(c,-1.5,-5,5,'#ffb300',.1,{noBlink:1,brow:1});eye(c,8.4,-5,4.4,'#ffb300',.1,{noBlink:1});line(c,2.2,INK,5,-9.4,12,-11.4);P(c,el(4,2,2.6,1.4),'#3a2470',1.4)};
function pad(c,x,y,o){ // up: hvor højt knappen står; k: opladning
 const rx=o.rx||58,ry=rx*.42,up=o.up;
 S(c,el(x,y+20,rx+16,ry+9),'rgba(16,60,140,.3)');
 // træflåde under knappen
 P(c,q=>{q.ellipse(x,y+11,rx+9,ry+6,0,0,TAU)},'#a86f40',2.6);P(c,q=>{q.ellipse(x,y+4,rx+9,ry+6,0,0,TAU)},'#dca066',2.6);
 c.beginPath();c.ellipse(x,y+15,rx+16,ry+8,0,.12,Math.PI-.12);c.lineWidth=4;c.strokeStyle='#fff';c.stroke();
 if(o.ready){c.globalAlpha=.55;S(c,el(x,y+2,rx+8,ry+5),'#fff3a0');c.globalAlpha=1}
 // cylinder
 P(c,q=>{q.moveTo(x-rx,y-up);q.lineTo(x-rx,y+2);q.ellipse(x,y+2,rx,ry,0,Math.PI,0,true);q.lineTo(x+rx,y-up);q.closePath()},o.side,2.6);
 P(c,el(x,y-up,rx,ry),'#4a3d70',2.6);
 if(o.k>0){c.save();c.translate(x,y-up);c.scale(1,ry/rx);c.beginPath();c.moveTo(0,0);c.arc(0,0,rx-1.5,Math.PI/2,Math.PI/2+o.k*TAU);c.closePath();c.fillStyle=o.col;c.fill();c.restore()}
 P(c,el(x,y-up,rx-14,ry-6.5),o.face,2.4);
 S(c,el(x-rx*.3,y-up-ry*.28,rx*.3,ry*.16,-.12),'rgba(255,255,255,.4)');
}
function padlock(c,x,y,s){at(c,x,y,s,c=>{c.beginPath();c.moveTo(-5.5,0);c.lineTo(-5.5,-5);c.arc(0,-5,5.5,Math.PI,0);c.lineTo(5.5,0);c.lineWidth=6;c.strokeStyle=INK;c.stroke();c.lineWidth=2.4;c.strokeStyle='#cfc3dd';c.stroke();P(c,q=>q.roundRect(-9.5,-1,19,14,3.5),'#cfc3dd',2.2);S(c,el(0,6,2,2.4),INK)})}
/* Bossens fartøjer. d = hvor ødelagt det er (0-1), boss = tegner bossen, der sidder i det. Samme mål som figurerne (radius ca. 16). */
const crackLines=(c,d,L)=>L.forEach((l,i)=>{if(d>(i+1)/(L.length+1))line(c,1.7,INK,...l)});
const VEH=[
 // båd
 (c,t,d,boss)=>{
  P(c,q=>q.rect(-22.5,-20,2.6,24),'#a86f40',1.5);P(c,q=>{q.moveTo(-22.5,-20);q.quadraticCurveTo(-29,-22,-34,-18+Math.sin(t*4));q.lineTo(-33,-10+Math.sin(t*4));q.quadraticCurveTo(-28,-13,-22.5,-11);q.closePath()},'#ff5a4e',1.6);star(c,-28.5,-15.5,2.8,'#ffe04d');
  c.save();c.translate(0,-7);c.scale(.92,.92);boss();c.restore();
  P(c,q=>{q.moveTo(-27,2);q.lineTo(27,2);q.quadraticCurveTo(26,12,18,17);q.lineTo(-18,17);q.quadraticCurveTo(-26,12,-27,2)},'#b9703a',2);
  line(c,1.3,'#8f4f27',-24.5,8,24.5,8);S(c,q=>q.rect(-23,4.4,46,1.6),'rgba(255,255,255,.22)');
  for(const x of[-14,0,14]){P(c,el(x,9.4,3.4,3.4),'#5b678f',1.6);S(c,el(x-.6,8.8,1.5,1.5),'#1b1530')}
  P(c,q=>q.roundRect(-29,-1,58,5.4,2.4),'#dca066',1.9);
  crackLines(c,d,[[-20,1,-16,6,-19,10],[9,0,6,6,10,12],[20,3,17,8,21,12]])},
 // flyver
 (c,t,d,boss)=>{
  P(c,q=>{q.moveTo(-9,-3);q.lineTo(-12,-19);q.lineTo(-4,-19);q.closePath()},'#d9482f',1.8);
  for(const s of[-1,1]){P(c,q=>q.roundRect(s>0?8:-39,1,31,8,4),'#ff6a5c',2);S(c,q=>q.rect(s>0?12:-35,2.6,23,1.7),HI);S(c,el(s*30,5,2.9,2.9),'#ffe04d')}
  c.save();c.translate(0,-8);c.scale(.85,.85);boss();c.restore();
  for(const s of[-1,1]){line(c,3,INK,s*7,15,s*11,21);P(c,q=>q.roundRect(s*11-7,19.5,14,4,2),'#dca066',1.6)}
  P(c,q=>{q.moveTo(-17,0);q.lineTo(17,0);q.quadraticCurveTo(17,17,0,18);q.quadraticCurveTo(-17,17,-17,0)},'#ff5a4e',2);S(c,q=>q.rect(-14,2,28,1.8),HI);
  P(c,el(0,9.5,5.6,5.6),'#cfd6e6',1.8);
  const k=Math.abs(Math.cos(t*19));S(c,el(0,9.5,17,17),'rgba(255,255,255,.2)');P(c,el(0,9.5,1.6+15*k,2.1),'#5b678f',1.4);P(c,el(0,9.5,2.4,2.4),'#ffd23e',1.5);
  crackLines(c,d,[[-33,2,-29,5,-32,8],[13,1,9,5,13,9],[32,2,28,5,31,8]])},
 // ubåd
 (c,t,d,boss)=>{
  const k=Math.abs(Math.cos(t*9));P(c,q=>q.rect(-33,4,6,4),'#8b93a8',1.5);P(c,el(-34,6,1.8,2+8*k),'#cfd6e6',1.5);
  P(c,poly(-22,2,-31,-6,-29,6),'#f2a41f',1.7);
  line(c,5.4,INK,19,-6,19,-25,25,-25);line(c,2.6,'#f2a41f',19,-6,19,-25,24.5,-25);P(c,el(26,-25,2.6,3.4),'#8ff0ff',1.5);
  S(c,el(0,-7,19,19),'rgba(205,245,255,.5)');c.save();c.translate(0,-6);c.scale(.68,.68);boss();c.restore();
  c.beginPath();c.arc(0,-7,19,Math.PI*.95,TAU+Math.PI*.05);c.lineWidth=3.2;c.strokeStyle=INK;c.stroke();c.lineWidth=1.2;c.strokeStyle='#dffbff';c.stroke();
  c.beginPath();c.arc(0,-7,15.5,Math.PI*1.1,Math.PI*1.32);c.lineWidth=2.4;c.strokeStyle='rgba(255,255,255,.85)';c.stroke();
  P(c,q=>{q.moveTo(-28,6);q.quadraticCurveTo(-26,-3,-14,-2);q.lineTo(18,-2);q.quadraticCurveTo(30,-1,30,7);q.quadraticCurveTo(29,18,12,18.5);q.lineTo(-14,18.5);q.quadraticCurveTo(-26,17,-28,6)},'#ffc93c',2.1);
  S(c,q=>{q.moveTo(-27,9);q.quadraticCurveTo(2,14,29,9);q.quadraticCurveTo(27,17.500,12,17.500);q.lineTo(-14,17.500);q.quadraticCurveTo(-25,16.500,-27,9)},'#f2a41f');
  for(const x of[-14,0,14]){P(c,el(x,6,4,4),'#5b678f',1.7);S(c,el(x-.6,5.300,2.300,2.300),'#8ff0ff')}
  crackLines(c,d,[[-22,1,-19,6,-23,10],[8,-1,6,5,9,10],[24,2,21,7,25,12]])}];

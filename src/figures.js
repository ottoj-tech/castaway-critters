/* The five critters, the push buttons and small drawing helpers */
const {P,S,el,poly,line,eye,beast,palm}=ART; const HI='rgba(255,255,255,.55)',SH='rgba(48,20,90,.2)';
const blush=(c,x,y)=>S(c,el(x,y,3,1.8),'rgba(255,80,120,.45)');
function star(c,x,y,R,col,n=5,lw=0){P(c,q=>{for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU-Math.PI/2,r=i%2?R*.45:R;q[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}q.closePath()},col,lw)}
// t=2.65 is the moment where an eye is closed
let blinking=false;const figEye=(c,x,y,r,iris,o={})=>blinking?eye(c,x,y,r,iris,2.65):eye(c,x,y,r,iris,.1,Object.assign({noBlink:1},o));
const FIG={
 // Boomer: a grumpy old turtle in a hard hat, with a bomb for a shell
 bomb(c){
  c.save();c.translate(-2.5,0);
  P(c,poly(-17,7,-25,9.5,-17,12),'#d9b25a',1.8);
  for(const x of[-11,5])P(c,q=>q.roundRect(x-4.5,7,9.5,9.5,4),'#d9b25a',1.9);
  for(const[w,col]of[[5,INK],[2.4,'#f3dcae']]){c.beginPath();c.moveTo(-6,-19);c.bezierCurveTo(-6,-28,3,-30,5,-25);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  star(c,6,-25,7.4,'#ff6a3d',6,1.5);star(c,6,-25,4,'#ffe04d',6);
  P(c,q=>q.roundRect(-10,-21,8.5,6,1.8),'#8b93d6',1.8);
  P(c,q=>{q.moveTo(-22,8);q.quadraticCurveTo(-23,-18,-5,-18);q.quadraticCurveTo(12,-18,12,8);q.closePath()},'#4b4f9c');
  c.save();c.beginPath();c.moveTo(-21,7);c.quadraticCurveTo(-22,-17,-5,-17);c.quadraticCurveTo(11,-17,11,7);c.clip();
  for(const[x,y,r]of[[-6,-6,6.6],[-19,-2,5.4],[6,-1,5],[-13,8,4.6],[0,9,4.8],[-16,-14,4]])S(c,q=>{for(let k=0;k<6;k++)q[k?'lineTo':'moveTo'](x+Math.cos(k*Math.PI/3)*r,y+Math.sin(k*Math.PI/3)*r);q.closePath()},'#666bc0');
  S(c,el(-12,-11.5,4.6,2.2,-.6),HI);c.restore();
  P(c,q=>q.roundRect(-24.5,5,37,6,3),'#ff9d4d',1.9);
  P(c,q=>{q.moveTo(2,-3);q.quadraticCurveTo(3,-14,14,-14);q.quadraticCurveTo(25,-13,25,-1);q.quadraticCurveTo(25,9,14,10);q.quadraticCurveTo(2,9,2,-3)},'#f2d27a');
  S(c,el(13,7,8,2.2),SH);
  figEye(c,9.5,-2.6,4.8,'#ff8a00',{lid:.55,lidCol:'#d9b25a'});figEye(c,19,-2.6,4.3,'#ff8a00',{lid:.55,lidCol:'#d9b25a'});
  P(c,q=>{q.moveTo(3,-8);q.quadraticCurveTo(4,-19,14,-19);q.quadraticCurveTo(23.500,-19,24.500,-8);q.closePath()},'#ff7a45',1.900);P(c,q=>q.roundRect(11.500,-21,5,12,2),'#ffa06a',1.500);
  P(c,q=>q.roundRect(.5,-9.500,27,3.800,1.900),'#ff7a45',1.800);
  c.beginPath();c.moveTo(8.5,5.6);c.quadraticCurveTo(14,3.4,21,4.4);c.lineWidth=2.2;c.strokeStyle=INK;c.stroke();P(c,poly(10.500,4.600,13.500,4,12.600,7.600),'#fff',1.1);c.restore();
 },
 // Frosty: a sleepy walrus with icicle tusks and a woolly hat
 ice(c){
  for(const s of[-1,1])P(c,el(s*7,14.6,6.4,2.9),'#5f8fdc',1.8);
  P(c,q=>{q.moveTo(-17,8);q.quadraticCurveTo(-17,-17,1,-17);q.quadraticCurveTo(18,-17,18,8);q.quadraticCurveTo(17,16,0,16);q.quadraticCurveTo(-17,16,-17,8)},'#86b6f5');
  S(c,el(1,12,13,3.2),SH);S(c,el(-11.5,-4,2.2,4.4,.35),HI);
  P(c,el(-16.5,8.5,4,7.4,.5),'#6fa1ea',1.8);P(c,el(18.5,8.5,3.8,7,-.5),'#6fa1ea',1.8);
  // hat
  P(c,el(-2,-28,4,3.8),'#fff',1.8);
  P(c,q=>{q.moveTo(-13,-13);q.quadraticCurveTo(-12.500,-26,0,-26);q.quadraticCurveTo(13,-26,15,-13);q.closePath()},'#ff6a5c',2);
  for(const x of[-6,1,8])line(c,1.500,'#d9482f',x*.6,-24,x,-18);
  P(c,q=>q.roundRect(-14.500,-17.500,31.500,5.800,2.900),'#fff1d8',1.900);for(const x of[-10,-4,2,8,13])line(c,1.300,'#dcc49a',x,-16,x,-13.200);
  figEye(c,.3,-5.2,5,'#3a63e0',{lid:.6,lidCol:'#b9d6ff'});figEye(c,11,-5.2,4.600,'#3a63e0',{lid:.6,lidCol:'#b9d6ff'});
  // icicle tusks
  for(const x of[1,11]){P(c,poly(x-2.700,6,x+2.700,6,x+.3,19.500),'#dffcff',1.800);S(c,poly(x-1.500,7,x-.2,7,x,16),'#8fdcff')}
  P(c,el(.8,5.2,6.800,4.600,-.12),'#eef7ff',1.800);P(c,el(11.4,5.2,6.200,4.400,.12),'#eef7ff',1.800);P(c,el(6.2,1.8,3.100,2.200),'#3a2a7a',1.300);S(c,el(5.4,1.1,1,.6),'#fff');
  for(const[x,y]of[[-2.500,5],[.5,7],[1.500,4.500],[11,4.500],[12,7],[14.500,5]])S(c,el(x,y,.8,.8),'#7d8fc4');
  line(c,1.300,INK,-5,3,-10,1.500);line(c,1.300,INK,-5,5.500,-10,6);line(c,1.300,INK,16.800,3,21,1.500);line(c,1.300,INK,16.800,5.500,21,6);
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
  figEye(c,3,-5.5,4.8,'#12b5a6');figEye(c,12.4,-5.5,4.4,'#12b5a6');
  P(c,q=>{q.moveTo(2,5);q.lineTo(13,5);q.quadraticCurveTo(12,11,7.5,11);q.quadraticCurveTo(3,11,2,5)},'#5a1744',1.5);S(c,q=>q.rect(4.4,5.6,6,1.7),'#fff');
 }};
function txt(c,s,x,y,size,col){c.font=`900 ${size}px "Nunito","Arial Rounded MT Bold",sans-serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=size*.32;c.strokeStyle=INK;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)}
function at(c,x,y,s,fn){c.save();c.translate(x,y);c.scale(s,Math.abs(s));fn(c);c.restore()}
function shard(c,x,y,h,w,r,col='#c9f6ff'){c.save();c.translate(x,y);c.rotate(r);P(c,poly(-w,0,-w*.8,-h*.68,0,-h,w*.8,-h*.62,w,0),col,2.4);S(c,poly(-w*.75,-3,-w*.55,-h*.62,-w*.1,-h*.82,-w*.2,-3),'#fff');c.restore()}
FIG.octo=c=>{
 for(const[x,y,d]of[[-11,10,-1],[-4,12,-1],[5,12,1],[12,10,1]]){c.beginPath();c.moveTo(x*.7,6);c.quadraticCurveTo(x,y+7,x+d*7,y+3);c.lineCap='round';c.lineWidth=8.4;c.strokeStyle=INK;c.stroke();c.lineWidth=4.8;c.strokeStyle='#ff8fc4';c.stroke()}
 P(c,q=>{q.moveTo(-13,7);q.quadraticCurveTo(-19,-17,0,-19);q.quadraticCurveTo(19,-17,13,7);q.quadraticCurveTo(0,13,-13,7)},'#ff7ab8');
 S(c,el(0,7,10.5,2.8),SH);S(c,el(-7,-12,4.4,2.4,-.6),HI);for(const[x,y,r]of[[9,-13,1.8],[12,-8,1.2],[4,-15.5,1.2]])S(c,el(x,y,r,r),'#ffc0de');
 figEye(c,-1.5,-3,5.4,'#1f9bff');figEye(c,8.4,-3,4.7,'#1f9bff');P(c,el(4,5,2.6,2.6),'#5a1744',1.5);blush(c,-8,3)};
// Zappy: a cheeky electric eel, curled up and fully charged
FIG.jelly=c=>{
 const body='#a184f5',thick=(...p)=>{for(const[w,col]of[[14.5,INK],[10.3,body]]){c.beginPath();c.moveTo(p[0],p[1]);c.bezierCurveTo(...p.slice(2));c.lineWidth=w;c.strokeStyle=col;c.stroke()}},bolt=(x,y,s,r)=>at(c,x,y,s,q=>{q.rotate(r);S(q,poly(1,-5,-3,.6,-.4,.6,-1.4,5,3,-1,.6,-1,2,-5),'#ffe04d')});
 // tail with a spark
 P(c,poly(-17,3,-27,-3,-23,-6,-30,-14,-19,-9,-22,-5.500,-13,-1),'#ffe04d',1.8);
 thick(-14,3,-24,17,6,17,13,10);S(c,el(-3,14.500,9,1.700),SH);bolt(-9,12,.8,.9);bolt(3,13,.8,1.3);
 // fin down the back
 P(c,poly(-3,-26,-13,-27,-10,-20,-18,-17,-12,-12,-17,-6,-9,-4,-4,-10),'#ffe04d',1.8);
 thick(13,10,16,-2,-9,6,-3,-10);S(c,el(0,1.6,3.4,1.5,-.5),HI);
 P(c,q=>{q.moveTo(-10,-13);q.quadraticCurveTo(-10,-27,4,-27);q.quadraticCurveTo(13,-27,17,-18);q.quadraticCurveTo(24,-15,22,-9);q.quadraticCurveTo(18,-2,5,-2.500);q.quadraticCurveTo(-9,-2,-10,-13)},body);
 S(c,el(-4,-21,3.600,2,-.7),HI);S(c,el(5,-4.500,9,1.600),SH);bolt(-5.500,-11,.75,.2);
 figEye(c,3,-17.5,6,'#ffb300');figEye(c,13,-18.500,4.700,'#ffb300');line(c,2.2,INK,-2,-25.500,6,-24.800);
 P(c,q=>{q.moveTo(1,-9.500);q.quadraticCurveTo(12,-8,20.500,-11.500);q.quadraticCurveTo(19,-3.800,10,-4);q.quadraticCurveTo(3,-4,1,-9.500)},'#5a1744',1.7);
 P(c,q=>q.rect(8.200,-8.700,3.400,2.900),'#fff',1);P(c,q=>q.rect(13,-9.200,3.200,2.800),'#fff',1)};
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
 // ubåd: bossen kigger op af lugen, og halvdelen af skroget er under vandet
 (c,t,d,boss)=>{
  const k=Math.abs(Math.cos(t*9));P(c,q=>q.rect(-37,8,7,4),'#8b93a8',1.5);P(c,el(-37.5,10,1.9,2+8*k),'#cfd6e6',1.5);
  P(c,poly(-19,4,-35,-9,-27,-9.500,-12,1),'#ff6a5c',1.8);
  line(c,5.6,INK,20.500,0,20.500,-24,27,-24);line(c,2.8,'#cfd6e6',20.500,0,20.500,-24,26.500,-24);P(c,q=>q.roundRect(26,-28,5.500,8,2),'#ff6a5c',1.6);P(c,el(32,-24,1.900,3.300),'#8ff0ff',1.4);
  c.save();c.translate(0,-9);c.scale(.88,.88);boss();c.restore();
  P(c,q=>{q.moveTo(-18,-3);q.lineTo(18,-3);q.lineTo(22,6);q.lineTo(-22,6);q.closePath()},'#ffc93c',1.9);
  P(c,q=>q.roundRect(-20.500,-6,41,5.200,2.600),'#ffe27a',1.9);
  P(c,q=>{q.moveTo(-32,10);q.quadraticCurveTo(-29,1,-14,1);q.lineTo(16,1);q.quadraticCurveTo(35,2,35,11);q.quadraticCurveTo(34,21,14,21);q.lineTo(-14,21);q.quadraticCurveTo(-28,20,-32,10)},'#ffc93c',2.1);
  S(c,q=>{q.moveTo(-30.500,12);q.lineTo(33.800,12);q.quadraticCurveTo(32,19.800,14,19.900);q.lineTo(-14,19.900);q.quadraticCurveTo(-26,19,-30.500,12)},'#f2a41f');S(c,q=>q.roundRect(-20,2.700,34,1.700,.8),'rgba(255,255,255,.6)');
  for(const x of[-14,0,14]){P(c,el(x,8,4,4),'#5b678f',1.7);S(c,el(x-.6,7.300,2.300,2.300),'#8ff0ff')}
  P(c,q=>q.roundRect(18,12.500,12,4,2),'#ff6a5c',1.600);
  crackLines(c,d,[[-24,4,-20,8,-24,13],[8,1.500,5.500,6,8.500,11],[27,3,23,7,27,11]])}];

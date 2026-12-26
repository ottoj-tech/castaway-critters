{
const DEV=true;   // build.py turns this off on the public page
const $=i=>document.getElementById(i),cv=$('cv'),c=cv.getContext('2d'),KEY='idle-knapper-2',calm=matchMedia('(prefers-reduced-motion: reduce)');
let figs={},FH=844,g=newGame(),speed=1,seen={},paused=false,W=390,H=844,sc=1,sb=0,st=0,front=676,back=500,by=300,T=0,parts=[],lunge=[0,0,0,0,0],shake=0,flash=0,bg=null,toastT=0,toastS='',saveT=0;
const X=[195,66,324,116,274],SC=[2.75,2.35,2.45,1.95,2.05],RX=[57,48,48,42,42],PY=[0,0,0,0,0],PAD=[{side:'#c93f86',face:'#ffa6d0',col:'#fff'},{side:'#3f9fd6',face:'#7fd0f5',col:'#e8fbff'},{side:'#d9482f',face:'#ff7a5c',col:'#ffd23e'},{side:'#2b9a63',face:'#5fd08c',col:'#a6ff8a'},{side:'#6546c7',face:'#b9a2fb',col:'#ffe04d'}],ALL=[0,1,2,3,4];
const NEWS=['','Frosty freezes enemies. Frozen enemies take double damage.','Boomer drops depth bombs. Fish hate them!','Goldie makes it rain coins.','Zappy shoots lightning at birds and hits the whole flock!'];
// hvem kommer på banen: almindelige, fugle og fisk, så man kan se på formen, hvad der virker
const KINDS=[['blimble','tootler','grumbok','snorklet'],['fluffdart','swoopkin','thunderplume'],['gloopfin','skitter','abyssnark']],kindOf=(st,ty)=>{let n=0;for(let i=1;i<st;i++)if(i%10&&E.type(i)===ty)n++;return KINDS[ty][n%KINDS[ty].length]};const nameOf={},nameNow=()=>nameOf[g.stage]??=bossName(g.stage);const VCOL=['#b9703a','#ff5a4e','#ffc93c'];let kindKey='',kindNow='';
const ICON=[null,(c)=>{P(c,q=>{q.moveTo(-10,-3);q.quadraticCurveTo(-5,-9,0,0);q.quadraticCurveTo(5,-9,10,-3);q.quadraticCurveTo(5,-3,0,6);q.quadraticCurveTo(-5,-3,-10,-3)},'#fff',1.9)},(c)=>{P(c,q=>{q.moveTo(-3,0);q.lineTo(-10,-5);q.lineTo(-10,5);q.closePath()},'#fff',1.9);P(c,el(2,0,7.5,5),'#fff',1.9);S(c,el(5,-1,1.2,1.2),INK)}],TCOL=['','#ffd23e','#4fb7f0'];
const badge=(ty,x,y,k)=>at(c,x,y,k,q=>{P(q,el(0,0,14,14),TCOL[ty],2.4);ICON[ty](q)});
let hopT=0,crateX=0,crateY=0;
// K, M, B, T, aa, ab ... zz, aaa, aab ... never runs out
const suf=k=>{if(k<5)return['','K','M','B','T'][k];k-=5;let len=2,n=676,s='';while(k>=n){k-=n;len++;n*=26}for(;len--;k=Math.floor(k/26))s=String.fromCharCode(97+k%26)+s;return s};
const fmtLog=L=>{L+=1e-9;if(L<4)return Math.floor(10**L).toLocaleString('en-US');const k=Math.floor(L/3),v=10**(L-k*3);return(v<100?(Math.floor(v*10)/10).toLocaleString('en-US'):Math.floor(v))+suf(k)};
const fmt=n=>n>0?fmtLog(Math.log10(n)+BIG.dec*g.z):'0';
const esc=()=>calm.matches,KEEP=['coins','pearls','pend','best','top','stage','lv','ch','farm','z'];
let savedAt=0,title=true,rise=0,titleT=0,frames=0;
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.g&&Array.isArray(s.g.lv)){const n=newGame();for(const k of KEEP)if(s.g[k]!==undefined)n[k]=s.g[k];g=n;if(s.g.pot)g.coins+=s.g.pot;if(E.isBoss(g)){g.stage--;g.farm=true}seen=s.seen||{};speed=DEV&&s.speed||1;SND.on=s.snd!==0;SND.music=(s.mus??s.snd)!==0;savedAt=s.at||0}}catch(e){}};
const pack=()=>{const o={};for(const k of KEEP)o[k]=g[k];return{g:o,seen,speed,snd:SND.on?1:0,mus:SND.music?1:0,at:savedAt||Date.now(),playing:!title}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(pack()))}catch(e){}};
load();

/* ---------- opstilling ---------- */
$('pads').innerHTML=[3,4,1,2,0].sort().map(s=>`<button class="pad"></button><button class="buy"><small></small><b><span class="coin"></span><span></span></b><i></i><u>×2</u></button>`).join('');
const pads=[...document.querySelectorAll('.pad')],buys=[...document.querySelectorAll('.buy')];
const probe=document.createElement('div');probe.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)';document.body.append(probe);
// iPhone, opened from the Home Screen: the page starts under the clock, but its window is too short by the height
// of the clock bar, and iOS cuts off everything below it. So keep all controls inside the window that iOS reports (h),
// use the missing piece (gap) as top margin, and only let the sea continue below.
const app=navigator.standalone===true;
function screenSize(){const w=innerWidth,v=window.visualViewport,h=Math.round(v&&v.scale<1.01?Math.min(innerHeight,v.height):innerHeight),gap=app&&h>w?Math.max(screen.width,screen.height)-h:0,ok=gap>15&&gap<75,cs=getComputedStyle(probe);
 return{w,h,full:ok?h+gap:Math.max(h,innerHeight),top:Math.max(parseFloat(cs.paddingTop)||0,ok?gap:0)+(app?8:0),bottom:ok?0:parseFloat(cs.paddingBottom)||0}}
let sizeKey='';
function size(){
 const m=screenSize(),w=m.w,h=m.h;sizeKey=JSON.stringify(m);document.documentElement.style.height=document.body.style.height=m.full+'px';const dpr=Math.min(devicePixelRatio||1,2.5);
 sc=Math.min(w/390,h/700);W=w/sc;H=h/sc;FH=m.full/sc;st=m.top/sc;sb=m.bottom/sc;
 cv.width=w*dpr;cv.height=m.full*dpr;cv.style.width=w+'px';cv.style.height=m.full+'px';cv.k=dpr*sc;
 const ox=(W-390)/2;$('ui').style.cssText=`width:390px;height:${H}px;transform:scale(${sc}) translateX(${ox}px)`;cv.ox=ox;
 front=H-132-Math.max(0,sb-8);back=front-178;by=back-150-Math.max(0,H-720)*.3;PY.splice(0,5,front+22,front,front,back,back);
 $('top').style.top=st+8+'px';$('bossrow').style.top=st+58+'px';$('fight').style.top=st+58+'px';$('sail').style.top=by+122+'px';$('mute').style.top=st+10+'px';$('start').style.top=H-Math.max(0,sb-8)-112+'px';$('info').style.top=H-Math.max(0,sb-8)-36+'px';figs={};
 for(const s of ALL){const y=PY[s],b=s>2;pads[s].style.cssText=`left:${X[s]-(b?48:56)}px;top:${y-(b?76:92)}px;width:${b?96:112}px;height:${b?100:120}px`;buys[s].style.cssText=`left:${X[s]-(b?46:50)}px;top:${y+(b?26:s?35:37)}px;width:${b?92:100}px;height:${b?56:60}px`}
 bg=null}
addEventListener('resize',size);window.visualViewport?.addEventListener('resize',size);size();
setInterval(()=>{if(JSON.stringify(screenSize())!==sizeKey)size()},400);     // iOS does not always tell when the measures change

/* ---------- tegning ---------- */
const spare=document.createElement('canvas');
// each critter is drawn once and then reused as a picture: far less work for the phone
function figPic(i){const shut=!esc()&&(T*.31+i*.37)%1>.965,key=shut?i+5:i;if(figs[key])return figs[key];blinking=shut;const k=cv.k*SC[i]*1.04,p=document.createElement('canvas');p.width=Math.ceil(68*k);p.height=Math.ceil(62*k);const q=p.getContext('2d');q.scale(k,k);q.translate(36,38);q.lineJoin=q.lineCap='round';FIG[CFG.figs[i].id](q);blinking=false;return figs[key]=p}
function drawBg(){
 const key=g.stage+'|'+W+'|'+FH+'|'+by;if(bg&&(bg.key===key||(hopT>0&&T-bg.at<.25&&T>=bg.at)))return;   // when stages fly by, the small colour steps can wait
 const w=Math.ceil(W*1.25),h=Math.ceil(FH*1.25);bg??=spare;if(bg.width!==w||bg.height!==h){bg.width=w;bg.height=h}bg.key=key;bg.at=T;const b=bg.getContext('2d');b.setTransform(1.25,0,0,1.25,0,0);b.lineJoin=b.lineCap='round';
 const C=j=>sea(g.stage,j),cx=W/2,cy=by;document.documentElement.style.background=document.body.style.background=C(2);b.fillStyle=C(2);b.fillRect(0,0,W,FH);
 const f=Math.max(1,W/430),ring=(r,col,a)=>{b.globalAlpha=a;b.fillStyle=col;b.beginPath();for(let q=0;q<=90;q++){const t=q/90*TAU,R=r*(1+Math.sin(t*5+r)*.03+Math.sin(t*3+r*.3)*.045);b.lineTo(cx+Math.cos(t)*R*f,cy+Math.sin(t)*R*1.15)}b.fill();b.globalAlpha=1};
 ring(430,C(1),.35);ring(345,C(1),.6);ring(255,C(1),1);ring(180,C(0),.35);ring(135,C(0),.6);}
// fjenderne kommer fra øen: en prik i horisonten på den første bane, stor og tæt på ved bane 100
const mobPos=[[178,14,3.3],[226,-58,2],[252,-104,1.25]];
let isleShow=null,isleN=0,landing=null,introT=0;
const islePos=()=>{const p=(g.stage-1)%100/99;isleShow??=p;isleShow+=(p-isleShow)*.06;const k=isleShow;return{x:300-k*48,y:by-128+k*30,s:.42+k*k*.35+k*.72}};
function drawIsland(){const n=islandOf(g.stage);if(n!==isleN){isleN=n;isleShow=null}const q=islePos();c.save();c.translate(q.x,Math.max(q.y,st+52+38*q.s));c.scale(q.s,q.s);drawIsle(c,n,T);c.restore()}
// i land: øen vokser frem, og holdet får dens navn at vide
function drawLanding(dt){const L=landing;L.t+=dt;if(L.t>=L.T){landing=null;return}const k=Math.min(1,L.t*1.8),e=1-(1-k)*(1-k),out=Math.max(0,(L.t-L.T+.35)/.35);
 c.save();c.globalAlpha=Math.min(k*1.6,1)*(1-out)*.6;c.fillStyle='#fff6d0';c.fillRect(-cv.ox,0,W,FH);c.restore();
 const s=1.1+e*1.75;c.save();c.globalAlpha=1-out;c.translate(252-57*e,by-100+140*e);c.scale(s,s);drawIsle(c,L.n,T);
 if(L.t>.7){const h=Math.min(1,(L.t-.7)*3),y=5-26*h,f=Math.sin(T*5);line(c,3.6,INK,-26,5,-26,y);line(c,1.5,'#dca066',-26,5,-26,y);P(c,q=>{q.moveTo(-26,y);q.quadraticCurveTo(-35,y-2,-43,y+1+f);q.lineTo(-42,y+10+f);q.quadraticCurveTo(-34,y+7,-26,y+10);q.closePath()},'#ff7ab8',1.7);star(c,-34.5,y+4.5,3,'#ffe04d')}c.restore();
 if(L.t<6&&Math.random()<.5)pop({k:'conf',x:Math.random()*390,y:by-190,vy:90+Math.random()*70,vx:(Math.random()-.5)*50,r:5,col:['#ff5a4e','#ffd23e','#34d6cd','#c46bf2','#fff'][Math.random()*5|0],L:2.2});
 c.globalAlpha=1-out;const z=L.t<.18?.6+L.t*2.6:1.06,nm=isleOf(L.n).name;txt(c,'Land ahoy!',195,by-128,21*z,'#fff');c.font='900 30px "Nunito",sans-serif';const f=Math.min(1,330/c.measureText(nm).width);txt(c,nm,195,by-92,30*z*f,'#ffe04d');c.globalAlpha=1}
function mobAt(m){if(m.boss){const k=Math.min(1,m.age*1.6);return{x:195,y:by-14-(1-k)*50,s:(by-st<270?3.6:4.3)*(m.mega&&by-st>=270?1.12:1)}}
 const j=g.mobs.indexOf(m),q=mobPos[Math.max(0,j)%3];m.x??=q[0]+14;m.y??=by+q[1]-22;m.s??=q[2]*.5;return{x:q[0],y:by+q[1],s:q[2]}}
function drawVehicle(m,cold,t,w){
 const ty=m.type,z=m.s*(ty===2?.92:.95),d=1-m.arm/100,k=m.vin=Math.min(1,(m.vin||0)+.05),up=(1-k)*(1-k),X=m.x,wob=m.hurt*10*Math.sin(T*70),wl=m.y+12*m.s,
  Y=ty===1?m.y-7*m.s+(cold?0:Math.sin(T*3)*5)-up*170:ty===2?m.y+3*m.s+(cold?0:Math.sin(T*2)*3)+up*70:m.y+(cold?0:Math.sin(T*2.6)*2)+up*50;
 m.cy=Y;m.lift=ty===1?7*m.s:ty===2?-9*m.s:0;
 const boss=()=>beast(c,'king',t+m.id,.25,{look:m.mega?7:((g.stage/10-1)|0)%7,seg:0,layer:'surface'});
 S(c,el(X,m.y+13*m.s,w*(ty===1?1.1:1.7),w*(ty===1?.3:.45)),'rgba(16,60,140,'+(ty===1?.34:.28)+')');
 const hull=(y0,y1,al)=>{c.save();if(ty!==1){c.beginPath();c.rect(X-250,y0,500,y1-y0);c.clip()}
 c.translate(X+wob,Y);c.rotate(cold?0:ty===1?Math.sin(T*2.2)*.05:Math.sin(T*1.8)*.03);c.scale(z,z);c.globalAlpha=al;VEH[ty](c,cold?1:t,d,boss);
 if(m.hurt>.09){c.globalAlpha=.25;S(c,el(0,2,28,16),'#fff')}c.restore();c.globalAlpha=1};
 const cut=wl+(ty===2?0:3*m.s);if(ty===2)hull(cut,cut+200,.42);hull(-200,cut,1);
 if(ty===2){   // skumkant hele vejen rundt om skroget og bobler fra den del, der er under vandet
  c.beginPath();c.ellipse(X,wl-.5*m.s,w*2.45,w*.2,0,.05,Math.PI-.05);c.lineWidth=6;c.strokeStyle='#fff';c.stroke();
  if(!cold&&Math.random()<.2)pop({k:'ring',x:X+(Math.random()-.5)*56*z,y:wl+(3+Math.random()*9)*m.s,r:5+Math.random()*7,col:'rgba(255,255,255,.9)',L:.8})}
 else if(ty===0){c.beginPath();c.ellipse(X,wl+2*m.s,w*1.75,w*.26,0,.05,Math.PI-.05);c.lineWidth=6;c.strokeStyle='#fff';c.stroke()}
 if(d>.45&&!cold&&Math.random()<.22)pop({k:'smoke',x:X+(Math.random()-.5)*40*z,y:Y+2*z,vy:-45,vx:12,r:6+Math.random()*6,L:.8});
 if(ty)badge(ty,X-34*z,Y-17*z,1.3)}
function drawMob(m,dt){
 const q=mobAt(m),e=1-Math.exp(-dt*11);if(m.boss)Object.assign(m,q);else{m.x+=(q.x-m.x)*e;m.y+=(q.y-m.y)*e;m.s+=(q.s-m.s)*e}
 const kk=g.stage+'|'+m.type;if(kk!==kindKey){kindKey=kk;kindNow=kindOf(g.stage,m.type)}
 const cold=g.frozen>0,t=cold?2:T,kind=m.boss?'king':kindNow,w=13.5*m.s*(m.mega?1.25:1),bob=cold?0:Math.sin(T*3+m.id)*1.4;
 // lift: fugle svæver over deres skygge, fisk ligger halvt nede i vandet
 if(m.boss&&!m.open)return drawVehicle(m,cold,t,w);const goal=m.boss?0:m.type===1?9*m.s:m.type===2?-8.5*m.s:0;m.lift??=goal;m.lift+=(goal-m.lift)*(1-Math.exp(-dt*6));
 const lift=m.lift,air=lift>2,deep=lift<-2,wl=m.y+12*m.s,flap=air&&!cold?Math.sin(T*4+m.id)*2.5:0,Y=m.y+bob-lift+flap,look={look:m.mega?7:((g.stage/10-1)|0)%7,seg:0,open:m.boss&&m.dizzy>0,layer:air?'air':deep?'sub':'surface'},sq=1+m.hurt*.7;m.cy=Y;
 const body=()=>{c.translate(m.x,Y);c.scale(m.s*sq,m.s*(2-sq));beast(c,kind,t+m.id,.25+m.hurt*2,look);
  if(m.hurt>.09){c.globalAlpha*=.4;S(c,el(0,0,14,13),'#fff');c.globalAlpha=1}if(cold){c.globalAlpha=.3;S(c,el(0,0,16,14),'#8fe6ff');c.globalAlpha=1}};
 S(c,el(m.x,m.y+13*m.s,w*(air?1:1.35),w*(air?.3:.4)),'rgba(16,60,140,'+(air?.34:.28)+')');
 if(deep){c.save();c.beginPath();c.rect(m.x-200,wl,400,200);c.clip();c.globalAlpha=.38;body();c.restore();c.globalAlpha=1}
 c.save();if(!air){c.beginPath();c.rect(m.x-200,m.y-300,400,300+12*m.s);c.clip()}body();c.restore();
 if(!air){c.beginPath();c.ellipse(m.x,m.y+13*m.s,w*1.38,w*.27,0,.05,Math.PI-.05);c.lineWidth=m.boss?6:3.5;c.strokeStyle='#fff';c.stroke()}
 if(cold){const z=m.s/4.9,yy=air?Y+2*m.s:m.y;for(const a of[[-88,56,64,15,-.32],[-60,64,46,13,-.12],[84,56,70,16,.34],[58,64,48,13,.14],[0,70,30,11,.03]])shard(c,m.x+a[0]*z,yy+a[1]*z,a[2]*z,a[3]*z,a[4],a[2]>60?'#a8ebff':'#c9f6ff')}
 if(!m.boss&&g.mobs[0]===m){const v=w*1.7,y=Y-22.5*m.s;P(c,q=>q.roundRect(m.x-v/2,y,v,7,3.5),'#3a2d5c',1.8);S(c,q=>q.roundRect(m.x-v/2+1.5,y+1.5,Math.max(2,(v-3)*m.hp/m.max),4,2),'#ff6b5e');if(m.type)badge(m.type,m.x-v/2-5,y+3,.82)}}
const upOf=s=>!g.lv[s]?3:(g.ch[s]>=1?20+(esc()||!s?0:Math.sin(T*7)*1.6):3+14*g.ch[s])*(s>2?.8:1);
function drawFig(i,x,y,s,lu,al=1){const b=esc()?0:Math.sin(T*3.4+i*2)*.02;c.save();c.globalAlpha=al;S(c,el(x,y+2,13*s,4.2*s),'rgba(42,20,60,.3)');c.translate(x,y-lu*16);c.scale(s*(1-b-lu*.04),s*(1+b+lu*.06));c.translate(0,-15);c.drawImage(figPic(i),-36,-38,68,62);c.restore()}
const pt=s=>({x:X[s],y:PY[s]-upOf(s)-5});
function pop(o){if(parts.length<140)parts.push(Object.assign({t:0,L:.8,vx:0,vy:0,g:0},o))}
function events(){
 for(const e of g.ev){const m=e.m;
  if(e.k==='hit'){if(e.tap)SND.play('tap');if(m.x===undefined)continue;const n=parts.filter(p=>p.k==='txt').length;if(e.d>0&&(e.big||e.tap||n<4))pop({k:'txt',s:fmt(e.d)+(e.fr?'!':'')+(e.big&&e.v===2?' ×2':''),x:m.x+(Math.random()-.5)*46,y:(m.cy??m.y)-(e.big?25:15)*m.s,vy:e.big?-30:-46,z:e.big?(e.v<.5?17:31):e.tap?19:e.fr?20:15,col:e.big?(e.v<.5?'#cfd3e6':'#ffb23e'):e.fr?'#bff3ff':e.tap?'#ff9fd0':'#fff',L:e.big?1.1:.65});if((e.big||e.tap)&&m.boss&&e.v===0&&Math.random()<(e.big?1:.35))pop({k:'shard',x:m.x+(Math.random()-.5)*60,y:(m.cy??m.y)-8*m.s,vx:(Math.random()-.5)*160,vy:-120,g:380,r:4+Math.random()*3,L:.5,col:VCOL[m.type]});if(e.big&&e.v<.5&&!g.weakT&&!(m.boss&&(m.open||m.type===(e.i===2?2:1)))){g.weakT=1;setTimeout(()=>g.weakT=0,300);pop({k:'txt',s:m.boss?'Blocked!':'Weak...',x:m.x,y:(m.cy??m.y)+9*m.s,vy:-14,z:30,col:'#cfd3e6',L:1.1})}pop({k:'star',x:m.x+(Math.random()-.5)*20,y:(m.cy??m.y)+(Math.random()-.5)*16,r:e.big?34:15,col:e.big?'#ffb23e':'#fff',L:e.big?.35:.16})}
  else if(e.k==='kill'){if(!m.boss)SND.play('pop');if(m.x===undefined)continue;pop({k:'txt',s:'+'+fmt(e.c),x:m.x,y:m.y+4*m.s,vy:-24,z:m.boss?28:16,col:'#ffd23e',L:.8});for(let i=0;i<(m.boss?8:2);i++)pop({k:'fly',x:m.x+(Math.random()-.5)*m.s*18,y:m.y+(Math.random()-.5)*m.s*10,L:.4+i*.05});for(let i=0;i<(m.boss?22:6);i++){const a=Math.random()*TAU,v=40+Math.random()*(m.boss?190:80);pop({k:'puff',x:m.x,y:m.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,g:330,r:m.boss?8:5.5,L:.5+Math.random()*.4})}}
  else if(e.k==='shot')SND.play('tick',(X[e.i]-195)/195),lunge[e.i]=Math.max(lunge[e.i],.4);
  else if(e.k==='power'){if(e.i)SND.play(e.id);lunge[e.i]=1.4;const p=pt(e.i);if(e.i)pop({k:'ring',x:p.x,y:p.y,r:80,col:PAD[e.i].col,L:.5});if(e.id==='octo'&&e.m)pop({k:'jet',x:p.x+4,y:p.y-88,m:e.m,L:.2});if(e.id==='jelly'){flash=.5;if(!esc())shake=12;for(const b of g.mobs.concat(e.m&&e.m.dead?[e.m]:[])){if(b.x===undefined)continue;const ty=b.cy??b.y,z=[[b.x+40,-20]];for(let i=1;i<7;i++)z.push([b.x+(i===6?0:(Math.random()-.5)*60),-20+(ty+20)*i/6]);pop({k:'bolt',z,L:.45})}}if(e.id==='ice'){flash=.45;for(let i=0;i<16;i++)pop({k:'ice',x:195+(Math.random()-.5)*300,y:by-90+Math.random()*150,vy:30,r:6+Math.random()*7,L:.9})}if(e.id==='bomb'){if(!esc())shake=9;pop({k:'star',x:195,y:by+34,r:70,col:'#ffe04d',L:.3});for(let i=0;i<16;i++)pop({k:'puff',x:195+(Math.random()-.5)*130,y:by+45,vx:(Math.random()-.5)*90,vy:-190-Math.random()*170,g:430,r:6+Math.random()*7,L:.85});pop({k:'ring',x:195,y:by+20,r:180,col:'#fff',L:.5})}if(e.id==='crab')for(let i=0;i<22;i++)pop({k:'coin',x:p.x,y:p.y-40,vx:(Math.random()-.4)*300,vy:-190-Math.random()*190,g:430,r:7.5,L:1.15});if(!seen.power){seen.power=1;save()}}
  else if(e.k==='gold'){const p=pt(e.i);pop({k:'txt',s:'+'+fmt(e.c),x:p.x+20,y:p.y-78,vy:-28,z:25,col:'#ffd23e',L:1.4})}
  else if(e.k==='crate'){SND.play(e.pearl?'pearl':'crate');pop({k:'ring',x:crateX,y:crateY,r:80,col:'#fff',L:.5});for(let i=0;i<18;i++)pop({k:e.pearl?'pearl':'coin',x:crateX,y:crateY,vx:(Math.random()-.5)*260,vy:-90-Math.random()*200,g:400,r:e.pearl?6:7.5,L:1});pop({k:'txt',s:e.pearl?'A pearl!':'+'+fmt(e.c),x:Math.max(75,Math.min(315,crateX)),y:crateY-34,vy:-26,z:e.pearl?31:26,col:e.pearl?'#ffc4f5':'#ffd23e',L:1.7});if(e.pearl){flash=.7;say('The pearl makes your team 1.5 times stronger right away',4)}save()}
  else if(e.k==='new'){SND.play('fresh');const p=pt(e.i);flash=.5;pop({k:'ring',x:p.x,y:p.y,r:120,col:'#fff',L:.7});for(let i=0;i<14;i++)pop({k:'puff',x:p.x,y:p.y-30,vx:(Math.random()-.5)*220,vy:-Math.random()*170,g:260,r:7,L:.7});say(NEWS[e.i],5);save()}
  else if(e.k==='lvl'){SND.play(e.dbl?'double':'buy');const p=pt(e.i);pop({k:'ring',x:p.x,y:p.y,r:e.dbl?95:55,col:'#fff',L:.4});if(e.dbl)pop({k:'txt',s:'Double damage!',x:Math.max(80,Math.min(310,p.x)),y:p.y-72,vy:-16,z:21,col:'#ffe04d',L:1.4})}
  else if(e.k==='dent'){SND.play('dent');if(m.x!==undefined){if(!esc())shake=7;for(let i=0;i<12;i++)pop({k:'shard',col:i%3?VCOL[m.type]:'#dca066',x:m.x+(Math.random()-.5)*90,y:(m.cy??m.y)-4*m.s,vx:(Math.random()-.5)*260,vy:-70-Math.random()*170,g:480,r:5+Math.random()*5,L:.8});pop({k:'txt',s:'Crunch!',x:m.x,y:by+84,vy:-14,z:27,col:'#fff',L:1.1})}
   if((seen.dent||0)<3){seen.dent=(seen.dent||0)+1;say('Half broken! Keep slamming!',2.6)}}
  else if(e.k==='crack'){SND.play('crack');if(m.x!==undefined){m.vin=0;flash=.35;if(!esc())shake=11;for(let i=0;i<14;i++)pop({k:'puff',x:m.x+(Math.random()-.5)*110,y:m.y+48,vx:(Math.random()-.5)*170,vy:-80-Math.random()*170,g:380,r:6+Math.random()*7,L:.75});for(let i=0;i<24;i++)pop({k:'shard',col:i%3?VCOL[m.type]:'#dca066',x:m.x+(Math.random()-.5)*90,y:(m.cy??m.y)-6*m.s,vx:(Math.random()-.5)*330,vy:-90-Math.random()*220,g:480,r:6+Math.random()*7,L:.9});pop({k:'txt',s:'Crash!',x:m.x,y:(m.cy??m.y)-24*m.s,vy:-14,z:32,col:'#ffe04d',L:1.3})}
   if((seen.crack||0)<4){seen.crack=(seen.crack||0)+1;say('The boss is in the water! Now use everything else!',3.2)}}
  else if(e.k==='bounce'){SND.play('bounce');if(m.x!==undefined)pop({k:'txt',s:'Bounced off!',x:m.x,y:(m.cy??m.y)+9*m.s,vy:-14,z:28,col:'#bff3ff',L:1.1});if((seen.bounce||0)<3){seen.bounce=(seen.bounce||0)+1;say('Save the ice for when the boss is in the water.',3.5)}}
  else if(e.k==='stage'){if(E.isBoss(g)){introT=E.smash(g,g.stage)?0:2.2;if(introT)SND.play('boss');const t=E.type(g.stage),i=t===2?2:t===1?4:0,k='key'+t+(g.lv[i]?'':'x');if((seen[k]||0)<3){seen[k]=(seen[k]||0)+1;if(!g.streak)say(!t?'Slam the boat to pieces with Octo!':g.lv[i]?(t===2?'A submarine! Use Boomer.':'A plane! Use Zappy.'):'Keep slamming! Someone must be better at this...',4.5)}}else{const ty=E.type(g.stage),i=ty===1?4:2,k='ty'+ty;if(ty&&!E.isBoss(g)&&!g.farm&&(seen[k]||0)<(g.lv[i]?2:1)){seen[k]=(seen[k]||0)+1;say(g.lv[i]?(ty===1?'Birds! Zappy is great against them.':'Fish! Boomer is great against them.'):ty===1?'Birds are hard to hit. Someone must be good at this...':'Fish are hard to hit. Someone must be good at this...',4.5)}}}
  else if(e.k==='lost')SND.play('lost'),say(bossName(e.stage)+' got away! Get a bit stronger and try again.',3.5);
  else if(e.k==='won'){if(e.nw||!e.over)SND.play(e.mega?'land':'won');const nm=bossName(e.stage);if(!e.over||e.nw)say(nm+' is defeated!'+(e.nw?(n=>n>1?` You got ${n} pearls.`:' You got a pearl.')(E.bossPearls(e.stage)):''),e.mega?4:3);
   if(e.mega&&(e.nw||!e.over)){landing={n:islandOf(e.stage),t:0,T:1/0};flash=.6}else if(e.mega)pop({k:'txt',s:isleOf(islandOf(e.stage)).name,x:195,y:by-120,vy:-10,z:20,col:'#fff',L:1.2});save()}
  else if(e.k==='hop'){SND.play('hop');hopT=.4;parts=parts.filter(p=>!p.hop);pop({k:'txt',hop:1,s:(e.n>12?'Tailwind! +':'+')+(e.n+1)+' stages',x:195,y:Math.max(st+140,by-165),vy:-26,z:e.n>12?30:23,col:e.n>12?'#8ff0ff':'#fff',L:.9})}
  else if(e.k==='reset'){SND.play('start');flash=1;parts=[];isleN=0;landing=null}}
 g.ev=[]}
function drawParts(dt){for(const p of parts.slice().sort((a,b)=>(a.k==='txt')-(b.k==='txt'))){p.t+=dt;const k=p.t/p.L;if(k>=1)continue;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.k==='txt'){c.globalAlpha=k>.6?(1-k)/.4:1;txt(c,p.s,p.x,p.y,p.z*(k<.12?.7+k*3:1.06),p.col)}
  else if(p.k==='jet'){if(p.m.x!==undefined){const e=Math.min(1,k*2.2),x=p.x+(p.m.x-p.x)*e,y=p.y+(p.m.y-p.y)*e;line(c,13,INK,p.x,p.y,x,y);line(c,8,'#8ff0ff',p.x,p.y,x,y);line(c,3,'#fff',p.x,p.y,x,y)}}
  else if(p.k==='bolt'){c.globalAlpha=1-k*k;const z=p.z.flat();c.lineJoin='miter';line(c,17,INK,...z);line(c,11,'#ffe04d',...z);line(c,4,'#fff',...z);c.lineJoin='round'}
  else if(p.k==='fly'){const e=k*k;P(c,el(p.x+(26-p.x)*e,p.y+(st+27-p.y)*e,9,9),'#ffd23e',2.2)}
  else if(p.k==='conf'){c.save();c.translate(p.x,p.y);c.rotate(p.t*5+p.x);S(c,q=>q.rect(-p.r,-p.r*.5,p.r*2,p.r),p.col);c.restore()}
  else if(p.k==='shard'){c.save();c.translate(p.x,p.y);c.rotate(p.t*9+p.r);P(c,poly(-p.r,-p.r*.6,p.r,-p.r*.3,p.r*.4,p.r*.8),p.col||'#c9d2e6',1.8);c.restore()}
  else if(p.k==='smoke'){c.globalAlpha=(1-k)*.6;S(c,el(p.x,p.y,p.r*(1+k*1.4),p.r*(1+k*1.4)),'#4a4460')}
  else if(p.k==='star')star(c,p.x,p.y,p.r*(.7+k*.5),p.col,8);
  else if(p.k==='ring'){c.globalAlpha=1-k;c.beginPath();c.ellipse(p.x,p.y,p.r*(.4+k*.7),p.r*(.4+k*.7)*.45,0,0,TAU);c.lineWidth=7*(1-k)+1;c.strokeStyle=p.col;c.stroke()}
  else if(p.k==='coin')P(c,el(p.x,p.y,p.r*Math.max(.25,Math.abs(Math.cos(p.t*9+p.x))),p.r),'#ffd23e',2);
  else if(p.k==='pearl'){P(c,el(p.x,p.y,p.r,p.r),'#ffd6ee',2);S(c,el(p.x-2,p.y-2,2,2),'#fff')}
  else if(p.k==='puff'){c.globalAlpha=1-k;P(c,el(p.x,p.y,p.r*(1+k),p.r*(1+k)),'#fff',1.6)}
  else if(p.k==='ice'){c.globalAlpha=1-k;for(let i=0;i<3;i++){const a=i*Math.PI/3;line(c,2.6,'#fff',p.x-Math.cos(a)*p.r,p.y-Math.sin(a)*p.r,p.x+Math.cos(a)*p.r,p.y+Math.sin(a)*p.r)}}
  c.globalAlpha=1}parts=parts.filter(p=>p.t<p.L)}
// startskærmen: samme hav og de samme critters som i spillet, så man glider direkte ind i det, når man trykker
const LOGO=[['Castaway',58,'#fff4d9','#ffd9a0'],['Critters',74,'#ffe04d','#ffae2b']];
function drawTitle(){
 const on=title?Math.min(1,titleT*2.4):Math.max(0,1-(T-titleT)*3.2),e=on*on*(3-2*on),y0=st+Math.min(118,(H-st)*.13);if(on<=0)return;
 const top=y0+104,feet=back-rise-92,iy=Math.max(top+62,Math.min(feet+8,(top+feet)/2+52)),n=Math.max(1,Math.floor(g.best/100));
 c.save();c.globalAlpha=e;at(c,195,iy,Math.min(2.5,(iy-top+16)/38),q=>drawIsle(q,n,T));
 const bx=((T*20+330)%620)-115,ty=Math.floor((T*20+330)/620)%2?1:0;at(c,bx,iy+(ty?-70:34)+Math.sin(T*2)*3,1.25,q=>{if(!ty)S(q,el(0,17,38,7),'rgba(16,60,140,.28)');VEH[ty](q,T,0,()=>beast(q,'king',T,.25,{look:ty*2,layer:'surface'}))});c.restore();
 LOGO.forEach(([word,size,a,b],j)=>{c.font=`900 ${size}px "Nunito","Arial Rounded MT Bold",sans-serif`;c.textAlign='center';const w=[...word].map(q=>c.measureText(q).width-size*.015),W0=w.reduce((x,y)=>x+y,0),f=Math.min(1,345/W0);let x=-W0/2;
  c.save();c.translate(195,y0+j*66-(1-e)*260);c.scale(f,f);const L=[...word].map((q,i)=>{const X=x+w[i]/2;x+=w[i];const u=X/W0*2;return{q,X,Y:u*u*15+(esc()?0:Math.sin(T*2.4+i*.55+j)*2.6),R:u*.13}});
  for(const pass of[0,1,2])for(const l of L){c.save();c.translate(l.X,l.Y);c.rotate(l.R);c.lineJoin='round';
   if(pass===0){c.lineWidth=size*.27;c.strokeStyle=INK;c.strokeText(l.q,0,7);c.strokeText(l.q,0,0)}else if(pass===1){c.fillStyle=b;c.fillText(l.q,0,0)}else{c.beginPath();c.rect(-size,-size,size*2,size*.69);c.clip();c.fillStyle=a;c.fillText(l.q,0,0)}c.restore()}
  c.restore()})}
function draw(dt){
 drawBg();c.setTransform(cv.k,0,0,cv.k,0,0);c.lineJoin=c.lineCap='round';c.drawImage(bg,0,0,W,FH);
 shake=Math.max(0,shake-dt*26);c.translate(cv.ox+(Math.random()-.5)*shake,(Math.random()-.5)*shake);
 for(let i=0;i<7;i++){const x=(i*137)%390,y=by-60+((i*211)%Math.max(200,H-by)),o=Math.sin(T*.8+i)*6;c.beginPath();c.moveTo(x-16+o,y);c.quadraticCurveTo(x-8+o,y-6,x+o,y);c.quadraticCurveTo(x+8+o,y+6,x+16+o,y);c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.38)';c.stroke()}
 const tg=title?84:0;rise=frames++?rise+(tg-rise)*(1-Math.exp(-dt*9)):tg;if(Math.abs(tg-rise)<.3)rise=tg;
 if(title||T-titleT<.4)drawTitle();if(title){if(Math.random()<dt*1.1){const i=Math.random()*5|0;if(g.lv[i]&&!esc())lunge[i]=1.3}}else{drawIsland();
 for(const m of g.mobs.slice().sort((a,b)=>(a.y||0)-(b.y||0)))drawMob(m,dt);}
 if(g.crate&&!title){const k=g.crate.t/CFG.crateStay;crateX=-40+470*k;crateY=by+58+Math.sin(T*1.1)*4;at(c,crateX,crateY,1.25,q=>ART.crate(q,T,false))}
 c.save();c.translate(0,-rise);for(const s of[3,4,1,2,0]){if(!E.shown(g,s))continue;const y=PY[s],u=upOf(s),rx=RX[s];if(!g.lv[s]){pad(c,X[s],y,{rx,up:3,k:0,side:'#655a85',face:'#8478a0'});padlock(c,X[s],y-10,1.25);continue}
  pad(c,X[s],y,{rx,up:u,k:g.ch[s],ready:g.ch[s]>=1,...PAD[s]});lunge[s]=Math.max(0,lunge[s]-dt*6);drawFig(s,X[s],y-u-5,SC[s],Math.min(1,lunge[s]));const ty=s===2?2:s===4?1:0;if(ty&&g.top>=(ty===2?CFG.fish:CFG.birds)){const hot=g.mobs[0]&&g.mobs[0].type===ty&&!g.mobs[0].open;badge(ty,X[s]-rx+3,y+8,hot&&!esc()?1.05+Math.sin(T*8)*.09:.92)}}c.restore();
 for(const q of g.shots){if(q.m.x===undefined)continue;const a=pt(q.i),k=q.t/q.T,x=a.x+(q.m.x-a.x)*k,y=a.y-45+(q.m.y-a.y+45)*k-Math.sin(k*Math.PI)*46,id=CFG.figs[q.i].id;
  if(id==='bomb'){P(c,el(x,y,9,9),'#4b4f9c',2.3);S(c,el(x-3,y-3.5,2.6,1.8),HI);star(c,x+6,y-8,5.5,'#ffb23e',6,1.2)}else if(id==='ice')P(c,poly(x,y-15,x+7.5,y,x,y+9,x-7.5,y),'#d9fbff',2.2);else if(id==='octo'){P(c,el(x,y,6.5,6.5),'#8ff0ff',2);S(c,el(x-2,y-2.5,2,1.4),'#fff')}else if(id==='jelly')star(c,x,y,10,'#ffe04d',4,2);else{P(c,el(x,y,8,8),'#ffd23e',2.2);S(c,el(x-2.5,y-3,2.4,1.6),'#fff')}}
 drawParts(dt);
 if(!title&&introT>0&&g.mobs[0]&&g.mobs[0].boss){introT-=dt;const a=2.2-introT,z=a<.16?.5+a*3.6:1.06;c.globalAlpha=Math.max(0,Math.min(1,introT*2.5));c.font='900 29px "Nunito",sans-serif';const nm=nameNow(),f=Math.min(1,335/c.measureText(nm).width);txt(c,nm,195,by+82,29*z*f,'#ffe04d');c.globalAlpha=1}
 if(landing)drawLanding(dt);
 if(hopT>0){hopT-=dt;for(let i=0;i<9;i++){const y=by-150+((i*83+T*1500)%Math.max(200,H-by+60));line(c,3,'rgba(255,255,255,.55)',(i*97)%390,y,(i*97)%390,y+46)}}
 if(flash>0){flash-=dt*1.6;c.setTransform(1,0,0,1,0,0);c.globalAlpha=Math.max(0,flash)*.6;c.fillStyle='#e6fbff';c.fillRect(0,0,cv.width,cv.height);c.globalAlpha=1}}

/* ---------- tekst og knapper ---------- */
const say=(s,t=2.6)=>{toastS=s;toastT=t};
const set=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function hint(){if(toastT>0)return toastS;if(landing)return'';if(!seen.tap)return'Tap the octopus as fast as you can!';if(!seen.crate&&g.crate)return'Tap the crate before it drifts away';if(!seen.buy&&g.coins>=E.cost(g,0))return'Tap the price to buy a level';if(!seen.reset&&g.farm&&g.pend)return'Stuck? Tap the pearl at the top';return''}
const cls=(e,t)=>{if(e.className!==t)e.className=t};
function ui(){
 const bm=g.mobs[0];SND.song(!title&&!landing&&bm&&bm.boss&&!bm.over?'boss':'sea');if(title)return;
 cls($('top'),g.stage>999?'row tight':'row');
 set($('coins'),fmt(g.coins));set($('pn'),g.pend?`${g.pearls} +${g.pend}`:''+g.pearls);$('pearls').classList.toggle('has',g.farm&&g.pend>0);
 const boss=E.isBoss(g),m=g.mobs[0];set($('stage').children[1],'Stage '+g.stage);$('stage').children[0].style.transform=`scaleX(${boss?1:1-(g.left+g.mobs.length)/CFG.mobs})`;
 $('sail').hidden=!(landing&&landing.t>1&&landing.T===1/0);$('bossrow').hidden=!boss;$('fight').hidden=!g.farm;if(g.farm)set($('fight'),'Fight '+bossName(g.stage+1));
 if(boss){const h=m?Math.max(0,m.hp/m.max):g.left?1:0;$('hpf').style.transform=`scaleX(${h})`;set($('hpt').previousElementSibling,nameNow()+(m&&m.dizzy>0?' · dizzy!':''));$('arm').style.transform=`scaleX(${m&&!m.open?m.arm/100:0})`;set($('hpt'),m?fmt(Math.max(0,m.hp)):'');const cold=g.frozen>0;cls($('clock'),'pill'+(cold?' cold':g.clock<10?' low':''));$('flake').style.display=cold?'':'none';set($('sec'),Math.ceil(g.clock)+' sec')}
 for(const i of ALL){const b=buys[i],vis=E.shown(g,i),own=g.lv[i]>0;b.hidden=!vis;pads[i].hidden=!own;if(!vis)continue;const k=E.cost(g,i),ok=g.coins>=k,f=CFG.figs[i].name;b.classList.toggle('can',ok);const lab=own?f+' Lv '+g.lv[i]:'New critter';set(b.children[0],lab);cls(b.children[0],lab.length>13?'long xl':lab.length>12?'long':'');set(b.children[1].children[1],fmt(k));b.classList.toggle('new',!own);b.classList.toggle('dbl',own&&g.lv[i]%10===9);b.children[2].style.setProperty('--p',(own?g.lv[i]%10*7.3:Math.min(1,g.coins/k)*100)+'%');
  const l=own?`${f}, buy level ${g.lv[i]+1}${g.lv[i]%10===9?', doubles damage':''}`:'Buy new critter';if(b.ariaLabel!==l)b.ariaLabel=l;const r=`${f}, ${g.ch[i]>=1?'ready':'charging'}`;if(pads[i].ariaLabel!==r)pads[i].ariaLabel=r}
 $('crate').hidden=!g.crate;if(g.crate){$('crate').style.left=crateX-32+'px';$('crate').style.top=crateY-32+'px'}
 const h=hint();$('hint').hidden=!h;if(h){set($('hint'),h);$('hint').style.top=st+(g.farm?116:boss?100:62)+'px'}}
const buyAt=(s,n=1)=>{const ok=n>1?E.buyMany(g,s,n):E.buy(g,s);if(ok&&!seen.buy)seen.buy=1;return ok};
buys.forEach((b,s)=>{let h=0;const stop=()=>{clearTimeout(h);h=0};
 b.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();stop();buyAt(s);let d=330,k=0;const again=()=>{if(paused||title||!g.lv[s])return stop();k++;buyAt(s,k<35?1:Math.min(100,Math.ceil((k-34)/12)));d=Math.max(38,d*.8);h=setTimeout(again,d)};h=setTimeout(again,430)});
 for(const x of['pointerup','pointercancel','pointerleave'])b.addEventListener(x,stop);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();buyAt(s)}})});
// først når man trykker på knappen, sejler holdet videre
$('sail').onclick=()=>{if(landing&&landing.T===1/0)landing.T=landing.t+.35};
const tap=s=>{if(!g.lv[s]||paused||landing||title)return;if(!s)seen.tap=1;if(g.ch[s]<1){if(!s){g.want=0;g.wantT=.2}else lunge[s]=Math.max(lunge[s],.25);return}E.fire(g,s)};
pads.forEach((b,s)=>{let h=0;const off=()=>{clearInterval(h);h=0};b.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();tap(s);if(!s){off();h=setInterval(()=>tap(0),400)}});for(const x of['pointerup','pointercancel','pointerleave'])b.addEventListener(x,off);b.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();tap(s)}})});
$('crate').addEventListener('pointerdown',e=>{e.preventDefault();if(paused)return;seen.crate=1;E.open(g)});$('crate').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();seen.crate=1;E.open(g)}});
$('fight').onclick=()=>E.challenge(g);
const modal=(h,back)=>{paused=true;$('modal').firstElementChild.innerHTML=h;$('modal').hidden=false;$('modal').querySelector('button').focus({preventScroll:true})},close=()=>{paused=false;$('modal').hidden=true;save()};
const on=(i,f)=>$(i)&&($(i).onclick=f),power=p=>{const L=p*Math.log10(CFG.pearl);return L<4?(10**L).toLocaleString('en-US',{maximumFractionDigits:1}):fmtLog(L)};
$('pearls').onclick=()=>{const a=power(g.pearls),b=power(g.pearls+g.pend);seen.reset=g.pend?1:seen.reset;
 modal(g.pend?`<h2>Start over?</h2><p>You go back to stage 1 and level 1, but you keep your critters, and your ${g.pend===1?'new pearl makes':g.pend+' new pearls make'} the team stronger forever.</p><p>Damage now: <b>×${a}</b><br>Damage after: <b>×${b}</b></p><button class="main" id="go">Start over</button><button id="no">Stay here</button>`:`<h2>Pearls</h2><p>New bosses give 1 or 2 pearls, and the giant at every island gives ${CFG.megaPearls}. Your critters also dive for pearls while you are away: one every 2 hours, up to 6. The next new boss is on stage ${g.best+10}.</p><p>Damage right now: <b>×${a}</b></p><button class="main" id="no">Close</button>`);on('no',close);on('go',()=>{E.reset(g);close()})};
$('menu').onclick=menu;
function menu(){modal(`<h2>Pause</h2>${isleLine()}<button class="main" id="no">Keep playing</button><div class="two"><button id="snd">Sound: ${SND.on?'on':'off'}</button><button id="mus">Music: ${SND.music?'on':'off'}</button></div><button id="how">How to play</button><button id="home">Start screen</button>${DEV?`<button id="sp">Test speed: ${speed}×</button>`:''}<button class="quiet" id="wipe">Erase everything</button>`);
 on('no',close);on('how',howTo);on('snd',()=>{SND.on=!SND.on;SND.play('buy');muteIcon();save();menu()});on('mus',()=>{SND.music=!SND.music;muteIcon();save();menu()});on('home',()=>{close();showTitle()});on('sp',()=>{speed=speed===1?3:1;menu()});
 on('wipe',()=>{modal('<h2>Erase everything?</h2><p>Pearls, levels and stages will be gone.</p><button class="main" id="no">Keep my game</button><button class="bad" id="yes">Erase everything</button>');on('no',menu);on('yes',()=>{g=newGame();seen={bal:1};parts=[];landing=null;isleN=0;close();showTitle()})})}
function howTo(){const h=i=>g.lv[i]>0,L=['<b>Octo</b> is for slamming. Tap fast, or hold your finger down for a calmer pace.'];
 if(h(1))L.push('<b>Frosty</b> stops the clock. Frozen enemies take double damage.');if(h(2))L.push('<b>Boomer</b> is best against fish and submarines.');if(h(3))L.push('<b>Goldie</b> makes it rain coins.');if(h(4))L.push('<b>Zappy</b> is best against birds and planes.');
 L.push('<b>Bosses:</b> break the boat first. Then use everything while the boss is in the water!','<b>Every 10th level</b> doubles the damage. Hold a price down to buy many levels.','<b>Pearls</b> make your team stronger forever. Boss pearls work when you start over.','<b>Take a break:</b> your critters dive for a pearl every 2 hours while you are away, up to 6.');
 modal(`<h2>How to play</h2><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul><button class="main" id="no">Got it</button>`);on('no',menu)}
// the speaker on the start screen turns everything on or off; sound and music have a button each in the pause menu
function muteIcon(){$('mute').classList.toggle('off',!SND.on&&!SND.music)}
$('mute').onclick=()=>{const v=!(SND.on||SND.music);SND.on=SND.music=v;SND.play('buy');muteIcon();save()};
/* ---------- startskærm og velkommen tilbage ---------- */
// 26 December: bosses began to give more pearls. Older saves get the difference once, for the bosses already beaten
let gift=0;function settle(){if(seen.bal)return;seen.bal=1;const m=Math.floor(g.best/100);gift=Math.floor(g.best/20)+m;g.pearls+=gift}
function showTitle(first){if(!first)save();title=true;titleT=esc()?1:0;parts=[];toastT=0;shake=0;$('ui').classList.add('title');set($('start'),seen.tap?'Continue':'Play');set($('info'),seen.tap?'Stage '+g.stage+(g.best>=100?' · '+isleOf(Math.floor(g.best/100)).name:''):'')}
$('start').onclick=()=>{if(!title||paused)return;SND.wake();title=false;titleT=T;$('ui').classList.remove('title');SND.play('start');setTimeout(()=>{if(title||paused||!welcome())save()},450)};
// mønter for den tid, spillet har været lukket
function welcome(){const s=savedAt?(Date.now()-savedAt)/1000:0,a=seen.tap?E.away(g,s,seen.dive||0):{c:0,p:0,rest:0},c=a.c,p=a.p,gf=gift;savedAt=0;gift=0;seen.dive=a.rest;if(!(c>=1)&&!p&&!gf)return false;E.gain(g,c);g.pearls+=p;save();
 const n=p+gf,x=n?`<div class="big"><span class="pearl"></span>+${n}</div><p>Your team is now <b>${power(n)} times</b> stronger!</p>`:'';
 modal(`<h2>Welcome back!</h2><p>${p?'Your critters fished for coins and dived for pearls while you were away.':c>=1?'Your critters kept fishing for coins while you were away.':''}${gf?` Bosses now give more pearls, so here ${gf===1?'is 1':'are '+gf} for the ones you already beat!`:''}</p>${c>=1?`<div class="big"><span class="coin"></span>+${fmt(c)}</div>`:''}${x}<button class="main" id="no">Thanks, team!</button>`);on('no',()=>{SND.play(n?'pearl':'crate');close()});return true}
addEventListener('keydown',e=>{if(e.key==='Escape'&&paused)close()});
addEventListener('pointerdown',()=>SND.wake(),true);addEventListener('pointerup',()=>SND.wake(),true);
addEventListener('visibilitychange',()=>{if(document.hidden){save();if(!title&&!savedAt)savedAt=Date.now();SND.rest()}else if(!title&&!paused&&!landing)welcome();else if(!title)savedAt=0});
addEventListener('pagehide',save);
let last=0,acc=0;function frame(n){let dt=Math.max(0,Math.min(.1,(n-last)/1000||0));last=n;if(Math.abs(dt-1/60)<.003)dt=1/60;   // even steps look smoother than the small wobbles of the screen clock
 if(title){T+=dt;titleT+=dt}else if(!paused){T+=dt;toastT-=dt;acc+=dt*speed;if(landing)acc=0;while(acc>=1/60){E.step(g,1/60);acc-=1/60;if(g.ev.some(e=>e.k==='won'&&e.mega))acc=0}events();saveT+=dt;if(saveT>5){saveT=0;save()}}draw(paused&&!title?0:dt);ui();requestAnimationFrame(frame)}
if(location.hash==='#test')window.TEST={get g(){return g},E,fmt,power,parts:()=>parts};
const isleLine=()=>{const n=Math.floor(g.best/100);return n?`<p>Islands reached: <b>${n}</b><br>Latest: <b>${isleOf(n).name}</b></p>`:''};
const boot=d=>{if(d&&d.g){const n=newGame();Object.assign(n,d.g);g=n;if(E.isBoss(g)){g.stage--;g.farm=true}seen=d.seen||{};speed=DEV&&d.speed||1;SND.on=d.snd!==0;SND.music=(d.mus??d.snd)!==0}muteIcon();settle();if(d&&d.playing){title=false;titleT=-9;savedAt=0;if(gift)setTimeout(welcome,600)}else showTitle(true);setTimeout(()=>SND.prepare(),400);requestAnimationFrame(frame)};
window.claude?.hot?.snapshot?.(pack);if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
}

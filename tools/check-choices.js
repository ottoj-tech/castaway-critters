/* Does it pay to think in a boss fight? Damage dealt before time runs out: breaking the armor first and then using the rest, against pressing everything as soon as it is ready. */
const{CFG,E,newGame}=require('../src/engine.js');
if(process.argv[2])Object.assign(CFG,JSON.parse(process.argv[2]));
CFG.rounds=CFG.megaRounds=1;CFG.over=0;
const H=E.hit;E.hit=(g,m,d,o)=>{const k=g.ev.length;H(g,m,d,o);const e=g.ev[k];if(e&&e.k==='hit')g.tot=(g.tot||0)+e.d};
function boss(mode,stage,lv,w=0){const N=12;let sum=0;for(let n=0;n<N;n++){const g=newGame();g.lv=lv.slice();g.best=9999;g.ch=lv.map(v=>v?1:0);g.crateT=1e9;E.enter(g,stage);let W=0,first=1,t=0,q=[],nx=0;
 while(g.stage===stage&&t<300){E.step(g,.05);t+=.05;const m=g.mobs[0];g.ev.length=0;if(!m)continue;if(first){m.max=m.hp=1e90;first=0}
  E.fire(g,0);const own=i=>lv[i]>0,full=i=>own(i)&&g.ch[i]>=1,key=m.type===2?2:m.type===1?4:0;
  if(mode==='spam'){if(t>nx){const r=[1,2,4].filter(full);if(r.length){E.fire(g,r[Math.random()*r.length|0]);nx=t+.25}}}
  else if(mode==='valg'){const end=g.clock<2,oth=key===2?4:key===4?2:0,rest=i=>own(i)?(1-g.ch[i])*CFG.figs[i].t:99;
   if(m.dizzy>0||end){if(oth)E.fire(g,oth);else{E.fire(g,4);E.fire(g,2)}if(m.dizzy<2.5||end)E.fire(g,1)}
   else if(key&&full(key)){W=(W||t);if(Math.min(rest(oth),rest(1))<1||t-W>w){E.fire(g,key);W=0}}}
 }sum+=g.tot||0}return sum/N}
for(const[s,lv]of[[10,[25,8,0,0,0]],[20,[45,28,3,0,0]],[30,[70,50,25,1,0]],[40,[80,60,40,15,0]],[50,[100,80,60,40,10]],[60,[120,100,80,60,40]],[70,[140,110,90,70,50]],[150,[260,240,220,200,180]],[200,[340,320,300,280,260]]]){const a=Math.max(...[0,2,5,9].map(w=>boss('valg',s,lv,w))),b=boss('spam',s,lv),c=boss('slam',s,lv);console.log(('boss '+s).padEnd(9),['almindelig','fugl','fisk'][E.type(s)].padEnd(11),'valg/spam '+(a/b).toFixed(2),'  valg/kun Octo '+(a/c).toFixed(2))}

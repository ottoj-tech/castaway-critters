/* Regler: kan køre uden skærm. Alle tal, der skal balanceres, står i CFG. */
const CFG={
 // t = sekunder om at lade op, open = bane hvor figuren viser sig, price = pris for at få den, dps/cost = angreb og pris på level 1
 figs:[
  {id:'octo',name:'Octo',t:.2,dps:5,cost:10,open:1,price:0,sec:.4,team:.1},
  {id:'ice',name:'Frosty',t:12,dps:22,cost:170,open:8,price:1500,freeze:3},
  {id:'bomb',name:'Boomer',t:30,dps:160,cost:3200,open:18,price:18000,sec:30},
  {id:'crab',name:'Goldie',t:60,dps:1400,cost:60000,open:30,price:300000,sec:25},
  {id:'jelly',name:'Zappy',t:120,dps:20000,cost:1.8e6,open:45,price:8e6,sec:180}],
 grow:1.13,mile:2,hp0:20,hpG:1.25,mobs:8,row:3,boss:12,bossTime:45,coin:.25,pearl:1.5,iceMult:2,mega:48,megaTime:90,megaPearls:3,crateFirst:35,crateMin:70,crateMax:110,crateStay:14,cratePearl:.1,crateSec:25};
function newGame(){return{coins:0,pearls:0,pend:0,best:0,top:1,stage:1,lv:[1,0,0,0,0],ch:[0,0,0,0,0],left:CFG.mobs,mobs:[],farm:false,frozen:0,clock:0,cd:[.2,.4,.6,.8,1],shots:[],crate:null,crateT:CFG.crateFirst,crates:0,t:0,spawnT:0,uid:1,want:-1,wantT:0,ev:[]}}
const E={
 mult:g=>Math.pow(CFG.pearl,g.pearls),
 dps:(g,i,l=g.lv[i])=>CFG.figs[i].dps*l*Math.pow(CFG.mile,Math.floor(l/10))*E.mult(g),
 team:g=>CFG.figs.reduce((a,_,i)=>a+E.dps(g,i),0),
 cost:(g,i)=>g.lv[i]?Math.ceil(CFG.figs[i].cost*Math.pow(CFG.grow,g.lv[i]-1)):CFG.figs[i].price,
 shown:(g,i)=>g.lv[i]>0||(g.lv[i-1]>0&&g.top>=CFG.figs[i].open),
 hp:s=>CFG.hp0*Math.pow(CFG.hpG,s-1),
 isBoss:g=>g.stage%10===0,isMega:g=>g.stage%100===0,
 buy(g,i){const c=E.cost(g,i);if(!E.shown(g,i)||g.coins<c)return false;g.coins-=c;const nw=!g.lv[i];g.lv[i]++;if(nw)g.ch[i]=.6;g.ev.push({k:nw?'new':'lvl',i,dbl:g.lv[i]%10===0});return true},
 income(g){const d=E.team(g);return Math.min(d,E.hp(g.stage)*3)*CFG.coin},
 gain(g,c){g.coins+=c},
 // kisten driver forbi; man kan ikke se på den, om der er mønter eller en perle i. En perle virker med det samme.
 open(g){if(!g.crate)return;g.crate=null;g.crates++;if(g.crates>1&&Math.random()<CFG.cratePearl){g.pearls++;g.ev.push({k:'crate',pearl:1})}else{const c=E.income(g)*CFG.crateSec;E.gain(g,c);g.ev.push({k:'crate',c})}},
 hit(g,m,d,o={}){if(m.dead)return;const f=g.frozen>0?CFG.iceMult:1;d*=f;m.hp-=d;m.hurt=.15;g.ev.push({k:'hit',m,d,fr:f>1,big:o.big,tap:o.tap});
  if(m.hp<=0){m.dead=1;const c=m.max*CFG.coin;E.gain(g,c);g.ev.push({k:'kill',m,c})}},
 fire(g,i){if(!g.lv[i]||g.ch[i]<1)return false;const f=CFG.figs[i],live=g.mobs.filter(m=>!m.dead&&m.age>.1);
  if(f.id!=='crab'&&!live.length){g.want=i;g.wantT=.6;return false}
  g.ch[i]=0;g.ev.push({k:'power',i,id:f.id,m:live[0]});
  if(f.id==='octo')E.hit(g,live[0],E.dps(g,i)*f.sec+E.team(g)*f.team,{tap:1});
  if(f.id==='ice')g.frozen=Math.max(g.frozen,f.freeze);
  if(f.id==='bomb')for(const m of live)E.hit(g,m,E.dps(g,i)*f.sec,{big:1});
  if(f.id==='crab'){const c=E.income(g)*f.sec;E.gain(g,c);g.ev.push({k:'gold',i,c})}
  if(f.id==='jelly')E.hit(g,live[0],E.dps(g,i)*f.sec,{big:1});
  return true},
 enter(g,s){g.stage=s;g.top=Math.max(g.top,s);g.mobs=[];g.shots=[];g.left=s%10===0?1:CFG.mobs;g.spawnT=.3;g.clock=E.isMega(g)?CFG.megaTime:CFG.bossTime;g.frozen=0;g.ev.push({k:'stage'})},
 challenge(g){if(!g.farm)return;g.farm=false;E.enter(g,g.stage+1)},
 reset(g){if(!g.pend)return;const n=newGame();n.pearls=g.pearls+g.pend;n.best=g.best;n.top=g.top;n.lv=g.lv.map(l=>l?1:0);n.ev=[{k:'reset'}];Object.assign(g,n)},
 step(g,dt){
  g.t+=dt;g.spawnT-=dt;const boss=E.isBoss(g),max=boss?1:CFG.row;
  if(g.spawnT<=0&&g.left>0&&g.mobs.length<max){const h=E.hp(g.stage)*(E.isMega(g)?CFG.mega:boss?CFG.boss:1);g.mobs.push({id:g.uid++,hp:h,max:h,boss,mega:E.isMega(g),age:0,pend:0,hurt:0});g.left--;g.spawnT=.1}
  for(const m of g.mobs){m.age+=dt;m.hurt=Math.max(0,m.hurt-dt)}
  if(g.crate){g.crate.t+=dt;if(g.crate.t>CFG.crateStay)g.crate=null}else{g.crateT-=dt;if(g.crateT<=0){g.crate={t:0};g.crateT=CFG.crateMin+Math.random()*(CFG.crateMax-CFG.crateMin)}}
  if(g.wantT>0){g.wantT-=dt;if(g.ch[g.want]>=1&&g.mobs.some(m=>!m.dead&&m.age>.1)){g.wantT=0;E.fire(g,g.want)}}
  for(let i=0;i<5;i++){if(!g.lv[i])continue;g.ch[i]=Math.min(1,g.ch[i]+dt/CFG.figs[i].t);
   g.cd[i]-=dt;if(g.cd[i]<=0){const f=g.frozen>0?CFG.iceMult:1,m=g.mobs.find(m=>!m.dead&&m.age>.12&&m.hp-m.pend>0);if(m){const d=E.dps(g,i);m.pend+=d*f;g.shots.push({i,m,d,f,t:0,T:.26});g.cd[i]=1;g.ev.push({k:'shot',i})}else g.cd[i]=0}}
  for(const q of g.shots){q.t+=dt;if(q.t>=q.T){q.done=1;q.m.pend-=q.d*q.f;E.hit(g,q.m,q.d)}}
  g.shots=g.shots.filter(q=>!q.done);g.mobs=g.mobs.filter(m=>!m.dead);
  if(g.frozen>0)g.frozen-=dt;else if(boss&&g.mobs.length){g.clock-=dt;if(g.clock<=0){g.farm=true;g.ev.push({k:'lost'});E.enter(g,g.stage-1);return}}
  if(!g.left&&!g.mobs.length){
   if(boss){const nw=g.stage>g.best;if(nw){g.best=g.stage;g.pend+=E.isMega(g)?CFG.megaPearls:1}g.ev.push({k:'won',nw,mega:E.isMega(g)});E.enter(g,g.stage+1)}
   else E.enter(g,g.farm?g.stage:g.stage+1)}
 }};
if(typeof module!=='undefined')module.exports={CFG,E,newGame};

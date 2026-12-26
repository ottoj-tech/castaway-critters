/* Regler: kan køre uden skærm. Alle tal, der skal balanceres, står i CFG. */
const CFG={
 // t = sekunder om at lade op, open = bane hvor figuren viser sig, price = pris for at få den, dps/cost = angreb og pris på level 1
 // vs = hvor godt angrebet virker mod [almindelige, fugle, fisk]
 figs:[
  {id:'octo',name:'Octo',t:.2,dps:5,cost:10,open:1,price:0,sec:.4,team:.1,vs:[1,.5,.5]},
  {id:'ice',name:'Frosty',t:12,dps:22,cost:170,open:8,price:1500,freeze:4,vs:[1,.25,.25]},
  {id:'bomb',name:'Boomer',t:20,dps:160,cost:3200,open:18,price:18000,sec:12,vs:[.5,.25,2]},
  {id:'crab',name:'Goldie',t:60,dps:1400,cost:60000,open:30,price:300000,sec:25,vs:[1,.25,.25]},
  {id:'jelly',name:'Zappy',t:30,dps:20000,cost:1.8e6,open:45,price:8e6,sec:18,vs:[.5,2,.25]}],
 fish:13,birds:42,// første bane med fisk og fugle
 // bossen sidder i en båd, ubåd eller flyver, som tager alle slag, til den er brudt. Derefter ligger bossen på vandet resten af kampen.
 // lige efter styrtet er den svimmel (stun sekunder) og tager lidt ekstra skade, så det betaler sig at have power moves klar.
 // cap: så stor en del af bossens liv kan ét power move / ét almindeligt slag højst tage. over: er holdet så stærkt, smadres det hele med det samme
 capPower:.1,capHit:.012,over:8,wind:3,stun:5,stunMult:2,crackTap:2,crackTapWrong:.8,crackShot:.4,crackKey:50,crackPower:0,
 grow:1.13,mile:2,hp0:20,hpG:1.25,mobs:8,row:3,boss:24,bossTime:60,coin:.25,pearl:1.5,iceMult:2,mega:70,megaTime:120,megaPearls:5,crateFirst:35,crateMin:70,crateMax:110,crateStay:14,cratePearl:.1,crateSec:25,awayMin:300,awayMax:43200,awayPart:1,dive:7200};
// Meget store tal: computeren kan højst tælle til 1 med 308 nuller. Når mønter og liv nærmer sig, måler hele spillet i en større enhed
// (som at gå fra meter til kilometer). g.z = hvor mange gange vi har skiftet; det rigtige tal er tallet gange 10^(dec*z). Alle forhold er de samme.
const BIG={dec:100,max:1e120,top:1e250};
const pw=(b,n,z)=>z?10**(n*Math.log10(b)-BIG.dec*z):b**n;
function newGame(){return{coins:0,pearls:0,pend:0,best:0,top:1,stage:1,lv:[1,0,0,0,0],ch:[0,0,0,0,0],left:CFG.mobs,mobs:[],farm:false,frozen:0,clock:0,cd:[.2,.4,.6,.8,1],shots:[],crate:null,crateT:CFG.crateFirst,crates:0,t:0,spawnT:0,uid:1,want:-1,wantT:0,z:0,ev:[]}}
const E={
 dps:(g,i,l=g.lv[i])=>Math.min(BIG.top,CFG.figs[i].dps*l*10**(Math.floor(l/10)*Math.log10(CFG.mile)+g.pearls*Math.log10(CFG.pearl)-BIG.dec*g.z)),
 team:g=>CFG.figs.reduce((a,_,i)=>a+E.dps(g,i),0),
 cost:(g,i)=>{const c=g.lv[i]?CFG.figs[i].cost*pw(CFG.grow,g.lv[i]-1,g.z):CFG.figs[i].price*pw(10,0,g.z);return g.z?c:Math.ceil(c)},
 shown:(g,i)=>g.lv[i]>0||(g.lv[i-1]>0&&g.top>=CFG.figs[i].open),
 hp:(g,s)=>CFG.hp0*pw(CFG.hpG,s-1,g.z),
 // skift til en større enhed, når tallene bliver for store
 norm(g){while(g.coins>BIG.max||E.hp(g,g.stage)>BIG.max){const k=10**-BIG.dec;g.z++;g.coins*=k;for(const m of g.mobs){m.hp*=k;m.max*=k;m.pend*=k}for(const q of g.shots)q.d*=k;for(const e of g.ev){if(e.c)e.c*=k;if(e.d)e.d*=k}}},
 // hvad kommer på banen: 0 almindelige, 1 fugle, 2 fisk
 type(s){const k=s%10,n=s/10;if(!k)return s<20?0:s<50?(n%2?0:2):[0,2,1][n%3];return s>=CFG.birds&&(k===2||k===5||k===9)?1:s>=CFG.fish&&(k===3||k===6||k===8)?2:0},
 vs(i,m){return!m.boss?CFG.figs[i].vs[m.type]:m.over?1:m.open?1:0},
 crack(g,m,n){if(!m.boss||m.open||m.dead||m.over)return;m.arm-=n;if(m.arm<=0){m.arm=0;m.open=true;m.dizzy=CFG.stun;g.ev.push({k:'crack',m})}else if(n>=CFG.crackKey)g.ev.push({k:'dent',m})},
 bossHp:(g,s)=>E.hp(g,s)*(s%100===0?CFG.mega:CFG.boss),
 // er holdet så stærkt, at bossen på bane s falder for et enkelt slag?
 smash:(g,s)=>E.team(g)*CFG.over>=E.bossHp(g,s),
 // videre fra en klaret bane: kan næste boss tages med ét slag, hopper vi direkte til den. Flere hop i træk giver hele øer ad gangen (kun hvor man har været før).
 // Mønterne for de baner, man springer over, får man med.
 next(g){const a=g.stage,b=(Math.floor(a/10)+1)*10;if(!E.smash(g,b)){g.streak=0;return E.enter(g,a+1)}
  g.streak=(g.streak||0)+1;let to=b;if(g.streak>CFG.wind){let k=Math.ceil((a+1)/100)*100+100*(Math.min(512,2**Math.max(0,g.streak-CFG.wind-3))-1);while(k>b&&(k>g.best||!E.smash(g,k)))k-=100;if(k>b)to=k}
  let c=0;for(let s=a+1;s<to;s++)c+=s%10?CFG.mobs*E.hp(g,s):E.bossHp(g,s);c*=CFG.coin;E.gain(g,c);const n=to-a-1;E.enter(g,to);g.spawnT=.08;g.cd=g.cd.map((_,i)=>.04*i);if(n)g.ev.push({k:'hop',n,c,to})},
 isBoss:g=>g.stage%10===0,isMega:g=>g.stage%100===0,
 buy(g,i){const c=E.cost(g,i);if(!E.shown(g,i)||g.coins<c)return false;g.coins-=c;const nw=!g.lv[i];g.lv[i]++;if(nw)g.ch[i]=.6;g.ev.push({k:nw?'new':'lvl',i,dbl:g.lv[i]%10===0});return true},
 // køb mange levels på én gang (når man holder prisen nede), men vis det som ét køb
 buyMany(g,i,n){let k=0,dbl=false;const ev=g.ev;while(k<n){g.ev=[];const ok=E.buy(g,i);if(ok&&g.ev[0].dbl)dbl=true;g.ev=ev;if(!ok)break;k++}if(k)ev.push({k:'lvl',i,dbl});return k},
 income(g){const d=E.team(g);return Math.min(d,E.hp(g,g.stage)*3)*CFG.coin},
 gain(g,c){g.coins+=c},
 // mens spillet er lukket: mønter i fuld fart og en perle for hver dive sekunder, højst awayMax ad gangen. rest = tid på vej mod næste perle fra sidst.
 // Perlerne er det vigtige: mønter alene flytter næsten ikke væggen, men hver perle flytter den omkring 4 baner
 away(g,sec,rest=0){if(sec<CFG.awayMin)return{c:0,p:0,rest};const s=Math.min(sec,CFG.awayMax),d=s+rest,p=Math.min(Math.floor(CFG.awayMax/CFG.dive),Math.floor(d/CFG.dive));return{c:E.income(g)*s*CFG.awayPart,p,rest:d%CFG.dive}},
 // perler for at slå en ny boss: 1, hver anden 2, og kæmpen ved en ø 5
 bossPearls:s=>s%100===0?CFG.megaPearls:s%20===0?2:1,
 // kisten driver forbi; man kan ikke se på den, om der er mønter eller en perle i. En perle virker med det samme.
 open(g){if(!g.crate)return;g.crate=null;g.crates++;if(g.crates>1&&Math.random()<CFG.cratePearl){g.pearls++;g.ev.push({k:'crate',pearl:1})}else{const c=E.income(g)*CFG.crateSec;E.gain(g,c);g.ev.push({k:'crate',c})}},
 hit(g,m,d,o={}){if(m.dead)return;const f=g.frozen>0?CFG.iceMult:1,v=o.i===undefined?1:E.vs(o.i,m);d*=v;if(m.over)d=Math.max(d,m.hp);else if(m.boss)d=Math.min(d,m.max*(o.big?CFG.capPower:CFG.capHit));if(m.boss&&m.open&&m.dizzy>0)d*=CFG.stunMult;d*=f;m.hp-=d;m.hurt=.15;g.ev.push({k:'hit',m,d,fr:f>1,big:o.big,tap:o.tap,v,i:o.i});
  if(m.hp<=0){m.dead=1;g.lastOver=!!m.over;const c=m.max*CFG.coin;E.gain(g,c);g.ev.push({k:'kill',m,c})}},
 fire(g,i){if(!g.lv[i]||g.ch[i]<1)return false;const f=CFG.figs[i],live=g.mobs.filter(m=>!m.dead&&m.age>.1);
  if(f.id!=='crab'&&!live.length){g.want=i;g.wantT=.6;return false}
  g.ch[i]=0;g.ev.push({k:'power',i,id:f.id,m:live[0]});
  if(f.id==='octo')E.hit(g,live[0],E.dps(g,i)*f.sec+E.team(g)*f.team,{tap:1,i}),E.crack(g,live[0],live[0].type?CFG.crackTapWrong:CFG.crackTap);
  if(f.id==='ice'){if(live[0].boss&&!live[0].open&&!live[0].over)g.ev.push({k:'bounce',m:live[0]});else g.frozen=Math.max(g.frozen,f.freeze)}      // is preller af på panseret
  if(f.id==='bomb')for(const m of live)E.hit(g,m,E.team(g)*f.sec,{big:1,i});
  if(f.id==='crab'){const c=E.income(g)*f.sec;E.gain(g,c);g.ev.push({k:'gold',i,c})}
  if(f.id==='jelly')for(const m of live)E.hit(g,m,E.team(g)*f.sec,{big:1,i});
  // nøglen bryder panseret, men gør ikke selv skaden: den skal de andre udnytte
  if(f.id==='bomb'||f.id==='jelly')for(const m of live)E.crack(g,m,m.type===(f.id==='bomb'?2:1)?CFG.crackKey:CFG.crackPower);
  return true},
 enter(g,s){g.stage=s;g.top=Math.max(g.top,s);g.mobs=[];g.shots=[];g.left=s%10===0?1:CFG.mobs;g.spawnT=.3;g.clock=E.isMega(g)?CFG.megaTime:CFG.bossTime;g.frozen=0;g.ev.push({k:'stage'});E.norm(g)},
 challenge(g){if(!g.farm)return;g.farm=false;E.enter(g,g.stage+1)},
 reset(g){if(!g.pend)return;const n=newGame();n.pearls=g.pearls+g.pend;n.best=g.best;n.top=g.top;n.lv=g.lv.map(l=>l?1:0);n.ev=[{k:'reset'}];Object.assign(g,n)},
 step(g,dt){
  g.t+=dt;g.spawnT-=dt;const boss=E.isBoss(g),max=boss?1:CFG.row;
  if(g.spawnT<=0&&g.left>0&&g.mobs.length<max){const h=boss?E.bossHp(g,g.stage):E.hp(g,g.stage);g.mobs.push({id:g.uid++,hp:h,max:h,boss,mega:E.isMega(g),type:E.type(g.stage),arm:100,dizzy:0,open:false,over:boss&&E.smash(g,g.stage),age:0,pend:0,hurt:0});g.left--;g.spawnT=.1}
  for(const m of g.mobs){m.age+=dt;m.hurt=Math.max(0,m.hurt-dt);if(m.boss&&!m.over&&!m.open&&m.arm===100&&E.team(g)*CFG.over>=m.max)m.over=true;
   if(m.dizzy>0&&g.frozen<=0)m.dizzy-=dt}
  if(g.crate){g.crate.t+=dt;if(g.crate.t>CFG.crateStay)g.crate=null}else{g.crateT-=dt;if(g.crateT<=0){g.crate={t:0};g.crateT=CFG.crateMin+Math.random()*(CFG.crateMax-CFG.crateMin)}}
  if(g.wantT>0){g.wantT-=dt;if(g.ch[g.want]>=1&&g.mobs.some(m=>!m.dead&&m.age>.1)){g.wantT=0;E.fire(g,g.want)}}
  for(let i=0;i<5;i++){if(!g.lv[i])continue;g.ch[i]=Math.min(1,g.ch[i]+dt/CFG.figs[i].t);
   g.cd[i]-=dt;if(g.cd[i]<=0){const f=g.frozen>0?CFG.iceMult:1,m=g.mobs.find(m=>!m.dead&&m.age>.12&&(m.boss||m.hp-m.pend>0));if(m){const d=E.dps(g,i),v=E.vs(i,m);m.pend+=d*f*v;g.shots.push({i,m,d,f:f*v,t:0,T:.26});g.cd[i]=1;g.ev.push({k:'shot',i})}else g.cd[i]=0}}
  for(const q of g.shots){q.t+=dt;if(q.t>=q.T){q.done=1;q.m.pend-=q.d*q.f;E.hit(g,q.m,q.d,{i:q.i});E.crack(g,q.m,CFG.crackShot)}}
  g.shots=g.shots.filter(q=>!q.done);g.mobs=g.mobs.filter(m=>!m.dead);
  if(g.frozen>0)g.frozen-=dt;else if(boss&&g.mobs.length){g.clock-=dt;if(g.clock<=0){g.farm=true;g.ev.push({k:'lost',stage:g.stage});g.streak=0;E.enter(g,g.stage-1);return}}
  if(!g.left&&!g.mobs.length){
   if(boss){const nw=g.stage>g.best;if(nw){g.best=g.stage;g.pend+=E.bossPearls(g.stage)}g.ev.push({k:'won',nw,mega:E.isMega(g),stage:g.stage,over:g.lastOver});E.next(g)}
   else if(g.farm)E.enter(g,g.stage);else E.next(g)}
 }};
if(typeof module!=='undefined')module.exports={CFG,BIG,E,newGame};

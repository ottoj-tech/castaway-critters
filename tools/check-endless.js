/* How long does it take to reach far islands? node tools/check-endless.js [stage] */
const{CFG,E,newGame}=require('../src/engine.js');
const goal=+process.argv[2]||3100,maxH=+process.argv[3]||400,slam=+(process.argv[4]||1);let g=newGame(),t=0,runs=0,mk=100;
const t0=Date.now();
while(t<maxH*3600&&g.best<goal&&Date.now()-t0<(+process.argv[5]||500)*1000){let st=t,loss=0,wait=0,tick=0;
 while(1){E.step(g,.1);t+=.1;tick++;
  for(const e of g.ev){if(e.k==='lost'){loss++;wait=t+60}if(e.k==='won')loss=0}g.ev.length=0;
  if(g.crate&&g.crate.t>4)E.open(g);
  if(tick%5===0||tick<600){const n=CFG.figs.findIndex((_,i)=>!g.lv[i]&&E.shown(g,i));if(n>0&&g.coins>=E.cost(g,n))E.buy(g,n);
   for(let k=0;k<400;k++){let b=null;for(let i=0;i<5;i++)if(g.lv[i]){const q=10-g.lv[i]%10,c1=E.cost(g,i),c=c1*(CFG.grow**q-1)/(CFG.grow-1);for(const[a,cc]of[[1,c1],[q,c]]){const v=(E.dps(g,i,g.lv[i]+a)-E.dps(g,i))/cc;if(!b||v>b.v)b={v,i,cc}}}if(!b||b.cc>g.coins||(n>0&&b.cc>E.cost(g,n)*.12))break;if(!E.buy(g,b.i))break}}
  if(slam===1||t%2<2*slam)E.fire(g,0);E.fire(g,3);const boss=E.isBoss(g),m=g.mobs[0];
  if(!boss){if(g.stage%10<8)for(const i of[1,2,4])E.fire(g,i)}else if(m){const key=m.type===2?2:m.type===1?4:0;if(m.open)for(const i of[1,2,4])E.fire(g,i);else if(key)E.fire(g,key)}
  if(g.farm&&t>wait)E.challenge(g);
  while(g.best>=mk){console.log('bane',mk,'ø',mk/100,(t/3600).toFixed(1)+'t','start-forfra',runs,'perler',g.pearls+g.pend);mk+=100}
  if(g.best>=goal)break;if((loss>=4&&g.pend)||t-st>3600*3){break}}
 if(g.pend){E.reset(g);runs++}else if(t-st>3600*3){}
 if(!isFinite(g.coins)){console.log('inf',g.stage);break}}
console.log('slut best',g.best,(t/3600).toFixed(1)+'t runs',runs,'perler',g.pearls,'lv',''+g.lv,'cpu',(Date.now()-t0)/1000);

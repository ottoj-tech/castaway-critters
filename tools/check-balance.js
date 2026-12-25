const{CFG,E,newGame}=require('../src/engine.js');
const mode=process.argv[2]||'aktiv',g=newGame();CFG.figs[0].sec*=+(process.argv[3]||1);let t=0,out=[];
for(let r=0;r<4;r++){const st=t,prev=g.best;let old=0,loss=0,fl=0,marks=[],figs=[],wait=0,ct=0,b10=0;
 while(t-st<2700){E.step(g,.1);t+=.1;for(const e of g.ev){if(e.k==='lost'){loss++;fl=fl||t-st;wait=t+60}if(e.k==='new')figs.push(CFG.figs[e.i].id+'@'+((t-st)/60).toFixed(1));if(e.k==='won'){loss=0;marks.push((g.stage-1)+':'+((t-st)/60).toFixed(1));if(g.stage-1===prev)old=t-st}}g.ev=[];
  if(g.crate&&g.crate.t>4&&mode!=='idle')E.open(g);
  const n=CFG.figs.findIndex((_,i)=>!g.lv[i]&&E.shown(g,i));if(n>0&&g.coins>=E.cost(g,n))E.buy(g,n);
  for(let k=0;k<400;k++){let b=null;for(let i=0;i<5;i++)if(g.lv[i]){const q=10-g.lv[i]%10;let c=0;for(let j=0;j<q;j++)c+=CFG.figs[i].cost*CFG.grow**(g.lv[i]-1+j);for(const[a,cc]of[[1,E.cost(g,i)],[q,c]]){const v=(E.dps(g,i,g.lv[i]+a)-E.dps(g,i))/cc;if(!b||v>b.v)b={v,i,cc}}}if(b.cc>g.coins||(n>0&&g.coins-b.cc<E.cost(g,n)*.0&&0))break;if(n>0&&b.cc>E.cost(g,n)*.12)break;E.buy(g,b.i)}
  if(mode!=='idle'){const boss=E.isBoss(g);if(mode==='aktiv'||(mode==='halv'&&t%2<1))E.fire(g,0);E.fire(g,1);E.fire(g,3);for(const i of[2,4])if(!(g.stage%10>=8)&&(!boss||g.frozen>0||g.clock<12))if(!(i===4&&!boss))E.fire(g,i)}
  if(g.farm&&t>wait)E.challenge(g);if(loss>=4&&g.pend)break}
 out.push(`tur${r+1}: rekord ${g.best} på ${((t-st)/60).toFixed(0)}m, tabte først ${(fl/60).toFixed(1)}, gl.rekord ${(old/60).toFixed(1)}, ${figs.join(' ')} [${marks.join(' ')}] lv ${g.lv} perler ${g.pearls}+${g.pend}`);if(!g.pend)break;E.reset(g)}
console.log(mode+'\n '+out.join('\n '));

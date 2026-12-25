const{CFG,E,newGame}=require('../src/engine.js');if(process.argv[4])Object.assign(CFG,JSON.parse(process.argv[4]));let cr=0,bt=0;
const mode=process.argv[2]||'aktiv',g=newGame();CFG.cratePearl=0;CFG.figs[0].sec*=+(process.argv[3]||1);let t=0,out=[];
for(let r=0;r<4;r++){const st=t,prev=g.best;let old=0,loss=0,fl=0,marks=[],kr=[],figs=[],wait=0,ct=0,b10=0;
 while(t-st<2700){E.step(g,.1);t+=.1;if(E.isBoss(g)&&g.mobs.length)bt+=.1;for(const e of g.ev){if(e.k==='stage'){if(E.isBoss(g)){cr=0;bt=0}}if(e.k==='crack')cr++;if(e.k==='won'&&e.nw)kr.push((g.stage-1)+':'+cr+'x/'+bt.toFixed(0)+'s');if(e.k==='lost'){loss++;fl=fl||t-st;wait=t+60}if(e.k==='new')figs.push(CFG.figs[e.i].id+'@'+((t-st)/60).toFixed(1));if(e.k==='won'){loss=0;marks.push((g.stage-1)+':'+((t-st)/60).toFixed(1));if(g.stage-1===prev)old=t-st}}g.ev=[];
  if(g.crate&&g.crate.t>4&&mode!=='idle')E.open(g);
  const n=CFG.figs.findIndex((_,i)=>!g.lv[i]&&E.shown(g,i));if(n>0&&g.coins>=E.cost(g,n))E.buy(g,n);
  for(let k=0;k<400;k++){let b=null;for(let i=0;i<5;i++)if(g.lv[i]){const q=10-g.lv[i]%10;let c=0;for(let j=0;j<q;j++)c+=CFG.figs[i].cost*CFG.grow**(g.lv[i]-1+j);for(const[a,cc]of[[1,E.cost(g,i)],[q,c]]){const v=(E.dps(g,i,g.lv[i]+a)-E.dps(g,i))/cc;if(!b||v>b.v)b={v,i,cc}}}if(b.cc>g.coins||(n>0&&g.coins-b.cc<E.cost(g,n)*.0&&0))break;if(n>0&&b.cc>E.cost(g,n)*.12)break;E.buy(g,b.i)}
  if(mode!=='idle'){const boss=E.isBoss(g);if(mode==='aktiv'||mode==='spam'||(mode==='halv'&&t%2<1))E.fire(g,0);const m=g.mobs[0];E.fire(g,3);
   if(mode==='spam'||!boss){for(const i of[1,2,4])if(mode==='spam'||g.stage%10<8)E.fire(g,i)}
   else if(m){const key=m.type===2?2:m.type===1?4:0;if(m.dizzy>0){for(const i of[2,4])if(i!==key)E.fire(g,i);if(m.dizzy<2.5)E.fire(g,1)}else if(key)E.fire(g,key)}}
  if(g.farm&&t>wait)E.challenge(g);if(loss>=4&&g.pend)break}
 out.push(`tur${r+1}: rekord ${g.best} på ${((t-st)/60).toFixed(0)}m, tabte først ${(fl/60).toFixed(1)}, gl.rekord ${(old/60).toFixed(1)}, ${figs.join(' ')} [${marks.join(' ')}] nye bosser(brud/tid) ${kr.join(' ')} lv ${g.lv} perler ${g.pearls}+${g.pend}`);if(!g.pend)break;E.reset(g)}
console.log(mode+'\n '+out.join('\n '));

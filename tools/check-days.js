/* Real life: three short sessions a day with breaks between (13 hours at night), from stage 140 with 17 pearls. The player is decent, not perfect. */
const{CFG,E,newGame}=require('../src/engine.js');
let seed=7;Math.random=()=>{seed=seed*16807%2147483647;return seed/2147483647};
function buy(g){for(let k=0;k<4000;k++){let b=null;for(let i=0;i<5;i++){if(!g.lv[i]){if(E.shown(g,i)&&g.coins>=E.cost(g,i))E.buy(g,i);continue}const q=10-g.lv[i]%10,c1=E.cost(g,i),c=c1*(CFG.grow**q-1)/(CFG.grow-1);for(const[a,cc]of[[1,c1],[q,c]]){const v=(E.dps(g,i,g.lv[i]+a)-E.dps(g,i))/cc;if(!b||v>b.v)b={v,i,cc}}}if(!b||b.cc>g.coins||!E.buy(g,b.i))break}}
function run(days,min){const g=newGame();g.pearls=17;g.best=140;g.top=145;g.lv=[1,1,1,1,1];const out=[];let rest=0,resets=0,opened=0,firsts=[],rs=[];
 for(let d=0;d<days;d++){const b0=g.best;for(const gap of[13,5,4]){
   if(d||gap!==13){const a=E.away(g,gap*3600,rest);E.gain(g,a.c);g.pearls+=a.p;rest=a.rest}
   const bs=g.best;let t=0,loss=0,wait=0,n=0;while(t<min*60){E.step(g,.05);t+=.05;n++;for(const e of g.ev){if(e.k==='lost'){loss++;wait=t+40}if(e.k==='won'){if(e.nw)loss=0}}g.ev.length=0;
    if(n%20===0)buy(g);if(n%5===0&&(E.isBoss(g)||t%20<8))E.fire(g,0);if(n%10===0){E.fire(g,3);const m=g.mobs[0];if(!E.isBoss(g)){if(g.stage%10<8)for(const i of[1,2,4])E.fire(g,i)}else if(m)for(const i of m.open?[1,2,4]:m.type===2?[2]:m.type===1?[4]:[])E.fire(g,i)}
    if(g.crate&&g.crate.t>5)E.open(g);if(g.farm&&t>wait)E.challenge(g);
    if(loss>=3&&g.pend){rs.push([g.best,'+'+g.pend]);E.reset(g);resets++;loss=0;}}
   if(gap===13)firsts.push(g.best-bs)}out.push(g.best)}
 return{best:out.join(' '),resets,rs:rs.map(x=>x.join('')).join(' '),perler:g.pearls,morgen:firsts.join(' ')}}
const min=+process.argv[2]||12;console.log(min+' minutes, three times a day',run(+process.argv[3]||8,min));

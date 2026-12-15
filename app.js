"use strict";
{
const R={c:{n:'Common',col:'#bdf0d4',w:55,s:1},r:{n:'Rare',col:'#a6dcff',w:30,s:2},e:{n:'Epic',col:'#d9ccff',w:12,s:3},l:{n:'Legendary',col:'#ffd23f',w:3,s:4}};
const TYPES={c:'Little cheer',r:'Happy idea',e:'Sunbeam',l:'Golden day'};
const TIP={c:'☀ Keep this one in your pocket today.',r:'✿ Try it today. Small things count.',e:'♪ Treat yourself. You earned it.',l:'★ Jackpot! Screenshot this and make it happen.'};
const MSGS=[
['c','You did it','Five good things today. That\'s five more than zero. Nice work.'],
['c','Look at you','Noticing the good stuff is a skill, and you\'re getting really good at it.'],
['c','Gentle reminder','You don\'t have to be amazing every day. Showing up is enough.'],
['c','Small wins count','Every small win is still a win. Keep stacking them.'],
['c','Weather report','Forecast for you: sunny, with a high chance of more good things.'],
['c','Fun fact','Smiling at yourself in the mirror is free and slightly ridiculous. Try it.'],
['c','Proud of you','For getting through today, whatever it looked like.'],
['c','Breathe','In for four, hold for four, out for four. There. Better.'],
['c','Plot twist','Tomorrow could be even better than today.'],
['c','Keep going','The good things you wrote happened because you were there for them.'],
['c','Tiny sunshine','You are somebody\'s favourite person to see. Probably several people.'],
['r','Sky break','Step outside for five minutes and find something nice in the sky.'],
['r','Dance break','Play one song you love and move to it. Nobody\'s watching.'],
['r','Send a hello','Message someone you haven\'t talked to in a while, just to say hi.'],
['r','Water check','Drink a big glass of water. Your future self says thanks.'],
['r','Tidy one thing','Clear one small surface. A desk, a shelf, a sink. Just one.'],
['r','Compliment','Give someone a real compliment today and watch their face light up.'],
['r','Phone-free ten','Ten minutes, no screen. Look out the window or stretch.'],
['r','Thank-you text','Tell someone one thing they did that made your week better.'],
['e','Treat yourself','Get your favourite drink or snack today. No reason needed.'],
['e','Cosy night','Tonight: comfy clothes, a good show or book, zero guilt.'],
['e','Something new','Try a food, a song or a walking route you\'ve never tried before.'],
['e','Fresh flowers','Buy or pick a few flowers for your space.'],
['e','Early night','Go to bed 30 minutes early tonight. Sleep is a superpower.'],
['l','Golden day','Plan one thing this week you\'re genuinely excited about, and put it in the calendar.'],
['l','Day off from worry','Give yourself one whole day where nothing has to be productive.'],
['l','Cosmic high five','You hit the jackpot. Today, you are exactly where you need to be.']
].map((a,i)=>({id:'m'+i,r:a[0],t:a[1],m:a[2]}));
const PH=['Had a really good coffee','Someone made me laugh','The sun came out','I finished something','Ate a tasty lunch'];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const one=a=>a[Math.floor(Math.random()*a.length)];
const today=()=>new Date().toLocaleDateString('en-CA');
const DATE=/^\d{4}-\d{2}-\d{2}$/;
// every saved value is checked here, both from localStorage and from a restored backup file
const cleanState=s=>{const o={coins:0,pulls:0,found:[],days:{},draft:['','','','',''],cur:null,pend:false,banked:'',mood:{},bonus:[],best:0,backup:''};
  if(!s||typeof s!=='object')return o;
  o.coins=Math.max(0,Math.floor(+s.coins)||0);o.pulls=Math.max(0,Math.floor(+s.pulls)||0);
  if(Array.isArray(s.found))o.found=s.found.filter(id=>MSGS.some(m=>m.id===id));
  if(s.days&&typeof s.days==='object')for(const d in s.days)if(DATE.test(d)&&Array.isArray(s.days[d]))o.days[d]=s.days[d].map(x=>String(x).slice(0,120));
  if(Array.isArray(s.draft)&&s.draft.length===5)o.draft=s.draft.map(x=>String(x).slice(0,120));
  if(MSGS.some(m=>m.id===s.cur))o.cur=s.cur;
  if(DATE.test(s.banked))o.banked=s.banked;if(DATE.test(s.backup))o.backup=s.backup;
  if(s.mood&&typeof s.mood==='object')for(const d in s.mood){const v=Math.floor(+s.mood[d]);if(DATE.test(d)&&v>=1&&v<=5)o.mood[d]=v}
  if(Array.isArray(s.bonus))o.bonus=s.bonus.filter(d=>DATE.test(d));
  o.best=Math.max(0,Math.floor(+s.best)||0);
  if(s.pend){o.coins++;o.pulls=Math.max(0,o.pulls-1)}  // page closed mid-roll: give the coin back
  return o};
let st=cleanState(null),mode='idle',pending=null;
try{st=cleanState(JSON.parse(localStorage.getItem('happyGacha.v1')))}catch(e){}
const doneToday=()=>st.banked===today();  // one round of 5 good things (5 coins) per day
const save=()=>{try{localStorage.setItem('happyGacha.v1',JSON.stringify(st))}catch(e){}};

/* ---------- toys ---------- */
// [kind, name, line (c = cute, u = unique), fixed palettes (null = any cute colour), blurb]
const TOYS=[
['bunny','Bunny','c',null,'Hops around whenever something good happens.'],
['bear','Bear','c',null,'Gives the kind of hug that fixes a bad day.'],
['cat','Cat','c',null,'Naps in sunbeams. Highly recommends it.'],
['chick','Chick','c',[['Lemon','#ffe27a'],['Peach','#ffd0b0'],['Mint','#c4f0dc'],['Cocoa','#dcbfa0']],'Small, round and very loud about good news.'],
['frog','Frog','c',[['Matcha','#b6e6a0'],['Lagoon','#a6dcff'],['Berry','#ffb8cc'],['Lilac','#d9c2ff']],'Ribbit is frog for "you\'ve got this".'],
['ghost','Ghost','c',[['Shy','#ffffff'],['Blush','#ffd6e2'],['Ice','#d6f0ff'],['Lemon','#fff3b0']],'Boo! (That means hello.)'],
['penguin','Penguin','c',[['Midnight','#8696bd'],['Rose','#d8a0b8'],['Teal','#7fbfb5'],['Plum','#a58cc4']],'Saved you the best pebble on the beach.'],
['piglet','Piglet','c',[['Bubblegum','#ffb8cc'],['Peach','#ffd0b0'],['Lilac','#e0cfff'],['Mint','#c9f2dd']],'Professional snack companion.'],
['panda','Panda','c',[['Bamboo','#fffaf3'],['Sakura','#ffe1ea'],['Matcha','#e0f5e4'],['Sky','#e1efff']],'Naps fourteen hours a day. Goals.'],
['robot','Robot','u',[['Chrome','#cfdbe8'],['Copper','#f3bd94'],['Mint','#bfeedd'],['Bubblegum','#ffc6da']],'Runs entirely on good vibes. Please refill daily.'],
['alien','Alien','u',[['Martian','#b6f09c'],['Nebula','#cbb8ff'],['Sunny','#ffe58a'],['Sky','#a9dcff']],'Visited Earth for one day. Stayed for the snacks.'],
['dino','Dino','u',[['Rex','#9fdcb0'],['Berry','#ffadc8'],['Glacier','#a9d8ff'],['Lemon','#ffe58a']],'Tiny arms, enormous enthusiasm.'],
['octopus','Octopus','u',[['Ink','#c9a8ff'],['Coral','#ffa3a3'],['Mint','#a8ecd4'],['Sky','#a9d0ff']],'Eight arms, eight high fives, one very dapper hat.'],
['mushroom','Mushroom','u',[['Toadstool','#ff7d7d'],['Blueberry','#8fb6ff'],['Sunny','#ffd84a'],['Grape','#c9a0ff']],'A real fun-gi. Sorry.'],
['cactus','Cactus','u',[['Prickly','#8fd49a'],['Agave','#9fd0c8'],['Lime','#c6e88a'],['Frost','#bfe3dc']],'Looks spiky. Is actually a softie.'],
['ufo','UFO','u',[['Cosmo','#d6d2ff'],['Lime','#d8f5a2'],['Peach','#ffd0b0'],['Bubblegum','#ffc6da']],'Here to abduct your worries.'],
['snail','Snail','u',[['Garden','#ffc58f'],['Lilac','#d9c2ff'],['Mint','#bfeedd'],['Sky','#bfe0ff']],'Slow and steady, and proud of it.'],
['toast','Toast','u',[['Butter','#f2c98a'],['Toasty','#e0a565'],['Brioche','#f7dc9e'],['Rye','#c99566']],'Here\'s a toast: to today.'],
['phoenix','Sun Phoenix','l',[['Dawn','#ffcf6b'],['Ember','#ffa07e']],'Rises every morning, no matter what yesterday was like.'],
['whale','Rainbow Whale','l',[['Sky','#a9d8ff'],['Lilac','#cdb8ff']],'Sings so loud the rain turns into rainbows.'],
['stardragon','Star Dragon','l',[['Mint','#b5ecd2'],['Dusk','#bdb5ff']],'Guards one wish per person. Yours is safe.'],
['moonbunny','Moon Bunny','l',[['Snow','#fffaf3'],['Sakura','#ffd6e2']],'Makes mochi on the moon for everyone who tried their best.'],
['dandelion','Wish Puff','l',[['Cloud','#ffffff'],['Butter','#fff1b8']],'Blow gently. Every seed is a small hope.'],
['luckycat','Lucky Cat','l',[['Cream','#fff3e0'],['Sakura','#ffd6e2']],'Waves good luck your way. Waves harder on Mondays.']
];
const TC=[['Strawberry','#ffc2d4'],['Sky','#bfe4ff'],['Lavender','#ddd0ff'],['Mint','#c4f0dc'],['Mochi','#fff3e6'],['Peach','#ffd0b0']];
const LINE={c:{n:'Cute line',col:'#ffc2d4'},u:{n:'Unique line',col:'#cdb6ff'},l:{n:'Legendary line',col:'linear-gradient(135deg,#ff8fb3,#ffd84a,#8fe3b0,#8fc8ff,#c9a8ff)'}};
const GOLD='#ffcf4a';
const toyDef=k=>TOYS.find(t=>t[0]===k);
const pal=t=>t[3]||TC;                                   // the colourways of a toy
const ALLCOLS=TOYS.reduce((a,t)=>a+pal(t).length+1,0);   // +1: every toy also has a golden version
const colName=(k,c)=>c===GOLD?'Golden':(pal(toyDef(k)).find(x=>x[1]===c)||['?'])[0];
const toyName=(k,c)=>colName(k,c)+' '+toyDef(k)[1];
// duplicates level a toy up: copies needed for ★1..★5. ★3 earns a party hat, ★5 a crown
const LV=[0,1,3,6,10,15],lvlOf=n=>LV.filter(x=>x&&n>=x).length,toNext=n=>{const x=LV.find(v=>v>n);return x?x-n:0};
const UQ=[0,.2,.3,.45,.7],GC=[0,.02,.03,.06,.15];
// legendary: rare (1–8% by capsule rarity), and guaranteed at least once every {PITY} pulls
const LG=[0,.01,.015,.03,.08],PITY=50,PK='happyGacha.pity';let sinceL=0;try{sinceL=Math.max(0,Math.min(PITY,parseInt(localStorage.getItem(PK),10)||0))}catch(e){}
const rtoy=(s=1,real=false)=>{const line=Math.random()<LG[s]||(real&&sinceL>=PITY-1)?'l':Math.random()<UQ[s]?'u':'c',t=one(TOYS.filter(x=>x[2]===line)),c=one(pal(t)),gold=Math.random()<GC[s];
  return{kind:t[0],col:gold?GOLD:c[1],name:(gold?'Golden':c[0])+' '+t[1],line,gold,bow:Math.random()<.5}};
const cleanShelf=s=>{const o={};if(s&&typeof s==='object')for(const k in s){const e=s[k],t=toyDef(k);if(!t||!e||typeof e!=='object')continue;
    const ok=c=>c===GOLD||pal(t).some(x=>x[1]===c);let cols=(Array.isArray(e.cols)?e.cols:[e.col]).filter(ok);if(e.gold&&!cols.includes(GOLD))cols.push(GOLD);cols=[...new Set(cols)];
    if(!cols.length)cols=[pal(t)[0][1]];o[k]={n:Math.max(1,Math.floor(+e.n)||1),cols,col:cols.includes(e.col)?e.col:cols[0],bow:!!e.bow}}
  return o};
let shelf={};
try{shelf=cleanShelf(JSON.parse(localStorage.getItem('happyGacha.shelf')))}catch(e){}
const saveShelf=()=>{try{localStorage.setItem('happyGacha.shelf',JSON.stringify(shelf))}catch(e){}};
const shelfToy=k=>{const e=shelf[k];return e&&{kind:k,col:e.col,name:toyName(k,e.col),gold:e.col===GOLD,bow:e.bow,line:toyDef(k)[2],lvl:lvlOf(e.n)}};

/* ---------- sound: bouncy music-box loop + effects, all synthesized ---------- */
const snd=(()=>{let ctx=null,master,mg,fg,timer=null,step=0,next=0,musicOn=false,fxOn=true;
  try{const p=JSON.parse(localStorage.getItem('happyGacha.snd'));if(p){musicOn=!!p.m;fxOn=p.f!==false}}catch(e){}
  const init=()=>{if(ctx){if(ctx.state==='suspended')ctx.resume();return true}const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();master=ctx.createGain();master.gain.value=.8;master.connect(ctx.destination);mg=ctx.createGain();mg.gain.value=.15;mg.connect(master);fg=ctx.createGain();fg.gain.value=.35;fg.connect(master);return true};
  const hz=m=>440*2**((m-69)/12);
  const tone=(dest,f,t,dur,type='triangle',vol=1,f2)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.02)};
  const noise=(t,dur,vol)=>{const b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*dur),ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
    const s=ctx.createBufferSource(),g=ctx.createGain(),hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=2000;g.gain.value=vol;s.buffer=b;s.connect(hp);hp.connect(g);g.connect(fg);s.start(t)};
  const MEL=[72,76,79,76,81,79,76,79, 77,81,84,81,79,0,76,0, 74,77,81,77,79,76,72,76, 74,79,77,74,72,0,0,0];
  const CH=[[48,64,67],[41,57,60],[43,59,62],[48,64,67]],SP=60/128/2;
  const sched=()=>{while(next<ctx.currentTime+.15){const i=step%32,bar=i>>3,m=MEL[i];
    if(m){tone(mg,hz(m),next,.35,'triangle',.9);tone(mg,hz(m+12),next,.2,'sine',.22)}
    if(i%4===0)tone(mg,hz(CH[bar][0]),next,SP*2.5,'sine',.9);
    if(i%2===1)CH[bar].slice(1).forEach(n=>tone(mg,hz(n),next,SP*.9,'triangle',.18));
    next+=SP;step++}};
  const start=()=>{if(timer||!init())return;next=ctx.currentTime+.05;step=0;timer=setInterval(sched,25);sched()};
  const stop=()=>{clearInterval(timer);timer=null};
  const persist=()=>{try{localStorage.setItem('happyGacha.snd',JSON.stringify({m:musicOn,f:fxOn}))}catch(e){}};
  const fx=fn=>{if(fxOn&&init())fn(ctx.currentTime)};
  return{get music(){return musicOn},get sfx(){return fxOn},
    toggleMusic(){musicOn=!musicOn;musicOn?start():stop();persist()},toggleFx(){fxOn=!fxOn;persist()},wake(){if(musicOn)start()},
    tap:()=>fx(t=>tone(fg,880,t,.08,'square',.12)),
    tick:()=>fx(t=>tone(fg,1568,t,.12,'sine',.3)),
    coin:()=>fx(t=>{tone(fg,hz(88),t,.12,'square',.14);tone(fg,hz(93),t+.08,.4,'square',.14)}),
    earn:n=>fx(t=>{for(let i=0;i<n;i++){tone(fg,hz(88+i*2),t+i*.12,.12,'square',.12);tone(fg,hz(93+i*2),t+i*.12+.06,.3,'square',.1)}}),
    clunk:()=>fx(t=>{tone(fg,220,t,.18,'square',.2,110);noise(t,.06,.3)}),
    crank:()=>fx(t=>{for(let i=0;i<9;i++){tone(fg,1400+(i%2)*300,t+i*.1,.04,'square',.16);noise(t+i*.1,.03,.12)}}),
    drop:()=>fx(t=>{tone(fg,600,t,.35,'sine',.6,180);tone(fg,300,t+.3,.25,'sine',.4,500)}),
    pop:s=>fx(t=>{noise(t,.15,.5);[72,76,79,84,88,91].slice(0,2+s).forEach((m,i)=>tone(fg,hz(m),t+.05+i*.08,.5,'triangle',.5));if(s>=4)[84,88,91,96].forEach((m,i)=>tone(fg,hz(m),t+.6+i*.07,.8,'sine',.35))}),
    squeak:()=>fx(t=>{tone(fg,700,t,.12,'sine',.5,1400);tone(fg,1100,t+.1,.1,'sine',.35,1600)})}
})();

/* ---------- 3D scene ---------- */
const fx=(()=>{
  const none={insert:cb=>cb(),roll:(d,cb)=>cb(),open:cb=>cb(),clear(){},toy(){},thumb:()=>null};
  const stage=$('#stage');
  if(!window.THREE){stage.insertAdjacentHTML('beforeend','<div class="nogl">3D could not load (offline?). The machine still works with the button.</div>');return none}
  let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){stage.insertAdjacentHTML('beforeend','<div class="nogl">Your browser has WebGL turned off. The machine still works with the button.</div>');return none}
  const T=THREE,INK='#3b2f4a',PI=Math.PI;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  stage.prepend(renderer.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,100);
  scene.add(new T.HemisphereLight(0xffffff,0xe6efd6,.56));
  const sun=new T.DirectionalLight(0xfff6ea,.5);sun.position.set(3,7,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=6;
  Object.assign(sun.shadow.camera,{left:-4,right:4,top:6,bottom:-2});scene.add(sun);
  const ground=new T.Mesh(new T.CircleGeometry(6,48),new T.ShadowMaterial({color:0x2e5a36,opacity:.22}));ground.rotation.x=-PI/2;ground.receiveShadow=true;scene.add(ground);
  const ramp=new T.DataTexture(new Uint8Array([118,180,232]),3,1,T.LuminanceFormat);ramp.minFilter=ramp.magFilter=T.NearestFilter;ramp.needsUpdate=true;
  const std=(c,tr=false)=>new T.MeshToonMaterial({color:c,gradientMap:ramp,transparent:tr});
  const OL=new T.MeshBasicMaterial({color:INK,side:T.BackSide});
  const outline=(k,w=.035,u)=>{const o=new T.Mesh(k.geometry,OL.clone());if(u){o.material.transparent=true;o.scale.setScalar(1+u);k.add(o);return k}const b=new T.Box3().setFromBufferAttribute(k.geometry.attributes.position).getSize(new T.Vector3());o.scale.set(1+w/Math.max(b.x,.05)*2,1+w/Math.max(b.y,.05)*2,1+w/Math.max(b.z,.05)*2);k.add(o);return k};
  const body=std('#ffd65a'),base=std('#2fbfa8'),tang=std('#ff8a3d'),dark=std('#5a4a68'),white=std('#fffdf4'),gold=std('#ffd23f');
  const M=new T.Group();scene.add(M);
  const add=(g,m,x=0,y=0,z=0,o={})=>{const k=new T.Mesh(g,m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;if(o.rx)k.rotation.x=o.rx;(o.to||M).add(k);if(o.ol!==false)outline(k);return k};
  add(new T.CylinderGeometry(1.35,1.42,.22,48),base,0,.11);
  add(new T.CylinderGeometry(1.18,1.25,1.55,48),body,0,.98);
  add(new T.TorusGeometry(1.2,.08,12,48),white,0,1.78,0,{rx:PI/2,ol:false});
  add(new T.TorusGeometry(1.26,.06,12,48),white,0,.26,0,{rx:PI/2,ol:false});
  const DY=2.72,DR=1.12;
  add(new T.CylinderGeometry(.3,.38,.26,32),tang,0,DY+DR-.02);
  add(new T.SphereGeometry(.12,16,12),base,0,DY+DR+.16);
  add(new T.BoxGeometry(.7,.42,.3),dark,0,.52,1.1);
  add(new T.BoxGeometry(.56,.08,.34),tang,0,.36,1.18);
  const plate=add(new T.BoxGeometry(.34,.5,.08),white,.72,1.25,.98);plate.rotation.y=.62;
  add(new T.BoxGeometry(.05,.26,.04),dark,0,0,.05,{to:plate});
  const crank=new T.Group();crank.position.set(0,1.18,1.2);M.add(crank);
  add(new T.CylinderGeometry(.42,.42,.08,40),white,0,0,0,{rx:PI/2,to:crank});
  add(new T.CylinderGeometry(.15,.15,.22,24),tang,0,0,.1,{rx:PI/2,to:crank});
  add(new T.BoxGeometry(.92,.17,.13),base,0,0,.14,{to:crank});
  const glass=new T.MeshPhysicalMaterial({color:0xeefcff,roughness:.05,metalness:0,clearcoat:1,transparent:true,opacity:.2,depthWrite:false});
  const domeRim=new T.Mesh(new T.TorusGeometry(DR+.02,.03,8,64),new T.MeshBasicMaterial({color:INK}));domeRim.position.y=DY;M.add(domeRim);
  const dome=new T.Mesh(new T.SphereGeometry(DR,48,32),glass);dome.position.y=DY;dome.renderOrder=2;M.add(dome);
  // capsules
  const geo={};const hemis=r=>geo[r]||(geo[r]=[new T.SphereGeometry(r,32,16,0,PI*2,0,PI/2),new T.SphereGeometry(r,32,16,0,PI*2,PI/2,PI/2),new T.TorusGeometry(r,r*.06,8,32)]);
  const cap=(c,r)=>{const [a,b,ring]=hemis(r),g=new T.Group();
    const top=outline(new T.Mesh(a,std(c,true)),0,.08),bot=outline(new T.Mesh(b,std('#fffdf4',true)),0,.08);
    const band=new T.Mesh(ring,new T.MeshBasicMaterial({color:INK,transparent:true}));band.rotation.x=PI/2;
    top.castShadow=bot.castShadow=true;g.add(top,bot,band);g.userData={top,bot,band};return g};
  const cols=['#bdf0d4','#a6dcff','#d9ccff','#ffd23f','#ff8a3d','#2fbfa8','#ffb8c9','#a6dcff'];
  const caps=[];let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  for(let t=0;t<900&&caps.length<34;t++){const p=new T.Vector3(rnd()*2-1,rnd()*2-1,rnd()*2-1).multiplyScalar(DR-.26);
    if(p.length()>DR-.26||p.y>.35)continue;p.y+=DY;if(caps.some(c=>c.userData.base.distanceTo(p)<.4))continue;
    const c=cap(cols[caps.length%cols.length],.2);c.position.copy(p);c.rotation.set(rnd()*6,rnd()*6,rnd()*6);c.userData.base=p.clone();c.userData.ph=rnd()*6;M.add(c);caps.push(c)}
  const tw=[];const tween=(dur,fn,done)=>tw.push({t0:performance.now(),dur:RM?1:dur,fn,done});
  const io=p=>p<.5?2*p*p:1-(-2*p+2)**2/2,back=p=>1+2.7*(p-1)**3+1.7*(p-1)**2;
  let prize=null,glow=null,shake=0,bursts=[],crankA=0,hover=false;
  const burst=(color,n)=>{const g=new T.BufferGeometry(),pos=new Float32Array(n*3),col=new Float32Array(n*3),v=[];const cs=[new T.Color(color),new T.Color('#ff8a3d'),new T.Color('#ffd23f'),new T.Color('#2fbfa8')];
    for(let i=0;i<n;i++){pos.set([prize.position.x,prize.position.y,prize.position.z],i*3);const c=cs[i%4];col.set([c.r,c.g,c.b],i*3);v.push(new T.Vector3(Math.random()-.5,Math.random()*.9+.2,Math.random()-.5).normalize().multiplyScalar(2+Math.random()*2.5))}
    g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
    const p=new T.Points(g,new T.PointsMaterial({size:.13,vertexColors:true,transparent:true}));scene.add(p);bursts.push({p,v,t:0})};
  // the coin: a group turned so the disc stands edge-on to the slot
  const coinGeo=new T.CylinderGeometry(.15,.15,.045,32);
  const api={
    insert(cb){const g=new T.Group(),m=outline(new T.Mesh(coinGeo,std('#ffd23f')));m.rotation.z=PI/2;m.castShadow=true;g.add(m);scene.add(g);
      M.updateMatrixWorld(true);const wp=plate.getWorldPosition(new T.Vector3()),n=plate.getWorldDirection(new T.Vector3()),yaw=Math.atan2(n.x,n.z);
      const from=new T.Vector3(2.2,3.2,3.2),hover=wp.clone().addScaledVector(n,.45),into=wp.clone().addScaledVector(n,-.08);
      tween(620,p=>{const e=io(p);g.position.lerpVectors(from,hover,e);g.position.y+=Math.sin(p*PI)*.6;g.rotation.set(0,yaw+(1-e)*PI*4,0)},()=>{
        tween(240,p=>{g.position.lerpVectors(hover,into,p*p)},()=>{scene.remove(g);snd.clunk();cb()})})},
    roll(d,cb){api.clear();const a0=crankA;shake=performance.now()+900;
      tween(950,p=>{crankA=a0-io(p)*PI*2;crank.rotation.z=crankA},()=>{
        prize=cap(R[d.r].col,.3);prize.position.set(0,.5,1.25);prize.scale.setScalar(.6);scene.add(prize);
        glow=new T.PointLight(0xfff1c0,0,4);scene.add(glow);
        tween(900,p=>{const b=back(p);prize.position.set(0,.5+b*.95+Math.sin(p*PI)*.5,1.25+b*1.35);prize.scale.setScalar(.6+b*1.15);prize.rotation.set(p*6,p*4,p*2);glow.intensity=b*(R[d.r].s*.12+.15)},()=>{prize.userData.idle=performance.now();cb()})})},
    open(cb){if(!prize)return cb();const {top,bot,band}=prize.userData;prize.userData.idle=0;const r0=prize.rotation.clone();
      tween(300,p=>{prize.rotation.set(r0.x*(1-p),r0.y*(1-p),Math.sin(p*30)*.12*(1-p));prize.scale.setScalar(1.75+Math.sin(p*PI)*.15)},()=>{
        const n=[0,50,90,150,240][R[pending.r].s];if(n)burst(R[pending.r].col,n);if(pending.toy&&pending.toy.line==='l'){burst('#c9a8ff',200);setTimeout(()=>burst('#ffd84a',200),250)}
        tween(650,p=>{top.position.set(-p*.6,p*1.4,0);top.rotation.z=p*1.2;bot.position.set(p*.4,-p*.9,0);bot.rotation.z=-p*.8;band.position.y=-p*.4;
          prize.traverse(o=>{if(o.material)o.material.opacity=1-p});glow.intensity*=.94},()=>{api.clear();cb()})})},
    clear(){if(prize){scene.remove(prize);prize=null}if(glow){scene.remove(glow);glow=null}}
  };
  // toy figures
  const toys=[],unit=new T.SphereGeometry(1,24,16),cone=new T.ConeGeometry(1,1,16),cyl=new T.CylinderGeometry(1,1,1,20),box=new T.BoxGeometry(1,1,1),tor=new T.TorusGeometry(1,.08,8,32),oct=new T.OctahedronGeometry(1),cres=new T.TorusGeometry(1,.3,12,32,PI*1.25),arc=new T.TorusGeometry(1,.12,8,24,PI),star5=(()=>{const sh=new T.Shape();for(let i=0;i<10;i++){const a=i/10*PI*2,r=i%2?.45:1;sh[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}const gg=new T.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false});gg.center();return gg})();
  const build=k=>{const g=new T.Group(),inner=new T.Group(),c=k.col;g.add(inner);g.userData={toy:true,ph:Math.random()*6,jump:-9e9};
    const b=(col,x,y,z,sx,sy,sz,ol=true,geo=unit)=>{const m=new T.Mesh(geo,std(col,true));if(k.gold&&col===c)m.material.emissive.set('#2e1d00');m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;if(ol)outline(m,0,.12);inner.add(m);return m};
    const both=f=>{f(1);f(-1)};
    const eyes=(x,y,z,col=INK)=>both(s=>{b(col,s*x,y,z,.044,.056,.03,false);if(col===INK){b('#ffffff',s*x+.014,y+.02,z+.026,.014,.016,.008,false);b('#ffffff',s*x-.012,y-.018,z+.026,.007,.008,.005,false)}});
    const cheeks=(x,y,z)=>both(s=>b('#ff8fb3',s*x,y,z,.058,.036,.02,false));
    const smile=(y,z)=>b(INK,0,y,z,.035,.012,.01,false);
    const bow=(y=.92)=>{if(k.bow){b('#ff8a3d',.25,y,.06,.06,.045,.035);b('#ff8a3d',.13,y+.04,.06,.06,.045,.035)}};
    const cute=(lc=c)=>{b(c,0,.3,0,.3,.28,.26);b(c,0,.72,0,.3,.27,.27);both(s=>{b(lc,s*.12,.04,.08,.09,.05,.1);b(lc,s*.27,.36,.05,.07,.1,.07)})};
    const mouth=(y,z)=>both(s=>b(INK,s*.022,y,z,.024,.01,.008,false).rotation.z=s*.5);  // a tiny 'w' smile
    const face=()=>{eyes(.1,.73,.25);cheeks(.175,.655,.22);mouth(.655,.268)};
    // legendary helpers: a heart, a crescent, a five-point star, a half ring
    const heart=(col,x,y,z,s,em)=>{const l=b(col,x-.42*s,y,z,.5*s,.5*s,.36*s),r=b(col,x+.42*s,y,z,.5*s,.5*s,.36*s),p=b(col,x,y-.42*s,z,.62*s,.75*s,.36*s,true,cone);p.rotation.z=PI;if(em)[l,r,p].forEach(m=>m.material.emissive.set(em))};
    const B={
      bunny(){cute();face();both(s=>b(c,s*.1,1.06,0,.07,.2,.06))},
      bear(){cute();face();both(s=>b(c,s*.2,.95,0,.09,.09,.07));b('#fffaf3',0,.65,.22,.1,.07,.06);b(INK,0,.68,.28,.03,.022,.02,false);bow()},
      cat(){cute();face();both(s=>b(c,s*.15,.98,0,.09,.16,.09,true,cone).rotation.z=-s*.35);bow()},
      chick(){cute();face();b('#ffb38a',0,.67,.29,.05,.08,.05,true,cone).rotation.x=PI/2;b(c,0,1.01,0,.05,.07,.05);bow()},
      frog(){cute();both(s=>b(c,s*.13,.95,.05,.1,.1,.1));eyes(.13,.97,.15);cheeks(.17,.66,.22);bow()},
      ghost(){b(c,0,.5,0,.32,.5,.3);both(s=>b(c,s*.3,.45,0,.08,.06,.06));eyes(.1,.64,.25);cheeks(.17,.56,.22);bow(.82)},
      penguin(){cute();b('#fffaf3',0,.3,.12,.22,.22,.16);b('#fffaf3',0,.7,.12,.23,.19,.16);eyes(.1,.75,.27);cheeks(.17,.66,.24);
        b('#ffb38a',0,.66,.31,.05,.08,.05,true,cone).rotation.x=PI/2;both(s=>b('#ffb38a',s*.12,.03,.1,.1,.04,.11));bow()},
      piglet(){cute();face();b('#ff9fbf',0,.65,.26,.1,.07,.05);both(s=>{b(INK,s*.035,.65,.305,.015,.022,.01,false);b(c,s*.17,.98,.02,.08,.12,.07,true,cone).rotation.z=-s*.5});bow()},
      panda(){const d='#5a4646';cute(d);both(s=>{b(d,s*.2,.95,0,.09,.09,.07);b(d,s*.11,.73,.21,.075,.095,.05,false).rotation.z=-s*.5;b('#fff',s*.11,.75,.255,.028,.034,.02,false)});
        b(d,0,.66,.27,.03,.02,.02,false);cheeks(.19,.63,.22)},
      robot(){const m='#8a96a6';both(s=>{b(m,s*.12,.08,0,.12,.16,.14,true,box);b(c,s*.3,.38,0,.06,.3,.06,true,cyl).rotation.z=s*.3;b(m,s*.35,.22,0,.07,.07,.07);
          b(m,s*.27,.8,0,.05,.08,.08,true,cyl).rotation.z=PI/2});
        b(c,0,.36,0,.5,.42,.38,true,box);b('#ffd0de',0,.38,.195,.2,.14,.02,false,box);b('#ff8a3d',0,.38,.2,.045,.045,.02,false);
        b(m,0,.6,0,.08,.06,.08,false,cyl);b(c,0,.8,0,.5,.36,.4,true,box);b(INK,0,.82,.2,.4,.18,.02,false,box);
        both(s=>b('#7ff0ff',s*.1,.82,.212,.045,.045,.01,false).material.emissive.set('#2fb8d8'));cheeks(.16,.68,.205);
        b(m,0,1.03,0,.02,.12,.02,false,cyl);b('#ff8a3d',0,1.12,0,.05,.05,.05)},
      alien(){b(c,0,.28,0,.2,.24,.19);both(s=>{b(c,s*.08,.05,.04,.07,.05,.08);b(c,s*.2,.32,.03,.05,.12,.05).rotation.z=s*.5;
          b(c,s*.12,1.03,0,.015,.12,.015,false,cyl).rotation.z=-s*.35;b(s>0?'#ff8fb3':'#ffe27a',s*.16,1.13,0,.045,.045,.045)});
        b(c,0,.74,0,.36,.3,.3);b('#fff',0,.8,.27,.08,.09,.04);b(INK,0,.8,.305,.04,.05,.02,false);eyes(.17,.72,.26);smile(.64,.285);cheeks(.24,.66,.21)},
      dino(){b(c,0,.36,-.04,.3,.3,.34);b('#fff3d6',0,.32,.14,.2,.22,.18);b(c,0,.74,.12,.25,.22,.27);
        both(s=>{b(c,s*.15,.08,.05,.1,.09,.12);b(c,s*.22,.42,.2,.05,.07,.05)});b(c,0,.25,-.5,.13,.36,.13,true,cone).rotation.x=-PI/2;
        [[.98,.08],[.68,-.1],[.6,-.28],[.42,-.46]].forEach(([y,z])=>b('#ffb38a',0,y,z,.06,.12,.06,true,cone).rotation.x=-.4);
        eyes(.1,.8,.35);cheeks(.17,.71,.31)},
      octopus(){b(c,0,.58,0,.34,.38,.32);for(let i=0;i<8;i++){const a=i/8*PI*2+PI/8,x=Math.sin(a),z=Math.cos(a);b(c,x*.26,.13,z*.24,.09,.13,.09);b(c,x*.36,.05,z*.33,.07,.05,.07)}
        eyes(.12,.6,.3);cheeks(.2,.52,.25);smile(.5,.3);const h='#5a4656';b(h,0,.955,0,.24,.02,.24,true,cyl);b(h,0,1.03,0,.16,.14,.16,true,cyl);b('#ff8a3d',0,.99,0,.165,.03,.165,false,cyl)},
      mushroom(){const st='#fff3e0';b(st,0,.38,0,.24,.36,.22);both(s=>b(st,s*.1,.04,.06,.08,.05,.09));b(c,0,.8,0,.46,.28,.46);
        [[0,1.07,0],[0,.97,.34],[.3,.92,.27],[-.3,.92,.27],[.38,.82,-.24],[-.38,.82,-.24],[0,.92,-.34]].forEach(([x,y,z])=>b('#fff',x,y,z,.07,.05,.07,false));
        eyes(.08,.42,.2);cheeks(.15,.36,.165);smile(.35,.21)},
      cactus(){const p='#e8946a';b(p,0,.14,0,.26,.28,.26,true,cyl);b(p,0,.29,0,.3,.07,.3,true,cyl);b(c,0,.62,0,.22,.38,.22);
        both(s=>{b(c,s*.26,.6,0,.12,.07,.07);b(c,s*.34,.72,0,.07,.14,.07)});b('#ff8fb3',0,1.02,0,.07,.05,.07);b('#ffe27a',0,1.05,.02,.03,.02,.03,false);
        eyes(.08,.68,.2);cheeks(.14,.6,.17)},
      ufo(){const beam=b('#fff3a0',0,.17,0,.28,.34,.28,false,cone);beam.material.opacity=.45;beam.material.depthWrite=false;beam.castShadow=false;
        b(c,0,.4,0,.5,.12,.5);b('#ff9fc0',0,.4,0,.5,.5,.5,false,tor).rotation.x=PI/2;
        for(let i=0;i<6;i++){const a=i/6*PI*2;b('#ffe27a',Math.sin(a)*.5,.4,Math.cos(a)*.5,.04,.04,.04,false).material.emissive.set('#806000')}
        b('#bff3ff',0,.52,0,.26,.24,.26);eyes(.08,.6,.23);cheeks(.15,.54,.2);b('#ff8a3d',0,.8,0,.04,.04,.04)},
      snail(){const bd='#c9f0d8',sw='#fffaf3';b(bd,0,.12,.05,.2,.12,.46);b(bd,0,.38,.36,.15,.2,.15);b(c,0,.4,-.1,.2,.32,.32);
        both(s=>{b(sw,s*.2,.42,-.1,.14,.14,.14,false,tor).rotation.y=PI/2;b(sw,s*.2,.42,-.1,.035,.035,.035,false);
          b(bd,s*.06,.66,.34,.02,.16,.02,false,cyl).rotation.z=-s*.25;b('#fff',s*.09,.76,.35,.05,.05,.05);b(INK,s*.09,.76,.395,.025,.025,.015,false)});
        cheeks(.08,.36,.49);smile(.33,.51)},
      toast(){b(c,0,.42,0,.56,.5,.18,true,box);both(s=>{b(c,s*.14,.67,0,.17,.12,.09);b(INK,s*.12,.09,0,.015,.18,.015,false,cyl);b('#ff9fc0',s*.12,.02,.04,.06,.03,.08);
          b(INK,s*.32,.4,0,.015,.18,.015,false,cyl).rotation.z=s*.6});
        b('#fff3d6',0,.43,.092,.46,.4,.01,false,box);b('#ffe27a',.12,.58,.105,.14,.1,.02,true,box).rotation.z=.2;eyes(.1,.44,.105);cheeks(.17,.37,.1);smile(.36,.105)},
      // ---- legendary line ----
      phoenix(){cute();face();b('#ffb38a',0,.67,.29,.05,.08,.05,true,cone).rotation.x=PI/2;
        [[0,1.08,0,0,.22],[.12,1.02,-.02,-.5,.16],[-.12,1.02,-.02,.5,.16]].forEach(([x,y,z,r,h])=>{const f=b('#ff8a3d',x,y,z,.075,h,.075,true,cone);f.rotation.z=r;f.material.emissive.set('#5a1e00')});
        both(s=>{const w=b('#ffb347',s*.34,.46,-.04,.07,.2,.15);w.rotation.z=s*.7;w.material.emissive.set('#3a1800');b('#ff8a3d',s*.43,.37,-.06,.05,.13,.1).rotation.z=s*.95});
        [-1,0,1].forEach(i=>{const tl=b(i?'#ff8a3d':'#ffd84a',i*.12,.24,-.34,.075,.32,.075,true,cone);tl.rotation.x=-PI/2-.6;tl.rotation.z=i*.35;tl.material.emissive.set('#4a1a00')});
        b('#ffe27a',0,.4,.3,.09,.09,.09).material.emissive.set('#7a5000')},
      whale(){b(c,0,.48,0,.44,.38,.52);b('#fffaf3',0,.36,.16,.32,.24,.34);eyes(.16,.56,.45);cheeks(.25,.47,.42);mouth(.46,.5);
        both(s=>{b(c,s*.42,.28,.12,.16,.05,.09).rotation.z=-s*.5;b(c,s*.15,.78,-.56,.17,.05,.1).rotation.z=s*.45});b(c,0,.62,-.5,.08,.16,.08);
        ['#ff8fa3','#ffd84a','#9fe0a0','#9fcfff'].forEach((col,i)=>b(col,0,.9+i*.1,.04,.07+i*.014,.055,.07+i*.014));
        both(s=>['#9fcfff','#c9a8ff'].forEach((col,i)=>b(col,s*(.13+i*.1),1.18-i*.1,.04,.05,.05,.05)))},
      stardragon(){cute();face();both(s=>{b('#ffe27a',s*.12,1.0,0,.04,.1,.04,true,cone).rotation.z=-s*.3;b('#ffffff',s*.33,.6,-.16,.13,.09,.08);b('#ffffff',s*.44,.66,-.2,.09,.07,.06)});
        b(c,0,.2,-.36,.1,.3,.1,true,cone).rotation.x=-PI/2-.3;[[.92,-.18],[.64,-.27],[.44,-.3]].forEach(([y,z])=>b('#ffe27a',0,y,z,.04,.08,.04,true,cone).rotation.x=-.5);
        const st=b('#ffd84a',0,.36,.3,.12,.12,.12,true,star5);st.material.emissive.set('#6a4400')},
      moonbunny(){const m=b('#ffe27a',0,.66,-.32,.52,.52,.52,true,cres);m.rotation.z=PI*.62;m.material.emissive.set('#5a4000');
        cute();face();both(s=>{b(c,s*.1,1.06,0,.07,.2,.06);b('#ffc2d4',s*.1,1.05,.045,.035,.13,.02,false)});
        b('#ffd6e2',0,.4,.31,.1,.08,.09);b('#ffffff',.04,.45,.38,.025,.015,.015,false)},
      dandelion(){b('#9fd89a',0,.1,0,.03,.2,.03,false,cyl);b(c,0,.3,0,.24,.24,.22);both(s=>b(c,s*.2,.3,.05,.06,.1,.06));b(c,0,.72,0,.3,.27,.27);face();
        for(let i=0;i<26;i++){const y=1-i/25*1.7,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4,x=Math.sin(a)*r,z=Math.cos(a)*r;if(z>.35&&y<.75)continue;b('#ffffff',x*.37,.72+y*.33,z*.33,.075,.075,.075)}
        [[.44,1.08,.1],[-.48,.96,0],[.52,.78,-.1]].forEach(([x,y,z])=>{b('#fff6c0',x,y,z,.03,.03,.03,false).material.emissive.set('#807040');b('#ffffff',x-.02,y-.07,z,.006,.07,.006,false,cyl)})},
      luckycat(){cute();face();both(s=>{b(c,s*.15,.98,0,.09,.16,.09,true,cone).rotation.z=-s*.35;b('#ff9fbf',s*.15,.96,.045,.045,.09,.02,false,cone).rotation.z=-s*.35});
        b('#ff5c93',0,.47,0,.27,.05,.25,true,cyl);b('#ffd23f',0,.44,.25,.055,.055,.055).material.emissive.set('#5a3a00');
        b(c,.31,.82,.06,.08,.12,.08).rotation.z=-.3;
        const coin=b('#ffd23f',-.15,.32,.28,.11,.025,.11,true,cyl);coin.rotation.x=PI/2;coin.material.emissive.set('#5a3a00');
        both(s=>b(INK,-.15+s*.03,.34,.31,.01,.014,.006,false));b(INK,-.15,.3,.31,.03,.008,.006,false)},
      cupidkitten(){cute();face();both(s=>{b(c,s*.15,.98,0,.09,.16,.09,true,cone).rotation.z=-s*.35;b('#ffb8cc',s*.15,.96,.045,.045,.09,.02,false,cone).rotation.z=-s*.35;
          b('#ffffff',s*.32,.6,-.2,.06,.2,.14).rotation.z=s*.6;b('#ffffff',s*.43,.68,-.22,.05,.14,.1).rotation.z=s*.9});
        b('#ff8a3d',.34,.4,.2,.2,.2,.2,true,arc).rotation.z=-PI/2;b(INK,.34,.4,.2,.006,.4,.006,false,cyl);
        b('#c9a37a',.38,.4,.22,.012,.44,.012,false,cyl).rotation.z=PI/2;heart('#ff3d6e',.62,.42,.22,.06)},
      letterowl(){b(c,0,.45,0,.34,.42,.32);b('#fff3e6',0,.38,.16,.24,.26,.2);
        both(s=>{b('#ffffff',s*.13,.66,.24,.11,.11,.05);b(INK,s*.13,.66,.28,.05,.06,.02,false);b('#ffffff',s*.145,.685,.3,.016,.018,.008,false);
          b(c,s*.2,.88,0,.07,.14,.07,true,cone).rotation.z=-s*.3;b(c,s*.33,.4,0,.08,.22,.14).rotation.z=s*.25;b('#ffb38a',s*.08,.04,.08,.07,.04,.08)});
        b('#ffb38a',0,.57,.3,.04,.07,.04,true,cone).rotation.x=PI;cheeks(.22,.55,.24);
        b('#ffd0de',0,.3,.33,.26,.17,.03,true,box);b('#ff9fbf',0,.34,.35,.25,.015,.01,false,box);heart('#ff3d6e',0,.3,.36,.05)},
      berrydragon(){cute();face();both(s=>{b('#ffffff',s*.32,.6,-.16,.12,.08,.08);b('#ffffff',s*.42,.67,-.2,.08,.06,.06)});
        for(let i=0;i<5;i++){const a=i/5*PI*2;b('#6fcf7a',Math.sin(a)*.1,1.0,Math.cos(a)*.1,.05,.11,.03,true,cone).rotation.set(Math.cos(a)*.6,0,-Math.sin(a)*.6)}
        [[.12,.4,.24],[-.14,.3,.25],[.05,.2,.25],[-.2,.48,.18],[.2,.24,.21]].forEach(([x,y,z])=>b('#ffe27a',x,y,z,.018,.028,.012,false));
        const tl=b(c,0,.2,-.36,.1,.3,.1,true,cone);tl.rotation.x=-PI/2-.3;heart('#ff3d6e',0,.13,-.58,.07)},
      swans(){b('#9fd8ff',0,.03,0,.6,.03,.42,true,cyl);const nk=new T.TorusGeometry(1,.27,10,28,Math.PI);
        both(s=>{b(c,s*.27,.2,0,.19,.14,.26);b(c,s*.33,.3,-.2,.08,.1,.08,true,cone).rotation.x=-1;
          b(c,s*.18,.42,.08,.17,.25,.17,true,nk);b(c,s*.045,.43,.1,.07,.065,.07);b('#ff9e5a',s*.04,.355,.13,.024,.06,.024,true,cone).rotation.x=PI-.5;
          b(INK,s*.075,.45,.16,.016,.02,.01,false);b('#ff8fb3',s*.09,.41,.155,.02,.014,.01,false)});
        heart('#ff5c93',0,.88,.08,.07,'#5a1030')},
      unicorn(){cute();face();both(s=>b(c,s*.15,.96,-.02,.06,.11,.05,true,cone).rotation.z=-s*.3);
        const h=b('#ffd84a',0,1.1,.1,.05,.22,.05,true,cone);h.rotation.x=.3;h.material.emissive.set('#4a3000');
        [[0,1.0,-.12],[0,.9,-.24],[.13,.97,-.1],[-.13,.97,-.1],[0,.72,-.3],[.11,.82,-.25],[-.11,.82,-.25]].forEach(([x,y,z],i)=>b(i%2?'#ff8fb3':'#ff5c93',x,y,z,.07,.07,.07));
        [-1,0,1].forEach(i=>b(i?'#ff8fb3':'#ff5c93',i*.07,.3+Math.abs(i)*.06,-.36,.065,.065,.065))},
      keyfox(){cute();face();b('#fffaf3',0,.3,.14,.2,.2,.14);
        both(s=>{b(c,s*.17,1.0,0,.1,.2,.08,true,cone).rotation.z=-s*.25;b('#5a4646',s*.19,1.12,.01,.04,.06,.03,false,cone).rotation.z=-s*.25});
        const t=b(c,.28,.38,-.3,.13,.28,.13);t.rotation.set(-.8,0,-.5);b('#fffaf3',.42,.56,-.44,.09,.1,.09);
        b('#ff5c93',0,.56,.02,.24,.03,.24,false,cyl);heart('#ffd23f',0,.4,.3,.09,'#5a3a00');b('#ffd23f',0,.44,.3,.065,.065,.065,true,arc).material.emissive.set('#5a3a00')}
    };
    (B[k.kind]||B.bear)();
    if(k.lvl>=3){const top=new T.Box3().setFromObject(inner).max.y;
      if(k.lvl>=5){const g2='#ffd23f';b(g2,0,top+.03,0,.12,.07,.12,true,cyl).material.emissive.set('#4a3000');
        for(let i=0;i<5;i++){const a=i/5*PI*2;b(g2,Math.sin(a)*.1,top+.1,Math.cos(a)*.1,.035,.08,.035,false,cone).material.emissive.set('#4a3000')}b('#ff5c93',0,top+.04,.12,.025,.025,.015,false)}
      else{const h=b('#ff8a3d',.02,top+.1,0,.09,.2,.09,true,cone);h.rotation.z=-.18;b('#2fbfa8',.02,top+.04,0,.093,.03,.093,false,cyl);b('#ffd23f',.05,top+.21,0,.04,.04,.04)}}
    if(k.gold){const top=new T.Box3().setFromObject(inner).max.y,s=b('#ffe27a',0,top+.2,0,.06,.1,.06,true,oct);s.material.emissive.set('#7a5000');g.userData.spark=s}

    if(toyDef(k.kind)&&toyDef(k.kind)[2]==='l'){   // legendary: rainbow halo + orbiting stars
      const bb=new T.Box3().setFromObject(inner),top=bb.max.y,cy=top*.55,R0=Math.max(bb.max.x-bb.min.x,top)*.46,halo=new T.Group(),orb=new T.Group();
      halo.position.set(0,cy,-.38);['#ff8fb3','#ffd84a','#8fe3b0','#8fc8ff','#c9a8ff'].forEach((col,i)=>{const m=new T.Mesh(tor,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.8}));m.scale.set(R0+i*.05,R0+i*.05,.6);halo.add(m)});
      orb.position.y=cy;for(let i=0;i<4;i++){const a=i/4*PI*2,s=new T.Mesh(star5,std('#fff3a0'));s.material.emissive.set('#806000');s.scale.setScalar(.06);s.position.set(Math.sin(a)*(R0+.14),Math.cos(a*2)*.22,Math.cos(a)*(R0+.14));orb.add(s)}
      g.add(halo,orb);g.userData.halo=halo;g.userData.orbit=orb}
    return g};
  const makeToy=k=>{const g=build(k);scene.add(g);toys.push(g);return g};
  const owned=Object.keys(shelf);
  [[1.8,.8,-.35],[-2.05,-.7,.45]].forEach(([x,z,ry])=>{const g=makeToy(owned.length?shelfToy(one(owned)):rtoy());g.position.set(x,0,z);g.rotation.y=ry;g.userData.home=g.position.clone()});
  let stageToy=null;
  api.toy=k=>{if(stageToy){scene.remove(stageToy);toys.splice(toys.indexOf(stageToy),1)}const g=stageToy=makeToy(k),from=new T.Vector3(0,1.45,2.5),to=new T.Vector3(-1.05,0,1.75);
    g.userData.home=to.clone();g.userData.busy=true;g.scale.setScalar(.01);
    tween(800,p=>{g.position.lerpVectors(from,to,p);g.position.y+=Math.sin(p*PI)*1.2;g.scale.setScalar(Math.max(.01,Math.min(1,p*2.2)));g.rotation.y=(1-p)*PI*2+.35},()=>{g.userData.busy=false;g.userData.jump=performance.now();snd.squeak()})};
  const hop=g=>{if(g.userData.busy)return;g.userData.jump=performance.now();snd.squeak()};
  // shelf thumbnails: rendered once per toy look on a small second renderer
  const thumbs={};let tr=null,tS,tC;
  api.thumb=k=>{const key=k.kind+k.col+(k.bow?1:0)+(k.lvl>=5?5:k.lvl>=3?3:0);if(key in thumbs)return thumbs[key];
    if(!tr){try{tr=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){return thumbs[key]=null}
      tr.setPixelRatio(1);tr.setSize(256,256,false);tS=new T.Scene();tS.add(new T.HemisphereLight(0xffffff,0xe6efd6,.56));
      const l=new T.DirectionalLight(0xfff6ea,.5);l.position.set(2,4,5);tS.add(l);tC=new T.PerspectiveCamera(30,1,.1,20);tC.position.set(0,1.05,3.1);tC.lookAt(0,.6,0)}
    const g=build(k);g.rotation.y=-.4;tS.add(g);tr.render(tS,tC);const u=tr.domElement.toDataURL();tS.remove(g);g.traverse(o=>o.material&&o.material.dispose());return thumbs[key]=u};
  // input
  const ray=new T.Raycaster(),ptr=new T.Vector2(),look={x:0,y:0};let down=null;
  const hit=e=>{const b=renderer.domElement.getBoundingClientRect();ptr.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(ptr,cam);
    const h=ray.intersectObjects([prize||M,...toys],true)[0];if(!h)return null;let o=h.object;while(o.parent&&!o.userData.toy&&o!==prize&&o!==M)o=o.parent;return o.userData.toy?o:'main'};
  renderer.domElement.addEventListener('pointermove',e=>{const b=renderer.domElement.getBoundingClientRect();look.x=(e.clientX-b.left)/b.width-.5;look.y=(e.clientY-b.top)/b.height-.5;const h=hit(e);hover=h==='main';renderer.domElement.style.cursor=h?'pointer':'default'});
  renderer.domElement.addEventListener('pointerleave',()=>{look.x=look.y=0;hover=false});
  renderer.domElement.addEventListener('pointerdown',e=>down={x:e.clientX,y:e.clientY});
  renderer.domElement.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<8){const h=hit(e);if(h==='main')act();else if(h)hop(h)}down=null});
  let baseZ=8.4;const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;baseZ=w/h<1?8.4+(1-w/h)*6:8.4;cam.updateProjectionMatrix()};
  new ResizeObserver(size).observe(stage);size();
  const clock=new T.Clock();
  (function loop(){requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(clock.getDelta(),.05),t=now/1000;
    for(let i=tw.length-1;i>=0;i--){const w=tw[i],p=Math.min(1,(now-w.t0)/w.dur);w.fn(p);if(p>=1){tw.splice(i,1);w.done&&w.done()}}
    const sk=shake>now?(shake-now)/900:0;
    for(const c of caps){const u=c.userData,k=RM?0:1;c.position.set(u.base.x+Math.sin(t*20+u.ph)*.06*sk,u.base.y+Math.abs(Math.sin(t*14+u.ph))*.16*sk+Math.sin(t*1.2+u.ph)*.008*k,u.base.z+Math.cos(t*18+u.ph)*.06*sk);if(sk)c.rotation.x+=dt*6*sk}
    if(prize&&prize.userData.idle&&!RM){const e=(now-prize.userData.idle)/1000;prize.rotation.set(Math.sin(e*2)*.25,e*.8,Math.sin(e*3)*.08+(hover?Math.sin(e*30)*.04:0));prize.position.y=1.45+Math.sin(e*2.4)*.06;glow.position.copy(prize.position).add(new T.Vector3(0,.3,.8))}
    for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];b.t+=dt;const a=b.p.geometry.attributes.position;
      b.v.forEach((v,j)=>{v.y-=6*dt;a.array[j*3]+=v.x*dt;a.array[j*3+1]+=v.y*dt;a.array[j*3+2]+=v.z*dt});a.needsUpdate=true;b.p.material.opacity=1-b.t/1.6;
      if(b.t>1.6){scene.remove(b.p);b.p.geometry.dispose();bursts.splice(i,1)}}
    for(const g of toys){const u=g.userData;if(u.spark&&!RM)u.spark.rotation.y=t*2.5;if(u.orbit&&!RM){u.orbit.rotation.y=t*1.3;u.halo.scale.setScalar(1+Math.sin(t*2.4)*.04)}if(u.busy)continue;const e=(now-u.jump)/1000,inner=g.children[0];
      if(!RM&&e>3&&Math.random()<dt*.06)u.jump=now;
      if(e<.6&&!RM){g.position.y=u.home.y+Math.sin(e/.6*PI)*.6;inner.rotation.y=e/.6*PI*2;inner.scale.set(1,1,1)}
      else{g.position.y=u.home.y+(u.orbit&&!RM?.08+Math.sin(t*2+u.ph)*.05:0);inner.rotation.y=0;const s=RM?1:1+Math.sin(t*3+u.ph)*.03;inner.scale.set(2-s,s,2-s);inner.rotation.z=RM?0:Math.sin(t*1.6+u.ph)*.06}}
    crank.scale.setScalar(hover&&!prize?1.06:1);
    const tx=RM?0:look.x*1.6,ty=RM?0:look.y*.8;cam.position.x+=(tx-cam.position.x)*.06;cam.position.y+=(2.5-ty-cam.position.y)*.06;cam.position.z+=(baseZ-cam.position.z)*.08;cam.lookAt(0,1.75,0);
    M.rotation.y+=((RM?0:look.x*.25)-M.rotation.y)*.05;
    renderer.render(scene,cam)})();
  return api;
})();

/* ---------- UI ---------- */
const out=$('#out'),main=$('#main'),hint=$('#hint'),gt=$('#gt'),bank=$('#bank');
$('#odds').innerHTML=Object.entries(R).map(([k,r])=>`<div style="background:${r.col}"><b>${r.w}%</b>${TYPES[k]}</div>`).join('');
const pick=()=>{let t=Math.random()*100,r='c';for(const k of ['l','e','r','c']){if(t<R[k].w){r=k;break}t-=R[k].w}return one(MSGS.filter(d=>d.r===r))};
const bumpCoin=()=>['#coinIcon','#mCoinIcon'].forEach(q=>{const c=$(q);c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')});
const mobile=()=>matchMedia('(max-width:900px)').matches;
const renderPurse=()=>{$('#coinN').textContent=st.coins;$('#mCoinN').textContent=st.coins;$('#purseTip').textContent=st.coins?`coin${st.coins>1?'s':''} ready. Pop one in the machine!`:doneToday()?'coins. New coins tomorrow ☀':'coins. Write 5 good things to earn 5.'};
const setMode=m=>{mode=m;const busy=m==='rolling'||m==='opening';main.disabled=busy||((m==='idle'||m==='open')&&!st.coins);main.classList.toggle('busy',busy);
  main.textContent={idle:st.coins?'Insert a coin':'No coins yet',rolling:'Here it comes…',egg:'Open the capsule',opening:'Opening…',open:st.coins?'Insert another coin':'Out of coins'}[m];
  hint.innerHTML={idle:st.coins?'Click the machine or press <kbd>Space</kbd> to insert a coin':(doneToday()?'All out for today. New coins tomorrow ☀':'Write 5 good things to earn coins ☀'),rolling:'Clink! Here it comes…',egg:'Click the capsule or press <kbd>Enter</kbd>',opening:'',open:st.coins?'Press <kbd>Space</kbd> for another one':doneToday()?'That was today\'s last coin. See you tomorrow ☀':'Write 5 good things for more coins'}[m];
  hint.style.opacity=m==='opening'?0:1;const mm=$('#mMain');mm.textContent=main.textContent;mm.disabled=main.disabled;mm.classList.toggle('busy',busy);renderPurse()};
const nudge=()=>{hint.classList.remove('nudge');void hint.offsetWidth;hint.classList.add('nudge');if(doneToday())return;const f=gt.querySelector('input:placeholder-shown')||gt.querySelector('input');f.scrollIntoView({behavior:'smooth',block:'center'});f.focus({preventScroll:true})};
const empty=()=>{out.innerHTML=st.coins?`<div class="box empty"><svg><use href="#coin"/></svg><h2>Coins ready!</h2><p>Insert a coin and see what the machine has for you.</p></div>`:''};
const card=(d,isNew,toy)=>{const r=R[d.r];out.innerHTML=`<article class="card"><div class="ch" style="background-color:${r.col}"><svg class="deco"><use href="#${['','clover','smiley','sun','rainbow'][r.s]}"/></svg><span class="rar">${'★'.repeat(r.s)} ${TYPES[d.r]}${isNew?' · New!':''}</span><h3>${esc(d.t)}</h3></div>
  <div class="cb"><p class="msg">${esc(d.m)}</p><p class="tip">${TIP[d.r]}</p>${toy?`<p class="toyl${toy.line==='l'?' leg':''}">${toy.line==='l'?'<span class="legend">✦ Legendary toy! ✦</span>':''}Toy inside: <b>${esc(toy.name)}</b> from the ${toy.gold?'✦ golden ':''}${LINE[toy.line].n.toLowerCase()}.${toyNote(toy.res)}</p>`:''}<button class="ghost" id="copy">Copy</button></div></article>`;
  $('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(`Happy Egg · ${TYPES[d.r]}: ${d.t}\n${d.m}`);e.target.textContent='Copied ✓'}catch(_){e.target.textContent='Copy blocked'}setTimeout(()=>e.target.textContent='Copy',1600)}};
const toyNote=r=>!r?'':r.isNew?' New on your shelf!':(r.newCol?' A new colour for your collection!':'')+(r.lvlUp?` Level up to ${'★'.repeat(r.lvl)}${r.lvl===3?', it earned a party hat!':r.lvl===5?', it earned a crown!':'!'}`:r.need?` ${r.need} more to ${'★'.repeat(r.lvl+1)}.`:' Max level!');
const renderStats=()=>{$('#sStreak').textContent=streak().n;$('#sGood').textContent=Object.values(st.days).reduce((a,d)=>a+d.length,0);$('#sPulls').textContent=st.pulls};
function act(){
  if(mode==='idle'||mode==='open'){if(!st.coins){nudge();return}
    st.coins--;st.pulls++;st.pend=true;const pk=pick();pending=Object.assign({},pk,{toy:rtoy(R[pk.r].s,true)});save();renderStats();setMode('rolling');snd.coin();out.innerHTML='';
    fx.insert(()=>{snd.crank();setTimeout(snd.drop,RM?0:950);fx.roll(pending,()=>{setMode('egg');const r=R[pending.r];
      out.innerHTML=`<div class="box empty"><svg><use href="#capsule"/></svg><h2>${'★'.repeat(r.s)} ${r.n} capsule!</h2><p>Tap it to see what's inside.</p></div>`})})}
  else if(mode==='egg'){setMode('opening');setTimeout(()=>snd.pop(R[pending.r].s),RM?0:300);
    fx.open(()=>{const d=pending,isNew=!st.found.includes(d.id);if(isNew)st.found.push(d.id);st.cur=d.id;st.pend=false;save();d.toy.res=addToy(d.toy);d.toy.lvl=d.toy.res.lvl;fx.toy(d.toy);card(d,isNew,d.toy);setMode('open');
      if(mobile())out.scrollIntoView({behavior:'smooth',block:'start'})})}
}
main.onclick=act;$('#mMain').onclick=act;
addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if((e.code==='Space'&&mode!=='egg')||(e.code==='Enter'&&mode==='egg'&&!e.target.closest('button'))){e.preventDefault();act()}});

/* journal: 5 good things -> 5 coins */
gt.innerHTML=PH.map((p,i)=>`<li><input maxlength="120" aria-label="Good thing ${i+1}" placeholder="${p}…" value="${esc(st.draft[i])}"></li>`).join('');
const ins=[...gt.querySelectorAll('input')];
const syncJ=()=>{const done=doneToday();ins.forEach(x=>x.disabled=done);$('#jDone').hidden=!done;
  if(done){ins.forEach(x=>x.parentElement.classList.remove('ok'));$('#jCount').textContent='5/5 ✓';bank.disabled=true;bank.textContent='See you tomorrow ☀';
    $('#jDone').textContent='☀ You\'ve collected today\'s 5 coins. Come back tomorrow to write 5 more.';return}
  const n=ins.filter(x=>x.value.trim()).length;ins.forEach(x=>x.parentElement.classList.toggle('ok',!!x.value.trim()));$('#jCount').textContent=`${n}/5`;
  bank.disabled=n<5;bank.textContent=n<5?`Write ${5-n} more to get coins`:'Get 5 coins!'};
gt.oninput=e=>{const was=e.target.parentElement.classList.contains('ok');st.draft=ins.map(x=>x.value);save();syncJ();if(!was&&e.target.value.trim())snd.tick()};
gt.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const i=ins.indexOf(e.target);if(i<4)ins[i+1].focus();else if(!bank.disabled)bank.click()}};
const flyCoins=(n,done)=>{const a=bank.getBoundingClientRect(),b=$(mobile()?'#mCoinIcon':'#coinIcon').getBoundingClientRect();let left=n;
  for(let i=0;i<n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','svg');c.classList.add('flycoin');c.innerHTML='<use href="#coin"/>';document.body.appendChild(c);
    const x0=a.left+a.width/2-17+(i-2)*30,y0=a.top,x1=b.left+b.width/2-17,y1=b.top+b.height/2-17,mx=(x0+x1)/2,my=Math.min(y0,y1)-120;
    const an=c.animate([{transform:`translate(${x0}px,${y0}px) scale(.4)`},{transform:`translate(${mx}px,${my}px) scale(1.2) rotate(180deg)`,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.8) rotate(360deg)`}],{duration:RM?1:750,delay:RM?0:i*110,easing:'ease-in-out',fill:'both'});
    an.onfinish=()=>{c.remove();st.coins++;renderPurse();bumpCoin();if(--left===0)done()}}};
bank.onclick=()=>{if(doneToday())return;const items=ins.map(x=>x.value.trim()).filter(Boolean);if(items.length<5)return;const d=today();st.days[d]=(st.days[d]||[]).concat(items);st.banked=d;
  const sk=streak().n,bonus=sk>0&&sk%7===0&&!st.bonus.includes(d)?2:0;if(bonus)st.bonus.push(d);
  st.draft=['','','','',''];ins.forEach(x=>x.value='');syncJ();bank.disabled=true;renderJar(d);renderStats();renderCal();snd.earn(5+bonus);
  $('#jDone').textContent=bonus?`☀ ${sk}-day streak! +2 bonus coins. Come back tomorrow for more.`:'☀ Lovely! 5 good things are in the jar. Come back tomorrow for 5 more.';
  flyCoins(5+bonus,()=>{save();if(mode==='idle'||mode==='open')setMode(mode);if(mode==='idle')empty()});
  if(innerWidth>=900)$('#main').scrollIntoView({behavior:'smooth',block:'nearest'})};

/* jar */
const fmt=d=>{const t=today(),y=new Date(Date.now()-864e5).toLocaleDateString('en-CA');if(d===t)return'Today';if(d===y)return'Yesterday';
  return new Date(d+'T12:00').toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})};
const renderJar=()=>{const days=[...new Set([...Object.keys(st.days),...photos.map(p=>p.date)])].sort().reverse(),total=Object.values(st.days).reduce((a,d)=>a+d.length,0);
  $('#jarNote').textContent=`${total} good thing${total===1?'':'s'}${photos.length?` · ${photos.length} photo${photos.length===1?'':'s'}`:''} across ${days.length} day${days.length===1?'':'s'}`;
  $('#jar').innerHTML=days.length?days.map(d=>{const ps=dayPhotos(d),l=st.days[d]||[];return`<article class="day"><h3>${fmt(d)}<small>${l.length} ✿</small></h3>${ps.length?`<div class="dphotos">${ps.map(p=>`<button data-view="${p.id}" aria-label="View photo"><img src="${pURL(p)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}<ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`}).join('')
    :'<div class="day blank">Your good things will collect here, day by day.</div>'};

/* toy shelf */
const shelfEl=$('#shelf'),toyInfo=$('#toyInfo');
const renderShelf=fresh=>{const es=Object.values(shelf),have=es.length,cols=es.reduce((a,e)=>a+e.cols.length,0),golds=es.filter(e=>e.cols.includes(GOLD)).length;
  $('#sToys').textContent=`${have}/${TOYS.length}`;$('#shelfNote').textContent=`${cols}/${ALLCOLS} collected · ${have}/${TOYS.length} toys${golds?` · ${golds} golden ✦`:''}`;
  // every colourway gets its own slot, so the whole collection is visible at a glance
  shelfEl.innerHTML=['c','u','l'].map(L=>{const list=TOYS.filter(t=>t[2]===L),got=list.reduce((a,t)=>a+(shelf[t[0]]?shelf[t[0]].cols.length:0),0),all=list.reduce((a,t)=>a+pal(t).length+1,0);
    return`<div class="sline ${L}"><h3><i style="background:${LINE[L].col}"></i>${LINE[L].n} <small>${got}/${all}${L==='l'?` · next one guaranteed within ${PITY-sinceL} pull${PITY-sinceL===1?'':'s'}`:''}</small></h3><div class="sets">${list.map(t=>{
      const e=shelf[t[0]],k=shelfToy(t[0]),base=fx.thumb({kind:t[0],col:pal(t)[0][1]}),n=pal(t).length+1;
      const slots=[...pal(t).map(c=>c[1]),GOLD].map(c=>{const g=c===GOLD;
        if(!e||!e.cols.includes(c))return`<span class="slot no${g?' g':''}" aria-hidden="true">${base?`<img src="${base}" alt="">`:''}<i>${g?'✦':'?'}</i></span>`;
        const u=fx.thumb({...k,col:c,gold:g}),nm=toyName(t[0],c),cur=e.col===c;
        return`<button class="slot${g?' g':''}${cur?' cur':''}${cur&&fresh===t[0]?' pop':''}" data-k="${t[0]}" data-c="${c}" aria-label="${esc(nm)}${cur?', on display':''}" title="${esc(nm)}">${u?`<img src="${u}" alt="">`:`<i class="dot" style="--c:${c}"></i>`}</button>`}).join('');
      return`<article class="set${e?'':' locked'}"><header><b>${e?esc(toyDef(t[0])[1]):'???'}</b>${e?`<span class="lv" aria-label="level ${k.lvl}">${'★'.repeat(k.lvl)}</span><span class="cnt">×${e.n}</span>`:''}<small>${e?e.cols.length:0}/${n}</small></header><div class="slots" style="--n:${n}">${slots}</div></article>`}).join('')}</div></div>`}).join('')};
const addToy=t=>{sinceL=t.line==='l'?0:sinceL+1;try{localStorage.setItem(PK,sinceL)}catch(e){}const e=shelf[t.kind],before=e?lvlOf(e.n):0,n=(e?e.n:0)+1,newCol=!e||!e.cols.includes(t.col);
  shelf[t.kind]={n,cols:e?(newCol?[...e.cols,t.col]:e.cols):[t.col],col:t.col,bow:e?e.bow:t.bow};saveShelf();renderShelf(t.kind);
  return{isNew:!e,newCol,lvl:lvlOf(n),lvlUp:lvlOf(n)>before&&!!e,need:toNext(n)}};
// tap a colour you've found: put that one on display and on the stage
shelfEl.onclick=e=>{const b=e.target.closest('button.slot');if(!b)return;const k=b.dataset.k,s=shelf[k],d=toyDef(k);if(!s.cols.includes(b.dataset.c))return;
  s.col=b.dataset.c;saveShelf();const t=shelfToy(k),r=toNext(s.n);renderShelf();const nb=shelfEl.querySelector(`button.slot[data-k="${k}"][data-c="${s.col}"]`);if(nb)nb.focus({preventScroll:true});
  toyInfo.innerHTML=`<b>${esc(t.name)}</b> · ${LINE[d[2]].n} · ${'★'.repeat(t.lvl)} (${s.n} cop${s.n===1?'y':'ies'}${r?`, ${r} more to ${'★'.repeat(t.lvl+1)}`:', max level'}) · ${s.cols.length}/${pal(d).length+1} colours · ${esc(d[4])} <i>Now on the stage!</i>`;
  if(mode!=='rolling'&&mode!=='opening')fx.toy(t)};

/* sound toggles */
const mus=$('#mus'),sfxB=$('#sfx');
const syncS=()=>{mus.setAttribute('aria-pressed',snd.music);mus.textContent=snd.music?'♪ Music on':'♪ Music off';sfxB.setAttribute('aria-pressed',snd.sfx);sfxB.textContent=snd.sfx?'Sound fx on':'Sound fx off'};
mus.onclick=()=>{snd.toggleMusic();syncS()};sfxB.onclick=()=>{snd.toggleFx();snd.tap();syncS()};syncS();
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>snd.wake(),{once:true}));

/* streaks: a day counts once it has good things; one missed day per 7 is forgiven */
const addDays=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return x.toLocaleDateString('en-CA')};
const gap=(a,b)=>Math.round(Math.abs(new Date(a+'T12:00')-new Date(b+'T12:00'))/864e5);
const has=d=>!!(st.days[d]&&st.days[d].length);
const streak=()=>{let d=today(),n=0,lastSkip=null;const skips=[];if(!has(d))d=addDays(d,-1);
  for(let i=0;i<5000;i++){if(has(d)){n++;d=addDays(d,-1);continue}
    if(has(addDays(d,-1))&&(lastSkip===null||gap(d,lastSkip)>=7)){skips.push(d);lastSkip=d;d=addDays(d,-1);continue}break}
  if(n>st.best){st.best=n;save()}return{n,skips}};

/* moods */
const MOODS=[['Rough','#a6dcff',-6],['Meh','#d9ccff',-2.5],['Okay','#fff1b0',0],['Good','#bdf0d4',5],['Great','#ffd23f',8]];
const faceSVG=m=>{const [,c,k]=MOODS[m-1];return`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16.5" fill="${c}" stroke="#3b2f4a" stroke-width="3"/><circle cx="14.5" cy="17" r="2.2" fill="#3b2f4a"/><circle cx="25.5" cy="17" r="2.2" fill="#3b2f4a"/>${m>=4?'<circle cx="10.5" cy="23" r="2.4" fill="#ff9f9f"/><circle cx="29.5" cy="23" r="2.4" fill="#ff9f9f"/>':''}<path d="M14 ${25-k/3} Q20 ${25+k} 26 ${25-k/3}" stroke="#3b2f4a" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`};
const moodEl=$('#moods');
const renderMoods=()=>{const v=st.mood[today()];moodEl.innerHTML='<span>How\'s today?</span>'+MOODS.map((x,i)=>`<button class="mood" data-m="${i+1}" aria-pressed="${v===i+1}" aria-label="${x[0]}" title="${x[0]}">${faceSVG(i+1)}</button>`).join('')};
moodEl.onclick=e=>{const b=e.target.closest('.mood');if(!b)return;const d=today(),m=+b.dataset.m;if(st.mood[d]===m)delete st.mood[d];else st.mood[d]=m;save();snd.tick();renderMoods();renderCal()};

/* calendar + streak card */
let calM=today().slice(0,7);
const renderCal=()=>{const [y,mo]=calM.split('-').map(Number),first=new Date(y,mo-1,1),nd=new Date(y,mo,0).getDate(),pad=(first.getDay()+6)%7,t=today(),{n,skips}=streak();
  $('#calM').textContent=first.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  $('#calNext').disabled=calM>=t.slice(0,7);
  let h=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(w=>`<div class="wd">${w}</div>`).join('')+'<div class="cd pad"></div>'.repeat(pad);
  const count=[0,0,0,0,0,0];
  for(let i=1;i<=nd;i++){const d=`${calM}-${String(i).padStart(2,'0')}`,m=st.mood[d],on=has(d),sk=skips.includes(d);if(m)count[m]++;
    let icon=m?faceSVG(m):on?'<svg><use href="#sun"/></svg>':sk?'<span class="sk" aria-hidden="true">☁</span>':'';
    const lab=`${d}${on?`, ${st.days[d].length} good things`:''}${m?`, mood ${MOODS[m-1][0]}`:''}${sk?', free skip':''}`;
    if(photos.some(p=>p.date===d))icon+='<i class="ph" aria-hidden="true"></i>';
    h+=`<div class="cd${on?' on':''}${sk?' skip':''}${d===t?' today':''}${d>t?' fut':''}" title="${lab}" aria-label="${lab}"><b>${i}</b>${icon}</div>`}
  $('#calGrid').innerHTML=h;
  $('#stN').textContent=n;$('#stBest').textContent=`Best: ${Math.max(st.best,n)} day${Math.max(st.best,n)===1?'':'s'}`;
  const p=n%7,got=n>0&&p===0&&st.bonus.includes(t);
  $('#stDots').innerHTML=Array.from({length:7},(_,i)=>`<i class="${i<(got?7:p)?'on':''}"></i>`).join('');
  $('#stNext').textContent=got?'Streak bonus collected today! ☀':`${7-p} more day${7-p===1?'':'s'} to a +2 coin bonus`;
  $('#stMoods').innerHTML=count.slice(1).some(Boolean)?MOODS.map((x,i)=>`<span title="${x[0]}">${faceSVG(i+1)}<b>${count[i+1]}</b></span>`).join(''):'<em>Pick a mood each day to see your month.</em>';
  $('#streakNote').textContent=n?`${n}-day streak`:'Start a streak today'};
$('#calPrev').onclick=()=>{calM=addDays(calM+'-01',-1).slice(0,7);renderCal()};
$('#calNext').onclick=()=>{const [y,m]=calM.split('-').map(Number);calM=new Date(y,m,1).toLocaleDateString('en-CA').slice(0,7);renderCal()};

/* photos: resized on this device and kept in IndexedDB (localStorage is far too small for images) */
const PDB=(()=>{let p=null;const db=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('happyGacha',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const run=(mode,fn)=>db().then(d=>new Promise((res,rej)=>{const t=d.transaction('photos',mode),q=fn(t.objectStore('photos'));t.oncomplete=()=>res(q&&q.result);t.onerror=t.onabort=()=>rej(t.error)}));
  return{all:()=>run('readonly',s=>s.getAll()),put:o=>run('readwrite',s=>s.put(o)),del:id=>run('readwrite',s=>s.delete(id)),clear:()=>run('readwrite',s=>s.clear())}})();
const MAXP=3,PID=/^p[a-z0-9]{4,24}$/;
const purls={},pURL=p=>purls[p.id]||(purls[p.id]=URL.createObjectURL(p.blob));
const dayPhotos=d=>photos.filter(p=>p.date===d).sort((a,b)=>a.t-b.t);
const shrink=async f=>{let img;try{img=await createImageBitmap(f)}catch(_){img=await new Promise((res,rej)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=rej;i.src=u})}
  const k=Math.min(1,1280/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);return new Promise(res=>c.toBlob(res,'image/jpeg',.82))};
const pNote=$('#pNote');
const renderPhotos=msg=>{const ps=dayPhotos(today());
  $('#pThumbs').innerHTML=ps.map(p=>`<div class="pwrap"><button class="pth" data-view="${p.id}" aria-label="View photo"><img src="${pURL(p)}" alt=""></button><button class="pdel" data-del="${p.id}" aria-label="Remove photo">×</button></div>`).join('');
  $('#pAdd').hidden=ps.length>=MAXP;pNote.textContent=msg||(ps.length?`${ps.length}/${MAXP} photos today. They stay on this device.`:`Add up to ${MAXP} photos of today. They stay on this device.`)};
$('#pAdd').onclick=()=>$('#pFile').click();
$('#pFile').onchange=async e=>{const fs=[...e.target.files].filter(f=>f.type.startsWith('image/')),d=today();e.target.value='';let bad=0;
  for(const f of fs.slice(0,MAXP-dayPhotos(d).length)){try{const blob=await shrink(f);if(!blob)throw 0;const p={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:d,t:Date.now(),blob};await PDB.put(p);photos.push(p)}catch(_){bad++}}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});  // ask the browser not to clear photos
  renderPhotos(bad?'Couldn\'t read that photo. Try a JPEG or PNG.':'');renderJar();renderCal();renderMemo();snd.tick()};
$('#pThumbs').onclick=async e=>{const b=e.target.closest('[data-del]');if(!b)return;
  if(!b.classList.contains('arm')){b.classList.add('arm');b.textContent='Remove';setTimeout(()=>{b.classList.remove('arm');b.textContent='×'},3000);return}  // two taps, so a slip can't delete a photo
  const id=b.dataset.del;await PDB.del(id).catch(()=>{});photos=photos.filter(p=>p.id!==id);if(purls[id]){URL.revokeObjectURL(purls[id]);delete purls[id]}renderPhotos();renderJar();renderCal();renderMemo()};
const lb=$('#lb');
document.addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(!v)return;const p=photos.find(x=>x.id===v.dataset.view);if(!p)return;
  $('#lbImg').src=pURL(p);$('#lbCap').textContent=`${fmt(p.date)}${st.days[p.date]?' · '+st.days[p.date].slice(0,3).join(' · '):''}`;lb.showModal()});
$('#lbClose').onclick=()=>lb.close();lb.onclick=e=>{if(e.target===lb)lb.close()};

/* memory egg: a free capsule with one past good thing or photo. Photos come up more often, anniversaries first */
const memo=$('#memo'),memoOut=$('#memoOut');let drawn=0,lastMem=null;
const memPool=()=>{const t=today(),pool=[];for(const d in st.days)if(d<t)for(const x of st.days[d])pool.push({d,text:x,w:1});for(const p of photos)if(p.date<t)pool.push({d:p.date,photo:p,w:3});return pool};
const ago=d=>{const g=gap(d,today());return g===1?'Yesterday':g<14?`${g} days ago`:g<60?`${Math.round(g/7)} weeks ago`:g<730?`${Math.round(g/30)} months ago`:`${Math.round(g/365)} years ago`};
const renderMemo=()=>{const pool=memPool();memo.hidden=!pool.length;const np=pool.filter(x=>x.photo).length,nt=pool.length-np;
  $('#memoCount').textContent=`${nt} memor${nt===1?'y':'ies'}${np?` · ${np} photo${np===1?'':'s'}`:''}`};
const drawMemo=()=>{const pool=memPool();if(!pool.length)return;const t=today();let label=null,cand=pool;
  if(!drawn){const ann=[[365,'One year ago today'],[30,'One month ago today'],[7,'One week ago today']].map(([n,l])=>[addDays(t,-n),l]).find(([d])=>pool.some(x=>x.d===d));if(ann){label=ann[1];cand=pool.filter(x=>x.d===ann[0])}}
  if(cand.length>1)cand=cand.filter(x=>x!==lastMem&&!(lastMem&&x.photo&&x.photo===lastMem.photo)&&!(lastMem&&x.text&&x.text===lastMem.text&&x.d===lastMem.d));
  let r=Math.random()*cand.reduce((a,x)=>a+x.w,0),m=cand[0];for(const x of cand)if((r-=x.w)<0){m=x;break}
  drawn++;lastMem=m;label=label||ago(m.d);$('#memoDraw').disabled=true;snd.crank();
  memoOut.innerHTML='<svg class="mcap" aria-hidden="true"><use href="#capsule"/></svg>';
  setTimeout(()=>{snd.pop(m.photo?3:2);const list=st.days[m.d]||[],main=m.text||list[0]||'A happy moment',rest=list.filter(x=>x!==main).slice(0,3);
    memoOut.innerHTML=`<div class="mcard">${m.photo?`<img src="${pURL(m.photo)}" alt="Photo from ${esc(fmt(m.d))}" data-view="${m.photo.id}">`:''}<span class="mwhen">${esc(label)} · ${esc(fmt(m.d))}</span><p class="mtext">${esc(main)}</p>${rest.length?`<p class="mmore">Also that day: ${rest.map(esc).join(' · ')}</p>`:''}</div>`;
    const b=$('#memoDraw');b.disabled=false;b.textContent='✿ Draw another'},RM?0:700)};
$('#memoDraw').onclick=drawMemo;

/* backup & restore: everything lives in this browser, so let people keep a copy (photos included) */
const bkStatus=$('#bkStatus');
const renderBackup=()=>{const total=Object.values(st.days).reduce((a,d)=>a+d.length,0),g=st.backup?gap(st.backup,today()):null;
  bkStatus.textContent=st.backup?`Last backup: ${g===0?'today':g===1?'yesterday':g+' days ago'}.`:'No backup yet.';
  bkStatus.classList.toggle('warn',(total>=15||photos.length>0)&&(g===null||g>=14));if(bkStatus.classList.contains('warn'))bkStatus.textContent+=' Time to save one ☀'};
const toData=b=>new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(f.result);f.onerror=rej;f.readAsDataURL(b)});
const fromData=u=>{const i=u.indexOf(','),bin=atob(u.slice(i+1)),a=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)a[k]=bin.charCodeAt(k);return new Blob([a],{type:u.slice(5,u.indexOf(';'))})};
$('#bkSave').onclick=async()=>{const btn=$('#bkSave');btn.disabled=true;
  try{st.backup=today();save();const ph=await Promise.all(photos.map(async p=>({id:p.id,date:p.date,t:p.t,data:await toData(p.blob)})));
    const data={app:'happy-egg',v:2,saved:new Date().toISOString(),state:st,shelf,photos:ph};
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download=`happy-egg-backup-${today()}.json`;
    document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}finally{btn.disabled=false}renderBackup()};
const bkFile=$('#bkFile'),bkAsk=$('#bkAsk');let restoreData=null;
$('#bkLoad').onclick=()=>bkFile.click();
bkFile.onchange=async()=>{const f=bkFile.files[0];bkFile.value='';if(!f)return;restoreData=null;
  try{if(f.size>300e6)throw 0;const j=JSON.parse(await f.text());if(!j||!['happy-gacha','happy-egg'].includes(j.app)||!j.state)throw 0;
    const s=cleanState(j.state),sh=cleanShelf(j.shelf),days=Object.keys(s.days),total=days.reduce((a,d)=>a+s.days[d].length,0);
    const ph=(Array.isArray(j.photos)?j.photos:[]).filter(p=>p&&PID.test(p.id)&&DATE.test(p.date)&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.data)).map(p=>({id:p.id,date:p.date,t:+p.t||0,data:p.data}));
    restoreData={s,sh,ph};
    bkAsk.innerHTML=`<p>This backup from <b>${esc(String(j.saved||'').slice(0,10)||'an unknown date')}</b> has <b>${total}</b> good things over ${days.length} day${days.length===1?'':'s'}, <b>${ph.length}</b> photo${ph.length===1?'':'s'}, <b>${Object.keys(sh).length}</b> toys and ${s.coins} coin${s.coins===1?'':'s'}. Replace what's in this browser with it?</p><div class="acts"><button class="btn sm" id="bkYes">Replace</button><button class="ghost" id="bkNo">Cancel</button></div>`}
  catch(e){bkAsk.innerHTML='<p>That file isn\'t a Happy Egg backup.</p>'}
  bkAsk.hidden=false};
bkAsk.onclick=async e=>{if(e.target.id==='bkNo'){bkAsk.hidden=true;restoreData=null}
  if(e.target.id==='bkYes'&&restoreData){e.target.disabled=true;e.target.textContent='Restoring…';
    try{await PDB.clear();for(const p of restoreData.ph)await PDB.put({id:p.id,date:p.date,t:p.t,blob:fromData(p.data)});
      localStorage.setItem('happyGacha.v1',JSON.stringify(restoreData.s));localStorage.setItem('happyGacha.shelf',JSON.stringify(restoreData.sh))}catch(_){}
    location.reload()}};

/* install as an app + offline */
let installEvt=null;const instB=$('#install');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;instB.hidden=false});
instB.onclick=async()=>{if(!installEvt)return;installEvt.prompt();await installEvt.userChoice;installEvt=null;instB.hidden=true};
addEventListener('appinstalled',()=>{instB.hidden=true});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});

let photos=[];
syncJ();renderShelf();renderStats();renderMoods();renderJar();renderCal();renderMemo();renderPhotos();renderBackup();
PDB.all().then(all=>{photos=(all||[]).filter(p=>p&&PID.test(p.id)&&DATE.test(p.date)&&p.blob instanceof Blob);renderJar();renderCal();renderMemo();renderPhotos();renderBackup()}).catch(()=>{$('#pAdd').hidden=true;pNote.textContent='Photos aren\'t available in this browser (private mode?).'});
// a new day unlocks the journal again, even if the tab stayed open overnight
addEventListener('visibilitychange',()=>{if(document.hidden)return;syncJ();renderJar();renderMoods();renderCal();renderMemo();renderPhotos();renderBackup();renderStats();if(mode==='idle'||mode==='open')setMode(mode)});
const cur=MSGS.find(m=>m.id===st.cur);
if(cur){card(cur,false);setMode('open')}else{setMode('idle');empty()}
}

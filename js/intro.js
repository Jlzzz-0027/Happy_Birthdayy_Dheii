/* Optional: transparent PNGs in an "images" folder replace my drawings:
   images/lily.png (intro) , images/cheesecake.png , images/music.png (round player picture) */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
Garden.init($('garden'));

/* ---- lily types: [centre, mid, edge, stripe, spots, anthers, outline, spotStyle] ---- */
const TYPES={
  star:['#D9367A','#EE74A5','#FDE3EC','#C72A6C','#A81B58','#E8741E','#E783AA',1],
  white:['#E6F0B8','#FFFFFF','#FFFFFF','#D4E3A0','#000','#E9A33B','#E7D9E2',0],
  tiger:['#E55A12','#F58A2A','#FFC27A','#C94A0C','#4A2214','#6B2A18','#F08F3D',2],
  yellow:['#F0B000','#FFD84D','#FFF1B0','#E09A00','#000','#B5651D','#F2C94C',0],
  peach:['#F26B50','#FFA58A','#FFE2D5','#E24E38','#B8402B','#D9534A','#F59A85',1],
  magenta:['#9E1458','#D44A94','#F7C3DE','#8E0E4C','#6E0A3A','#E8741E','#D86BA6',1],
  blush:['#F4A6C0','#FAD0DE','#FFF1F5','#E88DAA','#C95C80','#E8A33B','#F2B5C9',1]
};
const SP=[[-5,-14],[5,-17],[-8,-24],[2,-27],[8,-32],[-4,-36],[-9,-33],[0,-20],[6,-24]];
function lilyDef(k,[c0,c1,c2,st,sp,an,ol,s]){
  const spots=s?SP.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${s>1?1.9:1.3}" fill="${sp}" opacity=".8"/>`).join(''):'';
  const use=(a,sc)=>`<use href="#p-${k}" transform="rotate(${a})${sc?' scale(.92)':''}"/>`;
  return `<radialGradient id="g-${k}" cx="0" cy="0" r="62" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${c0}"/><stop offset=".45" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
  <g id="p-${k}"><path d="M0 0C-20 -10 -25 -34 -12 -48Q-8 -55 0 -62Q8 -55 12 -48C25 -34 20 -10 0 0Z" fill="url(#g-${k})" stroke="${ol}" stroke-width=".8" stroke-linejoin="round"/><path d="M0 -4V-52" stroke="${st}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>${spots}</g>
  <g id="l-${k}">${[60,180,300].map(a=>use(a,1)).join('')}${[0,120,240].map(a=>use(a)).join('')}<circle r="5" fill="#C8D86A"/>
  <g stroke="#EEF2B8" stroke-width="1.4" stroke-linecap="round" fill="none"><path d="M0 0Q-8 -10 -14 -20"/><path d="M0 0Q8 -12 10 -24"/><path d="M0 0Q-12 6 -22 8"/><path d="M0 0Q12 8 20 6"/><path d="M0 0Q-4 12 -6 22"/></g>
  <g fill="${an}"><ellipse cx="-14" cy="-21" rx="2" ry="4.6" transform="rotate(-30 -14 -21)"/><ellipse cx="10" cy="-25" rx="2" ry="4.6" transform="rotate(10 10 -25)"/><ellipse cx="-23" cy="8" rx="4.6" ry="2" transform="rotate(10 -23 8)"/><ellipse cx="21" cy="6" rx="4.6" ry="2" transform="rotate(-10 21 6)"/><ellipse cx="-6" cy="23" rx="2" ry="4.6" transform="rotate(10 -6 23)"/></g></g>`;
}
$('defs').insertAdjacentHTML('beforeend',Object.entries(TYPES).map(([k,v])=>lilyDef(k,v)).join(''));
$('gl').innerHTML='<use href="#l-star"/>';
const lilySvg=k=>`<svg viewBox="-64 -64 128 128"><use href="#l-${k}"/></svg>`;
const KEYS=Object.keys(TYPES);

/* ---- intro lilies (pink stargazer, or your own images/lily.png) ---- */
const load=(src,ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src};
load('images/cheesecake.png',()=>{$('cake').innerHTML='<img class="cut" src="images/cheesecake.png" alt="">'},()=>{});

/* ---- falling lilies, all kinds ---- */
function spawnFalls(){
  if(reduce)return;
  for(let i=0;i<20;i++){
    const d=document.createElement('div');d.className='fall';d.innerHTML=lilySvg(KEYS[i%KEYS.length]);
    d.style.cssText=`--x:${Math.random()*96}%;--s:${22+Math.random()*38}px;--t:${9+Math.random()*8}s;--d:${-Math.random()*14}s;--dx:${Math.random()*120-60}px;--rot:${Math.random()*540-270}deg`;
    document.body.appendChild(d);
  }
}

/* ---- waveform: tall near the donut, fading outward ---- */
function wave(id,rev){
  const n=11,el=$(id);
  el.innerHTML=Array.from({length:n},(_,i)=>{
    const h=Math.max(3,Math.round(22*Math.exp(-i/6)*(.5+.5*Math.abs(Math.sin(i*2.3+(rev?1.7:0))))));
    return `<s style="--h:${h}px;--i:${i};opacity:${Math.max(.25,1-i/15).toFixed(2)}"></s>`;
  }).reverse().join('');
  if(rev)el.innerHTML=Array.from(el.children).reverse().map(e=>e.outerHTML).join('');
}
wave('wl',0);wave('wr',1);

/* ---- music: put your file at audio/happy-birthday.mp3 (music-box placeholder plays until then) ---- */
const audio=$('audio'),player=$('player'),ico=$('ico'),tapbar=$('tapbar');
let playing=false,useSynth=false,synth=null;
const B=.42,GAP=1.2;
const MEL=[[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],
           [392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]];
function ctx(){
  if(!synth){const C=new (window.AudioContext||window.webkitAudioContext)(),m=C.createGain();m.gain.value=.2;m.connect(C.destination);synth={C,master:m,next:0,timer:null}}
  return synth;
}
function note(f,t,d){
  const C=synth.C,g=C.createGain();
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d+.5);
  g.connect(synth.master);
  [[f,'sine',1],[f*2,'triangle',.25]].forEach(([fr,ty,v])=>{
    const o=C.createOscillator(),h=C.createGain();o.type=ty;o.frequency.value=fr;h.gain.value=v;
    o.connect(h);h.connect(g);o.start(t);o.stop(t+d+.6);
  });
}
function tick(){
  const C=synth.C;
  if(C.currentTime+1>synth.next){
    let t=Math.max(synth.next,C.currentTime+.05);
    MEL.forEach(([f,b])=>{note(f,t,b*B);t+=b*B});
    synth.next=t+GAP;
  }
}
async function playSynth(){
  ctx();
  if(!synth.timer)synth.timer=setInterval(()=>synth.C.state==='running'&&tick(),300);
  await synth.C.resume();tick();ui(true);
}
function ui(on){
  playing=on;player.classList.toggle('on',on);
  player.setAttribute('aria-label',on?'Pause music':'Play music');
  ico.innerHTML=on?'<path d="M3 1.5h3.5v13H3zM9.5 1.5H13v13H9.5z"/>':'<path d="M3 1.5v13l11-6.5z"/>';
  if(on)tapbar.classList.remove('show');
}
async function start(){
  ctx();synth.C.resume();                 // unlock audio inside the tap
  if(useSynth)return playSynth();
  try{await audio.play();ui(true)}
  catch(e){if(e.name==='NotAllowedError')ui(false);else{useSynth=true;await playSynth()}}
}
function stop(){audio.pause();if(synth)synth.C.suspend();ui(false)}
audio.addEventListener('error',()=>{useSynth=true});
player.onclick=()=>playing?stop():start();
tapbar.onclick=()=>start();

/* ---- intro: a pencil-sketch lily grows (stem, leaves), then blooms ---- */
const NS='http://www.w3.org/2000/svg',INK='#4F3B38';
const mk=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const cl=t=>Math.min(1,Math.max(0,t)),ez=t=>1-Math.pow(1-cl(t),3),bk=t=>{t=cl(t);return 1+2.5*Math.pow(t-1,3)+1.5*Math.pow(t-1,2)};
const sk=$('sk');
function pen(par,d,w,col,twin){ // a pencil line that draws on, p = 0..1
  const at=(ww,tr)=>mk('path',Object.assign({d,fill:'none',stroke:col||INK,'stroke-width':ww,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':'1 1',opacity:0},tr?{transform:'translate(.9 .8)'}:{}),par);
  const L=[at(w||1.5,0)];if(twin!==0)L.push(at((w||1.5)*.5,1));
  return p=>L.forEach((e,i)=>{e.setAttribute('stroke-dashoffset',1-p);e.setAttribute('opacity',p>0?(i?.4:.95):0)});
}
const wash=(par,d,fill)=>{const e=mk('path',{d,fill,opacity:0},par);return p=>e.setAttribute('opacity',p)};
// stem: centre line, two pencil edges that taper toward the flower
const STEM='M150 412C146 372 158 336 152 300C146 262 156 224 150 186C146 160 150 140 150 122';
const probe=mk('path',{d:STEM,fill:'none',stroke:'none'},sk),SL=probe.getTotalLength(),E=[[],[]];
for(let i=0;i<=40;i++){const t=i/40,p=probe.getPointAtLength(t*SL),q=probe.getPointAtLength(Math.min(SL,t*SL+1)),r=probe.getPointAtLength(Math.max(0,t*SL-1)),dx=q.x-r.x,dy=q.y-r.y,m=Math.hypot(dx,dy)||1,w=4.4-1.6*t;E[0].push([p.x-dy/m*w,p.y+dx/m*w]);E[1].push([p.x+dy/m*w,p.y-dx/m*w])}
const poly=P=>'M'+P.map(a=>a[0].toFixed(1)+' '+a[1].toFixed(1)).join('L');
const stemBody=pen(sk,STEM,8,'#D4E8C2',0),stemL=pen(sk,poly(E[0])),stemR=pen(sk,poly(E[1]));
// two leaves low on the stem
const LF={o:'M0 0C16 -24 54 -30 92 -10C99 -5 100 3 95 8C60 24 22 20 0 0Z',m:'M3 1C32 -8 62 -9 94 -2',v:['M30 -5C34 -14 40 -19 46 -22','M30 -4C34 6 40 12 46 15','M56 -8C60 -16 66 -20 72 -21','M56 -7C60 2 66 8 72 10']};
const leaves=[[149,338,-1,14,1],[153,372,1,-10,1.05]].map(([x,y,sg,rot,sc])=>{
  const g=mk('g',{},sk),w=wash(g,LF.o,'#E6F2D8'),o=pen(g,LF.o,1.5),m=pen(g,LF.m,1),v=LF.v.map(d=>pen(g,d,.9,'#6F8F5E',0));
  return(p)=>{const s=Math.max(.02,bk(p))*sc;g.setAttribute('transform',`translate(${x} ${y}) scale(${sg*s} ${s}) rotate(${rot})`);w(ez(p)*.9);o(cl(p*1.5));m(cl(p*1.5-.3));v.forEach(f=>f(cl(p*1.6-.5)))};
});
// six petals that open from a bud
const PET='M0 0C-14 -10 -24 -26 -20 -42C-18 -50 -12 -54 -8 -58C-4 -64 0 -70 4 -74C8 -68 14 -62 18 -54C24 -44 22 -26 12 -12C8 -6 4 -2 0 0Z',RIB='M0 -4C-1 -24 1 -46 3 -68',HA=['M-6 -14C-8 -28 -9 -38 -9 -46','M7 -14C10 -28 12 -38 11 -46'];
const petals=[[-150,1],[128,1.05],[-95,.95],[70,1.08],[-40,.92],[12,1]].map(([a,sc],j)=>{
  const g=mk('g',{},sk),w=mk('path',{d:PET,fill:'url(#pf)',opacity:0},g),o=pen(g,PET,1.5),r=pen(g,RIB,1,'#C26A8C',0),h=HA.map(d=>pen(g,d,.8,'#E58BAA',0));
  return t=>{const p=cl((t-2.5-j*.12)/1.3),b=bk(p);g.setAttribute('transform',`translate(150 118) rotate(${a*(.25+.75*Math.min(1.08,b))}) scale(${(.15+.85*b)*sc})`);w.setAttribute('opacity',cl(p*3)*.95);o(cl(p*1.8));r(cl(p*1.8-.6));h.forEach(f=>f(cl(p*1.8-.8)))};
});
// stamens, pistil and anthers
const fil=['M150 118C148 100 146 88 143 74','M150 118C152 98 154 86 158 72','M150 118C158 104 166 96 174 90','M150 118C142 106 134 98 126 94'].map(d=>pen(sk,d,1.1,INK,0)),pist=pen(sk,'M150 118C150 96 148 80 150 60',1.3);
const ant=[[142,69,-8],[159,67,6],[177,86,50],[123,91,-52]].map(([x,y,r])=>{const e=mk('ellipse',{cx:0,cy:0,rx:3,ry:7.5,fill:'#C98A3C',stroke:INK,'stroke-width':1,opacity:0},sk);return p=>{e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${.4+.6*ez(p)})`);e.setAttribute('opacity',p>0?1:0)}});
const stig=mk('circle',{cx:150,cy:58,r:3.2,fill:'#E9C46A',stroke:INK,'stroke-width':1,opacity:0},sk);
function frameSketch(t){
  const c=(a,d)=>cl((t-a)/d),s=ez(c(.1,1.5));
  stemBody(s);stemL(s);stemR(s);
  leaves.forEach((f,i)=>f(c(1+i*.5,1.2)));
  petals.forEach(f=>f(t));
  fil.forEach((f,i)=>f(ez(c(3.3+i*.1,.9))));pist(ez(c(3.3,1)));ant.forEach((f,i)=>f(c(3.9+i*.08,.5)));stig.setAttribute('opacity',c(4.2,.3));
}
frameSketch(0);
function runIntro(){
  const text='Happy Birthday Dheii ';
  if(reduce){$('sketch').classList.add('gone');Garden.type(text,true);return}
  const t0=performance.now();
  (function loop(){
    const t=(performance.now()-t0)/1000;frameSketch(t);
    if(t<4.6)requestAnimationFrame(loop);
    else{$('sketch').classList.add('gone');setTimeout(()=>Garden.type(text),300)}
  })();
}

/* ---- permission screen ---- */
function enter(music){
  document.body.classList.add('go');
  $('gate').classList.add('out');setTimeout(()=>$('gate').hidden=true,800);
  spawnFalls();
  runIntro();
  if(music)start().then(()=>{if(!playing)tapbar.classList.add('show')});
  else tapbar.classList.add('show');
}
$('allow').onclick=()=>enter(true);
$('deny').onclick=()=>enter(false);

/* ---- cake tap: squish, burst of lilies + confetti, "Surprise!", then page 2 ---- */
let busy=false;
$('cake').addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();$('cake').click()}});
$('cake').addEventListener('click',e=>{
  e.preventDefault();if(busy)return;busy=true;preMusic();
  
  if(reduce){showP2();return}
  $('cake').classList.add('press');document.body.classList.add('boom');
  const r=$('cake').getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const cols=['#F6BFD0','#C9456E','#FFF6EA','#B79AE0','#FFD36E','#8A2F8C'];
  for(let i=0;i<34;i++){
    const p=document.createElement('div');p.className='pt';
    const lily=i<12,s=lily?24+Math.random()*26:6+Math.random()*7;
    p.style.cssText=`left:${cx}px;top:${cy}px;width:${s}px;height:${lily?s:s*1.6}px;${lily?'':`background:${cols[i%cols.length]};border-radius:2px`}`;
    if(lily)p.innerHTML=lilySvg(KEYS[i%KEYS.length]);
    document.body.appendChild(p);
    const a=Math.random()*Math.PI*2,dist=90+Math.random()*Math.min(innerWidth*.45,240);
    const dx=Math.cos(a)*dist,dy=Math.sin(a)*dist-80;
    p.animate([{transform:'translate(-50%,-50%) scale(.3) rotate(0)',opacity:1},
               {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1) rotate(${Math.random()*540-270}deg)`,opacity:1,offset:.7},
               {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+90}px)) scale(1) rotate(${Math.random()*540-270}deg)`,opacity:0}],
              {duration:1500+Math.random()*500,easing:'cubic-bezier(.15,.8,.3,1)',fill:'forwards'}).onfinish=()=>p.remove();
  }
  setTimeout(()=>document.body.classList.add('leave'),1700);
  setTimeout(()=>showP2(),2300);
});

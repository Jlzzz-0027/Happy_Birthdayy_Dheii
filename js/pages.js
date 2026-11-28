(()=>{


const g=document.getElementById('grid');
const tp=['#F9C6D6','#BFE3F5','#FFF3A8','#D7C4F0','#C5EBD3'],asp=['3/4','1/1','4/5','3/4','4/3','4/5'];
const cap=['cute outfit mo','1st drink','cute na rockstar','dubai chewy cookie','muntik madiscover','cutie','1st selfie sa classroom','cute','so cutee','kuya davee','peacee ✌️','🤡','zues timee','yum yum 😋','role play yarn?','goddess 👼','fav pic of u','pogii','paprint formula card 2x','brooooo'];
const extra={2:['n','best of uuu, compiled in this 20 picss'],5:['s','🌷'],8:['n','you make everydheii brighter ✨'],10:['s','🎀'],13:['n','Happy Birthdayyy'],16:['s','🧸'],18:['n','almost there… 🌸']};
const PH=[[900,675,"photos/photo-01.jpg"],[720,720,"photos/photo-02.jpg"],[675,900,"photos/photo-03.jpg"],[506,900,"photos/photo-04.jpg"],[506,900,"photos/photo-05.jpg"],[900,676,"photos/photo-06.jpg"],[900,675,"photos/photo-07.jpg"],[506,900,"photos/photo-08.jpg"],[675,900,"photos/photo-09.jpg"],[675,900,"photos/photo-10.jpg"],[900,676,"photos/photo-11.jpg"],[506,900,"photos/photo-12.jpg"],[752,565,"photos/photo-13.jpg"],[900,675,"photos/photo-14.jpg"],[676,900,"photos/photo-15.jpg"],[675,900,"photos/photo-16.jpg"],[720,720,"photos/photo-17.jpg"],[720,540,"photos/photo-18.jpg"],[506,900,"photos/photo-19.jpg"],[752,565,"photos/photo-20.jpg"]];
for(let i=1;i<=PH.length;i++){const[pw,ph_,ps]=PH[i-1];if(extra[i-1]){const[t,v]=extra[i-1],e=document.createElement('div');e.className=t=='n'?'note rv':'stk rv';e.style.setProperty('--r',((i%3)-1)*5+'deg');e.textContent=v;g.append(e)}
const f=document.createElement('figure');f.className='pic rv';f.style.cssText=`--r:${((i*37)%9-4)}deg;--tr:${(i%2?-1:1)*(6+i%5)}deg;--tp:${tp[i%5]};--a:${pw}/${ph_}`;
f.innerHTML=`<div class="ph"><img src="${ps}" alt="" width="${pw}" height="${ph_}"></div><figcaption>${cap[i-1]}</figcaption>`;g.append(f)}

const W=[["Genuine peace of mind","sana mas marami kang araw na kalmado ang isip mo at magaan ang dibdib mo."],["Healing from silent battles","na unti-unting gumaan lahat ng pagod at bigat na matagal mo nang kinikimkim nang mag-isa."],["Unapologetic self-love","na palagi mong unahin ang sarili mo at ang self-respect mo nang walang halong guilt."],["Rest without worrying","na makapagpahinga ka nang totoo at mahimbing nang hindi iniisip ang bukas."],["Emotional clarity","na maging malinaw sa'yo palagi kung ano ang makakabuti at magpapasaya sa'yo."],["Smooth academics","na maipasa mo lahat ng exams and requirements ng maayos at hindi ka ma-burnout nang sobra."],["Confidence in everything you do","na mas makita mo kung gaano ka kagaling at ka-capable sa lahat ng ginagawa mo."],["Dreams come true","sana matupad mga pangarap mo."],["Courage to step out of your comfort zone","na hindi ka matakot sumubok ng mga bagong bagay na magpapa-grow sa'yo dheii."],["Wins you don't even have to announce","na sunod-sunod ang mga tagumpay mo, malaki man o maliit."],["Good health and energy","na hindi ka magkasakit."],["More reasons to genuinely smile","na mas marami kang araw na totoong masaya ka, hindi lang pilit."],["Good food and good drinks","na palagi kang may comfort food kapag nakaka-stress ang araw mo."],["Safe travels everywhere you go","na palagi kang ligtas sa bawat biyahe at lakad mo, ingat ikaww palagi."],["Time for the things you love","na kahit busy sa acads, may oras ka pa rin para sa hobbies at pahinga mo."],["People who truly value you","na palagi kang mapalibutan ng mga taong nakakaintindi at nagpapahalaga sa'yo nang tama."],["Stronger bond with your family","na mas maging maayos at masaya ang bond and pagsasama."],["Protection from anything that drains you","na malayo ka sa mga bagay o sitwasyong umuubos ng energy mo."],["Grace when things get heavy","na kapag may pagsubok, mabilis kang makabangon at hindi mo mawala ang sarili mo."],["A peaceful chapter","as you enter this new chapter, sana maayos and maging mabuti sa'yo ang mundo."]];
const T=[['Pink Bow','#FFC2D9','#B02A5C','🎀'],['Moody Blue','#9FC3E8','#1D3E6B','🫧'],['Sky Pup','#CDEBFF','#3A7BB5','☁️'],['Purple Mischief','#C9A7E8','#3B1D5E','🖤'],['Mint Monster','#B9EBD2','#1E6B4A','🍃'],['Sunny Pup','#FFE9A8','#7A5A00','🌼'],['Little Bunny','#FFD9C2','#8A3B1D','🐰'],['Y2K Chrome','#E2E6F0','#3B4260','✨'],['Cherry Pop','#FFB3B3','#8C1D1D','🍒'],['Lavender','#E3D4FA','#4B2E7A','💜']];
function burst(b,em){for(let n=0;n<12;n++){const p=document.createElement('span');p.textContent=n%3?em:'✨';p.style.cssText='position:absolute;left:50%;top:50%;font-size:'+(14+Math.random()*12)+'px;pointer-events:none;z-index:5';b.append(p);const a=Math.random()*6.28,d=60+Math.random()*90;p.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d-40}px)) scale(1.1) rotate(${Math.random()*80-40}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:'ease-out'}).onfinish=()=>p.remove()}}
const L=document.getElementById('lt');
W.forEach((w,i)=>{const t=T[i%T.length],r=document.createElement('article');r.className='wi';r.style.cssText=`--c:${t[1]};--k:${t[2]};--i:${i}`;
const ti=w[0].split(' · ').slice(1).join(' · ')||w[0];
r.innerHTML=`<div class="wn"><span>${i+1}</span></div><div class="wt"><h3 class="disp">${ti} ${t[3]}</h3><p>${w[1]}</p></div>`;L.append(r)});
{const SW=document.getElementById('scrw'),PP=document.getElementById('paper'),PN=document.getElementById('pin'),SB=document.getElementById('scrbtn');
SB.onclick=()=>{if(SW.classList.contains('open'))return;SW.classList.add('open');burst(SW,'🎀');PP.style.height=PN.offsetHeight+'px';
PP.addEventListener('transitionend',e=>{if(e.propertyName=='height')PP.style.height='auto'},{once:true});
setTimeout(()=>SW.scrollIntoView({behavior:'smooth',block:'start'}),50)}}
const mb=document.getElementById('mus');
const BGM2='audio/bgm.mp3',BGM3=BGM2;
let tm=null,AC=null;
const ctx=()=>{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!='running')AC.resume().catch(()=>{});return AC};
const U=id=>{const e=document.getElementById(id),s=e.getAttribute('src');e.removeAttribute('src');return s};
function mk(uri,loop){
 const t={paused:true,loop:!!loop,duration:NaN,off:0,t0:0,buf:null,node:null,tmr:null,L:{}};
 const emit=e=>{(t.L[e]||[]).forEach(f=>f());if(typeof t['on'+e]=='function')t['on'+e]()};
 t.addEventListener=(e,f)=>{(t.L[e]=t.L[e]||[]).push(f)};
 const cur=()=>{if(t.paused)return t.off;const x=AC.currentTime-t.t0;return t.loop&&t.duration?x%t.duration:Math.min(x,t.duration||x)};
 const stop=()=>{if(t.node){t.node.onended=null;try{t.node.stop()}catch{}t.node.disconnect();t.node=null}clearInterval(t.tmr)};
 const go=()=>{const c=ctx(),n=c.createBufferSource();n.buffer=t.buf;n.loop=t.loop;n.connect(c.destination);const o=t.off%t.buf.duration;n.start(0,o);t.t0=c.currentTime-o;t.node=n;
  n.onended=()=>{if(t.node!==n)return;stop();t.paused=true;t.off=0;emit('pause');emit('ended')};
  clearInterval(t.tmr);t.tmr=setInterval(()=>emit('timeupdate'),250)};
 Object.defineProperty(t,'currentTime',{get:cur,set(v){const was=!t.paused;t.off=v;if(was){stop();go()}emit('timeupdate')}});
 t.load=()=>t.buf?Promise.resolve(t.buf):(t.lp=t.lp||(async()=>{const c=ctx();const ab=await fetch(uri).then(r=>{if(!r.ok)throw new Error('audio '+r.status);return r.arrayBuffer()});const b=await new Promise((ok,no)=>{const p=c.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no)});t.buf=b;t.duration=b.duration;emit('loadedmetadata');return b})().catch(e=>{t.lp=null;throw e}));
 t.play=async()=>{if(!t.paused)return;await t.load();if(!t.paused)return;t.paused=false;go();emit('play')};
 t.pause=()=>{if(t.paused)return;t.off=cur();stop();t.paused=true;emit('pause')};
 return t}
const bg=mk(BGM2,true);
const ui=p=>mb.classList.toggle('mute',!p);
async function bgPlay(){bg.userOff=0;try{await bg.play();ui(true)}catch(e){ui(false)}}
function bgStop(){bg.userOff=1;bg.pause();ui(false)}
mb.onclick=()=>{bg.paused?bgPlay():bgStop()};
function setBgm(u){if(!u){mb.style.display='none';return}mb.style.display='block';bgPlay()}
window.preMusic=()=>{ctx();bg.load().catch(()=>{})};
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('on')),{threshold:.1});
document.querySelectorAll('#p2 .rv,#p3 .rv').forEach(n=>io.observe(n));
const P2=document.getElementById('p2'),P3=document.getElementById('p3');
addEventListener('click',e=>{if(AC)ctx();if(e.target.closest&&e.target.closest('#mus'))return;if(bg.paused&&!bg.userOff&&(P2.classList.contains('show')||P3.classList.contains('show')))bgPlay()});
addEventListener('touchend',()=>{if(AC)ctx()});
window.showP2=()=>{stop();P2.classList.add('show');setBgm(BGM2)};
const LS='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="27" rx="10" ry="24" fill="#FFE1EA" stroke="#F29BB8" stroke-width="1.5" transform="rotate(${a} 50 50)"/>`).join('')+'<circle cx="50" cy="50" r="6" fill="#FFC857"/></svg>';
[P2,P3].forEach(P=>{const L=document.createElement('div');L.className='lil';L.style.setProperty('--lily','url("data:image/svg+xml,'+encodeURIComponent(LS)+'")');
for(let n=0;n<16;n++){const i=document.createElement('i'),s=18+Math.random()*22;i.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;--d:${9+Math.random()*9}s;--dl:-${Math.random()*14}s;--dx:${Math.random()*120-60}px;--rt:${(Math.random()<.5?-1:1)*(180+Math.random()*360)}deg`;L.append(i)}
P.prepend(L)});
const EN=document.getElementById('env'),EW=document.getElementById('envwrap');
EN.onclick=()=>{EW.classList.add('open');setTimeout(()=>{EW.style.display='none';const l=document.getElementById('ltr');l.hidden=false;l.classList.add('pop');P2.classList.remove('lock');P2.scrollTop=0},900)};
document.getElementById('nx').onclick=()=>{P2.classList.remove('show');P3.classList.add('show');P3.scrollTop=0;setBgm(BGM3)};
const so=mk(U('song'),false),vo={paused:true,pause(){},play(){return Promise.reject()}},ps=document.getElementById('ps'),dc=document.getElementById('vinyl');
const LB=['▶','⏸'];
const rs=()=>{dc.classList.remove('spin');ps.textContent=LB[0]};
function tog(a,btn,o){sbs.pause();hs();if(!a.paused){a.pause();rs();return}o.pause();rs();bgStop();a.play().then(()=>{btn.textContent='⏸';dc.classList.add('spin')}).catch(()=>{btn.textContent='(wala pang audio file 🎵)';setTimeout(()=>{rs();bgPlay()},2200)})}
ps.onclick=()=>tog(so,ps,vo);
[so,vo].forEach(a=>a.onended=rs);

const sbs=mk(U('sbs'),false),hp=document.getElementById('hp'),hr=document.getElementById('hrange'),ht=document.getElementById('htime'),rec=document.getElementById('rec');
const fmt=t=>isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
function hs(){rec.classList.remove('spin');hp.textContent='▶'}
hp.onclick=()=>{if(!sbs.paused){sbs.pause();return}so.pause();vo.pause();rs();bgStop();sbs.play().catch(()=>{ht.textContent='(wala pang audio file 🎵)';setTimeout(()=>{ht.textContent='0:00 / 0:00'},2200)})};sbs.addEventListener('play',()=>{hp.textContent='⏸';rec.classList.add('spin')});sbs.addEventListener('pause',hs);
sbs.ontimeupdate=()=>{hr.value=sbs.duration?sbs.currentTime/sbs.duration*100:0;ht.textContent=fmt(sbs.currentTime)+' / '+fmt(sbs.duration)};
hr.oninput=()=>{if(sbs.duration)sbs.currentTime=hr.value/100*sbs.duration};
sbs.onended=hs;

{const H=document.querySelector('#p3 .hero'),F=document.createElement('div');F.className='hfall';
const RL='url("data:image/svg+xml,'+encodeURIComponent(LS.replace(/#FFE1EA/g,'#E0364A').replace(/#F29BB8/g,'#A11628'))+'")';
const IT=[...Array(8).fill('R'),...Array(6).fill('🍫'),...Array(3).fill('🦖'),...Array(3).fill('🦕'),...Array(4).fill('🥤')];
const hh=()=>H.offsetHeight+90+'px';
IT.forEach(v=>{const i=document.createElement('i'),z=22+Math.random()*16;i.style.cssText=`left:${Math.random()*96}%;font-size:${z}px;width:${z}px;height:${z}px;--d:${8+Math.random()*8}s;--dl:-${Math.random()*14}s;--dx:${Math.random()*100-50}px;--rt:${(Math.random()<.5?-1:1)*(90+Math.random()*270)}deg;--hh:${hh()}`;
if(v=='R')i.style.backgroundImage=RL;else i.textContent=v;F.append(i)});H.prepend(F)}


{const sr=document.getElementById('srange'),st=document.getElementById('stime');
so.addEventListener('timeupdate',()=>{sr.value=so.duration?so.currentTime/so.duration*100:0;st.textContent=fmt(so.currentTime)+' / '+fmt(so.duration)});
sr.oninput=()=>{if(so.duration)so.currentTime=sr.value/100*so.duration}}

})();

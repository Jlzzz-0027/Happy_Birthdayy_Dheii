/* Growing-type garden, after "Type Garden" by Akshat Agarwal (type-garden.vercel.app).
   Plain-JS port of its drawing and motion; roses swapped for lilies. Playfair Display Bold for the letters. */
window.Garden=(function(){
const F='"Playfair Display",Georgia,serif';
const C={blue:'#2F8F6B',text:'#4B2A26',vein:'#F9C6D6'};
// lily kinds: [petal, vein/filament, spots]
const LIL=[['#E0457F','#FFD3E3','#8E1050'],['#FFF6F8','#B9CF76',null],['#FF9A5C','#FFE3C8','#9A3A0C'],['#F2C230','#FFF3B8',null],['#B03A8E','#F6C9E8','#5A1049'],['#F58FB5','#FFF0F5','#B02A60']];
const pick=r=>r()<.45?0:Math.floor(r()*LIL.length);
const h=n=>{const x=Math.sin(n)*43758.5453;return x-Math.floor(x)};
const spr=(t,k=7,w=16)=>t<=0?0:1-Math.exp(-t*k)*Math.cos(t*w);
const eo=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3);
const rng=seed=>{let s=seed|0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
const bez=(a,b,c,d,n)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;P.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]])}return P};
const at=(P,u)=>{const n=P.length,i=Math.min(n-2,Math.max(1,Math.round(u*(n-1))));return[P[i],Math.atan2(P[i+1][1]-P[i-1][1],P[i+1][0]-P[i-1][0])]};
const jit=(id,f,amp)=>amp?[(h(id*1.37+f*7.13)*2-1)*amp,(h(id*2.71+f*3.11)*2-1)*amp,(h(id*5.3+f*1.7)*2-1)*.035]:[0,0,0];
function path(c,p,closed){
  const n=p.length;if(n<2)return;const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(closed){const s=m(p[n-1],p[0]);c.moveTo(s[0],s[1]);for(let i=0;i<n;i++){const q=m(p[i],p[(i+1)%n]);c.quadraticCurveTo(p[i][0],p[i][1],q[0],q[1])}c.closePath()}
  else{c.moveTo(p[0][0],p[0][1]);for(let i=1;i<n-1;i++){const q=m(p[i],p[i+1]);c.quadraticCurveTo(p[i][0],p[i][1],q[0],q[1])}c.lineTo(p[n-1][0],p[n-1][1])}
}
function vine(base,dir,len,amp,waves,ph,bend,n){
  n=n||40;const P=[[base[0],base[1]]],step=len/n;let x=base[0],y=base[1];
  for(let i=1;i<=n;i++){const u=i/n,a=dir+bend*u+amp*Math.sin(u*Math.PI*waves+ph)*Math.min(1,u*3);x+=Math.cos(a)*step;y+=Math.sin(a)*step;P.push([x,y])}
  return P;
}
function curl(P,sign,rad){
  const n=P.length,e=P[n-1],a=Math.atan2(e[1]-P[n-2][1],e[0]-P[n-2][0]),c=[e[0]-Math.sin(a)*sign*rad,e[1]+Math.cos(a)*sign*rad],a0=Math.atan2(e[1]-c[1],e[0]-c[0]);
  for(let i=1;i<=14;i++){const u=i/14,t=a0+sign*u*Math.PI*1.6,rr=rad*(1-.5*u);P.push([c[0]+Math.cos(t)*rr,c[1]+Math.sin(t)*rr])}
  return P;
}
function weave(r,startLayer){
  const cuts=[],nc=1+Math.floor(r()*3);for(let i=0;i<nc;i++)cuts.push(.15+r()*.7);cuts.sort((a,b)=>a-b);
  const segs=[];let u0=0,layer=startLayer;
  for(const c of cuts){if(c<=u0)continue;segs.push({u0,u1:c,layer});if(r()<.3){const g=.02+r()*.03;u0=Math.min(.98,c+g)}else u0=c;layer=1-layer}
  segs.push({u0,u1:1,layer});return segs;
}
const layerAt=(segs,u)=>{for(const s of segs)if(u>=s.u0&&u<=s.u1)return s.layer;return segs[segs.length-1].layer};

let cv,g,W,H,dpr=1,cache={},letters=[],uid=1,Sd=0,St=0,wrapped=false,cx=0,cy=0,ctx_=0,cty=0,lastKey=0,typing=false,mx=null,my=0,_now=0,lt=0,rand=Math.random;
const B={
  fill:(p,col)=>{g.beginPath();path(g,p,true);g.fillStyle=col;g.fill()},
  stroke:(p,col,w)=>{g.beginPath();path(g,p,false);g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()},
  rect:(x,y,w,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,w,hh)},
  text:(ch,x,y,S,col)=>{g.font=`700 ${S}px ${F}`;g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=col;g.fillText(ch,x,y)}
};
function mw(ch){
  if(cache[ch]!=null)return cache[ch];
  g.font=`700 100px ${F}`;let w=g.measureText(ch).width/100;if(ch===' ')w*=1.4;return(cache[ch]=w);
}

/* ---------- layout: the type sits in the upper part of the screen, the garden grows around it ---------- */
function layoutCore(A,Wd,Hd,prevWrapped){
  const maxW=Wd*.8,S0=Hd*.28,LH=2.1,ws=A.map(l=>mw(l.ch)),words=[];let cur=null;
  A.forEach((l,i)=>{if(l.ch===' '){if(cur){words.push(cur);cur=null}words.push({sp:true,idx:[i]})}else{if(!cur)cur={idx:[]};cur.idx.push(i)}});
  if(cur)words.push(cur);
  const lineW=(li,S)=>{let e=li.length;while(e>0&&A[li[e-1]].ch===' ')e--;let w=0;for(let k=0;k<e;k++)w+=ws[li[k]];return w*S};
  const wrap=S=>{const lines=[[]];let lw=0;for(const w of words){const ww=w.idx.reduce((s,i)=>s+ws[i],0)*S;if(!w.sp&&lw>0&&lw+ww>maxW){lines.push([]);lw=0}lines[lines.length-1].push(...w.idx);lw+=ww}return lines};
  let lines=[A.map((_,i)=>i)];const unit=lineW(lines[0],1);let S=unit>0?Math.min(S0,maxW/unit):S0;
  const multi=words.filter(w=>!w.sp).length>1;let wr=multi&&(S<Hd*.1||(prevWrapped&&S<Hd*.14));
  if(wr){let lo=Hd*.03,hi=Hd*.15;for(let k=0;k<22;k++){const mid=(lo+hi)/2,ls=wrap(mid),ok=ls.every(li=>lineW(li,mid)<=maxW)&&ls.length*LH*mid<=Hd*.82;if(ok)lo=mid;else hi=mid}S=lo;lines=wrap(S);if(lines.length<2)wr=false}
  const n=lines.length,lh=LH*S;
  lines.forEach((li,k)=>{let x=Wd/2-lineW(li,S)/2;const y=Hd/2+(k-(n-1)/2)*lh+.33*S;li.forEach(i=>{const l=A[i],w=ws[i]*S;l.tx=x+w/2;l.ty=y;l.tw=w;l.line=k;x+=w})});
  return{S,wrapped:wr,n};
}
function layout(snap){
  if(!W)return;
  const A=letters.filter(l=>!l.dead),Hr=H*.6,res=layoutCore(A,W,Hr,wrapped),dy=H*.34-Hr/2;
  wrapped=res.wrapped;A.forEach(l=>{l.ty+=dy;if(l.x==null){l.x=l.tx;l.y=l.ty}});
  const S=res.S,last=A[A.length-1];St=S;
  ctx_=last?last.tx+last.tw/2+.07*S:W/2;cty=last?last.ty-.33*S:H*.34;
  if(snap||!Sd){Sd=S;cx=ctx_;cy=cty;A.forEach(l=>{l.x=l.tx;l.y=l.ty})}
}
function resize(){
  const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;if(!r.width)return;
  W=r.width;H=r.height;dpr=d;cv.width=Math.round(W*d);cv.height=Math.round(H*d);layout(true);
}

/* ---------- growth ---------- */
function wordParams(ws){
  const r=rng(ws*7+13);
  return{flowerP:.3+r()*.3,leafy:.6+r()*.8,dens:1,lean:(r()-.5)*.6,big:.85+r()*.45,curvy:.8+r()*.6,bridgeP:Math.min(.95,.45+r()*.35),w:.5};
}
function grow(r,E,nid,p,o){
  const tip=o.tip||(r()<p.flowerP?'lily':r()<.45?'fan':r()<.6?'leaf':'curl');
  let P=o.pts||vine(o.base,o.dir,o.len,(.35+r()*.45)*p.curvy,1+r()*1.6,r()*6.28,(r()-.5)*1.2,40);
  if(tip==='curl')P=curl(P,r()<.5?-1:1,.05+r()*.05);
  const segs=weave(r,o.layer0!=null?o.layer0:(r()<.5?0:1)),dur=Math.max(320,(o.len||.8)*620),thorns=[],nt=Math.floor(r()*2.5);
  for(let i=0;i<nt;i++)thorns.push({u:.15+r()*.65,s:r()<.5?-1:1});
  E.push({t:'stem',id:nid(),pts:P,segs,d0:o.d0,dur,w:o.depth?.82:1,thorns});
  const nl=Math.floor(r()*2.8*p.leafy);let sd=r()<.5?-1:1;
  for(let i=0;i<nl;i++){const u=.25+r()*.6,[q,a]=at(P,u);sd=-sd;E.push({t:'leaf',id:nid(),x:q[0],y:q[1],a:a+sd*(.55+r()*.5),L:(.14+r()*.2)*(o.depth?.8:1),bend:(r()-.5)*1.2,layer:layerAt(segs,u),d0:o.d0+dur*u})}
  const[tp,ta]=at(P,1),td=o.d0+dur*.8,tl=layerAt(segs,1);
  if(tip==='lily'){
    const R=(.13+r()*.15)*p.big*(o.depth?.75:1),over=tp[1]>-.78&&tp[1]<.05&&Math.abs(tp[0])<p.w*.5,layer=over?(r()<.22?1:0):(r()<.6?1:tl);
    E.push({t:'lily',id:nid(),x:tp[0],y:tp[1],R,rot:(r()-.5)*1,ph1:r()*6.28,ph2:r()*6.28,c:pick(r),layer,d0:td});
    if(r()<.2){const oo=ta+(r()<.5?1:-1)*1.3;E.push({t:'lily',id:nid(),x:tp[0]+Math.cos(oo)*R*1.4,y:tp[1]+Math.sin(oo)*R*1.4,R:R*(.6+r()*.3),rot:(r()-.5)*1.2,ph1:r()*6.28,ph2:r()*6.28,c:pick(r),layer,d0:td+120})}
  }else if(tip==='fan'){const sp=.6+r()*.3;for(let j=0;j<2;j++)E.push({t:'leaf',id:nid(),x:tp[0],y:tp[1],a:ta+(j-.5)*sp,L:.2+r()*.2,bend:(j-.5)*.8,layer:tl,d0:td+j*60})}
  else if(tip==='leaf')E.push({t:'leaf',id:nid(),x:tp[0],y:tp[1],a:ta+(r()-.5)*.3,L:.16+r()*.16,bend:r()-.5,layer:tl,d0:td});
  if(!o.depth&&r()<.3){const u=.35+r()*.35,[q,a]=at(P,u);grow(r,E,nid,p,{base:q,dir:a+(r()<.5?-1:1)*(.7+r()*.4),len:(o.len||.8)*(.35+r()*.2),d0:o.d0+dur*u,depth:1,layer0:layerAt(segs,u)})}
  return P;
}
function gen(l){
  const r=rng((l.ws^Math.imul(l.wi+1,2654435761))+Math.floor(rand()*1e6)),p=wordParams(l.ws),E=[];let k0=0;const nid=()=>l.id*100+(k0++);
  const w=mw(l.ch),inX=()=>(r()-.5)*w*.7;p.w=w;
  const nUp=1+(r()<.45?1:0);
  for(let i=0;i<nUp;i++)grow(r,E,nid,p,{base:[inX(),-r()*.3],dir:-Math.PI/2+p.lean*.5+(r()-.5)*.7,len:.6+r()*.5,d0:40+i*130,tip:l.wi===0&&i===0?'lily':null});
  if(r()<.4)grow(r,E,nid,p,{base:[inX(),-.1-r()*.35],dir:Math.PI/2+(r()-.5)*.8,len:.35+r()*.35,d0:160});
  if(l.prev&&r()<p.bridgeP){
    const px=-(mw(l.prev.ch)+w)/2,a=[inX(),-.05-r()*.55],b=[px+(r()-.5)*.25,-.05-r()*.55],bulge=(r()<.55?-1:1)*(.4+r()*.4),dx=b[0]-a[0];
    let P=bez(a,[a[0]+dx*.15,a[1]+bulge],[b[0]-dx*.15,b[1]+bulge*.9],b,40);
    if(r()<.45)P=P.slice(0,Math.floor(P.length*(.7+r()*.2)));
    grow(r,E,nid,p,{pts:P,len:Math.abs(dx)+Math.abs(bulge),d0:90,tip:r()<.5?'curl':r()<.5?'leaf':'lily'});
  }
  if(l.wi===0)grow(r,E,nid,p,{base:[-w*.3,-.15-r()*.4],dir:Math.PI+(r()-.5)*1.2,len:.45+r()*.3,d0:120,tip:'curl'});
  l.els=E;l.endEls=null;
  const T=[],tr=rng(l.id*977+Math.floor(rand()*1e6));
  grow(tr,T,()=>l.id*100+90+T.length,p,{base:[w*.25,-.1-tr()*.45],dir:(tr()-.5)*1.4,len:.45+tr()*.25,d0:0,tip:'curl',depth:1});
  l.tend=T.filter(e=>e.t==='stem').slice(0,1);
}
function genEnd(l,rel){
  const r=rng(l.ws+l.wi*31+Math.floor(rand()*1e6)),p=wordParams(l.ws),E=[];let k0=50;const nid=()=>l.id*100+(k0++);
  const w=mw(l.ch),n=1+Math.floor(r()*2.5);p.w=w;
  for(let i=0;i<n;i++){const dir=-Math.PI/2+.6+(i-(n-1)/2)*.9+(r()-.5)*.4;grow(r,E,nid,p,{base:[(r()-.2)*w*.6,-r()*.5],dir,len:.4+r()*.45,d0:rel+40+i*90,depth:1,tip:i===0||r()<.5?'lily':'fan'})}
  l.endEls=E;
}
function add(ch,now){
  const A=letters.filter(l=>!l.dead),last=A[A.length-1];lastKey=now;
  if(ch===' '){if(last&&last.ch!==' '){last.cut=now;genEnd(last,now-last.birth)}letters.push({ch:' ',id:uid++,birth:now,els:[]});layout();return}
  const same=last&&last.ch!==' ',l={ch,id:uid++,birth:now,tb:now,ws:same?last.ws:Math.floor(rand()*1e9),wi:same?last.wi+1:0,prev:same?last:null};
  gen(l);letters.push(l);layout();
}

/* ---------- drawing ---------- */
function strokeRange(P,a,b,col,w){
  const n=P.length-1,ia=a*n,ib=b*n,lerp=t=>{const i=Math.min(n-1,Math.floor(t)),f=t-i;return[P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f]};
  const pts=[lerp(ia)];for(let i=Math.floor(ia)+1;i<ib;i++)pts.push(P[i]);pts.push(lerp(ib));
  if(pts.length>=2)B.stroke(pts,col,w);
}
function thorn(P,u,s,S){const[p,a]=at(P,u),d=a+s*2.3,L=S*.045;B.stroke([p,[p[0]+Math.cos(d)*L,p[1]+Math.sin(d)*L]],C.blue,S*.022)}
function leaf(bx,by,a,L,bend){
  if(L<.5)return;
  const ca=Math.cos(a),sa=Math.sin(a),px=-sa,py=ca;
  const ax=u=>{const b=Math.sin(Math.PI*u)*bend*.15*L;return[bx+ca*u*L+px*b,by+sa*u*L+py*b]},hw=u=>L*.18*Math.sin(Math.PI*Math.pow(u,.8));
  const N=12,s1=[],s2=[];
  for(let i=0;i<=N;i++){const u=i/N,c=ax(u),w=hw(u);s1.push([c[0]+px*w,c[1]+py*w]);s2.push([c[0]-px*w,c[1]-py*w])}
  const tip=ax(1),base=ax(0);
  B.fill([base,...s1.slice(1,N),tip,tip,...s2.slice(1,N).reverse(),base],C.blue);
  if(L>6){const v=[];for(let i=0;i<=8;i++)v.push(ax(.08+.72*i/8));B.stroke(v,C.vein,Math.max(.8,L*.03))}
}
// a six-petal lily that opens petal by petal, then reveals its stamens
function lily(cx,cy,R,rot,e,a){
  const[fc,lc,sc]=LIL[e.c],cr=Math.cos(rot),sr=Math.sin(rot),T=(x,y)=>[cx+(x*cr-y*sr)*R,cy+(x*sr+y*cr)*R*.92],lw=Math.max(.8,R*.04),st=70,AN=[0,60,120,180,-120,-60];
  [1,3,5,0,2,4].forEach((k,i)=>{
    const s=spr((a-i*st)/1000,8,14);if(s<=.001)return;
    const sm=Math.min(1,s),front=k%2===0,L=(front?1.2:1.06)*Math.min(1.12,s),wm=front?.34:.3,th=AN[k]*Math.PI/180*(.3+.7*sm);
    const ux=Math.sin(th),uy=-Math.cos(th),vx=Math.cos(th),vy=Math.sin(th),bend=(k%2?-1:1)*.1*sm,pl=[],pr=[],N=9;
    for(let q=1;q<N;q++){const t=q/N,w=wm*Math.sin(Math.PI*Math.pow(t,.7))*(1-.15*t)+.012*Math.sin(t*11+e.ph1+k),bd=bend*t*t,ax=ux*t*L+vx*bd,ay=uy*t*L+vy*bd;pl.push(T(ax+vx*w,ay+vy*w));pr.push(T(ax-vx*w,ay-vy*w))}
    const tip=T(ux*L+vx*bend,uy*L+vy*bend),base=T(0,0);
    B.fill([base,...pl,tip,tip,...pr.reverse(),base],fc);
    if(R>=7)B.stroke([T(ux*.1*L,uy*.1*L),T(ux*.42*L+vx*bend*.18,uy*.42*L+vy*bend*.18),T(ux*.74*L+vx*bend*.55,uy*.74*L+vy*bend*.55)],lc,lw);
    if(sc&&R>=12&&sm>.6)for(let q=0;q<5;q++){const t=.22+.09*q+.02*((q+k)%2),w=((q*37+k*11)%7-3)/3*wm*.45,p=T(ux*t*L+vx*(w+bend*t*t),uy*t*L+vy*(w+bend*t*t));B.stroke([p,[p[0]+.01,p[1]]],sc,Math.max(1,R*.05))}
  });
  const fr=eo((a-6*st-60)/500);
  if(fr>0&&R>5)for(let q=0;q<5;q++){
    const an=-Math.PI/2+(q-2)*.55+.1*Math.sin(e.ph2+q),len=(.42+.1*((q*3)%2))*fr,X=Math.cos(an)*len,Y=Math.sin(an)*len,p=T(X,Y);
    B.stroke([T(0,0),T(X*.5-Math.sin(an)*.06,Y*.5+Math.cos(an)*.06),p],lc,lw*.8);B.stroke([p,[p[0]+.01,p[1]]],'#E8741E',Math.max(1.4,R*.12));
  }
}
function wpt(l,x,y){
  const S=Sd,t=(_now-l.birth)/1000;
  if(t>0&&t<2.5){const hh=Math.max(0,(l.y-y)/S),dmp=Math.exp(-t*3.2),dir=l.id%2?1:-1;x+=S*.07*hh*dmp*Math.sin(t*11)*dir;y+=S*.035*hh*dmp*Math.sin(t*11+1.2)}
  if(l.lean){const hh=Math.min(2.5,Math.max(0,(l.y-y)/S)),f=hh*hh*.5+hh*.5;x+=l.lean[0]*S*.1*f;y+=l.lean[1]*S*.05*f}
  return[x,y];
}
function drawStem(e,l,age,kk,f,amp,layer,frO){
  const S=Sd,fr=frO!=null?frO:eo((age-e.d0)/e.dur)*kk;if(fr<=0)return;
  const j=jit(e.id,f,amp),P=e.pts.map(p=>wpt(l,l.x+p[0]*S+j[0],l.y+p[1]*S+j[1]));
  for(const sg of e.segs){if(sg.layer!==layer)continue;const b=Math.min(sg.u1,fr);if(b<=sg.u0)continue;strokeRange(P,sg.u0,b,C.blue,S*.022*(e.w||1))}
  for(const th of e.thorns)if(fr>th.u&&layerAt(e.segs,th.u)===layer)thorn(P,th.u,th.s,S);
}
function drawEl(e,l,age,kk,f,amp){
  const S=Sd,j=jit(e.id,f,amp),wx=(x,y)=>wpt(l,l.x+x*S+j[0],l.y+y*S+j[1]);
  if(e.t==='leaf'){const sc=spr((age-e.d0)/1000,7,15)*kk;if(sc<=0)return;const p=wx(e.x,e.y);leaf(p[0],p[1],e.a+j[2],e.L*S*sc,e.bend)}
  else{const a=age-e.d0;if(a<0||kk<=.001)return;const p=wx(e.x,e.y);lily(p[0],p[1],e.R*S*kk,e.rot+j[2],e,a)}
}
function render(now){
  const S=Sd,L=letters;_now=now;
  for(const l of L){ // letters and flowers lean toward the pointer
    let tx=0,ty=0;
    if(mx!=null&&l.ch!==' '){const dx=mx-l.x,dy=my-(l.y-S*.6),d=Math.hypot(dx,dy),reach=Math.max(260,S*3.2);if(d<reach&&d>1){const w=1-d/reach,s=w*w*(3-2*w);tx=dx/d*s;ty=dy/d*s}}
    const c=l.lean||(l.lean=[0,0]);c[0]+=(tx-c[0])*.07;c[1]+=(ty-c[1])*.07;
  }
  const f=Math.floor(now/120),amp=Math.max(.8,S*.01);
  const draw=layer=>{
    for(const l of L){
      if(l.ch===' '||!l.els)continue;
      const age=now-l.birth,each=e=>{if(e.t==='stem')drawStem(e,l,age,1,f,amp,layer);else if(e.layer===layer)drawEl(e,l,age,1,f,amp)};
      l.els.forEach(each);if(l.endEls)l.endEls.forEach(each);
      const i=L.indexOf(l),nx=L[i+1];
      if(l.tend&&(!nx||nx.ch===' ')){let fr=eo((now-l.tb-150)/450);if(l.cut!=null)fr*=1-eo((now-l.cut)/150)*Math.min(.85,20/(.6*S));for(const e of l.tend)drawStem(e,l,age,1,f,amp,layer,fr)}
    }
  };
  draw(0);for(const l of L)if(l.ch!==' ')B.text(l.ch,l.x,l.y,S,C.text);draw(1);
}
function frame(){
  requestAnimationFrame(frame);
  const now=performance.now(),dt=Math.min(64,now-(lt||now));lt=now;
  if(!W||!letters.length)return;
  const k=1-Math.exp(-dt/80);Sd+=(St-Sd)*k;cx+=(ctx_-cx)*k;cy+=(cty-cy)*k;
  for(const l of letters)if(l.tx!=null){l.x+=(l.tx-l.x)*k;l.y+=(l.ty-l.y)*k}
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);render(now);
  if(typing&&(now-lastKey<500||Math.floor(now/530)%2===0)){const hh=.8*Sd,w=Math.max(2,Sd*.03);B.rect(cx-w/2,cy-hh/2,w,hh,C.text)}
}

/* ---------- public ---------- */
function init(canvas){
  cv=canvas;g=cv.getContext('2d');
  addEventListener('resize',resize);resize();
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
  addEventListener('pointerup',e=>{if(e.pointerType&&e.pointerType!=='mouse')mx=null});
  document.addEventListener('pointerleave',()=>{mx=null});
  if(document.fonts)document.fonts.load('700 100px "Playfair Display"').then(()=>{cache={};layout(true)}).catch(()=>{});
  frame();
}
// types the text by itself, one letter at a time; instant = already grown (reduced motion)
function type(text,instant){
  const chars=[...text];let i=0;
  if(instant){const t=performance.now();chars.forEach((c,k)=>add(c,t-6000+k*40));return}
  typing=true;
  const step=()=>{
    if(i>=chars.length){typing=false;return}
    const c=chars[i++];add(c,performance.now());
    setTimeout(step,c===' '?260:100+Math.random()*80);
  };
  step();
}
return{init,type};
})();

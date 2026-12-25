/* Sweetheart Patisserie draft. Plain JavaScript, no build step. Content is in data.js, the shop's back office is in shop.js. */
(async()=>{
const {doughnuts:DATA,menu:MENU}=await Shop.load();
let view="home";
const $=i=>document.getElementById(i),N=DATA.length,B=document.body,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,io=t=>t*t*(3-2*t),money=v=>"$"+v.toFixed(2);
const cut=d=>`img/${d.id}.webp`;

$("stage").innerHTML=DATA.map(d=>`<div class="it"><i></i><img src="${cut(d)}" alt="" draggable="false"></div>`).join("");
const its=[...$("stage").children];
$("cards").innerHTML=DATA.map((d,i)=>`<article class="card" id="k${i}" style="background:${d.c}"><div class="pic"><img src="${cut(d)}" alt="${d.name} doughnut" width="400" height="${Math.round(400*d.box[3]/d.box[2]/d.box[4])}"></div><h3><button data-i="${i}">${d.name}</button></h3><small>${d.has}</small><div class="foot"><span>${money(d.price)}</span><button class="plus" data-put="d${i}" aria-label="Add ${d.name} to basket">+</button></div></article>`).join("")+`<article class="card offer"><h3>Cannot choose? Take six.</h3><button class="btn" data-to="six">Build a box</button></article>`;

/* ---------- choosing a flavour ---------- */
let sel=0,pos=calm?0:-2.4,goal=0,vel=0,last=performance.now(),touched=last,auto=!calm,W,H,mx=0,my=0,drag=null;
const fact=d=>`${money(d.price)}. Contains ${d.has.toLowerCase()}`;
const mod=i=>((i%N)+N)%N;
function choose(t){goal=t;const i=mod(Math.round(t));if(i==sel)return;sel=i;const d=DATA[i];
 const swap=(el,txt)=>{if(calm){el.textContent=txt;return}el.getAnimations().forEach(a=>a.cancel());el.animate([{opacity:1,translate:"0 0"},{opacity:0,translate:"0 -18px"}],{duration:150,easing:"ease-in"}).onfinish=()=>{el.textContent=txt;el.animate([{opacity:0,translate:"0 34px"},{opacity:1,translate:"0 0"}],{duration:620,easing:"cubic-bezier(.16,1,.3,1)"})}};
 swap($("name"),d.name);swap($("line"),d.line);paint(d.c);$("want").dataset.put="d"+i;$("fact").textContent=fact(d);}
let wash;function paint(c){const R=document.documentElement.style,w=$("wash");if(wash){wash.cancel();R.setProperty("--c",w.dataset.c)}w.dataset.c=c;if(calm){R.setProperty("--c",c);return}
 w.style.background=c;const at=`${L.cx}px ${L.cy}px`;wash=w.animate([{clipPath:`circle(0 at ${at})`},{clipPath:`circle(110vmax at ${at})`}],{duration:750,easing:"cubic-bezier(.3,.7,.2,1)"});wash.onfinish=()=>{R.setProperty("--c",c);wash=null}}
const move=n=>{touched=performance.now();choose(Math.round(goal)+n)};
const near=i=>{let k=i-mod(Math.round(goal));if(k>N/2)k-=N;if(k<-N/2)k+=N;return Math.round(goal)+k};

/* ---------- layout, every frame ---------- */
const SL=[[0,0,430,0],[325,26,262,7],[565,74,206,12],[770,140,168,16],[960,210,130,18]];
function slot(k){const a=cl(Math.abs(k),0,3.999),j=Math.floor(a),f=a-j,g=Math.sign(k),q=SL[j].map((v,n)=>mix(v,SL[j+1][n],f));return{x:q[0]*g,y:q[1],w:q[2],r:q[3]*g}}
const tall=d=>d.box[3]/d.box[2]/d.box[4],even=d=>tall(d)>1?1/Math.sqrt(tall(d)):1,TALL=Math.max(...DATA.map(d=>tall(d)*even(d)));
/* The big doughnut takes the free space between the header and the words, whatever the screen.
   Low, wide screens (a phone or a foldable on its side) put the words beside it instead of under it. */
const L={cx:innerWidth/2,cy:innerHeight*.43,u:1,spread:1,side:false,h:innerHeight},SIDE=matchMedia("(orientation:landscape) and (max-height:590px)");
function fit(){const he=$("hero"),h=he.offsetHeight,w=he.offsetWidth;if(!h)return;const say=$("say"),copy=say.cloneNode(true);
 // room for the longest name and line, so nothing jumps between flavours
 copy.style.visibility="hidden";copy.querySelectorAll("[aria-live]").forEach(e=>e.removeAttribute("aria-live"));const [cn,cl2]=[copy.querySelector("#name"),copy.querySelector("#line")];cn.style.minHeight=cl2.style.minHeight="0";he.append(copy);let nh=0,lh=0;
 for(const d of DATA){cn.textContent=d.name;cl2.textContent=d.line;nh=Math.max(nh,cn.offsetHeight);lh=Math.max(lh,cl2.offsetHeight)}copy.remove();$("name").style.minHeight=nh+"px";$("line").style.minHeight=lh+"px";
 const side=SIDE.matches,upright=w<=760||w<h,top=$("bar").offsetHeight+$("nav").offsetHeight+(parseFloat(getComputedStyle($("hd")).paddingTop)||0),low=w<=760?$("tabs").offsetHeight:0;
 const top0=he.getBoundingClientRect().top,words=$("name").getBoundingClientRect().top-top0,left=say.getBoundingClientRect().left;
 const floor=side?h-low-14:words-5-h*.013,room=(floor-top)/(.53+TALL/2);
 const big=side?Math.min((left-10)/1.29,room):Math.min(w<=760?w*.845:upright?w*.62:Math.min(w*.336,h*.5375),room);
 L.side=side;L.h=h;L.w=big;L.u=big/430;L.spread=side?.62:upright?1/1.18:1;L.cx=side?Math.min(left/2,left-6-big*.775):w/2;
 L.cy=side?top+(floor-top)/2:cl(h*(w<=760?.385:.43),top+big*.53,floor-big*TALL/2);
 he.style.setProperty("--cx",L.cx+"px");he.style.setProperty("--cy",L.cy+"px");he.style.setProperty("--dw",big+"px")}
function frame(now){requestAnimationFrame(frame);if(!document.hidden){if(view=="home")draw(now);flow(now)}}
let landed=null;
function draw(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;W=innerWidth;H=L.h;const sy=scrollY,u=L.u;
 if(!drag){pos+=calm?goal-pos:(goal-pos)*(1-Math.exp(-dt*7))}
 if(auto&&!drag&&sy<H*.12&&now-touched>3600){touched=now;choose(Math.round(goal)+1)}
 $("say").style.opacity=cl(1-sy/(H*.3));$("say").style.visibility=sy>H*.3?"hidden":"visible";$("rw").style.opacity=cl(1-sy/(H*.4));$("hd").classList.toggle("solid",sy>H*.12);$("ring").style.rotate=(calm?0:now/260)-pos*32+"deg";
 // fall: 0 on the first screen, 1 when a doughnut sits on its card. The middle one leaves last.
 const raw=cl((sy/H-.06)/.84),done=raw>=1;if(done!=landed){landed=done;$("cards").classList.toggle("fly",!done);$("stage").style.visibility=done?"hidden":"visible"}if(done)return;
 its.forEach((el,i)=>{
  let k=i-pos;k=((k%N)+N)%N;if(k>N/2)k-=N;const a=Math.abs(k),s=slot(k),g=DATA[i],b=calm?0:Math.sin(now/1500+i*1.4),f=cl(1-a),sc=even(g);
  const p=io(cl((raw-(1-Math.min(a,4)/4)*.14)/.86));
  const o={x:L.cx+s.x*u*L.spread+mx*14*f,y:L.cy+s.y*u*L.spread+b*4*u+my*(L.side?0:4)*f-sy*(1-p),w:s.w*u*sc,r:s.r+b*1.2,op:L.side?cl(2-a):cl(4-a),sh:1};
  if(p>0){const c=$("k"+i).querySelector(".pic img").getBoundingClientRect(),w=c.height/c.width>tall(g)?c.width:c.height/tall(g);o.x=mix(o.x,c.left+c.width/2,p);o.y=mix(o.y,c.top+c.height/2,p);o.w=mix(o.w,w,p);o.r=mix(o.r,Math.sin(p*Math.PI)*o.r*2,p);o.op=Math.max(o.op,cl(p*2.2));o.sh=1-p}
  const show=o.op>.01&&o.y>-H*.6&&o.y<H*1.7;el.style.display=show?"":"none";if(!show)return;
  el.style.opacity=o.op;el.style.zIndex=20-Math.round(a);el.firstChild.style.opacity=o.sh;
  el.style.transform=`translate3d(${o.x-200}px,${o.y-200*tall(g)}px,0) scale(${o.w/400}) rotate(${o.r}deg)`})}

/* ---------- swipe, keys, slideshow ---------- */
const hero=$("hero");
hero.addEventListener("pointerdown",e=>{if(e.button||e.target.closest("button,a"))return;drag={x:e.clientX,p:pos,on:false,lx:e.clientX,t:e.timeStamp,v:0};touched=performance.now()});
addEventListener("pointermove",e=>{if(e.pointerType=="mouse"){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}if(!drag)return;const dx=e.clientX-drag.x;if(!drag.on&&Math.abs(dx)>6){drag.on=true;hero.setPointerCapture(e.pointerId);hero.classList.add("drag")}
 if(drag.on){const u=Math.max(90,325*L.u*L.spread);pos=drag.p-dx/u;const m=Math.max(1,e.timeStamp-drag.t);drag.v=mix(drag.v,-(e.clientX-drag.lx)/u/m,.4);drag.lx=e.clientX;drag.t=e.timeStamp;touched=performance.now()}});
const end=e=>{if(!drag)return;const g=drag;drag=null;hero.classList.remove("drag");if(g.on)choose(Math.round(pos+cl(g.v*220,-2,2)));
 else if(e.type=="pointerup"){const a=its.map((el,i)=>[i,el.getBoundingClientRect(),el]).filter(([i,r,el])=>el.style.display!="none"&&e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom).sort((a,b)=>b[2].style.zIndex-a[2].style.zIndex)[0];
  if(a&&a[0]!=sel)choose(near(a[0]))}};
hero.addEventListener("pointerup",end);hero.addEventListener("pointercancel",end);
$("prev").onclick=()=>move(-1);$("next").onclick=()=>move(1);
addEventListener("keydown",e=>{if(view!="home"||scrollY>H*.5||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key=="ArrowRight")move(1);if(e.key=="ArrowLeft")move(-1)});
const setAuto=v=>{auto=v;$("ap").setAttribute("d",v?"M9 6v12M15 6v12":"M8 5l11 7-11 7z");$("auto").setAttribute("aria-label",v?"Pause slideshow":"Play slideshow")};$("auto").onclick=()=>{touched=performance.now();setAuto(!auto)};setAuto(auto);

/* ---------- text that flows along a curve ---------- */
/* Letters are drawn once and then moved as pictures, by the clock and not by the frame, so they glide instead of shaking. */
const WORDS="Buttery croissants, tall cakes, warm babka, berry tarts, ",FS=104;let lastY=0,drift=0,push=0,flowed=0;
const curve=(()=>{const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d","M-500 210C-260 60-40 60 180 170S640 330 900 200 1340 40 1560 150 1900 300 2100 180");const L=p.getTotalLength(),n=Math.ceil(L/4),pt=[];for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);pt.push(q.x,q.y)}
 const at=s=>{const f=cl(s/L)*n,k=Math.min(n-1,Math.floor(f)),r=f-k;return[mix(pt[k*2],pt[k*2+2],r),mix(pt[k*2+1],pt[k*2+3],r)]};return{L,at}})();
const waves=[...document.querySelectorAll(".wave")].map(w=>{w.innerHTML='<canvas aria-hidden="true"></canvas>';const c=w.firstChild;return{w,c,g:c.getContext("2d"),k:0}});
function letters(o){const dpr=Math.min(devicePixelRatio||1,2),w=o.c.clientWidth;if(!w)return;const k=w*dpr/1440,big=2/dpr*k,font=`400 ${FS*big}px Caslon,Georgia,serif`,m=document.createElement("canvas").getContext("2d");o.c.width=Math.round(1440*k);o.c.height=Math.round(330*k);o.k=k;m.font=font;
 const color=getComputedStyle(o.w).color,gap=FS*.013,made={},pad=FS*.35;o.set=[...WORDS].map((ch,i)=>{const x=m.measureText(WORDS.slice(0,i)).width/big+gap*i,a=m.measureText(ch).width/big;
  if(ch!=" "&&!made[ch]){const p=document.createElement("canvas"),g=p.getContext("2d");p.width=Math.ceil((a+pad*2)*big);p.height=Math.ceil(FS*1.6*big);g.font=font;g.fillStyle=color;g.fillText(ch,pad*big,FS*1.1*big);made[ch]={p,w:p.width/big,h:p.height/big}}return{x,a,pic:made[ch]}});
 o.u=m.measureText(WORDS).width/big+gap*WORDS.length;o.pad=pad}
function wavy(o){if(!o.k)letters(o);if(!o.k)return;const g=o.g,k=o.k;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,o.c.width,o.c.height);g.imageSmoothingQuality="high";
 for(let s=-(drift%o.u);s<curve.L;s+=o.u)for(const l of o.set){if(!l.pic)continue;const m=s+l.x+l.a/2;if(m<4||m>curve.L-4)continue;const[x,y]=curve.at(m);if(x<-90||x>1530)continue;const a=curve.at(m-10),b=curve.at(m+10),d=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/d*k,n=(b[1]-a[1])/d*k;
  g.setTransform(c,n,-n,c,x*k,y*k);g.drawImage(l.pic.p,-l.a/2-o.pad,-FS*1.1,l.pic.w,l.pic.h)}}
const redraw=()=>waves.forEach(o=>o.k=0);
const seen=new ResizeObserver(fit);seen.observe($("hero"));SIDE.addEventListener("change",fit);document.fonts?.ready.then(fit);fit();
addEventListener("resize",redraw);document.fonts?.load(`400 ${FS}px Caslon`).then(redraw,()=>{});

/* ---------- skewed carousel: cards lean by position and by speed ---------- */
const decks=[...document.querySelectorAll(".skew")].map(el=>{el.innerHTML=SLIDES.map(s=>`<figure><img src="img/${s[0]}.jpg" alt="${s[1]}" loading="lazy" draggable="false"><figcaption>${s[1]}</figcaption></figure>`).join("");
 let g=null;el.addEventListener("pointerdown",e=>{if(e.pointerType=="mouse")g={x:e.clientX,s:el.scrollLeft}});addEventListener("pointermove",e=>{if(g){el.style.scrollSnapType="none";el.scrollLeft=g.s-(e.clientX-g.x)}});addEventListener("pointerup",()=>{if(g){g=null;el.style.scrollSnapType="";}});
 return{el,x:0,v:0,set:false}});
function flow(now){
 const dt=Math.min(.05,Math.max(.001,(now-flowed)/1000)),dy=scrollY-lastY;flowed=now;lastY=scrollY;push=mix(push,Math.min(Math.abs(dy)*.25/dt,420),1-Math.exp(-dt*5));if(!calm)drift+=(54+push)*dt;
 for(const o of waves){if(!o.w.offsetParent)continue;const r=o.w.getBoundingClientRect();if(r.bottom>-40&&r.top<innerHeight+40&&(!calm||!o.k))wavy(o)}
 for(const d of decks){if(!d.el.offsetParent)continue;if(!d.set){d.set=true;const f=d.el.children[2];d.el.scrollLeft=f.offsetLeft-(d.el.clientWidth-f.offsetWidth)/2;d.x=d.el.scrollLeft}
  const x=d.el.scrollLeft;d.v=mix(d.v,x-d.x,.18);d.x=x;const m=x+d.el.clientWidth/2;
  if(!calm)for(const f of d.el.children){const k=cl((f.offsetLeft+f.offsetWidth/2-m)/520,-1.4,1.4),v=cl(d.v*.35,-9,9);f.firstChild.style.transform=`translateY(${Math.abs(k)*26}px) skewY(${(k*7+v).toFixed(2)}deg) scale(${(1-Math.abs(k)*.07).toFixed(3)})`}}}

/* ---------- pages ---------- */
const VIEWS=["home","menu","catering","story","visit","gift","checkout"];
function route(first){let h=location.hash.slice(1),part=null;if(h=="ask"){part=h;h="catering"}if(!VIEWS.includes(h))h="home";const same=h==view;view=h;
 document.querySelectorAll(".view").forEach(v=>v.hidden=v.dataset.v!=h);$("stage").hidden=h!="home";$("hd").classList.toggle("solid",h!="home");
 document.querySelectorAll("#nav .l a,#nav .r a,#tabs a").forEach(a=>a.getAttribute("href")=="#"+h?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 sheet(false);if(part)$(part).scrollIntoView();else if(!first||h!="home")scrollTo(0,0);if(h=="checkout")drawCheckout();lastY=scrollY}
function sheet(v){$("sheet").hidden=!v;$("open").setAttribute("aria-expanded",v);B.style.overflow=v?"hidden":"";if(v)$("shut").focus()}
$("open").onclick=()=>sheet(true);$("shut").onclick=()=>{sheet(false);$("open").focus()};addEventListener("keydown",e=>{if(e.key=="Escape")sheet(false)});
$("sheet").addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a.getAttribute("href")==(location.hash||"#home"))sheet(false)});
/* Changing page: a drop lands where you tapped and the new page spreads out from it in soft rings of water. */
let tap=null,going=null,swiped=false;addEventListener("click",e=>{if(e.target.closest("a"))tap={x:e.clientX,y:e.clientY,t:performance.now()}},true);
addEventListener("popstate",e=>swiped=!!e.hasUAVisualTransition);
function ripple(){const was=swiped;swiped=false;if(calm||was||document.hidden){route();return}
 if(!document.startViewTransition){route();$("main").animate([{opacity:0},{opacity:1}],{duration:450,easing:"ease-out"});return}
 const w=innerWidth,h=innerHeight,fresh=tap&&performance.now()-tap.t<1500&&(tap.x||tap.y),x=fresh?tap.x:w/2,y=fresh?tap.y:h*.42;tap=null;going?.skipTransition();
 const root=document.documentElement,drop=$("drop"),far=Math.hypot(Math.max(x,w-x),Math.max(y,h-y)),unit=Math.max(560,Math.min(Math.max(w,h)*.8,1000));
 root.style.setProperty("--rx",x+"px");root.style.setProperty("--ry",y+"px");root.style.setProperty("--ru",unit+"px");
 const vt=going=document.startViewTransition(()=>{drop.hidden=false;route()}),end=()=>{if(going==vt){going=null;drop.hidden=true}};
 vt.ready.then(()=>{const time={duration:1600,fill:"both"};
  root.animate({"--rr":[-.28*unit+"px",far+.35*unit+"px"]},{...time,easing:"cubic-bezier(.22,.24,.6,.84)",pseudoElement:"::view-transition"});
  for(const n of["soft","deep"])root.animate({opacity:[0,1,1],offset:[0,.1,1]},{...time,pseudoElement:`::view-transition-group(${n})`})}).catch(()=>{});
 vt.finished.then(end,end)}
addEventListener("hashchange",ripple);
document.querySelectorAll('a[href="#home"]').forEach(a=>a.addEventListener("click",()=>{if(view=="home")scrollTo({top:0,behavior:calm?"auto":"smooth"})}));

/* ---------- shop details ---------- */
const each=(q,f)=>document.querySelectorAll(q).forEach(f);
each(".hours",e=>e.innerHTML=SHOP.hours.map(h=>`<dt>${h[0]}</dt><dd>${h[1]}</dd>`).join(""));
each("[data-map]",e=>e.href=SHOP.maps);each("[data-ig]",e=>e.href=SHOP.instagram);each("[data-fb]",e=>e.href=SHOP.facebook);
each("[data-tel]",e=>{e.href="tel:"+SHOP.tel;e.textContent=SHOP.phone});each("[data-mail]",e=>{e.href="mailto:"+SHOP.email;e.textContent=SHOP.email});
$("cater").innerHTML=CATERING.map(c=>`<div><h3>${c[0]}</h3><ul>${c[1].map(i=>`<li>${i}</li>`).join("")}</ul></div>`).join("");

/* ---------- catalogue and menu ---------- */
const ITEMS={};DATA.forEach((d,i)=>ITEMS["d"+i]={id:d.id,name:d.name+" doughnut",price:d.price,img:`${d.id}.webp`,offer:Shop.inOffer(d)});
MENU.forEach((m,a)=>m.items.forEach((p,b)=>ITEMS[`m${a}-${b}`]={id:p[0],name:p[0],price:p[1],img:p[4]?p[4]+".jpg":""}));
let part="All",df=false;
function drawMenu(){const S=["All","Doughnuts",...MENU.map(m=>m.name)];
 $("filters").innerHTML=S.map((s,i)=>`<button id="f${i}" data-f="${s}" aria-pressed="${s==part}">${s}</button>`).join("")+`<button id="fdf" data-df="1" aria-pressed="${df}">Labelled dairy free</button>`;
 const row=(id,p,has,text,img,eat,cutout)=>`<div class="line ${img?"":"np"}">${img?`<img src="img/${img}" alt="" loading="lazy" ${cutout?`style="object-fit:contain;background:${cutout};padding:5px"`:""}>`:""}<div><strong>${ITEMS[id].name}</strong>${text?`<small>${text}</small>`:""}<small>${has?(has.startsWith("Dairy free")?has:"Contains "+has.toLowerCase()):"Ask us about allergens"}</small></div><span>${money(p)}</span>${eat?"<span></span>":`<button class="plus" data-put="${id}" aria-label="Add ${ITEMS[id].name}">+</button>`}</div>`;
 const sec=(n,note,photo,rows)=>rows?`<section class="mc"><div><h2>${n}</h2>${note?`<p>${note}</p>`:""}${photo?`<img src="img/${photo}.jpg" alt="" loading="lazy">`:""}</div><div>${rows}</div></section>`:"";
 let h="";if((part=="All"||part=="Doughnuts")&&!df)h+=sec("Doughnuts","Any six for the price of five, up to three flavours.",null,DATA.map((d,i)=>row("d"+i,d.price,d.has,"",d.id+".webp",false,d.c)).join(""));
 MENU.forEach((m,a)=>{if(part!="All"&&part!=m.name)return;h+=sec(m.name,m.eatIn?"Served at the table.":"",m.photo,m.items.map((p,b)=>df&&!/^Dairy free/.test(p[2]||"")?"":row(`m${a}-${b}`,p[1],p[2],p[3],p[4]?p[4]+".jpg":"",m.eatIn)).join(""))});
 $("list").innerHTML=h||'<p class="lede" style="padding:60px 0">Nothing in this section is labelled dairy free yet.</p>'}

/* ---------- basket ---------- */
let bag=[];try{bag=JSON.parse(localStorage.getItem("sweetheart-bag-2"))||[]}catch(e){}if(!Array.isArray(bag))bag=[];
function drawBag(bump){try{localStorage.setItem("sweetheart-bag-2",JSON.stringify(bag))}catch(e){}const n=bag.reduce((a,b)=>a+b.q,0);each(".n",e=>{e.textContent=n;e.classList.remove("bump");if(bump){void e.offsetWidth;e.classList.add("bump")}});if(view=="checkout")drawCheckout()}
const put=x=>{const b=bag.find(b=>b.name==x.name);b?b.q++:bag.push({...x,q:1});drawBag(true)};
function fly(src,from,done,wait=0){const z=[...document.querySelectorAll("#bag,#tabs a:last-child")].find(e=>e.offsetParent||e.getClientRects().length)?.getBoundingClientRect();if(calm||!from||!z||!src){done();return}const a=from.getBoundingClientRect(),im=new Image;im.src=src;const w=Math.min(a.width||200,300);im.style.cssText=`position:fixed;z-index:40;pointer-events:none;border-radius:20px;width:${w}px;left:${a.left+a.width/2-w/2}px;top:${a.top+a.height/2-w/2}px`;B.append(im);
 const dx=z.left+z.width/2-a.left-a.width/2,dy=z.top+z.height/2-a.top-a.height/2;
 im.animate([{transform:"none"},{transform:`translate(${dx*.4}px,${dy*.4-110}px) scale(.6) rotate(-12deg)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.08) rotate(-24deg)`,opacity:.3}],{duration:850,delay:wait,fill:"backwards",easing:"cubic-bezier(.5,0,.2,1)"}).onfinish=()=>{im.remove();done()}}
document.addEventListener("click",e=>{const t=e.target.closest("[data-put],[data-i],[data-take],[data-p],[data-to],[data-f],[data-df],[data-q],[data-g]");if(!t)return;const v=t.dataset;
 if(v.put){const x=ITEMS[v.put],c=t.closest(".card,.line");fly(x.img&&"img/"+x.img,c?c.querySelector("img"):its[sel].lastChild,()=>put(x));if(!x.img){t.textContent="✓";setTimeout(()=>t.textContent="+",900)}}
 else if(v.i){choose(near(+v.i));scrollTo({top:0,behavior:calm?"auto":"smooth"})}
 else if(v.take){six.splice(v.take,1);drawSix()}else if(v.p){six.push(+v.p);drawSix(six.length-1)}
 else if(v.to)$(v.to).scrollIntoView({behavior:calm?"auto":"smooth"});
 else if(v.f){part=v.f;drawMenu();const l=$("filters");if(l.getBoundingClientRect().top<90)scrollTo(0,document.querySelector('[data-v=menu] .top').offsetHeight-60);$(t.id)?.focus({preventScroll:true})}
 else if(v.df){df=!df;drawMenu();$("fdf").focus({preventScroll:true})}
 else if(v.q){const b=bag[+v.k];if(b){b.q+=+v.q;if(b.q<1)bag.splice(+v.k,1);drawBag();$(t.id)?.focus({preventScroll:true})}}
 else if(v.g){gift=+v.g;drawGift()}});

/* ---------- box of six, at most three flavours ---------- */
let six=[0,1,1,2];const MIXED=DATA.map((d,i)=>i).filter(i=>Shop.inOffer(DATA[i]));
function drawSix(fresh){const kinds=new Set(six),full=six.length>5,lock=kinds.size>2;
 $("pick").innerHTML=MIXED.map(i=>{const c=six.filter(x=>x==i).length;return`<button id="p${i}" data-p="${i}" style="background:${DATA[i].c}" aria-label="Add ${DATA[i].name}" ${full||lock&&!c?"disabled":""}><img src="${cut(DATA[i])}" alt="">${c?`<b>${c}</b>`:""}</button>`}).join("");
 $("tray").innerHTML=[0,1,2,3,4,5].map(n=>n<six.length?`<button data-take="${n}" aria-label="Remove ${DATA[six[n]].name}"><img src="${cut(DATA[six[n]])}" alt="" ${n==fresh?"":'style="animation:none"'}></button>`:`<button disabled>${n==5?"Free":"Empty"}</button>`).join("");
 $("why").textContent=full?"Box full. Tap a doughnut to take it out.":lock?"That is three flavours. Add more of the same, or take one out.":"";
 $("buy").disabled=!full;$("buy").textContent=full?"Add box to basket, $32.50":`Pick ${6-six.length} more`}
$("buy").onclick=()=>{const im=[...$("tray").querySelectorAll("img")],box=[...six];im.forEach((m,i)=>fly(m.src,m,()=>put(ITEMS["d"+box[i]]),calm?0:i*90));six=[];drawSix()};

/* ---------- gift card ---------- */
let gift=50;function drawGift(){$("gval").textContent="$"+gift;$("amts").innerHTML=[25,50,100,150,200].map(a=>`<button class="btn gold" id="g${a}" data-g="${a}" aria-pressed="${a==gift}">$${a}</button>`).join("")}
$("gadd").onclick=()=>{const who=$("gn").value.trim().slice(0,40);put({id:"gift-card",name:`Gift card, $${gift}`+(who?` for ${who}`:""),price:gift,img:"minis.jpg",to:{name:who,email:$("ge").value.trim(),message:$("gm").value.trim()}});$("gadd").textContent="Added";setTimeout(()=>$("gadd").textContent="Add to basket",1400)};

/* ---------- dates: Melbourne time, closed on Saturday ---------- */
const mel=add=>{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Australia/Melbourne"}).format(new Date(Date.now()+add*864e5));return p};
const sat=v=>v&&new Date(v+"T12:00:00Z").getUTCDay()==6;
function dates(id,from){const e=$(id);e.min=mel(from);let k=from;while(sat(mel(k)))k++;e.value=mel(k);const chk=()=>e.setCustomValidity(sat(e.value)?"We are closed on Saturday. Please choose another day.":"");e.addEventListener("input",()=>{chk();if(sat(e.value))e.reportValidity()});chk()}
dates("bd",1);dates("od",1);$("cd").min=mel(1);
const fill=async(id,ask)=>{const e=$(id),was=e.value,n=e.ask=(e.ask||0)+1,list=await ask().catch(()=>[]);if(n!=e.ask)return;e.innerHTML=list.map(t=>`<option>${t}</option>`).join("")||'<option value="">No times on this day</option>';if(list.includes(was))e.value=was};
const tables=()=>fill("bt",()=>Shop.tableSlots($("bd").value,parseInt($("bp").value)||2)),pickups=()=>fill("ot",()=>Shop.pickupSlots($("od").value));
$("bd").addEventListener("change",tables);$("bp").addEventListener("change",tables);$("od").addEventListener("change",pickups);
$("bp").innerHTML=[...Array(10)].map((_,i)=>`<option ${i==1?"selected":""}>${i+1}${i?" people":" person"}</option>`).join("");

/* ---------- checkout ---------- */
let code="",asked=0;const sorry=()=>`That did not go through. Please try again or call us on ${SHOP.phone}.`;
async function drawCheckout(){const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),n=bag.length;
 $("items").innerHTML=n?bag.map((b,i)=>`<div class="ci"><div class="im">${b.img?`<img class="${/webp$/.test(b.img)?"cut":""}" src="img/${esc(b.img)}" alt="">`:""}</div><strong>${esc(b.name)}</strong><span>${money(b.price*b.q)}</span><div class="step"><button id="qm${i}" data-q="-1" data-k="${i}" aria-label="One less">−</button><span>${b.q}</span><button id="qp${i}" data-q="1" data-k="${i}" aria-label="One more">+</button></div></div>`).join(""):'<p class="lede">Your basket is empty.</p><a class="btn gold" style="margin-top:20px" href="#menu">See the menu</a>';
 $("order").hidden=!n;$("place").disabled=!n;const mine=++asked,s=await Shop.quote(bag,code);if(mine!=asked)return s;
 $("tot").innerHTML=`<span>Subtotal</span><span>${money(s.subtotal)}</span>${s.discounts.map(d=>`<span>${esc(d.label)}</span><span>−${money(d.amount)}</span>`).join("")}<span>Pick up</span><span>Free</span><span style="align-self:end">Total</span><b>${money(s.total)}</b>`;return s}
$("pf").onsubmit=async e=>{e.preventDefault();code=$("pc").value;const s=await drawCheckout();$("pm").textContent=s.codeOk?"Code applied.":"That code is not valid."};
const send=async(btn,job,say)=>{btn.disabled=true;try{const r=await job();if(r.url)location.href=r.url;else say(r.message)}catch(e){say(sorry())}btn.disabled=false};
$("order").onsubmit=e=>{e.preventDefault();send($("place"),()=>Shop.checkout({bag,day:$("od").value,time:$("ot").value,note:$("oo").value.trim(),code}),m=>$("done").textContent=m)};
each("form[data-send]",f=>f.onsubmit=e=>{e.preventDefault();const d={};f.querySelectorAll("input,select,textarea").forEach(i=>d[i.id]=i.value.trim());
 send(f.querySelector(".btn"),()=>Shop[f.dataset.send](d),m=>{let s=f.querySelector(".said");if(!s){s=document.createElement("p");s.className="said";s.setAttribute("role","status");f.append(s)}s.textContent=m})});

await Promise.all([tables(),pickups()]);
/* keep half-typed forms if the page reloads in this tab */
try{const K="sweetheart-form",keep=JSON.parse(sessionStorage.getItem(K)||"{}");for(const i in keep)if($(i)&&!/^(od|bd)$/.test(i))$(i).value=keep[i];addEventListener("input",e=>{if(e.target.id&&e.target.id!="pc"){keep[e.target.id]=e.target.value;sessionStorage.setItem(K,JSON.stringify(keep))}})}catch(e){}

drawMenu();drawSix();drawGift();drawBag();route(true);
requestAnimationFrame(frame);
})();

import{i as it}from"./icons-DCiUCEtO.js";import{D as z,t as Me,g as Pe,d as nt,r as Fe,L as v,T as ke,c as rt,b as lt,h as ct}from"./screens-BwOod4n4.js";const fe="/playalong-inflight/",Q=`${fe}demos/tv-game-poc/images/hero/`,dt=`${fe}assets/inflight/`,oe=`${fe}demos/tv-game-poc/images/rails/`,R=[{title:"Family Feud",sub:"S4.E1 · Human Weed Whacker",img:`${v}hero-ff.jpg`,logo:`${v}logo-ff.png`,tags:[0,1,2,3,4,5],game:"fm",desc:"Steve Harvey assumes the hosting duties for this daytime game show in which five members of one family are pitted against five members of another family. Each team’s goal is to guess the results of audience survey questions."},{title:"The 1% Club",sub:"S4.E1 · Human Weed Whacker",img:`${v}hero-1pc.jpg`,tags:[0,1,2,5],game:"pc",desc:"The show begins with 100 contestants, who are then whittled down as they compete to make it to the end and answer a question only 1% of the country can get right."},{title:"Match Game",sub:"Match Game 90 · Betty White Panel",img:`${Q}match-game-hero.png`,logo:`${Q}match-game-logo.png`,tags:[2,3],game:"mg",desc:"Fill in the blank and hope your answer matches the celebrity panel. Six stars, one host, and the funniest write-in wins."},{title:"Card Sharks",sub:"Classic",img:`${Q}card-sharks-hero.jpg`,logo:`${Q}card-sharks-logo.png`,tags:[3],game:"cs",desc:"High card or low card? Call the next draw correctly and the cash keeps stacking — miss it and you reset to zero."}],qe=[{img:`${v}t-ff.jpg`,title:"Family Feud",meta:"S2 E4 • Human Weed Whacker • 45m",tag:"new",game:"fm"},{img:`${v}t-mg.jpg`,title:"Match Game",meta:"S2 E4 • Human Weed Whacker • 45m",tag:"played",game:"mg"},{img:`${v}t-plinko.jpg`,title:"Plinko",meta:"S2 E4 • Human Weed Whacker • 45m",tag:"played"},{img:`${v}t-conc.jpg`,title:"Classic Concentration",meta:"S2 E4 • Human Weed Whacker • 45m",tag:"new"},{img:`${v}t-guess.jpg`,title:"Guess The Word",meta:"S2 E4 • Human Weed Whacker • 45m",tag:"new"}],We=[{img:`${v}show-1.jpg`,title:"Family Feud",meta:"26 seasons",tag:"new",game:"fm"},{img:`${v}show-2.jpg`,title:"Match Game",meta:"4 seasons",tag:"new",game:"mg"},{img:`${v}show-3.jpg`,title:"Who Wants to Be a Millionaire",meta:"3 seasons",tag:"new",game:"wwtbm"},{img:`${v}show-4.jpg`,title:"Stacked",meta:"5 seasons",tag:"new",game:"stacked"},{img:`${v}show-5.jpg`,title:"Card Sharks",meta:"5 seasons",tag:"new",game:"cs"},{img:`${v}show-6.jpg`,title:"Classic Concentration",meta:"5 seasons"},{img:`${oe}the-price-is-right.jpg`,title:"The Price Is Right",meta:"51 seasons"},{img:`${oe}lets-make-a-deal.jpg`,title:"Let’s Make a Deal",meta:"16 seasons"},{img:`${oe}supermarket-sweep.jpg`,title:"Supermarket Sweep",meta:"3 seasons"},{img:`${v}t-plinko.jpg`,title:"Plinko",meta:"2 seasons"}],J=[qe,We],$e=e=>e==="played"?`<span class="ifh-tag ifh-tag--played"><img src="${dt}i-played.svg" width="16" height="16" alt="">Played</span>`:e==="new"?'<span class="ifh-tag">New</span>':"",ft=`
.ifh .ifh-tag { position: absolute; right: 13px; bottom: 13px; z-index: 1; display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 8px; border-radius: 5px; background: #3ddc84; color: #000; font: 400 14px/16px 'Rubik', sans-serif;
  letter-spacing: .3px; text-transform: uppercase; }
.ifh .ifh-tag--played { background: #4ee1ff; }
.ifh .lab-hero { transition: opacity .45s ease; }
.ifh .lab-hero.is-back { opacity: 0; }
.ifh .lab-home__hero, .ifh .lab-home__side img { transition: opacity .35s ease, transform .35s ease; }
.ifh.is-swap .lab-home__hero, .ifh.is-swap .lab-home__side img { opacity: 0; transform: translateX(-24px); }
.ifh .lab-cards { transition: transform .45s cubic-bezier(.3,.9,.3,1); }
/* rails slide under nothing: cut at the menu's edge (12 px of room for a focus ring) */
.ifh [data-start], .ifh [data-rail] > *, .ifh .lab-dots i { cursor: pointer; }
.ifh .lab-page { clip-path: inset(-3000px -3000px -3000px -12px); }   /* only the left edge: the page moves up and down a long way */
/* the page moving between the hero and the rails: quick, with a small spring at the end */
.ifh [data-scroll] { transition: transform .5s cubic-bezier(.22,1.18,.36,1); }
.ifh .lab-dots i { transition: all .25s ease; }
.ifh .lab-shows .lab-new { display: none; }
/* every slide keeps the first one's layout: the description holds three lines' room (95 px trimmed),
   so a shorter one does not pull the button, the band's rails and the page up */
.ifh .lab-home__top { flex: none; height: 466px; }
.ifh .lab-home__copy p { height: 95px; overflow: hidden; }
`;let _e=!1;function Ie(e){e.querySelectorAll(".lab-rail__i").forEach((t,a)=>{a===3?t.style.top=`${246+2*90}px`:a>1&&t.remove()})}function Oe(e){if(!_e){const s=document.createElement("style");s.textContent=ft,document.head.appendChild(s),_e=!0}const t=document.createElement("div");t.className=`lab-stage fs-${z.focusStyle} ifh`;for(const[s,n]of Object.entries(Me(z)))t.style.setProperty(s,n);const a=s=>`<div class="lab-card"><span class="lab-card__img"><img src="${s.img}" alt="">${$e(s.tag)}</span>
      <b>${s.title}</b><span>${s.meta}</span></div>`,i=s=>`<div class="lab-show"><span class="lab-show__img"><img src="${s.img}" alt="">${$e(s.tag)}</span>
      <span class="lab-show__t"><b>${s.title}</b><span>${s.meta}</span></span></div>`;t.innerHTML=`${Pe(z.bg)}
    <img class="lab-hero" data-role="hero-a" alt=""><img class="lab-hero is-back" data-role="hero-b" alt=""><div class="lab-hero-scrim"></div>
    ${nt()}
    ${Fe(0)}
    <main class="lab-page lab-home" data-scroll>
      <div class="lab-home__top">
        <div class="lab-home__hero" data-role="copy"></div>
        <div class="lab-home__side"><img data-role="logo" alt=""><span class="lab-dots" data-role="dots">${R.map(()=>"<i></i>").join("")}</span></div>
      </div>
      <section class="lab-rail-sec"><h3>Trending</h3><div class="lab-cards" data-rail="0">${qe.map(a).join("")}</div></section>
      <section class="lab-rail-sec lab-shows lab-shows--vertical"><h3>TV Shows</h3><div class="lab-cards" data-rail="1">${We.map(i).join("")}</div></section>
    </main>`,Ie(t);const o=s=>t.querySelector(s),r=o("[data-role=hero-a]"),m=o("[data-role=hero-b]"),y=o("[data-role=copy]"),l=o("[data-role=logo]"),d=[...o("[data-role=dots]").children],f=o(".lab-page"),w=t.querySelector(".lab-band"),x=[...t.querySelectorAll("[data-rail]")],M=s=>[...x[s].children];let k=0,p=0;const g=[0,0];let F=r,q=m;function G(s=!1){const n=R[k];if(y.innerHTML=`<div class="lab-tags">${n.tags.map(h=>`<span class="lab-tag">${ke[h][0].replace("<svg",'<svg width="24" height="24"')}${ke[h][1]}</span>`).join("")}</div>
      <div class="lab-home__copy"><h1 class="lab-display">${n.title}</h1><h2>${n.sub}</h2><p>${n.desc}</p></div>
      <div>${rt("primary","Play Now","Play","data-start")}</div>`,l.src=n.logo??"",l.style.visibility=n.logo?"":"hidden",d.forEach((h,b)=>h.classList.toggle("is-on",b===k)),s){F.src=n.img;return}q.src=n.img,q.classList.remove("is-back"),F.classList.add("is-back"),[F,q]=[q,F]}function c(){var h,b;t.querySelectorAll(".is-f").forEach(_=>_.classList.remove("is-f")),p===0?(h=y.querySelector("[data-start]"))==null||h.classList.add("is-f"):(b=M(p-1)[g[p-1]])==null||b.classList.add("is-f");const s=[...t.querySelectorAll(".lab-rail-sec")];let n=0;if(p>1){const _=s[p-1];n=Math.max(_.offsetTop-s[0].offsetTop,_.offsetTop+_.offsetHeight-1016)}f.style.transform=n?`translateY(${-n}px)`:"",w.style.transform=n?`translateY(${-n}px)`:"",p>0&&$(p-1,450)}function $(s,n){const h=M(s),b=h[g[s]],_=1664,P=b.offsetLeft+b.offsetWidth,ve=Math.max(0,P-_);x[s].style.transition=`transform ${n}ms cubic-bezier(.12,.8,.2,1)`,x[s].style.transform=ve?`translateX(${-ve}px)`:""}function j(s){const n=((k+s)%R.length+R.length)%R.length;n!==k&&(t.classList.add("is-swap"),setTimeout(()=>{k=n,G(),c(),t.classList.remove("is-swap")},220))}function Y(){const s=p===0?R[k].game:J[p-1][g[p-1]].game;s?e.onPlay(s):e.onInfo(`${J[p-1][g[p-1]].title} isn’t part of this demo`)}let B=Date.now();if(e.autoSlide){const s=e.autoSlide;window.setInterval(()=>{!t.isConnected||p!==0||t.offsetParent===null||Date.now()-B<s||t.getBoundingClientRect().bottom<0||t.getBoundingClientRect().top>innerHeight||j(1)},s)}function Z(s){if(B=Date.now(),s==="ArrowLeft"||s==="ArrowRight"){const n=s==="ArrowLeft"?-1:1;if(p===0)j(n);else{const h=p-1;g[h]=Math.max(0,Math.min(J[h].length-1,g[h]+n)),c()}}else s==="ArrowDown"?p<J.length&&(p++,c()):s==="ArrowUp"?p>0&&(p--,c()):s==="Enter"&&Y()}return t.addEventListener("click",s=>{const n=s.target;if(B=Date.now(),n.closest("[data-start]")){p=0,c(),Y();return}const h=n.closest(".lab-dots i");if(h){const P=d.indexOf(h);P>=0&&P!==k&&j(P-k);return}const b=n.closest("[data-rail] > *");if(!b)return;const _=x.indexOf(b.parentElement);p=_+1,g[_]=M(_).indexOf(b),c(),Y()}),G(!0),c(),{el:t,key:Z,reset(){k=0,p=0,g[0]=g[1]=0,G(!0),m.classList.add("is-back"),r.classList.remove("is-back"),F=r,q=m,x.forEach(s=>{s.style.transition="none",s.style.transform=""}),c()},focusPoint(){const s=t.querySelector(".is-f");if(!s)return null;const n=s.getBoundingClientRect(),h=t.getBoundingClientRect(),b=h.width/1920||1;return[(n.left-h.left+n.width/2)/b,(n.top-h.top+n.height/2)/b]},glideTo(s,n,h){p=s+1,g[s]=n,c(),$(s,h)},top(s){p=0,g[0]=g[1]=0,x.forEach(n=>{n.style.transition=`transform ${s}ms cubic-bezier(.3,.9,.3,1)`,n.style.transform=""}),c()},drag(s,n,h,b="cubic-bezier(.4,0,.6,1)"){x[s].style.transition=`transform ${h}ms ${b}`,x[s].style.transform=`translateX(${n}px)`}}}const pt="/playalong-inflight/assets/",pe=`${pt}trophies/`,ht=e=>`<img class="lab-rw__glow" src="${pe}glow-${e}.png" alt="">`,H=(e,t)=>ht(e)+`<span class="lab-rw__art">${lt(`${pe}badges.png`,t,200)}</span>`,mt="Badges you earn through your progress",xe=[{name:"First Step",logo:"ff",art:H("gold",[-13.38,-12.85,373.72,245.67])},{name:"Quick Thinker",logo:"ff",art:H("b-blue",[-136.74,-19.39,373.72,256.67])},{name:"Match Maker",logo:"mg",art:H("b-gold",[-247.85,-8.1,360.04,222.19])},{name:"Puzzle Pro",logo:"1pc",art:H("b-gold",[-10.54,-121.41,351.98,242.64])},{name:"Brainiac",logo:"1pc",art:H("b-gold",[-231.35,-100,338.09,208.64])},{name:"Survey Says",logo:"ff",art:H("b-purple",[-136.82,-139.32,373.72,265.35])}],Se=[4,5],ee=9,ut=`
.ifc .lab-rw-grid { transition: opacity .25s ease, transform .25s ease; }
.ifc .lab-rw-grid.is-out { opacity: 0; transform: translateY(16px); }
.ifc .lab-rw { animation: ifc-in .45s cubic-bezier(.3,.9,.3,1) both; }
@keyframes ifc-in { from { opacity: 0; transform: translateY(24px); } }
.ifc .lab-rw__art, .ifc .lab-rw__glow { transition: filter .6s ease, opacity .6s ease; }
.ifc .is-locked .lab-rw__art, .ifc .is-locked .lab-rw__glow { filter: grayscale(1) brightness(.45) blur(2px); opacity: .55; }
.ifc .is-locked b { color: var(--text-dim); }
.ifc-lock { position: absolute; left: 50%; top: 144px; width: 96px; height: 96px; margin: -48px 0 0 -48px; border-radius: 50%;
  display: grid; place-items: center; background: rgba(10,22,99,.85); color: #fff; box-shadow: 0 0 0 2px rgba(255,255,255,.25); z-index: 2; }
.ifc-lock.is-off { animation: ifc-lock-off .45s cubic-bezier(.4,0,1,1) forwards; }
@keyframes ifc-lock-off { 30% { transform: scale(1.18) rotate(-8deg); } to { transform: scale(.2) rotate(12deg); opacity: 0; } }
.ifc-flash { position: absolute; left: 50%; top: 144px; width: 340px; height: 340px; margin: -170px 0 0 -170px; border-radius: 50%; z-index: 1;
  background: radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(255,226,140,.55) 30%, rgba(255,226,140,0) 65%);
  animation: ifc-flash .8s ease-out forwards; pointer-events: none; }
@keyframes ifc-flash { from { transform: scale(.2); opacity: 1; } to { transform: scale(1.6); opacity: 0; } }
.ifc .is-unlocking .lab-rw__art { animation: ifc-pop .7s cubic-bezier(.3,1.5,.4,1) both; }
@keyframes ifc-pop { from { transform: scale(.6); } }
.ifc .is-unlocking .lab-rw__glow { animation: ifc-glow 1.2s ease-out both; }
@keyframes ifc-glow { from { transform: scale(.5) rotate(-30deg); opacity: 0; } }
.ifc .is-unlocking { box-shadow: inset 0 0 0 6px #4ee1ff, 0 0 60px rgba(78,225,255,.45); }
.ifc-new { position: absolute; right: 22px; top: 22px; padding: 6px 14px; border-radius: 8px; background: #3ddc84; color: #000;
  font: 500 22px/1 'Rubik', sans-serif; animation: ifc-new .5s cubic-bezier(.3,1.6,.4,1) both; z-index: 2; }
@keyframes ifc-new { from { transform: scale(0); opacity: 0; } }
.ifc .lab-count b { display: inline-block; }
.ifc .lab-count b.is-roll { animation: ifc-roll .5s cubic-bezier(.3,1.5,.4,1); }
@keyframes ifc-roll { 40% { transform: translateY(-10px) scale(1.2); color: #ffd34d; } }
`;let Ee=!1;function gt(){if(!Ee){const d=document.createElement("style");d.textContent=ut,document.head.appendChild(d),Ee=!0}const e=document.createElement("div");e.className=`lab-stage fs-${z.focusStyle} ifc`;for(const[d,f]of Object.entries(Me(z)))e.style.setProperty(d,f);e.innerHTML=`${Pe(z.bg)}${Fe(3)}
    <main class="lab-page">
      <div class="lab-row lab-row--between lab-row--top">${ct("Trophy Cabinet",mt)}
        <div class="lab-count"><img src="${v}star.png" alt=""><span><b data-role="n">${ee}/24</b><em>Unlocked</em></span></div></div>
      <div class="lab-rw-grid" data-role="grid"></div>
    </main>`,Ie(e);const t=e.querySelector("[data-role=grid]"),a=e.querySelector("[data-role=n]");let i=[],o=ee;const r=(d,f)=>i.push(window.setTimeout(f,d));function m(){t.innerHTML=xe.map((d,f)=>{const w=Se.includes(f);return`<div class="lab-rw${w?" is-locked":""}" style="animation-delay:${f*60}ms">
        ${d.art}<img class="lab-rw__logo" src="${pe}logo-${d.logo}.png" alt="">
        ${w?`<span class="ifc-lock">${it("Lock Filled",48)}</span>`:""}
        <b>${w?"Locked":d.name}</b></div>`}).join(""),t.classList.remove("is-out")}function y(d){const f=t.children[d],w=f.querySelector(".ifc-lock");w.classList.add("is-off"),r(300,()=>{w.remove(),f.classList.remove("is-locked"),f.classList.add("is-unlocking"),f.insertAdjacentHTML("beforeend",'<span class="ifc-flash"></span><span class="ifc-new">NEW</span>'),f.querySelector("b").textContent=xe[d].name,o+=1,a.textContent=`${o}/24`,a.classList.remove("is-roll"),a.offsetWidth,a.classList.add("is-roll")})}function l(){o=ee,a.textContent=`${o}/24`,m(),Se.forEach((d,f)=>r(1300+f*2e3,()=>y(d))),r(6200,()=>{t.classList.add("is-out"),r(260,l)})}return m(),{el:e,start(){this.stop(),l()},stop(){i.forEach(d=>window.clearTimeout(d)),i=[],o=ee,a.textContent=`${o}/24`,m()}}}const bt=96,je=450,wt=`
.tp-dot, .tp-ring { position: fixed; left: 0; top: 0; z-index: 2147483647; pointer-events: none;
  border-radius: 50%; box-sizing: border-box; }
.tp-dot { background: rgba(255,255,255,.22); border: 2px solid rgba(255,255,255,.75);
  box-shadow: 0 0 0 1px rgba(0,0,0,.18), 0 4px 18px rgba(0,0,0,.35);
  transition: opacity .15s, scale .12s ease-out, background-color .12s; scale: 1; opacity: 0; }
.tp-dot.is-on { opacity: 1; }
.tp-dot.is-down { scale: .82; background-color: rgba(255,255,255,.42); }
.tp-ring { border: 3px solid rgba(255,255,255,.85); animation: tp-ring ${je}ms cubic-bezier(.2,.7,.3,1) forwards; }
@keyframes tp-ring { from { scale: .6; opacity: .9; } to { scale: 1.9; opacity: 0; } }
.tp-hide, .tp-hide * { cursor: none !important; }
`,yt=new URLSearchParams(location.search).has("mouse");function Le(e,t,a){if(!e.getElementById("tp-css")){const l=e.createElement("style");l.id="tp-css",l.textContent=wt,e.head.appendChild(l)}const i=e.createElement("div");i.className="tp-dot",e.body.appendChild(i),t.classList.add("tp-hide");const o=(l,d,f)=>{const w=bt*a();l.style.width=l.style.height=`${w}px`,l.style.translate=`${d-w/2}px ${f-w/2}px`},r=(l,d)=>{const f=e.createElement("div");f.className="tp-ring",o(f,l,d),e.body.appendChild(f),setTimeout(()=>f.remove(),je+50)};t.addEventListener("pointermove",l=>{l.pointerType!=="touch"&&(o(i,l.clientX,l.clientY),i.classList.add("is-on"))}),t.addEventListener("pointerdown",l=>{l.pointerType!=="touch"&&(o(i,l.clientX,l.clientY),i.classList.add("is-on","is-down")),r(l.clientX,l.clientY)});const m=()=>i.classList.remove("is-down");t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m);const y=()=>i.classList.remove("is-on","is-down");t.addEventListener("pointerleave",y),t.addEventListener("pointerover",l=>{l.target.tagName==="IFRAME"&&y()})}function vt(e){if(yt)return;Le(document,e,()=>e.getBoundingClientRect().width/1920);const t=a=>{const i=()=>{try{const o=a.contentDocument;if(!(o!=null&&o.body)||o.getElementById("tp-css"))return;Le(o,o.documentElement,()=>1)}catch{}};a.addEventListener("load",i),i()};e.querySelectorAll("iframe").forEach(t)}const C="/playalong-inflight/";document.documentElement.style.setProperty("--if-loader-bg",`url(${C}assets/inflight/loader-bg.jpg)`);const W=`${C}assets/inflight/`,D=`${C}demos/tv-game-poc/index.html?nosplash`,he=`${C}demos/stack-it.html`,Te=[{id:"wwtbm",name:"Who Wants to Be a Millionaire",short:"Millionaire",tile:"millionaire",input:"Multiple choice A–D",blurb:"Lock in your answer before the contestant does. Fifteen questions, one seat, no lifelines needed."},{id:"pc",name:"The 1% Club",short:"The 1% Club",tile:"onepercent",input:"Multiple choice · numbers · free text",blurb:"Logic puzzles any passenger can try — and one only 1% get right. A perfect fit for a long sector.",demo:{src:D,go:"pc-press"}},{id:"fm",name:"Family Feud — Fast Money",short:"Fast Money",tile:"feud",input:"Free text · voice when online",blurb:"Five survey questions against the clock. Type the top answer before the family on screen says it.",demo:{src:D,go:"fm-p1"}},{id:"stacked",name:"Stacked",short:"Stacked",tile:"stacked",input:"Up / down ordering",blurb:"Put six answers in the order the survey did. A few taps — made for the seatback.",demo:{src:he}}],kt=(e,t,a="")=>`<figure class="if-photo ${a}"><img src="${W}photos/${e}.jpg" alt="${t}" loading="lazy"
    onerror="this.remove()"></figure>`,U=(e,t="")=>`
  <div class="if-seat ${t}">
    <div class="if-seat__back">
      <div class="if-seat__screen">${e.startsWith("<")?e:`<img src="${W}screens/${e}.jpg" alt="">`}</div>
    </div>
  </div>`,S={src:`${W}photos/seatback.jpg`,w:1672,h:941,quad:[194,224,844,230,851,595,192.4,606.4]},ne=1920,re=1080,$t=6,Be=(e,t)=>{const a=(e[0]+e[2]+e[4]+e[6])/4,i=(e[1]+e[3]+e[5]+e[7])/4;return e.map((o,r)=>o+Math.sign(o-(r%2?i:a))*t)},Re=(()=>{const e=Be(S.quad,2),t=[0,1,2,3].map(a=>`${e[a*2]}px ${e[a*2+1]}px`);return`polygon(evenodd, 0 0, ${S.w}px 0, ${S.w}px ${S.h}px, 0 ${S.h}px, 0 0, ${t.join(", ")}, ${t[0]})`})(),_t=[[70,40,260,"255,176,112",7,0],[600,22,120,"255,190,130",5.5,-2],[1096,18,90,"255,190,130",6.5,-4],[1062,150,110,"255,170,110",8,-1],[840,94,150,"90,150,255",6,-3],[935,74,90,"110,170,255",4.5,-1.5],[1162,712,120,"255,170,110",7.5,-5]],xt=[[1026,356,132,124,5.1,"90,130,255"],[1252,356,168,134,6.3,"150,110,255"],[1572,322,100,168,5.7,"80,180,230"]],St=(()=>{let e=11;const t=()=>(e=e*16807%2147483647)/2147483647,a=["255,196,140","255,176,112","120,160,255","170,140,255","255,220,180"];return Array.from({length:14},()=>{const i=14+t()*46,o=t()*1672,r=t()*620,m=a[Math.floor(t()*a.length)],y=(t()-.5)*60,l=-10-t()*40;return`<span class="if-sp__bokeh" style="left:${(o-i/2).toFixed(0)}px;top:${(r-i/2).toFixed(0)}px;width:${i.toFixed(0)}px;height:${i.toFixed(0)}px;background:radial-gradient(closest-side,rgba(${m},.55),rgba(${m},.4) 60%,rgba(${m},0));filter:blur(${(1.5+i/14).toFixed(1)}px);--dx:${y.toFixed(0)}px;--dy:${l.toFixed(0)}px;animation-duration:${(14+t()*12).toFixed(1)}s;animation-delay:${(-t()*26).toFixed(1)}s"></span>`}).join("")})(),Et=`<div class="if-sp__lights" aria-hidden="true" style="clip-path:${Re}">${_t.map(([e,t,a,i,o,r])=>`<i style="left:${e-a}px;top:${t-a}px;width:${2*a}px;height:${2*a}px;background:radial-gradient(closest-side,rgba(${i},.8),rgba(${i},.3) 45%,rgba(${i},0));animation-duration:${o}s;animation-delay:${r}s"></i>`).join("")}${xt.map(([e,t,a,i,o,r])=>`<b style="left:${e}px;top:${t}px;width:${a}px;height:${i}px;background:rgba(${r},.2);animation-duration:${o}s"></b>`).join("")}${St}</div>`,Ae=(e,t="",a="")=>`
  <div class="if-sp ${t}" data-sp>
    <div class="if-sp__box">
      <img class="if-sp__img" src="${S.src}" alt="An aircraft seatback with its screen" width="${S.w}" height="${S.h}">
      ${Et}
      <div class="if-sp__screen" style="width:${ne}px;height:${re}px">${e}<div class="if-sp__glass"></div></div>
      <img class="if-sp__bezel" src="${S.src}" alt="" width="${S.w}" height="${S.h}" style="clip-path:${Re}">
      ${a?`<div class="if-sp__over" style="width:${ne}px;height:${re}px">${a}</div>`:""}
    </div>
  </div>`;function Lt(e,t,a){const[i,o,r,m,y,l,d,f]=a,w=(r+y-(i+d))/(2*e),x=(d+y-(i+r))/(2*t),M=(m+l-(o+f))/(2*e),k=(f+l-(o+m))/(2*t),p=(i+r+y+d)/4-w*e/2-x*t/2,g=(o+m+l+f)/4-M*e/2-k*t/2;return`matrix(${w},${M},${x},${k},${p},${g})`}const Tt=e=>`<div class="if-app" data-app="${e}">
  <div class="if-demo__home" data-role="home"></div>
  <iframe data-role="frame" title="PlayAlong demo" allow="autoplay; fullscreen" tabindex="0" hidden></iframe>
  <div class="if-demo__loading" data-role="loading" hidden><img src="${C}assets/loading/loader.png" alt="Loading"></div>
  <div class="if-demo__toast" data-role="toast" hidden></div>
</div>`,At=`
<header class="if-nav">
  <a class="if-brand" href="#top"><img class="if-brand__logo" src="${C}assets/flows/logo.svg" alt="PlayAlong" width="124" height="28"><em class="if-brand__tag">In-flight</em></a>
  <nav class="if-nav__links">
    <a href="#how">How it works</a><a href="#games">Games</a><a href="#airline">For airlines</a>
  </nav>
  <a class="if-btn if-btn--small if-nav__cta" href="#demo">Play the demo<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M4 10 10 4M5 4h5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
</header>

<main id="top">
  <section class="if-hero">
    <div class="if-hero__art">${Ae(`<img src="${W}screens/home.jpg" alt="PlayAlong home screen">
      <div class="if-attract" data-role="attract" aria-hidden="true"></div>`,"if-sp--hero",'<span class="if-touch" data-role="touch"></span>')}</div>
    <div class="if-hero__copy if-reveal">
      <p class="if-eyebrow">PlayAlong for in-flight entertainment</p>
      <h1>Game night<br>at 35,000 feet.</h1>
      <p class="if-lead">The game shows passengers already love and now they play along from the seatback.
        Built for the cabin.</p>
      <div class="if-actions">
        <a class="if-btn" href="#demo">Play the demo</a>
        <a class="if-btn if-btn--ghost" href="#how">See how it works</a>
      </div>
    </div>
  </section>

  <section class="if-statement if-reveal">
    <h2>They watch it.<br><span>Now they play it.</span></h2>
    <div class="if-stats">
      <div class="if-stat"><b>Licensed</b><span>Real game-show formats, ready to play — Family Feud, Card Sharks, Match Game, The 1% Club, Millionaire, Stacked</span></div>
      <div class="if-stat"><b>Standalone</b><span>A self-contained app with its own autonomous onboard server — ready to fly</span></div>
    </div>
  </section>

  <section class="if-section" id="how">
    <header class="if-head if-reveal">
      <p class="if-eyebrow">How it works</p>
      <h2>Watch the episode.<br>Answer before the contestant.</h2>
      <p class="if-lead">Every episode carries its own game. The questions open at the moment the host asks them,
        the passenger answers on the seatback, and the show tells them if they were right.</p>
    </header>
    <ol class="if-steps">
      <li class="if-step if-reveal">
        ${U("home")}
        <h3><i>1</i>Pick a show</h3><p>A home screen of formats people know — no rules to read, no tutorial.</p>
      </li>
      <li class="if-step if-reveal">
        ${U("details")}
        <h3><i>2</i>Play along with the episode</h3><p>Answer with a tap the moment the host asks — the show tells you if you were right.</p>
      </li>
      <li class="if-step if-reveal">
        ${U("badges")}
        <h3><i>3</i>Earn something for it</h3><p>Spotlights and badges — progress that can follow the passenger to the next flight.</p>
      </li>
    </ol>
  </section>

  <section class="if-section if-section--games" id="games">
    <header class="if-head if-reveal">
      <p class="if-eyebrow">The demo line-up</p>
      <h2>Four formats. One seat.</h2>
      <p class="if-lead">Each game asks in a different way, so every input a seatback offers gets used — and none needs a keyboard you have to hunt on.</p>
    </header>
    <div class="if-games">
      ${Te.map(e=>`
      <article class="if-game if-reveal" data-game="${e.id}">
        <div class="if-game__art"><img src="${W}logos/${e.tile}.png" alt="${e.name} logo" loading="lazy"></div>
        <div class="if-game__body">
          <p class="if-game__input">${e.input}</p>
          <h3>${e.name}</h3>
          <p>${e.blurb}</p>
          ${e.demo?`<a class="if-link" href="#demo" data-play="${e.id}">Play ${e.short} →</a>`:'<span class="if-soon">Demo build in progress</span>'}
        </div>
      </article>`).join("")}
    </div>
  </section>

  <section class="if-section if-section--split if-section--flip" id="missions">
    <div class="if-split__media if-reveal">${U('<iframe class="if-missions__live" data-role="missions" title="A mission: the tracker fills as episodes are played" tabindex="-1" loading="lazy"></iframe>',"if-seat--solo")}</div>
    <div class="if-split__copy if-reveal">
      <p class="if-eyebrow">Missions</p>
      <h2>A reason to play<br>one more episode.</h2>
      <p class="if-lead">Play every episode of a mission before it ends — and win the reward.</p>
    </div>
  </section>

  <section class="if-duo" id="together">
    <figure class="if-duo__photo"><img src="${W}photos/duo.jpg" alt="Two passengers in neighbouring seats playing Fast Money" loading="lazy"></figure>
    <div class="if-duo__copy if-reveal">
      <p class="if-eyebrow">Play together</p>
      <h2>Your row is the studio audience.</h2>
      <p class="if-lead">Every seat plays the same episode on its own screen, at its own pace. Scores line up across the row
        and the cabin — so the couple in 23A and 23B finally have something to argue about.</p>
      <ul class="if-pills"><li>Seat vs seat</li><li>Cabin leaderboard</li><li>Family game on a long-haul</li></ul>
      <p class="if-note">Proposal: the cabin leaderboard runs over the aircraft’s own network, with no internet needed.</p>
    </div>
  </section>

  <section class="if-section if-section--split" id="seatback">
    <div class="if-split__media if-reveal">${kt("hands","A passenger at a window seat playing Stacked on the seatback by touch","if-photo--shot")}</div>
    <div class="if-split__copy if-reveal">
      <p class="if-eyebrow">Built for the seatback</p>
      <h2>Made for TV.<br>Tuned for the seat.</h2>
      <p class="if-lead">PlayAlong was built for the big screen. For airlines it comes as a dedicated version,
        tuned for comfortable play on a seatback touchscreen.</p>
    </div>
  </section>

  <section class="if-section if-section--offline" id="offline">
    <figure class="if-photo if-offline__photo">
      <video src="${W}photos/aircraft.mp4" poster="${W}photos/aircraft-poster.jpg" muted loop playsinline autoplay preload="auto"
        aria-label="An aircraft above the clouds at blue hour" data-role="aircraft"></video>
    </figure>
    <div class="if-offline__inner">
      <header class="if-head if-reveal">
        <p class="if-eyebrow">Connectivity</p>
        <h2>Plays in the air.<br><span>With or without the link.</span></h2>
        <p class="if-lead">The in-flight build is a standalone app with its own autonomous server on board: episodes, games and
          scores never leave the aircraft. When there is a link the extras switch on; when there isn’t, the passenger never notices a missing game.</p>
      </header>
      <div class="if-table if-reveal" role="table">
        <div class="if-table__row if-table__row--head" role="row"><span>Feature</span><span>No connection</span><span>Connected</span></div>
        <div class="if-table__row" role="row"><span>Episodes and every round</span><b class="ok">Plays</b><b class="ok">Plays</b></div>
        <div class="if-table__row" role="row"><span>Answer checking</span><b class="ok">On the screen</b><b class="ok">On the screen</b></div>
        <div class="if-table__row" role="row"><span>Score, spotlights, badges</span><b class="ok">Kept on board</b><b class="ok">Synced live</b></div>
        <div class="if-table__row" role="row"><span>Voice answers</span><b class="no">Off</b><b class="ok">On</b></div>
        <div class="if-table__row" role="row"><span>Sign in via paired phone</span><b class="no">After landing</b><b class="ok">On</b></div>
        <div class="if-table__row" role="row"><span>Cabin and global leaderboards</span><b class="no">Cabin only</b><b class="ok">Both</b></div>
      </div>
      <p class="if-note if-reveal">The onboard server checks answers and keeps scores; voice, accounts and global leaderboards wait for a link.</p>
    </div>
  </section>

  <section class="if-section if-section--split if-section--flip" id="airline">
    <div class="if-split__media if-reveal">${U('<div class="if-cabinet" data-role="cabinet"></div>',"if-seat--solo")}</div>
    <div class="if-split__copy if-reveal">
      <p class="if-eyebrow">For airlines</p>
      <h2>Your brand.<br>Your rewards.</h2>
      <p class="if-lead">Styled in the airline’s colours, with trophies that can feed the loyalty programme.</p>
    </div>
  </section>

  <section class="if-section if-section--platform if-reveal">
    <p class="if-eyebrow">The platform it is made for</p>
    <blockquote>“The seatback stops being a product it buys from an IFE vendor and becomes a surface it designs.”</blockquote>
    <p class="if-cite">Ralph Wagner, CEO of Axinom, on the Connected Seatback Platform with Rosen Aviation — APEX, October 2026</p>
    <div class="if-facts">
      <div><b>11–97″</b><span>displays, built to the airline’s spec</span></div>
      <div><b>8 TB</b><span>of content each display can hold</span></div>
      <div><b>Wi-Fi</b><span>to every screen; only power is wired</span></div>
      <div><b>Edge cache</b><span>keeps content playing when the link drops</span></div>
    </div>
  </section>

  <section class="if-section if-section--demo" id="demo">
    <header class="if-head if-reveal">
      <p class="if-eyebrow">Try it</p>
      <h2>Take the seat.</h2>
      <p class="if-lead">The demo runs as it would on board: pick a show on the home screen and play along.</p>
    </header>
    <div class="if-demo__tabs if-reveal" role="tablist">
      <button type="button" data-play="home" aria-selected="true">Home</button>
      ${Te.map(e=>`<button type="button" data-play="${e.id}"${e.demo?"":" disabled"}>${e.short}${e.demo?"":"<small>soon</small>"}</button>`).join("")}
    </div>
    <div class="if-demo__shot if-reveal">
      ${Ae(Tt("inline"),"if-sp--live")}
      <button type="button" class="if-demo__mute" data-role="mute" aria-label="Mute" title="Mute"></button>
      <button type="button" class="if-demo__play" data-role="play" aria-label="Open full screen" title="Open full screen">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
    </div>
    <p class="if-demo__hint">Click or tap the screen, or use <kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> <kbd>Enter</kbd> · <kbd>Esc</kbd> back</p>
  </section>
</main>

<div class="if-player" data-role="player" hidden>
  <div class="if-tablet" data-role="tablet">
    <div class="if-tablet__screen" data-role="screen">
      <div class="if-tablet__fit" data-role="fit">
      </div>
    </div>
  </div>
  <button type="button" class="if-player__mute" data-role="mute" aria-label="Mute" title="Mute"></button>
  <button type="button" class="if-player__close" data-role="close" aria-label="Close the demo">×</button>
  <p class="if-player__hint"><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> move · <kbd>Enter</kbd> OK · <kbd>Esc</kbd> back · or click</p>
</div>

<footer class="if-foot">
  <p>PlayAlong TV · in-flight concept · demo build, 2026.</p>
  <p>Show titles and artwork belong to their owners and appear here to illustrate the product.</p>
</footer>`,u=document.getElementById("inflight");u.innerHTML=At;const Ct=Lt(ne,re,Be(S.quad,$t)),He=[...u.querySelectorAll("[data-sp]")];He.forEach(e=>e.querySelectorAll(".if-sp__screen, .if-sp__over").forEach(t=>{t.style.transform=Ct}));const De=()=>He.forEach(e=>{const t=e.querySelector(".if-sp__box");t.style.transform=`scale(${e.clientWidth/S.w})`});new ResizeObserver(De).observe(document.body);De();const le=u.querySelector("[data-role=attract]"),O=u.querySelector("[data-role=touch]"),Mt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,T=Oe({onPlay:()=>{},onInfo:()=>{}});le.appendChild(T.el);let ce=!1,de=0;const A=e=>new Promise(t=>setTimeout(t,e));function Ce(e,t=600,a="cubic-bezier(.3,.9,.3,1)"){e&&(O.style.transition=`transform ${t}ms ${a}, opacity .25s ease`,O.style.transform=`translate(${e[0]}px, ${e[1]}px)`)}async function V(e,t,a,i=340){Ce(e,260),O.style.opacity="1",await A(280),O.classList.add("is-down"),Ce(t,i,"cubic-bezier(.4,0,.6,1)"),a(),await A(i+30),O.classList.remove("is-down"),O.style.opacity="0"}async function Pt(){const e=++de,t=()=>ce&&e===de;for(T.reset(),O.style.opacity="0";t();){if(await A(600),!t())return;for(let r=0;r<4&&t();r++)await V([1500,380],[900,380],()=>T.key("ArrowRight")),await A(800);if(!t()||(await V([1100,900],[1100,380],()=>T.glideTo(1,0,400),300),await A(450),!t()))return;const a="cubic-bezier(.08,.82,.17,1)",i=T.focusPoint(),o=i?i[1]:700;if(await V([1650,o],[800,o],()=>T.drag(1,-1150,1400,a),240),await A(1e3),!t()||(await V([500,o],[1350,o],()=>T.drag(1,-60,1200,a),240),await A(700),!t()))return;T.glideTo(1,0,350);for(let r=0;r<3&&t();r++)await A(260),T.key("ArrowRight");if(await A(1200),!t())return;await V([1100,380],[1100,900],()=>T.top(500),300),await A(600)}}Mt||(le.classList.add("is-ready"),new IntersectionObserver(([e])=>{ce=e.isIntersecting,ce?Pt():de++},{threshold:.3}).observe(le.closest(".if-hero")));const ze=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting&&(t.target.classList.add("is-in"),ze.unobserve(t.target))},{threshold:.15});u.querySelectorAll(".if-reveal").forEach(e=>ze.observe(e));const Ft=u.querySelector(".if-nav"),Ne=()=>Ft.classList.toggle("is-solid",window.scrollY>40);window.addEventListener("scroll",Ne,{passive:!0});Ne();const me={pc:{name:"The 1% Club",src:D,go:"pc-press"},fm:{name:"Family Feud — Fast Money",src:D,go:"fm-p1"},stacked:{name:"Stacked",src:he},mg:{name:"Match Game",src:D,go:"mg-panel"},cs:{name:"Card Sharks",src:D,go:"cs-answer"},wwtbm:null},qt=18;{const e=`${C}demos/streams/stacked.mp4`;fetch(e,{method:"HEAD"}).then(t=>{t.ok&&(t.headers.get("content-type")??"").startsWith("video")&&(me.stacked.src=`${he}?video=${encodeURIComponent(e)}&t=90`)}).catch(()=>{})}{const e=`${C}demos/streams/wwtbam.mp4`;fetch(e,{method:"HEAD"}).then(t=>{var o;if(!t.ok||!(t.headers.get("content-type")??"").startsWith("video"))return;me.wwtbm={name:"Who Wants to Be a Millionaire",src:`${C}demos/millionaire.html`};const a=u.querySelector(".if-demo__tabs [data-play=wwtbm]");a&&(a.disabled=!1,(o=a.querySelector("small"))==null||o.remove());const i=u.querySelector(".if-game[data-game=wwtbm] .if-soon");i==null||i.insertAdjacentHTML("afterend",'<a class="if-link" href="#demo" data-play="wwtbm">Play Millionaire →</a>'),i==null||i.remove()}).catch(()=>{})}function Wt(e,t){const a=c=>e.querySelector(`[data-role=${c}]`),i=a("home"),o=a("frame"),r=a("loading"),m=a("toast"),y=()=>{var c;return(c=o.contentWindow)==null?void 0:c.catalogFlow};let l="home",d=0,f=0,w=0;const x=c=>{c.classList.remove("if-fade"),c.offsetWidth,c.classList.add("if-fade")},M=()=>{r.hidden||r.classList.contains("is-out")||(r.classList.add("is-out"),w=window.setTimeout(()=>{r.hidden=!0,r.classList.remove("is-out")},500))},k=c=>{window.clearTimeout(w),r.classList.remove("is-out"),r.hidden=!c},p=Oe({onPlay:c=>F(c),onInfo:c=>q(c),autoSlide:6e3});i.appendChild(p.el);function g(){l="home",window.clearInterval(d),o.hidden=!0,o.removeAttribute("src"),o.onload=null,k(!1),i.hidden=!1,x(i),t(l)}function F(c){if(c==="home"){g();return}const $=me[c];if($===null){q("Who Wants to Be a Millionaire — coming to the demo soon");return}if(!$)return;l=c,m.hidden=!0,i.hidden=!0,o.hidden=!1,window.clearInterval(d),k(!0),r.classList.remove("from-black"),r.offsetWidth,r.classList.add("from-black");const j=Date.now();o.src=$.go?`${$.src}&go=${$.go}&lead=${$.lead??qt}`:$.src,o.onload=()=>{var Z;if((Z=o.contentWindow)==null||Z.addEventListener("keydown",s=>{s.key==="Escape"&&l!=="home"&&(s.preventDefault(),g())}),!$.go){d=window.setInterval(()=>{var n;const s=(n=o.contentDocument)==null?void 0:n.querySelector("video");(s&&s.readyState>=2&&s.currentTime>.2||Date.now()-j>12e3)&&(M(),window.clearInterval(d))},200);return}let Y=0;const B=()=>{if(!y()){++Y<40&&setTimeout(B,250);return}d=window.setInterval(()=>{var b,_;const n=((b=y())==null?void 0:b.current())??"",h=n==="home"||n==="menu"||n==="splash";if(!r.hidden&&!r.classList.contains("is-out")){const P=(_=o.contentDocument)==null?void 0:_.querySelector("video");!h&&(P&&P.readyState>=2&&P.currentTime>1||Date.now()-j>16e3)&&M();return}h&&g()},300)};B()},t(l)}function q(c){m.textContent=c,m.hidden=!1,window.clearTimeout(f),f=window.setTimeout(()=>{m.hidden=!0},2600)}function G(c){if(c.key==="Escape"||c.key==="Backspace")return l==="home"?!1:(c.preventDefault(),g(),!0);if(l==="home")return["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(c.key)?(c.preventDefault(),p.key(c.key),!0):!1;const $=o.contentDocument;return!$||document.activeElement===o?!1:(c.preventDefault(),($.body??$).dispatchEvent(new KeyboardEvent("keydown",{key:c.key,bubbles:!0,cancelable:!0})),!0)}return{open:F,goHome:g,press:G,reset:()=>p.reset(),get at(){return l}}}const ue=u.querySelector(".if-demo__shot"),Ge=[...u.querySelectorAll(".if-demo__tabs [data-play]")],It=e=>Ge.forEach(t=>t.setAttribute("aria-selected",String(t.dataset.play===e))),L=u.querySelector("[data-app=inline]"),Ot=L.parentElement,jt=L.nextSibling,I=Wt(L,It);vt(L);const N=u.querySelector("[data-role=player]"),Ye=u.querySelector("[data-role=screen]"),Ue=u.querySelector("[data-role=fit]"),Ve=()=>{Ue.style.transform=`scale(${Ye.clientWidth/1920})`};new ResizeObserver(Ve).observe(Ye);function Ke(){if(!E)return;const e=ge();e&&(e.muted||e.volume<1)&&(e.muted=!1,e.volume=1)}const ge=()=>{var e,t;return((t=(e=L.querySelector("iframe"))==null?void 0:e.contentDocument)==null?void 0:t.querySelector("video"))??null};let E=!0;const Xe='<path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/>',Bt=`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${Xe}<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,Rt=`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${Xe}<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>`,Ze=[...u.querySelectorAll("[data-role=mute]")];function Qe(){Ze.forEach(e=>{e.innerHTML=E?Bt:Rt,e.setAttribute("aria-label",E?"Mute":"Unmute"),e.title=E?"Mute":"Unmute",e.classList.toggle("is-off",!E)})}Ze.forEach(e=>e.addEventListener("click",t=>{var i,o,r;t.stopPropagation(),E=!E,window.__catalogMuted=!E;const a=ge();a&&(a.muted=!E,E&&(a.volume=1)),(r=(o=(i=L.querySelector("iframe"))==null?void 0:i.contentWindow)==null?void 0:o.__catalogSetMuted)==null||r.call(o,!E),Qe()}));setInterval(()=>{const e=ge();e&&!E&&!e.muted&&(e.muted=!0)},400);Qe();window.addEventListener("pointerdown",Ke,!0);window.addEventListener("keydown",Ke,!0);let Je=!1;const be=e=>{Je=e,ue.classList.toggle("is-on",e)};document.addEventListener("pointerdown",e=>be(!!e.target.closest(".if-demo__shot, .if-demo__tabs")),!0);function et(e,t){if(e.moveBefore){e.moveBefore(L,t);return}const a=I.at;e.insertBefore(L,t),a!=="home"&&I.open(a)}function Ht(){var e,t;N.hidden=!1,document.body.classList.add("is-playing"),(t=(e=document.documentElement).requestFullscreen)==null||t.call(e).catch(()=>{}),et(Ue,null),Ve()}let ie=0;function we(){ie||(N.classList.add("is-out"),ie=window.setTimeout(()=>{ie=0,N.hidden=!0,N.classList.remove("is-out"),document.body.classList.remove("is-playing"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),et(Ot,jt),L.classList.remove("if-fade"),L.offsetWidth,L.classList.add("if-fade")},300))}window.addEventListener("keydown",e=>{if(!N.hidden){!I.press(e)&&(e.key==="Escape"||e.key==="Backspace")&&(e.preventDefault(),we());return}if(!Je)return;const t=ue.getBoundingClientRect();if(!(t.bottom<0||t.top>innerHeight)){if(e.key==="Escape"&&I.at==="home"){be(!1);return}I.press(e)}});document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&!N.hidden&&we()});u.querySelector("[data-role=play]").addEventListener("click",Ht);u.querySelector("[data-role=close]").addEventListener("click",we);Ge.forEach(e=>e.addEventListener("click",()=>{I.reset(),I.open(e.dataset.play)}));u.addEventListener("click",e=>{const t=e.target.closest(".if-game [data-play]");t&&(e.preventDefault(),ue.scrollIntoView({behavior:"smooth",block:"center"}),be(!0),I.open(t.dataset.play))});const K=u.querySelector("[data-role=missions]");let tt=0,X=!1,at=!1;const Dt=()=>K.contentDocument,te=e=>{var a;const t=(a=Dt())==null?void 0:a.querySelector(e);return t==null||t.dispatchEvent(new MouseEvent("click",{bubbles:!0})),!!t},zt=1100,Nt=1400,Gt=6200;function ye(){if(ot(),!X||!at)return;te('[data-p="0"]');let e=900;const t=(a,i)=>{const o=window.setTimeout(()=>{X&&i()},a);st.push(o)};for(let a=0;a<5;a++)t(e,()=>te("[data-act=replay]")),e+=zt;e+=Nt,t(e,()=>{te(".flowmap__node[data-id=spot]"),te("[data-act=replay]")}),e+=Gt,tt=window.setTimeout(ye,e)}const st=[],ot=()=>{window.clearTimeout(tt),st.splice(0).forEach(e=>window.clearTimeout(e))};K.addEventListener("load",()=>{at=!0,X&&setTimeout(ye,600)});new IntersectionObserver(([e])=>{e.isIntersecting&&!K.src&&(K.src=`${C}catalog.html?embed&theme=midnight#flow-event~page-0`),X=e.isIntersecting,X?ye():ot()},{threshold:.35}).observe(K);const se=u.querySelector("[data-role=cabinet]"),ae=gt();se.appendChild(ae.el);const Yt=()=>{ae.el.style.transform=`scale(${se.clientWidth/1920})`};new ResizeObserver(Yt).observe(se);new IntersectionObserver(([e])=>{e.isIntersecting?ae.start():ae.stop()},{threshold:.35}).observe(se);{const e=u.querySelector("[data-role=aircraft]");e.muted=!0,matchMedia("(prefers-reduced-motion: reduce)").matches?(e.removeAttribute("autoplay"),e.pause()):e.play().catch(()=>{})}

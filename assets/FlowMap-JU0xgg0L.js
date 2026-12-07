import{i as W}from"./injectStyle-DTyQPmCx.js";const j=262,z=96,$=196,s=50,k=28;W("css-flowmap",`
.flowmap { width: 100%; overflow-x: auto; }
.flowmap svg { display: block; width: 100%; height: auto; font-family: var(--font); }
.flowmap__edge { fill: none; stroke: var(--text-muted); stroke-width: 1.5; }
.flowmap__edge.is-dashed { stroke-dasharray: 5 5; opacity: .7; }
.flowmap__edge-label rect { fill: var(--bg); }
.flowmap__edge-label text { fill: var(--text-dim); font-size: 12px; }
.flowmap__node rect { fill: var(--bg-elevated); stroke: var(--border-strong); stroke-width: 1.5; rx: 10; }
.flowmap__node.is-state rect { stroke-dasharray: 5 4; fill: transparent; }
.flowmap__node text { fill: var(--text); font-size: 13px; font-weight: 600; }
.flowmap__node text.flowmap__sub { fill: var(--text-muted); font-size: 11px; font-weight: 400; }
.flowmap__node.is-here rect { stroke: var(--accent); stroke-width: 2.5; fill: var(--accent-soft); }
.flowmap--pick .flowmap__node { cursor: pointer; }
.flowmap--pick .flowmap__node:hover rect { stroke: var(--accent); }
.flowmap__node:focus-visible { outline: none; }
.flowmap__node:focus-visible rect { stroke: var(--accent); stroke-width: 2.5; }
`);const v=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;");function B(i,x={}){const y=new Map(i.nodes.map(t=>[t.id,t])),A=Math.max(...i.nodes.map(t=>t.col))+1,C=Math.max(...i.nodes.map(t=>t.row))+1,u=k*2+(A-1)*j+$,M=new Map,L=i.edges.map(t=>{const a=i.nodes.find(m=>m.id===t.from),e=i.nodes.find(m=>m.id===t.to);if(!a||!e||e.col>=a.col)return 0;const o=M.get(t.to)??0;return M.set(t.to,o+1),o}),S=k*2+(C-1)*z+s+30+24*Math.max(0,...L),h=t=>k+t.col*j,d=t=>k+t.row*z,E=i.edges.map((t,a)=>{const e=y.get(t.from),o=y.get(t.to);if(!e||!o)throw new Error(`flow edge ${t.from} → ${t.to}: unknown node`);let m,g,b;if(o.col>e.col){const r=h(e)+$,l=d(e)+s/2,n=h(o),c=d(o)+s/2,w=(n-r)/2;m=`M${r},${l} C${r+w},${l} ${n-w},${c} ${n},${c}`;const f=t.labelAt??.5,p=1-f;g=p**3*r+3*p*p*f*(r+w)+3*p*f*f*(n-w)+f**3*n,b=p**3*l+3*p*p*f*l+3*p*f*f*c+f**3*c}else if(o.col===e.col){const r=o.row>e.row,l=h(e)+$/2,n=r?d(e)+s:d(e),c=r?d(o):d(o)+s;m=`M${l},${n} L${l},${c}`,g=l,b=(n+c)/2}else{const r=h(e)+$/2,l=d(e)+s,n=h(o)+$/2,c=d(o)+s,w=Math.max(l,c)+34+24*L[a];m=`M${r},${l} C${r},${w} ${n},${w} ${n},${c}`,g=(r+n)/2,b=w-8}const O=t.label?`<g class="flowmap__edge-label" transform="translate(${g},${b})">
           <rect x="${-(t.label.length*3.4+6)}" y="-9" width="${t.label.length*6.8+12}" height="18" rx="4"></rect>
           <text text-anchor="middle" dominant-baseline="central">${v(t.label)}</text></g>`:"";return{path:`<path class="flowmap__edge${t.dashed?" is-dashed":""}" d="${m}" marker-end="url(#fm-arrow)"></path>`,label:O}}),H=i.nodes.map(t=>{const a=t.sub?s/2-7:s/2;return`<g class="flowmap__node${t.state?" is-state":""}" data-id="${t.id}"
        transform="translate(${h(t)},${d(t)})"${x.onPick?' tabindex="0" role="button"':""}>
      <rect width="${$}" height="${s}"></rect>
      <text x="${$/2}" y="${a}" text-anchor="middle" dominant-baseline="central">${v(t.label)}</text>
      ${t.sub?`<text class="flowmap__sub" x="${$/2}" y="${s/2+11}" text-anchor="middle" dominant-baseline="central">${v(t.sub)}</text>`:""}
    </g>`}),_=document.createElement("div");_.className=`flowmap${x.onPick?" flowmap--pick":""}`,_.innerHTML=`<svg viewBox="0 0 ${u} ${S}" style="min-width:${Math.round(u*.66)}px;max-width:${u}px" role="img" aria-label="Screen flow">
    <defs><marker id="fm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--text-muted)"></path></marker></defs>
    ${E.map(t=>t.path).join("")}
    ${E.map(t=>t.label).join("")}
    ${H.join("")}
  </svg>`;const P=t=>{_.querySelectorAll(".flowmap__node").forEach(a=>a.classList.toggle("is-here",a.dataset.id===t))};return P(x.current),x.onPick&&_.querySelectorAll(".flowmap__node").forEach(t=>{const a=()=>x.onPick(t.dataset.id);t.addEventListener("click",a),t.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.stopPropagation(),a())})}),Object.assign(_,{setCurrent:P})}export{B as c};

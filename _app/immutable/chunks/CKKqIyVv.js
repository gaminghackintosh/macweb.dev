import{a as E,f as z}from"./CL9aGwuj.js";import{bk as Y,bj as q,a7 as a,bR as n,bt as o,b9 as F,bf as d,b_ as M,aC as i,bz as Q,br as V,bh as X,bU as tt,c2 as et}from"./CNFhNB8n.js";import{g as r,b as l,d as it}from"./CMn5mg3K.js";import{e as nt}from"./BiRkxGNi.js";import{f as ot,j as at}from"./ChWH3GyO.js";import{u as st}from"./haHGMxfK.js";var dt=z('<div><div class="notes-item-title"> </div> <div class="notes-item-modified"> </div> <div class="notes-item-preview"> </div></div>'),rt=z('<div class="notes"><div class="notes-titlebar"><div class="notes-traffic-lights"><button class="notes-traffic-light notes-traffic-light--close" title="Close"></button> <button class="notes-traffic-light notes-traffic-light--minimize" title="Minimize"></button> <button class="notes-traffic-light notes-traffic-light--zoom" title="Zoom"></button></div> <span class="notes-title">Notes</span></div> <div class="notes-body"><div class="notes-sidebar"><div class="notes-sidebar-header"> </div> <div class="notes-list"></div></div> <div class="notes-editor-panel"><div class="notes-editor-header"><div class="notes-editor-heading"><div class="notes-editor-kicker">Editing note</div> <div class="notes-editor-title"> </div></div> <div class="notes-editor-date"> </div></div> <textarea class="notes-editor" placeholder="Start writing..."></textarea></div></div></div>');function ht(D,L){Y(L,!0);const c=st();let v=q([{id:1,title:"Developer Life Plan",content:`# Roadmap 🚀

✔ Learn React
✔ Understand useEffect (sometimes)
✔ Stop breaking layouts by 2px
✔ Build something that looks like Apple UI

🔲 Become rich
🔲 Sleep 8 hours (optional feature)
🔲 Stop using console.log as a debugger framework`,modified:"Just now"},{id:2,title:"Debugging Thoughts",content:`useEffect(() => {
  // why is this running 17 times?
  // I didn't change anything
  // it just started working differently
}, [])

// 2 hours later:
// turns out I did change everything`,modified:"Yesterday"},{id:3,title:"Essential Survival Kit",content:`- Coffee ☕
- More coffee ☕☕
- Motivation (not found)
- npm install --force
- Hope
- 1% battery and blind confidence`,modified:"2 days ago"},{id:4,title:"JavaScript Summary",content:`let life = undefined;

setTimeout(() => {
  life = null;
}, 0);

console.log(life);

// expected: meaning
// actual: undefined`,modified:"Today"},{id:5,title:"Developer Philosophy",content:`If it works — don't touch it.

If it doesn't work — you didn't touch anything.

If everything breaks — it's webpack's fault.`,modified:"Today"},{id:6,title:"Git Commit Reality",content:`feat: added feature
fix: fixed feature
chore: touched something I don't understand
refactor: moved code around and prayed

// everything works until you push to production`,modified:"Today"}]),f=tt(1);const m=et(()=>v.find(t=>t.id===i(f)));function R(t){const e=v.find(s=>s.id===i(f));e&&(e.content=t,e.modified="Just now")}function U(t){return t.split(`
`).find(e=>e.trim())||"Empty note"}function j(t){t.target?.closest(".notes-traffic-light")||c.onTitleMouseDown(t)}var p=rt(),u=a(p),y=a(u),x=a(y),k=n(x,2),J=n(k,2);o(y),F(2),o(u);var w=n(u,2),h=a(w),T=a(h),P=d(T),C=n(T,2);nt(C,21,()=>v,t=>t.id,(t,e)=>{var s=dt(),S=a(s),G=d(S,!0),N=n(S,2),H=d(N,!0),K=n(N,2),O=d(K,!0);o(s),M(W=>{ot(s,1,`notes-list-item ${i(f)===i(e).id?"active":""}`),r(G,i(e).title),r(H,i(e).modified),r(O,W)},[()=>U(i(e).content)]),l("click",s,()=>Q(f,i(e).id,!0)),E(t,s)}),o(C),o(h);var I=n(h,2),g=a(I),b=a(g),A=n(a(b),2),B=d(A,!0);o(b);var Z=n(b,2),$=d(Z,!0);o(g);var _=n(g,2);V(_),o(I),o(w),o(p),M(()=>{r(P,`ALL NOTES — ${v.length??""}`),r(B,i(m)?.title||"Untitled Note"),r($,i(m)?.modified||""),at(_,i(m)?.content||"")}),l("mousedown",u,j),l("click",x,function(...t){c.onClose?.apply(this,t)}),l("click",k,function(...t){c.onMinimize?.apply(this,t)}),l("click",J,function(...t){c.onZoom?.apply(this,t)}),l("input",_,t=>R(t.currentTarget.value)),E(D,p),X()}it(["mousedown","click","input"]);export{ht as default};

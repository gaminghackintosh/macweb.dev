import{a as D,f as R}from"./CL9aGwuj.js";import{bk as V,bj as X,a7 as d,bR as i,bt as a,bf as s,b_ as L,aC as n,bz as tt,br as et,bh as it,bU as nt,c2 as at}from"./CNFhNB8n.js";import{g as r,b as l,d as ot}from"./CMn5mg3K.js";import{e as dt}from"./DFyKrbl-.js";import{f as st,d as C,j as rt}from"./ChWH3GyO.js";import{t as p}from"./C4o8Gi7t.js";import{u as lt}from"./Bg9OENti.js";var ct=R('<div><div class="notes-item-title"> </div> <div class="notes-item-modified"> </div> <div class="notes-item-preview"> </div></div>'),vt=R('<div class="notes"><div class="notes-titlebar"><div class="notes-traffic-lights finder-traffic-lights"><button class="finder-traffic-light finder-traffic-light--close"></button> <button class="finder-traffic-light finder-traffic-light--minimize"></button> <button class="finder-traffic-light finder-traffic-light--maximize"></button></div> <span class="notes-title"> </span></div> <div class="notes-body"><div class="notes-sidebar"><div class="notes-sidebar-header"> </div> <div class="notes-list"></div></div> <div class="notes-editor-panel"><div class="notes-editor-header"><div class="notes-editor-heading"><div class="notes-editor-kicker">Editing note</div> <div class="notes-editor-title"> </div></div> <div class="notes-editor-date"> </div></div> <textarea class="notes-editor" placeholder="Start writing..."></textarea></div></div></div>');function yt(U,j){V(j,!0);const c=lt();let v=X([{id:1,title:"Developer Life Plan",content:`# Roadmap 🚀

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

// everything works until you push to production`,modified:"Today"}]),f=nt(1);const h=at(()=>v.find(t=>t.id===n(f)));function J(t){const e=v.find(o=>o.id===n(f));e&&(e.content=t,e.modified="Just now")}function P(t){return t.split(`
`).find(e=>e.trim())||"Empty note"}function A(t){t.target?.closest(".finder-traffic-light")||c.onTitleMouseDown(t)}var g=vt(),u=d(g),_=d(u),b=d(_),y=i(b,2),I=i(y,2);a(_);var B=i(_,2),$=s(B,!0);a(u);var S=i(u,2),x=d(S),M=d(x),G=s(M),N=i(M,2);dt(N,21,()=>v,t=>t.id,(t,e)=>{var o=ct(),m=d(o),Y=s(m,!0),E=i(m,2),Z=s(E,!0),q=i(E,2),F=s(q,!0);a(o),L(Q=>{st(o,1,`notes-list-item ${n(f)===n(e).id?"active":""}`),r(Y,n(e).title),r(Z,n(e).modified),r(F,Q)},[()=>P(n(e).content)]),l("click",o,()=>tt(f,n(e).id,!0)),D(t,o)}),a(N),a(x);var z=i(x,2),k=d(z),w=d(k),H=i(d(w),2),K=s(H,!0);a(w);var O=i(w,2),W=s(O,!0);a(k);var T=i(k,2);et(T),a(z),a(S),a(g),L((t,e,o,m)=>{C(b,"title",t),C(y,"title",e),C(I,"title",o),r($,m),r(G,`ALL NOTES — ${v.length??""}`),r(K,n(h)?.title||"Untitled Note"),r(W,n(h)?.modified||""),rt(T,n(h)?.content||"")},[()=>p("Close"),()=>p("Minimize"),()=>p("Maximize"),()=>p("Notes")]),l("mousedown",u,A),l("click",b,function(...t){c.onClose?.apply(this,t)}),l("click",y,function(...t){c.onMinimize?.apply(this,t)}),l("click",I,function(...t){c.onZoom?.apply(this,t)}),l("input",T,t=>J(t.currentTarget.value)),D(U,g),it()}ot(["mousedown","click","input"]);export{yt as default};

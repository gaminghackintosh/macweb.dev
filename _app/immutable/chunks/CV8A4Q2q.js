import{a as E,f as D}from"./CS_JT1HT.js";import{bj as Q,bi as W,a7 as a,bQ as n,bs as o,b8 as Y,be as d,bZ as M,aB as i,by as F,bq as V,bg as X,bT as tt,c0 as et}from"./QMgYcSo9.js";import{g as r,b as l,d as it}from"./6TrGLA7j.js";import{e as nt}from"./DzYGZdqI.js";import{f as ot,j as at}from"./DdQTqrHo.js";import{u as st}from"./Dc0rg0n-.js";var dt=D('<div><div class="notes-item-title"> </div> <div class="notes-item-modified"> </div> <div class="notes-item-preview"> </div></div>'),rt=D('<div class="notes"><div class="notes-titlebar"><div class="notes-traffic-lights"><button class="notes-traffic-light notes-traffic-light--close" title="Close"></button> <button class="notes-traffic-light notes-traffic-light--minimize" title="Minimize"></button> <button class="notes-traffic-light notes-traffic-light--zoom" title="Zoom"></button></div> <span class="notes-title">Notes</span></div> <div class="notes-body"><div class="notes-sidebar"><div class="notes-sidebar-header"> </div> <div class="notes-list"></div></div> <div class="notes-editor-panel"><div class="notes-editor-header"><div class="notes-editor-heading"><div class="notes-editor-kicker">Editing note</div> <div class="notes-editor-title"> </div></div> <div class="notes-editor-date"> </div></div> <textarea class="notes-editor" placeholder="Start writing..."></textarea></div></div></div>');function ht(z,L){Q(L,!0);const c=st();let v=W([{id:1,title:"Developer Life Plan",content:`# Roadmap 🚀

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

// everything works until you push to production`,modified:"Today"}]),f=tt(1);const m=et(()=>v.find(t=>t.id===i(f)));function j(t){const e=v.find(s=>s.id===i(f));e&&(e.content=t,e.modified="Just now")}function B(t){return t.split(`
`).find(e=>e.trim())||"Empty note"}function J(t){t.target?.closest(".notes-traffic-light")||c.onTitleMouseDown(t)}var p=rt(),u=a(p),y=a(u),x=a(y),k=n(x,2),P=n(k,2);o(y),Y(2),o(u);var w=n(u,2),h=a(w),T=a(h),R=d(T),I=n(T,2);nt(I,21,()=>v,t=>t.id,(t,e)=>{var s=dt(),C=a(s),q=d(C,!0),N=n(C,2),G=d(N,!0),H=n(N,2),K=d(H,!0);o(s),M(O=>{ot(s,1,`notes-list-item ${i(f)===i(e).id?"active":""}`),r(q,i(e).title),r(G,i(e).modified),r(K,O)},[()=>B(i(e).content)]),l("click",s,()=>F(f,i(e).id,!0)),E(t,s)}),o(I),o(h);var S=n(h,2),g=a(S),b=a(g),U=n(a(b),2),Z=d(U,!0);o(b);var A=n(b,2),$=d(A,!0);o(g);var _=n(g,2);V(_),o(S),o(w),o(p),M(()=>{r(R,`ALL NOTES — ${v.length??""}`),r(Z,i(m)?.title||"Untitled Note"),r($,i(m)?.modified||""),at(_,i(m)?.content||"")}),l("mousedown",u,J),l("click",x,function(...t){c.onClose?.apply(this,t)}),l("click",k,function(...t){c.onMinimize?.apply(this,t)}),l("click",P,function(...t){c.onZoom?.apply(this,t)}),l("input",_,t=>j(t.currentTarget.value)),E(z,p),X()}it(["mousedown","click","input"]);export{ht as default};

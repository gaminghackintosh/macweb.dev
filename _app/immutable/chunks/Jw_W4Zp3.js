import{a as E,f as z}from"./dhzJesEr.js";import{bh as W,bg as X,a5 as a,bO as n,bq as o,b6 as Y,bc as d,bX as M,az as i,bw as F,bo as Q,be as V,bR as tt,b$ as et}from"./CeTGzcWi.js";import{g as r,b as l,d as it}from"./CT6RsAKE.js";import{u as nt,i as ot,o as at,q as st}from"./ZjSqFCME.js";var dt=z('<div><div class="notes-item-title"> </div> <div class="notes-item-modified"> </div> <div class="notes-item-preview"> </div></div>'),rt=z('<div class="notes"><div class="notes-titlebar"><div class="notes-traffic-lights"><button class="notes-traffic-light notes-traffic-light--close" title="Close"></button> <button class="notes-traffic-light notes-traffic-light--minimize" title="Minimize"></button> <button class="notes-traffic-light notes-traffic-light--zoom" title="Zoom"></button></div> <span class="notes-title">Notes</span></div> <div class="notes-body"><div class="notes-sidebar"><div class="notes-sidebar-header"> </div> <div class="notes-list"></div></div> <div class="notes-editor-panel"><div class="notes-editor-header"><div class="notes-editor-heading"><div class="notes-editor-kicker">Editing note</div> <div class="notes-editor-title"> </div></div> <div class="notes-editor-date"> </div></div> <textarea class="notes-editor" placeholder="Start writing..."></textarea></div></div></div>');function mt(D,L){W(L,!0);const c=nt();let v=X([{id:1,title:"Developer Life Plan",content:`# Roadmap 🚀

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

// everything works until you push to production`,modified:"Today"}]),u=tt(1);const m=et(()=>v.find(t=>t.id===i(u)));function R(t){const e=v.find(s=>s.id===i(u));e&&(e.content=t,e.modified="Just now")}function J(t){return t.split(`
`).find(e=>e.trim())||"Empty note"}function P(t){t.target?.closest(".notes-traffic-light")||c.onTitleMouseDown(t)}var h=rt(),f=a(h),y=a(f),x=a(y),w=n(x,2),U=n(w,2);o(y),Y(2),o(f);var k=n(f,2),p=a(k),T=a(p),$=d(T),I=n(T,2);ot(I,21,()=>v,t=>t.id,(t,e)=>{var s=dt(),C=a(s),Z=d(C,!0),N=n(C,2),j=d(N,!0),G=n(N,2),H=d(G,!0);o(s),M(K=>{at(s,1,`notes-list-item ${i(u)===i(e).id?"active":""}`),r(Z,i(e).title),r(j,i(e).modified),r(H,K)},[()=>J(i(e).content)]),l("click",s,()=>F(u,i(e).id,!0)),E(t,s)}),o(I),o(p);var S=n(p,2),g=a(S),b=a(g),q=n(a(b),2),A=d(q,!0);o(b);var B=n(b,2),O=d(B,!0);o(g);var _=n(g,2);Q(_),o(S),o(k),o(h),M(()=>{r($,`ALL NOTES — ${v.length??""}`),r(A,i(m)?.title||"Untitled Note"),r(O,i(m)?.modified||""),st(_,i(m)?.content||"")}),l("mousedown",f,P),l("click",x,function(...t){c.onClose?.apply(this,t)}),l("click",w,function(...t){c.onMinimize?.apply(this,t)}),l("click",U,function(...t){c.onZoom?.apply(this,t)}),l("input",_,t=>R(t.currentTarget.value)),E(D,h),V()}it(["mousedown","click","input"]);export{mt as default};

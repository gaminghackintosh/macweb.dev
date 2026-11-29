import{a as S,f as M}from"./B6FNUuMA.js";import{bi as U,bS as T,bh as Y,a5 as o,bP as a,br as n,b6 as Z,bd as h,bY as I,az as e,bx as C,bp as $,bf as j,c0 as G}from"./BYCoRPWl.js";import{g as p,b as s,d as H}from"./Ch_lFWgn.js";import{u as K,h as O,n as W,p as q}from"./BRcxVuGD.js";var F=M('<div><div class="notes-item-title"> </div> <div class="notes-item-modified"> </div></div>'),Q=M('<div class="notes"><div class="notes-titlebar"><div class="notes-traffic-lights"><button class="notes-traffic-light notes-traffic-light--close" title="Close"></button> <button class="notes-traffic-light notes-traffic-light--minimize" title="Minimize"></button> <button class="notes-traffic-light notes-traffic-light--zoom" title="Zoom"></button></div> <span class="notes-title">Notes</span></div> <div class="notes-body"><div class="notes-sidebar"><div class="notes-sidebar-header"> </div> <div class="notes-list"></div></div> <textarea class="notes-editor" placeholder="Start writing..."></textarea></div></div>');function nt(N,z){U(z,!0);const l=K();let d=T(Y([{id:1,title:"Developer Life Plan",content:`# Roadmap 🚀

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

// everything works until you push to production`,modified:"Today"}])),c=T(1);const D=G(()=>e(d).find(t=>t.id===e(c)));function E(t){C(d,e(d).map(i=>i.id===e(c)?{...i,content:t,modified:"Just now"}:i),!0)}function L(t){t.target?.closest(".notes-traffic-light")||l.onTitleMouseDown(t)}var u=Q(),f=o(u),g=o(f),b=o(g),y=a(b,2),J=a(y,2);n(g),Z(2),n(f);var _=a(f,2),v=o(_),x=o(v),P=h(x),k=a(x,2);O(k,21,()=>e(d),t=>t.id,(t,i)=>{var r=F(),w=o(r),R=h(w,!0),A=a(w,2),B=h(A,!0);n(r),I(()=>{W(r,1,`notes-list-item ${e(c)===e(i).id?"active":""}`),p(R,e(i).title),p(B,e(i).modified)}),s("click",r,()=>C(c,e(i).id,!0)),S(t,r)}),n(k),n(v);var m=a(v,2);$(m),n(_),n(u),I(()=>{p(P,`ALL NOTES — ${e(d).length??""}`),q(m,e(D)?.content||"")}),s("mousedown",f,L),s("click",b,function(...t){l.onClose?.apply(this,t)}),s("click",y,function(...t){l.onMinimize?.apply(this,t)}),s("click",J,function(...t){l.onZoom?.apply(this,t)}),s("input",m,t=>E(t.currentTarget.value)),S(N,u),j()}H(["mousedown","click","input"]);export{nt as default};

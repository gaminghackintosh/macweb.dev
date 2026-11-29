import{a as T,f as S}from"./dhzJesEr.js";import{bh as A,bg as B,a5 as a,bO as s,bq as o,b6 as O,bc as h,bX as I,az as i,bw as P,bo as U,be as Z,bR as j,b$ as q}from"./CeTGzcWi.js";import{g as p,b as d,d as G}from"./CT6RsAKE.js";import{u as H,h as K,n as W,p as X}from"./BVRmyOoz.js";var Y=S('<div><div class="notes-item-title"> </div> <div class="notes-item-modified"> </div></div>'),F=S('<div class="notes"><div class="notes-titlebar"><div class="notes-traffic-lights"><button class="notes-traffic-light notes-traffic-light--close" title="Close"></button> <button class="notes-traffic-light notes-traffic-light--minimize" title="Minimize"></button> <button class="notes-traffic-light notes-traffic-light--zoom" title="Zoom"></button></div> <span class="notes-title">Notes</span></div> <div class="notes-body"><div class="notes-sidebar"><div class="notes-sidebar-header"> </div> <div class="notes-list"></div></div> <textarea class="notes-editor" placeholder="Start writing..."></textarea></div></div>');function nt(C,M){A(M,!0);const r=H();let l=B([{id:1,title:"Developer Life Plan",content:`# Roadmap 🚀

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

// everything works until you push to production`,modified:"Today"}]),c=j(1);const N=q(()=>l.find(t=>t.id===i(c)));function z(t){const e=l.find(n=>n.id===i(c));e&&(e.content=t,e.modified="Just now")}function D(t){t.target?.closest(".notes-traffic-light")||r.onTitleMouseDown(t)}var u=F(),f=a(u),g=a(f),b=a(g),y=s(b,2),E=s(y,2);o(g),O(2),o(f);var _=s(f,2),v=a(_),x=a(v),L=h(x),w=s(x,2);K(w,21,()=>l,t=>t.id,(t,e)=>{var n=Y(),k=a(n),R=h(k,!0),J=s(k,2),$=h(J,!0);o(n),I(()=>{W(n,1,`notes-list-item ${i(c)===i(e).id?"active":""}`),p(R,i(e).title),p($,i(e).modified)}),d("click",n,()=>P(c,i(e).id,!0)),T(t,n)}),o(w),o(v);var m=s(v,2);U(m),o(_),o(u),I(()=>{p(L,`ALL NOTES — ${l.length??""}`),X(m,i(N)?.content||"")}),d("mousedown",f,D),d("click",b,function(...t){r.onClose?.apply(this,t)}),d("click",y,function(...t){r.onMinimize?.apply(this,t)}),d("click",E,function(...t){r.onZoom?.apply(this,t)}),d("input",m,t=>z(t.currentTarget.value)),T(C,u),Z()}G(["mousedown","click","input"]);export{nt as default};

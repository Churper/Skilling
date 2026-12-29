import{a as J,c as H,d as K,e as mt,f as et}from"./chunk-EQKSQPML.js";import"./chunk-ZOZKAHKE.js";import"./chunk-LIKW4RLT.js";import"./chunk-KAN3D4W5.js";import"./chunk-2JEGTHBW.js";import"./chunk-AR2XOJW7.js";import"./chunk-MKI5AKNP.js";import"./chunk-CLNBYTZE.js";import"./chunk-3TRLAQRP.js";import"./chunk-LGIN7MZL.js";import"./chunk-IST2QSU7.js";import"./chunk-7MI2BWQZ.js";function S(l,v,w,p){let s=document.createElement(l);return v&&(s.id="playtest-booth-"+v),p&&(s.textContent=p),l==="button"&&(s.type="button"),w.append(s),s}function yt(l){for(let v of["keydown","keyup","pointerdown","pointerup","wheel","click"])l.addEventListener(v,w=>w.stopPropagation())}var Pt={Hearts:["Hearts","Kiss","Sparkle","Smile","Puppy eyes","Starstruck"],Showdown:["Mischief","Rage","Side-eye","Not amused","Shock","Stunned"],Peekaboo:["Shock","Wink","Tongue out","Meow","Mischief","Smile"],Whirlwind:["Dizzy","Stunned","Shock","Tongue out","Cheese","Wink"]},xt=["Smile","Wink","Cheese","Sparkle","Mischief","Tongue out","Starstruck","Meow"];function D(l,v,w){let p=l.filter(d=>!v.has(d)&&d!==w);if(!p.length)return D(xt,v,w);let s=p[Math.floor(Math.random()*p.length)];return v.add(s),s}function At(l){if(!l.isCurrent()||document.getElementById("playtest-booth-dialog"))return;let v=S("style","style",document.head);v.textContent=zt;let w,p=S("dialog","dialog",document.body);p.setAttribute("aria-labelledby","playtest-booth-title"),p.innerHTML=`
    <header class="ui-trade-header">
      <span id="playtest-booth-title" class="ui-trade-title">Photo Booth</span>
      <span class="booth-remaining" aria-live="polite"></span>
      <button type="button" class="ui-bank-close-btn" data-action="close" aria-label="Leave Photo Booth">\xD7</button>
    </header>
    <div class="booth-scroll">
      <div class="booth-stage">
        <div class="booth-shot"></div>
        <div class="booth-film" role="group" aria-label="Photo strip"></div>
        <div class="booth-controls"></div>
      </div>
      <div class="booth-print" hidden></div>
    </div>
    <div class="booth-status" role="status"></div>
    <div class="booth-actions">
      <button type="button" data-action="roll" title="Shuffle all three photos">Surprise me</button>
      <label class="booth-pet"><input type="checkbox"> Pet</label>
      <button id="playtest-booth-snap" class="ui-trade-accept-btn" data-action="snap" type="button">Take photo</button>
      <button id="playtest-booth-print" class="ui-trade-accept-btn" data-action="print" type="button" hidden>Preview strip</button>
      <button class="booth-back" data-action="edit" hidden type="button">Edit photos</button>
      <button id="playtest-booth-share" class="ui-trade-accept-btn" data-action="share" hidden type="button"></button>
    </div>`;let s=t=>p.querySelector(t),d=t=>s('[data-action="'+t+'"]'),V=s(".booth-shot"),Y=s(".booth-film"),ot=s(".booth-stage"),E=s(".booth-print"),R=s("[role=status]"),it=s("#playtest-booth-title"),at=s(".booth-scroll"),q=s("input"),nt=String(l.name||"Slime").slice(0,18),M=[["Signature","Velvet","Equipped","Equipped"],["Leap","Meadow","Smile","Wink"],["Hearts","Moonrise","Hearts","Sparkle"]];function U(t,e,o){let n=S("div",null,s(".booth-controls"));n.dataset.picker=t,n.setAttribute("role","group");let r=S("button",t+"-prev",n),i=S("button",t,n),h=S("span",t+"-label",i,e),$=S("span",null,i),z=S("button",t+"-next",n);r.dataset.step="prev",z.dataset.step="next";function N(g,tt=!1){h.textContent=g;let gt=t.endsWith("emote")?"expression":g.toLowerCase();n.setAttribute("aria-label",g==="You"?"Your expression":g),r.setAttribute("aria-label","Previous "+gt),z.setAttribute("aria-label","Next "+gt),i.title=n.getAttribute("aria-label"),r.disabled=z.disabled=i.disabled=tt}function T(g){i.value=$.textContent=g}function j(g){if(!b||i.disabled||x||k)return;let tt=o.indexOf(i.value);T(o[(tt+g+o.length)%o.length]),i.dispatchEvent(new Event("change",{bubbles:!0}))}return r.onclick=()=>j(-1),z.onclick=i.onclick=()=>j(1),n.onkeydown=g=>{g.key!=="ArrowLeft"&&g.key!=="ArrowRight"||(g.preventDefault(),j(g.key==="ArrowLeft"?-1:1))},N(e),T(o[0]),{row:n,center:i,configure:N,show:T}}let rt=U("pose","Pose",K),lt=U("theme","Backdrop",J),_=U("emote","Expression",H),A=U("guest-emote","Friend",H),u=!0,f,m,P,a,y,b,c,x,st,k,O,G,dt=Number(l.lastSerial)||0,vt,pt=new AbortController,Q=()=>!pt.signal.aborted&&l.isCurrent(),B=0;function X(t){let{pose:e,theme:o,pet:n,emote:r,visitorEmote:i}=t,h={pose:e,theme:o,pet:n,emote:r,visitorEmote:i};return t.visitorPet&&(h.visitorPet=!0),h}function ht(t,e){return t&&t.pose===e.pose&&t.theme===e.theme&&t.pet===e.pet&&!!t.visitorPet==!!e.visitorPet&&t.emote===e.emote&&t.visitorEmote===e.visitorEmote&&(P||t.preview===e.preview)}async function ct(t){if(P)return F(t);if(typeof t?.preview!="string"||!t.preview.startsWith("data:image/webp;base64,"))throw Error("Missing preview");let e=new Image;if(e.src=t.preview,await e.decode(),e.naturalWidth!==810||e.naturalHeight!==540)throw Error("Unexpected photo size");let o=document.createElement("canvas");return o.width=e.naturalWidth,o.height=e.naturalHeight,o.getContext("2d").drawImage(e,0,0),{...t,canvas:o}}function bt(t){O=t,s(".booth-remaining").textContent=t==null?"":t===0?"0 prints left today \xB7 Resets at midnight ET":t+(t===1?" print":" prints")+" left today",d("share").disabled=k||t===0}function L(){f&&(G?.(),G=null,bt(null),B++,f=P=null,p.close(),V.replaceChildren(),E.replaceChildren(),a=[],x=c=b=null,l.leaveBooth?.())}function wt(){pt.abort(),vt?.(),L(),p.remove(),w?.remove(),v.remove()}function kt(){u&&m&&b&&!k&&l.publish?.({index:y,choices:y===a.length?X(b):null,frames:a.map(X),review:!!x})}function F(t){if(!t||!K.includes(t.pose)||!J.includes(t.theme)||!H.includes(t.emote)||!H.includes(t.visitorEmote))throw Error("Unknown pose");return P?P.frame(t):mt(f,t.pose,t.theme,!!t.pet,t.emote,t.visitorEmote,!!t.visitorPet)}function ut(){for(let[t,e]of[...Y.children].entries()){let o=a[t];if(o!==e.saved)if(e.saved=o,o){let n=document.createElement("canvas");n.width=360,n.height=240,n.getContext("2d").drawImage(o.canvas,0,0,360,240),e.replaceChildren(n)}else e.textContent=String(t+1);e.disabled=t>a.length,e.setAttribute("aria-pressed",String(t===y)),e.setAttribute("aria-label","Photo "+(t+1)+(o?" \xB7 "+o.pose:""))}}function Z(){let t=a.length===3,e=!!x;ot.hidden=e,E.hidden=!e,it.textContent=e?"Photo strip":m||"Photo Booth",d("edit").hidden=d("share").hidden=!e,d("edit").disabled=k,d("share").disabled=k||O===0,d("snap").hidden=e||t,d("snap").textContent=(a[y]?"Continue to ":"Take photo ")+(a.length+1)+"/3",d("print").hidden=e||!t,e?(E.replaceChildren(x),R.textContent=k?"Printing\u2026":m?"One print per player.":""):(V.replaceChildren(b.canvas),ut(),R.textContent=""),kt()}function C(t,e){y=t,b=e,rt.show(b.pose),lt.show(b.theme),_.show(b.emote),A.show(b.visitorEmote),q.checked=!!(u?b.pet:b.visitorPet),Z()}function ft(t,e){let[o,n,r,i]=M[t];return F({pose:o,theme:n,pet:e.pet,visitorPet:e.visitorPet,emote:r,visitorEmote:i})}function Ct(){let t=new Set,e=new Set,o=new Set;a=M.map((n,r)=>{let i=a[r]||(r===a.length?c:null),h=D(K,t,i?.pose),$=D(J,e,i?.theme),z=Pt[h]||xt,N=h==="Snooze"?"Sleepy":D(z,o,i?.emote),T=!m||h==="Snooze"?N:D(z,o,i?.visitorEmote),{pet:j,visitorPet:g}=i||c||b;return F({pose:h,theme:$,pet:j,visitorPet:g,emote:N,visitorEmote:T})}),c=null,C(0,a[0])}for(let[t]of M.entries()){let e=S("button",null,Y,String(t+1));e.onclick=()=>I("select",t)}function St(t=l.visitor,e=!0,o=null){if(!Q())return;if(B++,u=e,P=o?.portrait,f=!u&&t?{...l,player:t.player,name:t.name,visitor:{player:l.player,name:nt}}:{...l,visitor:t},o){let[i,h]=o.actors;f={name:i.name,visitor:h}}m=f.visitor?f.name+" & "+f.visitor.name:null,a=[],b=c=x=null,k=!1,E.replaceChildren();let n=!!(o?o.actors[u?0:1]?.pet:l.getPet());q.parentElement.hidden=!n;let r=m&&!!l.publish;if(_.configure(r&&u?"You":m?f.name:"Expression",!u),A.configure(r&&!u?"You":f.visitor?.name||"Friend",!!(r&&u)),A.row.hidden=!m,d("share").textContent=m?"Collect both":"Collect strip",u)C(0,c=ft(0,{pet:n,visitorPet:!!f.visitor?.pet}));else{ot.hidden=!1,E.hidden=!0,it.textContent=m,V.replaceChildren(),ut();for(let i of Y.children)i.disabled=!0;for(let i of["edit","share","print","snap"])d(i).hidden=!0;R.textContent="Joining "+f.name+"\u2026"}p.open||(p.showModal(),G=l.watchLimits?.("booth",bt)),at.scrollTop=0,(u?d("snap"):A.center).focus({preventScroll:!0})}p.oncancel=t=>{t.preventDefault(),L()},p.onclose=()=>{p.open||L()},d("close").onclick=L;for(let[t,e]of[["pose",rt],["theme",lt],["emote",_]])e.center.onchange=()=>I(t,y,e.center.value);A.center.onchange=()=>I(u?"visitorEmote":"emote",y,A.center.value),q.onchange=()=>I("pet",y,q.checked);for(let t of["roll","snap","print","edit","share"])d(t).onclick=()=>I(t,y);function I(t,e,o,n=!1){if(!(!Q()||!f||!b||k||e<0||e>=M.length||e>a.length)&&!(t==="share"&&!n&&O===0)&&!!x==(t==="edit"||t==="share")){if(!u){if(!l.control(t,e,o))return W("Disconnected from the booth.");if(!P||!["pose","theme","emote","pet"].includes(t))return;n=!0,B++}try{if(t==="share")return Et();if(t==="edit"){x=null,E.replaceChildren(),C(y,a[y]),Y.children[y].focus({preventScroll:!0});return}if(t==="print"){if(a.length!==M.length)return;x=et(a,m||nt,l.print?null:dt+1),st=crypto.randomUUID(),Z(),d("share").focus({preventScroll:!0}),at.scrollTop=0;return}if(t==="roll")return Ct();if(t==="select")return C(e,a[e]||c);if(t==="snap"){if(!c)return;if(a[e])return C(a.length,c);let h=e+1<M.length?ft(e+1,c):null;if(a.push(c),c=h,h)return C(e+1,h);C(e,a[e]),d("print").focus({preventScroll:!0});return}let r={...a[e]||c};if(t==="emote")r[n?"visitorEmote":"emote"]=o;else if(t==="visitorEmote"&&!l.publish)r.visitorEmote=o;else if(t==="pet")r[n?"visitorPet":"pet"]=o;else if(t==="theme")r.theme=o;else if(t==="pose")r.pose=o,o==="Snooze"&&(r.emote=r.visitorEmote="Sleepy");else return;let i=F(r);a[e]?a[e]=i:c=i,C(e,i)}catch(r){console.warn("Photo Booth capture failed",r),C(y,b),W("Couldn't take that photo. Try a different pose.")}}}function W(t){f&&(k=!1,d("share").disabled=O===0,d("edit").disabled=!1,R.textContent=t)}function Et(){if(l.canCollect?.()===!1)return W("Your Bag is full. Make room for your photo strip.");if(l.print){k=!0,Z(),l.print(x,st,a.map(X))||W("Printer disconnected.");return}l.receiveStrip({serial:++dt,canvas:x,pair:m}),L()}return yt(p),w&&yt(w),{open:St,close:L,destroy:wt,error:W,isOpen:()=>p.open,control(t,e,o){u&&m&&Number.isInteger(e)&&I(t,e,o,!0)},async sync(t){if(u||!f||!t||!Array.isArray(t.frames)||t.frames.length>3||!Number.isInteger(t.index)||t.index<0||t.index>2)return;let e=++B;try{let[o,n]=await Promise.all([Promise.all(t.frames.map((i,h)=>ht(a[h],i)?a[h]:ct(i))),t.choices?ht(c,t.choices)?c:ct(t.choices):null]);if(e!==B||!Q())return;let r=n||o[t.index];if(!r)return;a=o,c=n,x=t.review&&a.length===3?et(a,m,null):null,x||E.replaceChildren(),C(t.index,r)}catch{e===B&&W("Waiting for the next shot.")}}}}var zt=`
#playtest-photo-booth, #playtest-booth-dialog, #playtest-booth-viewer, #playtest-booth-message {
  font: 500 15px/1.35 var(--ui-font-body,system-ui,sans-serif);
  pointer-events: auto; color: var(--ui-ink-1,#fff); box-sizing: border-box;
}
#playtest-photo-booth {
  position:fixed; left:12px; top:60px; height:36px; width:116px; z-index:219; cursor:pointer;
  border:1px solid #64b4ff55; border-radius:8px; background:#142c41ed; color:#9bdcff;
  box-shadow:0 3px 9px #101c2966;
}
body:has(#playtest-photo-booth) #bottle-playtest { top:104px!important }
#playtest-booth-dialog, #playtest-booth-viewer {
  --ui-trade-line:rgba(100,180,255,.2);
  margin:auto; padding:0; background:rgba(14,31,47,.97); border:1px solid var(--ui-trade-line);
  border-radius:8px; width:min(620px,95vw); max-height:94dvh; overflow:auto; box-shadow:0 12px 48px #0008;
}
#playtest-booth-dialog::backdrop, #playtest-booth-viewer::backdrop { background:rgba(0,0,0,.45) }
#playtest-booth-dialog [hidden], #playtest-booth-hover[hidden] { display:none!important }
#playtest-booth-dialog button, #playtest-booth-viewer button { cursor:pointer; font-family:inherit }
#playtest-booth-dialog[open] { display:flex; flex-direction:column; max-width:95vw; overflow:hidden }
#playtest-booth-dialog :is(.ui-trade-header,.booth-actions) { flex:none }
#playtest-booth-dialog .ui-trade-header {
  display:flex; align-items:center; justify-content:flex-start; gap:8px; min-height:34px; padding:0 48px 0 10px;
}
#playtest-booth-dialog .ui-trade-title { display:block; width:auto; text-overflow:ellipsis; text-align:left }
#playtest-booth-dialog .booth-remaining { margin-left:auto; flex:none; color:#bad4e7; font-size:13px }
#playtest-booth-dialog .booth-scroll { min-height:0; overflow:auto; overscroll-behavior:contain; scrollbar-width:none }
#playtest-booth-dialog .booth-scroll::-webkit-scrollbar { display:none }
#playtest-booth-dialog :is(button,input) { appearance:none; box-sizing:border-box }
#playtest-booth-dialog button:disabled { cursor:default }
#playtest-booth-dialog :focus-visible, #playtest-booth-message button:focus-visible { outline:2px solid #9bdcff; outline-offset:-2px }
#playtest-booth-dialog .booth-stage {
  display:grid; grid-template-columns:minmax(0,3.22fr) minmax(0,1fr); gap:6px;
  padding:7px 7px 4px; align-items:stretch;
}
#playtest-booth-dialog .booth-shot { background:#0b1621; aspect-ratio:1.5; overflow:hidden }
#playtest-booth-dialog canvas { display:block; width:100%; height:auto }
#playtest-booth-dialog .booth-film {
  display:grid; grid-template-rows:repeat(3,minmax(0,1fr)); min-height:0; gap:4px;
}
#playtest-booth-dialog .booth-film button {
  display:grid; min-width:0; min-height:0; place-items:center; padding:0; overflow:hidden;
  color:#a4cbeb; background:#1c3549; border:0; font-size:21px; line-height:1;
}
#playtest-booth-dialog .booth-film canvas { width:100%; height:100%; object-fit:cover }
#playtest-booth-dialog .booth-film button:disabled { opacity:.55 }
#playtest-booth-dialog .booth-film button[aria-pressed=true] { outline:2px solid #ffbf61; outline-offset:-2px; color:#ffd494 }
#playtest-booth-dialog .booth-film button:focus-visible { outline-color:#70cfff }
#playtest-booth-dialog .booth-controls { grid-column:1/-1; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2px 8px }
#playtest-booth-dialog [data-picker] {
  display:grid; min-width:0; grid-template-columns:36px minmax(0,1fr) 36px; align-items:center;
}
#playtest-booth-dialog [data-picker] button, #playtest-booth-dialog [data-action=roll] {
  display:flex; align-items:center; justify-content:center; min-height:36px; padding:0; border:0;
  background:none; color:#e9f6ff; gap:7px; font-size:15px; touch-action:manipulation; user-select:none;
}
#playtest-booth-dialog [data-picker] button:first-child, #playtest-booth-dialog [data-picker] button:last-child { color:#96d7ff }
#playtest-booth-dialog [data-step]::after {
  content:""; width:8px; height:8px; border:solid currentColor; border-width:2px 2px 0 0; transform:rotate(45deg)
}
#playtest-booth-dialog [data-step=prev]::after { transform:rotate(-135deg) }
#playtest-booth-dialog [data-picker] button:not(:disabled):hover, #playtest-booth-dialog [data-action=roll]:hover { color:#ffd38a; background:#81c8ff14 }
#playtest-booth-dialog [data-picker] button:active:not(:disabled) { background:#81c8ff30 }
#playtest-booth-dialog [data-picker] button:disabled { color:#a5bacc }
#playtest-booth-dialog [data-picker] button[data-step]:disabled { visibility:hidden }
#playtest-booth-dialog [data-picker] span { white-space:nowrap }
#playtest-booth-dialog [data-picker] span:first-child { min-width:0; overflow:hidden; text-overflow:ellipsis; font-size:13px; color:#94bfd9 }
#playtest-booth-dialog [data-picker] [title="Your expression"] span:first-child { display:inline; color:#ffcf78; flex:none }
#playtest-booth-dialog [data-picker]:has(+ [hidden]) { grid-column:1/-1; width:50%; justify-self:center }
#playtest-booth-dialog [data-action=roll] { color:#ffda8b; padding:0 14px; min-height:40px }
#playtest-booth-dialog .booth-pet { display:flex; align-items:center; gap:5px; padding:0 12px 0 4px; font-size:14px; color:#d1e6f3; cursor:pointer }
#playtest-booth-dialog:has(.booth-stage[hidden]) :is(.booth-pet,[data-action=roll]) { display:none }
#playtest-booth-dialog .booth-pet input {
  display:grid; place-items:center; cursor:pointer; margin:0; width:18px; height:18px;
  border:1px solid #64b4ff75; border-radius:4px; color:#9bdcff; background:#0a1928;
}
#playtest-booth-dialog .booth-pet input:checked { background:#64b4ff30; border-color:#81cbfb }
#playtest-booth-dialog .booth-status { flex:none; padding:3px 8px 6px; color:#ffda8b; text-align:center; font-size:14px }
#playtest-booth-dialog .booth-status:empty { display:none }
#playtest-booth-dialog .booth-actions { display:flex; border-top:1px solid var(--ui-trade-line) }
#playtest-booth-dialog .booth-actions button, #playtest-booth-viewer button { min-height:40px; font-size:16px }
#playtest-booth-dialog .booth-back { flex:1; background:#64b4ff16; border:0; border-right:1px solid var(--ui-trade-line); color:#addffc }
#playtest-booth-dialog .booth-back:hover, #playtest-photo-booth:hover { filter:brightness(1.2) }
#playtest-booth-dialog .booth-actions button:disabled { opacity:.5 }
#playtest-booth-dialog:has(.booth-stage[hidden]) { width:min(378px,95vw) }
#playtest-booth-dialog .booth-print { padding:12px 0 2px; overflow:hidden }
#playtest-booth-dialog .booth-print canvas, #playtest-booth-viewer canvas {
  display:block; max-height:60dvh; max-width:80vw; width:auto; margin:auto; box-shadow:0 3px 12px #0006;
}
#playtest-booth-viewer { width:max-content; text-align:center }
#playtest-booth-viewer canvas { max-height:min(78dvh,94dvh - 65px); margin:10px }
#playtest-booth-viewer button { width:100% }
#playtest-booth-hover {
  position:fixed; pointer-events:none; z-index:12010; display:block; height:min(392px,62dvh,165vw); width:auto;
  padding:0; margin:0; box-shadow:0 3px 10px #0009;
}
#playtest-booth-message { flex:none; opacity:1!important; font-size:calc(14.5px * var(--ui-chat-font-scale,1)); line-height:1.45; padding:3px 9px }
#ui-chat[data-chat-mode=social] #playtest-booth-message { display:none }
#playtest-booth-message.booth-toast { position:fixed; left:12px; bottom:86px; padding:8px 12px; background:#102333; z-index:800; border:1px solid #64b4ff55; border-radius:7px }
#playtest-booth-dismiss { float:right; padding:0 4px; margin-left:6px; border:0; font:inherit; background:transparent; color:var(--ui-ink-2,#ccdbe5); cursor:pointer }
#playtest-booth-link { font:inherit; font-weight:800; cursor:pointer }
@media (prefers-reduced-motion:no-preference) {
  #playtest-booth-dialog .booth-print canvas { animation:booth-print .4s ease-out }
  #playtest-booth-dialog .booth-film canvas { animation:booth-capture .28s ease-out }
}
@keyframes booth-print { from { transform:translateY(-55%); opacity:0 } }
@keyframes booth-capture { from { filter:brightness(3) } }
@media (min-width:600px) {
  #playtest-booth-dialog .booth-controls:has([hidden]) { grid-template-columns:repeat(3,minmax(0,1fr)); gap:3px }
  #playtest-booth-dialog [data-picker]:has(+ [hidden]) { grid-column:auto; width:100% }
  #playtest-booth-dialog .booth-controls:has([hidden]) [data-picker] { grid-template-columns:31px minmax(0,1fr) 31px }
}
@media (max-width:599px) {
  #playtest-booth-dialog .booth-stage { padding:5px; gap:4px; grid-template-columns:minmax(0,3.3fr) minmax(0,1fr) }
  #playtest-booth-dialog .booth-controls { gap:1px 4px }
  #playtest-booth-dialog [data-picker] { grid-template-columns:30px minmax(0,1fr) 30px }
  #playtest-booth-dialog [data-picker] button { min-height:40px; font-size:14px; gap:3px }
  #playtest-booth-dialog [data-picker] span:first-child { display:none }
  #playtest-booth-dialog [data-picker] span:last-child { white-space:normal; line-height:1.06 }
  #playtest-booth-dialog [data-action=roll] { padding:0 9px; font-size:14px }
  #playtest-booth-dialog .booth-actions button { padding:0 6px; font-size:14px }
  #playtest-booth-dialog .booth-pet { padding-right:8px }
  #playtest-booth-dialog .booth-remaining { font-size:12px }
}
@media (max-height:490px) and (orientation:landscape) {
  #playtest-booth-dialog .booth-stage { grid-template-columns:minmax(0,1fr) minmax(0,30%); gap:5px; padding:4px }
  #playtest-booth-dialog .booth-shot { width:min(100%,calc(141dvh - 131px)); justify-self:center }
  #playtest-booth-dialog .booth-controls { grid-area:1/2; display:flex; flex-direction:column; gap:1px; justify-content:center }
  #playtest-booth-dialog [data-picker] { grid-template-columns:30px minmax(0,1fr) 30px }
  #playtest-booth-dialog [data-picker] span:first-child { display:none }
  #playtest-booth-dialog [data-picker] button { min-height:34px; font-size:14px }
  #playtest-booth-dialog .booth-film { grid-area:1/2; align-self:end; display:flex; gap:3px; height:34px }
  #playtest-booth-dialog .booth-film button { flex:1; font-size:16px }
  #playtest-booth-dialog .booth-controls { padding-bottom:37px }
  #playtest-booth-dialog [data-picker]:has(+ [hidden]) { width:100% }
}
/* Low-specificity defaults for the standalone camera where the game's CSS is absent. */
:where(#playtest-booth-dialog .ui-trade-header) { display:flex; align-items:center; justify-content:center; min-height:38px; background:#64b4ff12; border-bottom:1px solid #64b4ff33 }
:where(#playtest-booth-dialog .ui-trade-title) { color:#9bdcff; font-weight:700 }
:where(#playtest-booth-dialog .ui-bank-close-btn) { position:absolute; right:9px; background:none; border:0; color:white; font-size:23px }
:where(#playtest-booth-dialog .ui-trade-accept-btn, #playtest-booth-viewer .ui-trade-accept-btn) {
  flex:1; border:0; font-weight:700; background:#50e87821; color:#9dffc0;
}
:where(#playtest-booth-dialog .ui-trade-accept-btn:hover, #playtest-booth-viewer .ui-trade-accept-btn:hover) { background:#50e87833 }
:where(#playtest-booth-link) { background:none; border:0; padding:0; color:#ffd45a }
`;export{At as mountPhotoBooth};

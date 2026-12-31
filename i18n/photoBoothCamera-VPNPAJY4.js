import{a as V,c as Y,d as _,e as xt,f as ot}from"./chunk-RXX7ZECC.js";import"./chunk-AD6ASZIQ.js";import"./chunk-OG433ESY.js";import"./chunk-MTYWJ2SQ.js";import"./chunk-UJUPDGBQ.js";import"./chunk-OZIWWWS5.js";import"./chunk-RYMDJKSF.js";import"./chunk-NALW2BPF.js";import"./chunk-3TRLAQRP.js";import"./chunk-LGIN7MZL.js";import"./chunk-IST2QSU7.js";import"./chunk-7MI2BWQZ.js";function P(l,v,w,h){let s=document.createElement(l);return v&&(s.id="playtest-booth-"+v),h&&(s.textContent=h),l==="button"&&(s.type="button"),w.append(s),s}function vt(l){for(let v of["keydown","keyup","pointerdown","pointerup","wheel","click"])l.addEventListener(v,w=>w.stopPropagation())}var Mt={Hearts:["Hearts","Kiss","Sparkle","Smile","Puppy eyes","Starstruck"],Showdown:["Mischief","Rage","Side-eye","Not amused","Shock","Stunned"],Peekaboo:["Shock","Wink","Tongue out","Meow","Mischief","Smile"],Whirlwind:["Dizzy","Stunned","Shock","Tongue out","Cheese","Wink"]},wt=["Smile","Wink","Cheese","Sparkle","Mischief","Tongue out","Starstruck","Meow"];function R(l,v,w){let h=l.filter(d=>!v.has(d)&&d!==w);if(!h.length)return R(wt,v,w);let s=h[Math.floor(Math.random()*h.length)];return v.add(s),s}function Lt(l){if(!l.isCurrent()||document.getElementById("playtest-booth-dialog"))return;let v=P("style","style",document.head);v.textContent=At;let w,h=P("dialog","dialog",document.body);h.setAttribute("aria-labelledby","playtest-booth-title"),h.innerHTML=`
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
    </div>`;let s=t=>h.querySelector(t),d=t=>s('[data-action="'+t+'"]'),Q=s(".booth-shot"),q=s(".booth-film"),it=s(".booth-stage"),S=s(".booth-print"),U=s("[role=status]"),nt=s("#playtest-booth-title"),at=s(".booth-scroll"),O=s("input"),rt=String(l.name||"Slime").slice(0,18),B=[["Signature","Velvet","Equipped","Equipped"],["Leap","Meadow","Smile","Wink"],["Hearts","Moonrise","Hearts","Sparkle"]];function F(t,e,o){let a=P("div",null,s(".booth-controls"));a.dataset.picker=t,a.setAttribute("role","group");let r=P("button",t+"-prev",a),i=P("button",t,a),p=P("span",t+"-label",i,e),A=P("span",null,i),E=P("button",t+"-next",a);r.dataset.step="prev",E.dataset.step="next";function j(m,et=!1){p.textContent=m;let yt=t.endsWith("emote")?"expression":m.toLowerCase();a.setAttribute("aria-label",m==="You"?"Your expression":m),r.setAttribute("aria-label","Previous "+yt),E.setAttribute("aria-label","Next "+yt),i.title=a.getAttribute("aria-label"),r.disabled=E.disabled=i.disabled=et}function H(m){i.value=A.textContent=m}function D(m){if(!u||i.disabled||x||k)return;let et=o.indexOf(i.value);H(o[(et+m+o.length)%o.length]),i.dispatchEvent(new Event("change",{bubbles:!0}))}return r.onclick=()=>D(-1),E.onclick=i.onclick=()=>D(1),a.onkeydown=m=>{m.key!=="ArrowLeft"&&m.key!=="ArrowRight"||(m.preventDefault(),D(m.key==="ArrowLeft"?-1:1))},j(e),H(o[0]),{row:a,center:i,configure:j,show:H}}let lt=F("pose","Pose",_),st=F("theme","Backdrop",V),X=F("emote","Expression",Y),L=F("guest-emote","Friend",Y),b=!0,f,g,z,n,y,u,c,x,dt,k,M=new Map;function pt(t,e){let o=M.get(e);return!o||!t?t:(o.visitorEmote===t.visitorEmote&&delete o.visitorEmote,o.visitorPet===!!t.visitorPet&&delete o.visitorPet,o.visitorEmote!==void 0||o.visitorPet!==void 0?{...t,...o}:(M.delete(e),t))}let G,Z,ht=Number(l.lastSerial)||0,kt,ct=new AbortController,$=()=>!ct.signal.aborted&&l.isCurrent(),I=0;function tt(t){let{pose:e,theme:o,pet:a,emote:r,visitorEmote:i}=t,p={pose:e,theme:o,pet:a,emote:r,visitorEmote:i};return t.visitorPet&&(p.visitorPet=!0),p}function bt(t,e){return t&&t.pose===e.pose&&t.theme===e.theme&&t.pet===e.pet&&!!t.visitorPet==!!e.visitorPet&&t.emote===e.emote&&t.visitorEmote===e.visitorEmote&&(z||t.preview===e.preview)}async function ut(t){if(z)return J(t);if(typeof t?.preview!="string"||!t.preview.startsWith("data:image/webp;base64,"))throw Error("Missing preview");let e=new Image;if(e.src=t.preview,await e.decode(),e.naturalWidth!==810||e.naturalHeight!==540)throw Error("Unexpected photo size");let o=document.createElement("canvas");return o.width=e.naturalWidth,o.height=e.naturalHeight,o.getContext("2d").drawImage(e,0,0),{...t,canvas:o}}function ft(t){G=t,s(".booth-remaining").textContent=t==null?"":t===0?"0 prints left today \xB7 Resets at midnight ET":t+(t===1?" print":" prints")+" left today",d("share").disabled=k||t===0}function W(){f&&(Z?.(),Z=null,ft(null),I++,M.clear(),f=z=null,h.close(),Q.replaceChildren(),S.replaceChildren(),n=[],x=c=u=null,l.leaveBooth?.())}function Ct(){ct.abort(),kt?.(),W(),h.remove(),w?.remove(),v.remove()}function Et(){b&&g&&u&&!k&&l.publish?.({index:y,choices:y===n.length?tt(u):null,frames:n.map(tt),review:!!x})}function J(t){if(!t||!_.includes(t.pose)||!V.includes(t.theme)||!Y.includes(t.emote)||!Y.includes(t.visitorEmote))throw Error("Unknown pose");return z?z.frame(t):xt(f,t.pose,t.theme,!!t.pet,t.emote,t.visitorEmote,!!t.visitorPet)}function gt(){for(let[t,e]of[...q.children].entries()){let o=n[t];if(o!==e.saved)if(e.saved=o,o){let a=document.createElement("canvas");a.width=360,a.height=240,a.getContext("2d").drawImage(o.canvas,0,0,360,240),e.replaceChildren(a)}else e.textContent=String(t+1);e.disabled=t>n.length,e.setAttribute("aria-pressed",String(t===y)),e.setAttribute("aria-label","Photo "+(t+1)+(o?" \xB7 "+o.pose:""))}}function K(){let t=n.length===3,e=!!x;it.hidden=e,S.hidden=!e,nt.textContent=e?"Photo strip":g||"Photo Booth",d("edit").hidden=d("share").hidden=!e,d("edit").disabled=k,d("share").disabled=k||G===0,d("snap").hidden=e||t,d("snap").textContent=(n[y]?"Continue to ":"Take photo ")+(n.length+1)+"/3",d("print").hidden=e||!t,e?(S.replaceChildren(x),U.textContent=k?"Printing\u2026":g?"One print per player.":""):(Q.replaceChildren(u.canvas),gt(),U.textContent=""),Et()}function C(t,e){y=t,u=e,lt.show(u.pose),st.show(u.theme),X.show(u.emote),L.show(u.visitorEmote),O.checked=!!(b?u.pet:u.visitorPet),K()}function mt(t,e){let[o,a,r,i]=B[t];return J({pose:o,theme:a,pet:e.pet,visitorPet:e.visitorPet,emote:r,visitorEmote:i})}function Pt(){let t=new Set,e=new Set,o=new Set;n=B.map((a,r)=>{let i=n[r]||(r===n.length?c:null),p=R(_,t,i?.pose),A=R(V,e,i?.theme),E=Mt[p]||wt,j=p==="Snooze"?"Sleepy":R(E,o,i?.emote),H=!g||p==="Snooze"?j:R(E,o,i?.visitorEmote),{pet:D,visitorPet:m}=i||c||u;return J({pose:p,theme:A,pet:D,visitorPet:m,emote:j,visitorEmote:H})}),c=null,C(0,n[0])}for(let[t]of B.entries()){let e=P("button",null,q,String(t+1));e.onclick=()=>N("select",t)}function St(t=l.visitor,e=!0,o=null){if(!$())return;if(I++,M.clear(),b=e,z=o?.portrait,f=!b&&t?{...l,player:t.player,name:t.name,visitor:{player:l.player,name:rt}}:{...l,visitor:t},o){let[i,p]=o.actors;f={name:i.name,visitor:p}}g=f.visitor?f.name+" & "+f.visitor.name:null,n=[],u=c=x=null,k=!1,S.replaceChildren();let a=!!(o?o.actors[b?0:1]?.pet:l.getPet());O.parentElement.hidden=!a;let r=g&&!!l.publish;if(X.configure(r&&b?"You":g?f.name:"Expression",!b),L.configure(r&&!b?"You":f.visitor?.name||"Friend",!!(r&&b)),L.row.hidden=!g,d("share").textContent=g?"Collect both":"Collect strip",b)C(0,c=mt(0,{pet:a,visitorPet:!!f.visitor?.pet}));else{it.hidden=!1,S.hidden=!0,nt.textContent=g,Q.replaceChildren(),gt();for(let i of q.children)i.disabled=!0;for(let i of["edit","share","print","snap"])d(i).hidden=!0;U.textContent="Joining "+f.name+"\u2026"}h.open||(h.showModal(),Z=l.watchLimits?.("booth",ft)),at.scrollTop=0,(b?d("snap"):L.center).focus({preventScroll:!0})}h.oncancel=t=>{t.preventDefault(),W()},h.onclose=()=>{h.open||W()},d("close").onclick=W;for(let[t,e]of[["pose",lt],["theme",st],["emote",X]])e.center.onchange=()=>N(t,y,e.center.value);L.center.onchange=()=>N(b?"visitorEmote":"emote",y,L.center.value),O.onchange=()=>N("pet",y,O.checked);for(let t of["roll","snap","print","edit","share"])d(t).onclick=()=>N(t,y);function N(t,e,o,a=!1){if(!(!$()||!f||!u||k||e<0||e>=B.length||e>n.length)&&!(t==="share"&&!a&&G===0)&&!!x==(t==="edit"||t==="share")){if(!b){if(!l.control(t,e,o))return T("Disconnected from the booth.");if(!z||!["pose","theme","emote","pet"].includes(t))return;a=!0,I++}try{if(t==="share")return zt();if(t==="edit"){x=null,S.replaceChildren(),C(y,n[y]),q.children[y].focus({preventScroll:!0});return}if(t==="print"){if(n.length!==B.length)return;x=ot(n,g||rt,l.print?null:ht+1),dt=crypto.randomUUID(),K(),d("share").focus({preventScroll:!0}),at.scrollTop=0;return}if(t==="roll")return Pt();if(t==="select")return C(e,n[e]||c);if(t==="snap"){if(!c)return;if(n[e])return C(n.length,c);let p=e+1<B.length?mt(e+1,c):null;if(n.push(c),c=p,p)return C(e+1,p);C(e,n[e]),d("print").focus({preventScroll:!0});return}let r={...n[e]||c};if(t==="emote")r[a?"visitorEmote":"emote"]=o;else if(t==="visitorEmote"&&!l.publish)r.visitorEmote=o;else if(t==="pet")r[a?"visitorPet":"pet"]=o;else if(t==="theme")r.theme=o;else if(t==="pose")r.pose=o,o==="Snooze"&&!g&&(r.emote=r.visitorEmote="Sleepy");else return;let i=J(r);if(!b&&(t==="emote"||t==="pet")){let p=M.get(e)||{};p[t==="emote"?"visitorEmote":"visitorPet"]=o,M.set(e,p)}if(n[e]?n[e]=i:c=i,a&&e!==y&&(t==="emote"||t==="pet"))return K();C(e,i)}catch(r){console.warn("Photo Booth capture failed",r),C(y,u),T("Couldn't take that photo. Try a different pose.")}}}function T(t){f&&(k=!1,d("share").disabled=G===0,d("edit").disabled=!1,U.textContent=t)}function zt(){if(l.canCollect?.()===!1)return T("Your Bag is full. Make room for your photo strip.");if(l.print){k=!0,K(),l.print(x,dt,n.map(tt))||T("Printer disconnected.");return}l.receiveStrip({serial:++ht,canvas:x,pair:g}),W()}return vt(h),w&&vt(w),{open:St,close:W,destroy:Ct,error:T,isOpen:()=>h.open,control(t,e,o){b&&g&&Number.isInteger(e)&&N(t,e,o,!0)},async sync(t){if(b||!f||!t||!Array.isArray(t.frames)||t.frames.length>3||!Number.isInteger(t.index)||t.index<0||t.index>2)return;let e=++I;try{t.review&&M.clear();let o=pt(t.choices,t.index),[a,r]=await Promise.all([Promise.all(t.frames.map((p,A)=>{let E=pt(p,A);return bt(n[A],E)?n[A]:ut(E)})),o?bt(c,o)?c:ut(o):null]);if(e!==I||!$())return;let i=r||a[t.index];if(!i)return;n=a,c=r,x=t.review&&n.length===3?ot(n,g,null):null,x||S.replaceChildren(),C(t.index,i)}catch{e===I&&T("Waiting for the next shot.")}}}}var At=`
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
`;export{Lt as mountPhotoBooth};

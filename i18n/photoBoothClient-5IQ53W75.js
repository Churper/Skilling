import"./chunk-FXJJTZRW.js";import"./chunk-UK2QGNU2.js";import"./chunk-SQWDTCLO.js";import"./chunk-K7JD6QEF.js";import{k as zt}from"./chunk-LNMK43UB.js";import"./chunk-7VETXTMY.js";import"./chunk-PHOWGQON.js";import"./chunk-FAKEHL7Q.js";import"./chunk-T35YXTVW.js";import"./chunk-XPUA62YN.js";import"./chunk-EFYKNKWI.js";import"./chunk-YLS2ZRKV.js";import"./chunk-TXWPBIRP.js";import"./chunk-YJSORFJM.js";import"./chunk-7ZSX3MPO.js";import"./chunk-MIDC7UIO.js";import"./chunk-4JCIGUNR.js";import"./chunk-WPVER7YU.js";import"./chunk-IAIA4LNN.js";import{g as St,h as Bt}from"./chunk-F257MVSZ.js";import"./chunk-IEZP2DW5.js";import"./chunk-5UH4BCLS.js";import{a as G,b as st,e as bt}from"./chunk-YB7CB6FN.js";import"./chunk-M7DQPPOH.js";import"./chunk-F7SQSGI5.js";import"./chunk-NSPKDHUS.js";import"./chunk-CGL3FXBW.js";import{d as yt}from"./chunk-677O3DCC.js";import"./chunk-HWZSX2SH.js";import"./chunk-7EYI3LCX.js";import"./chunk-5CJY6EJN.js";import"./chunk-LIKW4RLT.js";import"./chunk-KAN3D4W5.js";import"./chunk-2JEGTHBW.js";import"./chunk-U75CMGYF.js";import"./chunk-DCNXHO72.js";import"./chunk-7MXHSGKT.js";import"./chunk-YSXLP2TO.js";import"./chunk-IRA2AQL2.js";import"./chunk-R3XTVDN2.js";import"./chunk-AR2XOJW7.js";import{Pc as kt}from"./chunk-MKI5AKNP.js";import"./chunk-CLNBYTZE.js";import"./chunk-3TRLAQRP.js";import"./chunk-LGIN7MZL.js";import{lb as Pt,mb as Ct}from"./chunk-YH336QAI.js";import"./chunk-TFAEAYYS.js";import"./chunk-IST2QSU7.js";import"./chunk-FHHB4EV7.js";import"./chunk-4KZ3JMP3.js";import"./chunk-7MI2BWQZ.js";function Et(l){return zt(l)}function Lt({send:l,isCurrent:m,trial:n}){let p=new Map,C=s=>p.get(s)?.title,w,L,P;function g(s){let b=s.dataset.strip,B=C(b),E=s.parentElement;if(!E||!s.classList.contains("strip-detail"))return;s.alt=B||b;let y=E.querySelector(".photo-caption");if(B?(y||(y=document.createElement("b"),y.className="photo-caption",y.dir="auto",s.after(y)),y.textContent=B):y?.remove(),E.matches(".strip-lightbox")&&E.setAttribute("aria-label",s.alt),E.matches(".pb-print")){E.setAttribute("aria-label","Enlarge "+s.alt);let h=E.parentElement,N=h.querySelector(".pb-transfer");N&&N.setAttribute("aria-label",(N.textContent==="\xD7"?"Take out ":"Add ")+s.alt),h.querySelector(".pb-rename")?.setAttribute("aria-label","Rename "+s.alt)}}function F(s,b,B=0){if(!st(s)||typeof b!="string"||b.length>32||!Number.isSafeInteger(B)||B<0)return;let E=p.get(s);if(!(E&&E.revision>=B)&&(p.set(s,{title:b,revision:B}),p.size>512&&p.delete(p.keys().next().value),w?.key===s&&w.revision==null&&(w.revision=B,P.input.value||(P.input.value=b,P.input.select())),!(!E&&!b))){for(let y of document.querySelectorAll('img[data-strip="'+s+'"]'))g(y);for(let y of document.querySelectorAll('[data-photo-offer="'+s+'"]'))y.textContent="Click to view "+(b||s)}}function z(){clearTimeout(L),w=null,P?.dialog.close()}function f(s){clearTimeout(L),w&&(w.nonce=null,P.input.disabled=P.save.disabled=!1,P.error.textContent=s,P.input.focus())}function d(s){if(!(!w?.nonce||s.nonce!==w.nonce||s.key!==w.key)){if(typeof s.title=="string"&&Number.isSafeInteger(s.revision)&&(F(s.key,s.title,s.revision),w.revision=s.revision),s.error)return f(s.error);z()}}function S(s){if(s.preventDefault(),!w||w.nonce||!m())return;let{key:b,book:B,revision:E}=w,y=P.input.value.trim();if(E!=null&&y===C(b))return z();let h=w.nonce=crypto.randomUUID();if(!l({type:"rename",key:b,book:B,nonce:h,title:y,revision:E??0}))return f("Disconnected. Try again.");P.error.textContent="",P.input.disabled=P.save.disabled=!0,L=setTimeout(()=>f("Couldn\u2019t confirm the name. Try again."),12e3)}function I(){let s=document.createElement("dialog");s.id="photo-rename",s.setAttribute("aria-label","Rename"),s.innerHTML=`
      <style>
        #photo-rename {box-sizing:border-box; width:min(338px,96vw); margin:auto; padding:5px 6px 5px 13px;
          color:#ecf5ff; background:#102131; border:1px solid #33546b; border-radius:9px;
          box-shadow:0 6px 24px #0007; pointer-events:auto; font:500 17px var(--ui-font-body,sans-serif)}
        #photo-rename::backdrop {background:#03132666}
        #photo-rename form {display:flex;align-items:center;gap:3px;margin:0}
        #photo-rename input {min-width:0; flex:1; padding:6px 0; border:0; border-bottom:1px solid #6894a9;
          border-radius:0; box-shadow:none; outline:none; background:none; color:inherit; font:inherit; user-select:text}
        #photo-rename input:focus {border-color:#ffce73}
        #photo-rename input::placeholder {color:#b0c4d3}
        #photo-rename button {width:40px; height:40px; display:grid; place-items:center; border:0;
          background:none; color:#c4d4dd; padding:0; cursor:pointer}
        #photo-rename button[type=submit] {color:#83efb0}
        #photo-rename button:hover {color:#ffd78c}
        #photo-rename button:disabled {opacity:.48}
        #photo-rename [role=alert]:not(:empty) {padding:4px 0; color:#ffd38b; font-size:14px}
      </style>
      <form>
        <input aria-label="Name" placeholder="Name" maxlength="32" autocomplete="off" enterkeyhint="done">
        <button type="submit" title="Save" aria-label="Save"><svg viewBox="0 0 20 20" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 5 5 9-10"/></svg></button>
        <button type="button" title="Cancel" aria-label="Cancel"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m5 5 10 10M15 5 5 15"/></svg></button>
      </form><div role="alert"></div>`;let b=s.querySelector("input"),B=s.querySelector("button"),E=s.querySelector("[role=alert]");s.querySelector("form").onsubmit=S,s.querySelector('[type="button"]').onclick=z,s.oncancel=y=>{y.preventDefault(),z()};for(let y of["pointerdown","pointerup","keydown","keyup","click","contextmenu"])s.addEventListener(y,h=>h.stopPropagation());return document.body.append(s),{dialog:s,input:b,save:B,error:E}}function R(s,b){!m()||!st(s)||w||(P??=I(),w={key:s,book:b,revision:p.get(s)?.revision},P.input.disabled=P.save.disabled=!1,P.input.value=C(s)||"",P.error.textContent="",P.dialog.showModal(),P.input.focus(),P.input.select())}return{title:C,caption:g,rememberTitle:F,open:R,receive:d,close:z,destroy(){z(),P?.dialog.remove(),p.clear()}}}var _t="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 58"><rect width="28" height="58" fill="#fff4dc"/><path fill="#315672" d="M2 2h24v16H2zm0 18h24v16H2zm0 18h24v16H2z"/></svg>');function Tt(l){let m=document.createElement("canvas");m.width=m.height=128;let n=m.getContext("2d");if(n.translate(64,64),n.rotate(.12),n.fillStyle="#302438",G(l))return n.fillRect(-58,-41,116,86),n.fillStyle="#fff4d4",n.fillRect(-55,-38,110,80),n.fillStyle="#52a3b8",n.fillRect(-49,-32,98,64),n.fillStyle="#ffd678",n.beginPath(),n.arc(27,-14,10,0,Math.PI*2),n.fill(),n.fillStyle="#357161",n.beginPath(),n.moveTo(-49,12),n.lineTo(-20,-14),n.lineTo(31,32),n.lineTo(-49,32),n.fill(),n.fillStyle="#88be4c",n.beginPath(),n.moveTo(-18,32),n.lineTo(12,4),n.lineTo(49,20),n.lineTo(49,32),n.fill(),m;n.fillRect(-32,-60,64,120),n.fillStyle="#fff6dc",n.fillRect(-29,-57,58,114),n.fillStyle="#315672";for(let p=0;p<3;p++)n.fillRect(-25,-53+36*p,50,32);return m}var Ot;function jt(l,m,n){let p=l.getContext("2d");p.imageSmoothingQuality="high";let C=m.width/884,w=m.height/(n?1736:1882);for(let L=0;L<3;L++)n?p.drawImage(m,37*C,(31+563*L)*w,810*C,540*w,-25,-53+36*L,50,32):p.drawImage(m,16*C,(16+588*L)*w,852*C,568*w,-25,-53+36*L,50,32)}function Ut(){let l=document.createElement("dialog");l.className="strip-lightbox";let m=document.createElement("style");return m.textContent=`
    .strip-lightbox { background:none; padding:0; margin:auto; border:0; overflow:hidden; max-width:96vw; max-height:94dvh; box-shadow:0 4px 28px #0008 }
    .ui-slot-tooltip:has(> .strip-preview.camera-photo) {width:min(295px,60vw); max-width:none}
    .ui-slot-tooltip .photo-caption, #photo-book .photo-caption {
      position:absolute; inset:auto 0 0; padding:12px 6px 4px; color:white; font-size:14px; text-align:center;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis; text-shadow:0 1px 2px #000;
      background:linear-gradient(transparent,#111b); pointer-events:none
    }
    /* Cover the printed credits in small strips. The full viewer keeps
       that paper margin and shows the title underneath the original. */
    .ui-slot-tooltip .strip-preview:not(.camera-photo) + .photo-caption,
    #photo-book .strip-album:not(.camera-photo) + .photo-caption {
      height:max(6.7%,15px); box-sizing:border-box; align-content:center; padding:0 8px;
      background:#fff6dc; color:#49303e; text-shadow:none; font-size:13px; line-height:1.05
    }
    .strip-lightbox .photo-caption {
      display:block; text-align:center; color:white; font:600 18px/32px var(--ui-font-body,sans-serif);
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis; background:#101a24ed; cursor:zoom-out
    }
    .strip-lightbox:has(.photo-caption) img.camera-photo {
      width:min(1440px,96vw,calc(141dvh - 48px)); max-height:calc(94dvh - 32px)
    }
    .strip-lightbox:has(.photo-caption) img:not(.camera-photo) { max-height:calc(94dvh - 32px) }
    .strip-lightbox::backdrop { background:#05111bbb }
    .strip-lightbox img { display:block; max-width:96vw; max-height:94dvh; cursor:zoom-out; pointer-events:auto }
    .ui-slot-tooltip .strip-preview.camera-photo { width:min(295px,60vw);height:auto;aspect-ratio:3/2 }
    .strip-lightbox .camera-photo { width:min(1440px,96vw,141dvh); aspect-ratio:3/2 }
    .strip-lightbox .photo-missing { width:auto; aspect-ratio:auto; background:#142b40; color:white; padding:10px }
    .strip-art { object-fit:contain; pointer-events:none; image-rendering:auto!important }
    .ui-bag-slot > .strip-art { transform:scale(.86) rotate(7deg) }
    .ui-slot-tooltip:has(> .strip-preview) { padding:0!important; border:0; background:none; min-width:0; box-shadow:0 3px 10px #0008 }
    .strip-preview { display:block; height:min(190px,46dvh); width:auto; aspect-ratio:884 / 1882 }
    .ui-chat-item-tooltip > .strip-preview { height:min(392px,62dvh,165vw,var(--strip-room,100vh)) }
    .ui-chat-item-chip[data-strip], .ui-bag-slot:has(> .strip-art) { cursor:zoom-in }

  `,document.head.append(m),document.body.append(l),l.onpointerdown=l.onkeydown=n=>n.stopPropagation(),l.onclick=n=>{n.stopPropagation(),l.close()},l.onclose=()=>l.replaceChildren(),{show(n,p){if(!(l.open||!n))return l.setAttribute("aria-label",n.alt),l.replaceChildren(n),p&&l.addEventListener("close",p,{once:!0}),l.showModal(),!0},destroy(){l.remove(),m.remove()}}}var Mt=64,Ht=4,ct=40;async function Yt(l,m){let{actors:n,shots:p}=m;if(!Array.isArray(n)||n.length<1||n.length>2||n.some(g=>!g||typeof g.name!="string"||g.name.length>32)||!Array.isArray(p)||p.length!==3)return null;let[{renderPhotoStrip:C},{poses:w,emotes:L,themes:P}]=await Promise.all([import("./photoBoothPortrait-PX556M2W.js"),import("./photoBoothArt-ZFBHMNNT.js")]);return p.some(g=>!g||!w.includes(g.pose)||!P.includes(g.theme)||!L.includes(g.emote)||!L.includes(g.visitorEmote)||typeof g.pet!="boolean"||g.visitorPet!==void 0&&typeof g.visitorPet!="boolean"||g.pet&&!n[0].pet||g.visitorPet&&!n[1]?.pet)?null:C({renderer:l,actors:n,shots:p,name:n.map(g=>g.name).join(" & ")})}function At({isCurrent:l,send:m,slots:n,icons:p,renderer:C,storageOrigin:w,trial:L=!1}){let P=Ut(),g=Lt({send:m,isCurrent:l,trial:L}),{title:F,caption:z,rememberTitle:f}=g,d=new Map,S=new Map,I=new Map,R=new Map,s=new Map,b=new Set,B=new Set,E=!1,y=null,h=0,N=0,x=0,A=!1,K=0,O=0,k=()=>!E&&l(),Y=t=>k()&&st(t);function Q(t){if(!w||t?.kind!=="photo"||t.v!==2||t.width!==1440||t.height!==960)return;let i=w+"/storage/v1/object/sign/camera-photos/",{url:o,thumb:c}=t;if(typeof o!="string"||typeof c!="string"||!o.startsWith(i))return;let e=/^([a-f0-9]{64})\.webp\?token=[\w.-]+$/.exec(o.slice(i.length)),a=e&&i+e[1]+".thumb.webp?token=";if(a&&c.startsWith(a)&&/^[\w.-]+$/.test(c.slice(a.length)))return{url:c,detail:o,title:t.title,revision:t.revision,until:performance.now()+3e5}}function V(t,i){if(!i)return;f(t,i.title??"",i.revision);let o=d.get(t);if(!(o?.url===i.url&&o.detail===i.detail)){d.delete(t),d.set(t,i),d.size>Mt&&D(d.keys().next().value),p()?.set(t,i.url);for(let c of document.querySelectorAll('img[data-strip="'+t+'"]'))c.src=c.classList.contains("strip-full")?i.detail:i.url}}function D(t){let i=p();i?.get(t)===d.get(t)?.url&&i.delete(t),d.delete(t)}function nt(t){URL.revokeObjectURL(S.get(t)),S.delete(t)}function J(t){let i=I.get(t);if(i)return clearTimeout(i.timeout),I.delete(t),i}function j(){if(x=0,!k())return;let t=Array.from(R.values());R.clear();for(let i of t)r(i.key,i.mode,i.dropId,i.zoom)}function r(t,i="view",o=null,c=!1){if(G(t)){if(c=!1,(i==="world"||i==="label")&&F(t)!=null)return;d.get(t)?.until<=performance.now()&&D(t)}if(!Y(t)||(c?S.has(t):d.has(t))||s.has(t)||y===t||i==="world"&&(!o||L))return;let e=I.get(t);if(e){i!=="label"&&(i!==e.mode||o!==e.dropId)&&(e.next={mode:i,dropId:o});return}let a=performance.now();if(a-O>=5200&&(O=a,K=0),I.size+s.size>=ct||K>=ct){if(R.size>=ct&&!R.has(t)){if(!c)return;R.delete(R.keys().next().value)}R.set(t,{key:t,mode:i,dropId:o,zoom:c}),x||(x=setTimeout(j,K>=ct?O+5200-a:400));return}let u={type:"art",key:t,mode:i};i==="world"&&(u.dropId=o),m(u)?(K++===0&&(O=a),I.set(t,{mode:i,dropId:o,timeout:setTimeout(()=>J(t),12e3)})):i==="world"&&(A=!0)}function M(t,i,o){b.has(t)&&(jt(t.canvas,i,o),t.painted=!0,t.update())}async function Z({key:t,recipe:i,image:o,legacy:c}){let e;if(!e&&i&&(e=await Yt(C,i)),!k()||!e)return;let a=document.createElement("canvas");a.width=192,a.height=Math.round(e.height*a.width/e.width);let u=a.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(e,0,0,a.width,a.height);let v=a.toDataURL("image/webp",.94),T=await new Promise(U=>e.toBlob(U,"image/webp",.94));if(!k()||!T)return;S.has(t)&&nt(t),S.set(t,URL.createObjectURL(T)),S.size>Ht&&nt(S.keys().next().value),d.delete(t);let _={url:v,legacy:c};d.set(t,_),d.size>Mt&&D(d.keys().next().value),p()?.set(t,v);for(let U of document.querySelectorAll('img[data-strip="'+t+'"]'))U.src=U.classList.contains("strip-detail")?S.get(t):v;for(let U of b)U.key===t&&M(U,e,c)}function q(){!k()||h||y||!s.size||(h=setTimeout(async()=>{if(h=0,!k())return;let t=s.values().next().value;s.delete(t.key),y=t.key;try{await Z(t)}catch{}finally{y=null,q()}},0))}function W(t){!Y(t.key)||y===t.key||s.has(t.key)||s.size>=ct||(s.set(t.key,t),q())}function X(t,i=""){let o=new Image;if(o.className=i+" strip-art",(i==="strip-full"||i==="strip-preview"||i==="strip-album")&&o.classList.add("strip-detail"),o.alt=F(t)||t,o.draggable=!1,o.dataset.strip=t,o.classList.contains("strip-detail")&&(o.onload=()=>z(o)),G(t)){o.classList.add("camera-photo"),o.referrerPolicy="no-referrer",o.onerror=()=>{o.classList.contains("photo-missing")||((o.src===d.get(t)?.url||o.src===d.get(t)?.detail)&&D(t),o.classList.add("photo-missing"),o.alt="Photo unavailable. Reopen to try again.")};let c=d.get(t);return o.src=(i==="strip-full"?c?.detail:c?.url)||(Ot??=Tt(t).toDataURL()),o}return o.src=o.classList.contains("strip-detail")&&S.get(t)||d.get(t)?.url||_t,o}let $=new IntersectionObserver(t=>{for(let{target:i,isIntersecting:o}of t)!o&&i.isConnected||($.unobserve(i),B.delete(i),o&&i.isConnected&&r(i.dataset.strip,"book"))},{rootMargin:"48px"});function rt(){N=0;for(let t of B)t.isConnected?$.observe(t):($.unobserve(t),B.delete(t))}function et(t,i){if(!Y(t))return!1;if(G(t)){let c=Q(bt(i,t));return c?(V(t,c),!0):!1}let o=bt(i,t);return o?(f(t,o.title??"",o.revision),S.has(t)||W({key:t,recipe:o}),!0):!1}let ot={matches:st,title:F,rememberTitle:f,rename(t,i=!1){Y(t)&&(F(t)==null&&r(t,i?"book":"view"),g.open(t,i))},groundIcon:Tt,broadcast(t){},icon(t,i){let o=X(t,i);return!d.has(t)&&i?.includes("ui-bank-slot-icon")&&(B.add(o),N||(N=requestAnimationFrame(rt))),o},albumPhoto(t,i){return r(t,i?"book":"view",null,!0),X(t,"strip-album")},enlarge(t,i="view"){Y(t)&&(r(t,i,null,!0),P.show(X(t,"strip-full")))},tip(t,i){return Y(i)?(t.replaceChildren(X(i,"strip-preview")),!0):!1},chatTip(t,i,o){return et(i,o)&&ot.tip(t,i)},openChat(t,i,o){return et(t,i)?P.show(X(t,"strip-full"),o):!1},offer(t,i,o,c){if(G(o)&&c){i.dataset.photoOffer=o,i.textContent="Click to view "+(F(o)||o),L||t.addEventListener("pointerenter",()=>r(o,"label")),t.style.cursor="zoom-in",t.addEventListener("click",()=>ot.enlarge(o));return}ot.tip(i,o),!d.has(o)&&(t.addEventListener("pointerenter",()=>r(o)),setTimeout(()=>{t.isConnected&&r(o)},300))},bind(t,i){t.addEventListener("pointerenter",()=>r(i)),t.addEventListener("click",()=>ot.enlarge(i))},bindGround(t,i,o,c,e){if(G(t))return i&&!L&&r(t,"world",i),()=>{};let a={key:t,dropId:i,canvas:o,update:c,detach:e};b.add(a);let u=d.get(t);if(u){let v=new Image;v.onload=()=>M(a,v,u.legacy),v.src=u.url}else r(t,"world",i);return()=>b.delete(a)},sync(){if(k()){for(let t of n())st(t)&&r(t);if(A){A=!1;for(let t of b)t.painted||r(t.key,"world",t.dropId)}}},receive(t){if(t.type==="rename")return g.receive(t);if(!Y(t?.key)||!["art","missing"].includes(t.type))return;let i=J(t.key);if(t.type==="missing"){i?.next&&r(t.key,i.next.mode,i.next.dropId);return}if(G(t.key)){i?.mode==="world"||i?.mode==="label"?(f(t.key,t.title??"",t.revision),i.next&&r(t.key,i.next.mode,i.next.dropId)):i&&V(t.key,Q(t.recipe));return}i&&t.recipe&&f(t.key,t.recipe.title??"",t.recipe.revision),i&&t.recipe&&W({key:t.key,recipe:t.recipe})},reset(){g.close();for(let t of I.keys())J(t);clearTimeout(x),x=K=0,A=!0,R.clear()},destroy(){E=!0,ot.reset(),cancelAnimationFrame(N),clearTimeout(h),$.disconnect(),B.clear();for(let t of b)t.detach();b.clear(),s.clear(),g.destroy();for(let t of d.keys())D(t);for(let t of S.keys())nt(t);P.destroy()}};return import("./worldDrops-FRMKZNKA.js").then(({refreshPhotoDrops:t})=>{k()&&t()}),ot}import{Euler as Kt,Vector2 as Vt,Vector3 as Wt,Vector4 as Xt}from"three";var ft=1440,ht=960,$t=440*1024,It=(l,m,n)=>Math.min(n,Math.max(m,l));async function Gt(l,m){for(let n of[.95,.9,.82,.72,.58,.42,.28]){let p=await new Promise(C=>l.toBlob(C,"image/webp",n));if(!m())return null;if(!p?.size||p.type!=="image/webp")break;if(p.size<=$t)return p}throw new Error("Couldn\u2019t prepare this photo. Try another shot.")}function Rt({renderer:l,scene:m,camera:n,player:p,playerBlob:C,isCurrent:w,roomId:L,status:P,save:g,watchLimits:F}){let z=document.createElement("dialog");z.id="ui-picture-camera",z.setAttribute("aria-label","Camera"),z.innerHTML=Ft;let f=e=>z.querySelector("[data-camera="+e+"]"),d=f("view"),S=d.getContext("2d",{alpha:!1}),I=new Set,R=new Set,s=new Map,b=new AbortController,B=new Kt(0,0,0,"YXZ"),E=new Wt,y=n.quaternion.clone(),h="closed",N,x,A=0,K,O,k,Y,Q,V,D=()=>h!=="closed"&&w()&&L()===N,nt=()=>{I.clear(),s.clear()};function J(e){Q=e,f("remaining").textContent=e==null?"":e===0?"0 left today \xB7 Resets at midnight ET":e+" left today",f("keep").disabled=h!=="review"||e===0}function j(e,a){h=e,nt();let u=e==="live";f("live").hidden=!u,f("review").hidden=u,f("keep").disabled=e!=="review"||Q===0,f("title").disabled=e!=="review",f("retake").disabled=e==="saving",f("cancel").disabled=e==="saving",z.classList.toggle("aiming",u),u&&f("guide").replaceChildren(),f("info").textContent=a||"",d.style.cursor=u?"grab":"default",u&&f("shoot").focus({preventScroll:!0})}function r(e){let a=It(e,1,5);k!==a&&(k=a,f("zoom").textContent=k.toFixed(1)+"\xD7",f("out").disabled=k===1,f("in").disabled=k===5)}function M(){K=Y,O=-.14,r(1)}function Z(){return b.signal.aborted||h!=="closed"||!w()||!m||!p?!1:(N=L(),n.getWorldDirection(E),Y=Math.atan2(-E.x,-E.z),M(),f("title").value="",f("keep").textContent="Keep photo",document.body.append(z),z.showModal(),j("live"),Pt(),V=F?.("camera",J),A=performance.now(),!0)}function q(){h!=="closed"&&(h="closed",V?.(),V=null,J(null),x=null,nt(),z.close(),z.remove(),f("guide").replaceChildren(),d.width=d.height=1)}function W(){q(),R.clear(),b.abort()}function X(){h!=="live"||!D()||(x={nonce:crypto.randomUUID()},f("keep").textContent="Keep photo",j("shutter","Taking photo\u2026"))}function $(){h==="closed"||h==="saving"||(x=null,j("live"),A=performance.now())}async function rt(e,a){let u=()=>a===x&&D();try{let v=await Gt(e,u);if(!v||!u())return;if(a.blob=v,typeof createImageBitmap=="function"){let T=await createImageBitmap(v);try{u()&&e.getContext("2d").drawImage(T,0,0)}finally{T.close()}}u()&&j("review")}catch(v){u()&&j("failed",v.message)}}async function et(){if(h!=="review"||Q===0||!x?.blob||!D())return;let e=x;j("saving","Saving photo\u2026");try{await g(e.blob,e.nonce,f("title").value.trim()),e===x&&D()&&q()}catch(a){if(e!==x||!D())return;f("keep").textContent="Try again",j("review",a?.message||"Couldn\u2019t save your photo. Please try again.")}}function ot(e,a){K+=e/k,O=It(O+a/k,-1.5,1.5)}function t(e=!1){let a=performance.now(),u=e?.025:Math.min(.08,(a-A)/1e3);if(A=a,!I.size)return;let v=(T,_)=>Number(I.has(T)||I.has(_));ot((v("ArrowLeft","KeyA")-v("ArrowRight","KeyD"))*u*1.8,(v("ArrowUp","KeyW")-v("ArrowDown","KeyS"))*u*1.35),r(k*Math.exp((v("Equal","NumpadAdd")-v("Minus","NumpadSubtract"))*u*1.4))}function i(e){if(!D())return q(),e();if(h!=="live"&&h!=="shutter")return e();let a=h==="shutter",{fov:u,aspect:v,near:T,zoom:_}=n;E.copy(n.position),y.copy(n.quaternion);let U=p.visible,H=C?.visible,it=a&&l.getSize(new Vt),tt=a&&l.getViewport(new Xt),dt=a&&l.getPixelRatio(),at;try{a||t(),p.getWorldPosition(n.position),n.position.y+=1.5,n.quaternion.setFromEuler(B.set(O,K,0));let ut=window.innerWidth/Math.max(1,window.innerHeight),wt=Math.max(1,ft/ht/ut);n.fov=62,n.near=.12,n.zoom=k*(a?wt:1)/Math.min(1.6,wt),n.aspect=a?ft/ht:ut,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),p.visible=!1,C&&(C.visible=!1),a&&l.setDrawingBufferSize(ft,ht,1),e();let lt=l.domElement;a?(at=document.createElement("canvas"),at.width=ft,at.height=ht,at.getContext("2d",{alpha:!1}).drawImage(lt,0,0),f("guide").replaceChildren(at)):((d.width!==lt.width||d.height!==lt.height)&&(d.width=lt.width,d.height=lt.height),S.drawImage(lt,0,0))}catch(ut){q(),P("Couldn\u2019t take a photo here. Try again in a moment.","warn"),console.warn("Camera render failed",ut);return}finally{p.visible=U,C&&(C.visible=H),n.position.copy(E),n.quaternion.copy(y),n.fov=u,n.zoom=_,n.near=T,n.aspect=v,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),a&&(l.setDrawingBufferSize(it.x,it.y,dt),l.setViewport(tt))}at&&h==="shutter"&&(h="encoding",rt(at,x),Ct())}function o(e){if(!(h==="closed"&&!R.has(e.code))){if(e.stopImmediatePropagation(),e.type==="keyup"){I.delete(e.code),R.delete(e.code);return}if(h==="closed"){if(e.repeat){e.preventDefault();return}R.delete(e.code);return}if(R.add(e.code),!(e.ctrlKey||e.metaKey||e.altKey||e.key==="Tab")){if(e.target===f("title")){if(e.isComposing)return;(e.key==="Escape"||e.key==="Enter")&&(e.preventDefault(),e.target.blur());return}if(!(e.code==="Enter"&&e.target?.tagName==="BUTTON")&&(e.preventDefault(),!e.repeat)){if(e.key==="Escape"){h!=="saving"&&q();return}h==="live"?e.code==="Space"||e.code==="Enter"?X():e.code==="Digit0"?M():(I.add(e.code),t(!0)):e.code==="KeyR"&&$()}}}}let c={signal:b.signal,capture:!0};window.addEventListener("keydown",o,c),window.addEventListener("keyup",o,c),window.addEventListener("blur",()=>{nt(),R.clear()},{signal:b.signal}),window.addEventListener("wheel",e=>{h!=="closed"&&(e.stopImmediatePropagation(),e.preventDefault(),h==="live"&&r(k*Math.exp(-e.deltaY*(e.deltaMode?.065:.0018))))},{...c,passive:!1}),d.onpointerdown=e=>{h!=="live"||s.size>=2||e.button!==0||(e.preventDefault(),d.setPointerCapture(e.pointerId),s.set(e.pointerId,e),d.style.cursor="grabbing")},d.onpointermove=e=>{let a=s.get(e.pointerId);if(!a)return;let u=e.clientX-a.clientX,v=e.clientY-a.clientY,T=1.22/(d.clientHeight*s.size);if(ot(u*T,v*T),s.size===2){let _=[...s.values()].find(H=>H!==a),U=H=>Math.max(8,Math.hypot(_.clientX-H.clientX,_.clientY-H.clientY));r(k*U(e)/U(a))}s.set(e.pointerId,e)},d.onlostpointercapture=e=>{s.delete(e.pointerId),!s.size&&h==="live"&&(d.style.cursor="grab")},z.oncancel=e=>{e.preventDefault(),h!=="saving"&&q()},z.oncontextmenu=e=>e.preventDefault();for(let e of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","touchmove","touchend"])z.addEventListener(e,a=>a.stopPropagation());return f("shoot").onclick=X,f("keep").onclick=et,f("cancel").onclick=q,f("retake").onclick=$,f("reset").onclick=M,f("in").onclick=()=>r(k+.25),f("out").onclick=()=>r(k-.25),f("grid").onclick=()=>{let e=f("guide").classList.toggle("show-grid");f("grid").setAttribute("aria-pressed",String(e))},{open:Z,render:i,close:q,destroy:W,get active(){return h!=="closed"}}}var Ft=`
<style>
#ui-picture-camera {
  position:fixed; inset:0; padding:0; margin:0; width:100dvw; height:100dvh;
  max-width:none; max-height:none; border:0; border-radius:0; box-shadow:none;
  background:transparent; overflow:hidden; color:white; user-select:none; touch-action:none;
  font:700 17px/1 var(--ui-font-body,sans-serif); pointer-events:auto
}
#ui-picture-camera::backdrop { background:transparent }
#ui-picture-camera [hidden] { display:none!important }
#ui-picture-camera [data-camera=view] {
  position:absolute; inset:0; width:100%; height:100%; display:block; touch-action:none; image-rendering:auto
}
#ui-picture-camera [data-camera=guide] {
  position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
  width:min(100dvw,150dvh); aspect-ratio:3/2; pointer-events:none;
  box-shadow:0 0 0 100vmax #0208108c;
}
#ui-picture-camera.aiming [data-camera=guide] { box-shadow:0 0 0 100vmax #02081035 }
#ui-picture-camera [data-camera=guide] canvas { display:block; width:100%; height:100%; image-rendering:auto }
/* A quick shutter over the viewfinder, outside the pixels sent to the printer. */
@media (prefers-reduced-motion: no-preference) {
  #ui-picture-camera [data-camera=guide]:has(>canvas)::before,
  #ui-picture-camera [data-camera=guide]:has(>canvas)::after {
    content:""; position:absolute; inset:0 0 50%; background:#080b12ed;
    transform:scaleY(0); transform-origin:top; animation:pc-shutter 180ms ease-in-out;
  }
  #ui-picture-camera [data-camera=guide]:has(>canvas)::after { inset:50% 0 0; transform-origin:bottom }
  @keyframes pc-shutter { 35%,48% { transform:scaleY(1) } }
}
#ui-picture-camera.aiming [data-camera=guide]::before {
  content:""; position:absolute; inset:10px; --mark:linear-gradient(white,white);
  background:var(--mark) left top,var(--mark) right top,var(--mark) left bottom,var(--mark) right bottom,
    var(--mark) left top,var(--mark) right top,var(--mark) left bottom,var(--mark) right bottom;
  background-repeat:no-repeat; background-size:18px 2px,18px 2px,18px 2px,18px 2px,2px 18px,2px 18px,2px 18px,2px 18px;
  filter:drop-shadow(0 1px 2px #0009); opacity:.82
}
#ui-picture-camera.aiming .show-grid::after {
  content:""; position:absolute; inset:0;
  --lines:transparent calc(100% / 3 - .5px),#fff9 calc(100% / 3 - .5px) calc(100% / 3 + .5px),
    transparent calc(100% / 3 + .5px) calc(200% / 3 - .5px),#fff9 calc(200% / 3 - .5px) calc(200% / 3 + .5px),transparent calc(200% / 3 + .5px);
  background:linear-gradient(to right,var(--lines)),linear-gradient(to bottom,var(--lines))
}
#ui-picture-camera .pc-shade { position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(#0004,transparent 14%,transparent 74%,#0006) }
#ui-picture-camera button {
  background:none; border:0; padding:0; margin:0; box-shadow:none; color:white; font:inherit;
  cursor:pointer; min-width:44px; min-height:44px; display:grid; place-items:center;
  filter:drop-shadow(0 1px 3px #000a); pointer-events:auto; touch-action:manipulation
}
#ui-picture-camera button:hover:not(:disabled), #ui-picture-camera [aria-pressed=true] { color:#ffda7b }
#ui-picture-camera button:focus-visible { outline:2px solid #ffda7b; outline-offset:3px }
#ui-picture-camera button:disabled { opacity:.55; cursor:default }
#ui-picture-camera svg { width:24px; height:24px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round }
#ui-picture-camera .pc-top, #ui-picture-camera [data-camera=cancel] { position:absolute; top:max(12px,env(safe-area-inset-top)) }
#ui-picture-camera .pc-top { left:max(16px,env(safe-area-inset-left)); display:flex; gap:5px }
#ui-picture-camera [data-camera=cancel] { right:max(16px,env(safe-area-inset-right)); z-index:1 }
#ui-picture-camera [data-camera=remaining] {
  position:absolute; top:calc(max(12px,env(safe-area-inset-top)) + 13px);
  left:calc(max(16px,env(safe-area-inset-left)) + 98px); right:calc(max(16px,env(safe-area-inset-right)) + 52px);
  text-align:right; font-size:14px; line-height:1.25; text-shadow:0 1px 4px #000,0 0 3px #000; pointer-events:none
}
#ui-picture-camera .pc-bottom, #ui-picture-camera [data-camera=review] {
  position:absolute; bottom:max(22px,env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%);
  display:flex; align-items:center; gap:12px
}
#ui-picture-camera .pc-bottom { flex-direction:column; gap:5px }
#ui-picture-camera .pc-zoom { display:flex; align-items:center; text-shadow:0 1px 3px #000b }
#ui-picture-camera .pc-zoom button { font:500 26px/1 system-ui }
#ui-picture-camera [data-camera=zoom] { width:56px; text-align:center; font:700 16px/1 system-ui }
#ui-picture-camera [data-camera=shoot] {
  width:72px; height:72px; box-sizing:border-box; border:3px solid white; border-radius:50%;
  padding:4px; background:white content-box; transition:transform .1s;
}
#ui-picture-camera [data-camera=shoot]:active { transform:scale(.9) }
#ui-picture-camera [data-camera=review] {
  display:grid; grid-template-columns:auto auto; gap:6px clamp(30px,10vw,130px);
}
#ui-picture-camera [data-camera=title] {
  grid-column:1/-1; width:min(255px,80vw); justify-self:center; box-sizing:border-box;
  margin:0; padding:6px 0; border:0; border-bottom:1px solid #fff9; border-radius:0;
  color:white; background:none; box-shadow:none; outline:none; font:inherit; text-align:center;
  text-shadow:0 1px 4px #000,0 0 2px #000; user-select:text; touch-action:manipulation;
}
#ui-picture-camera [data-camera=title]::placeholder { color:#fff; opacity:.9 }
#ui-picture-camera [data-camera=title]:focus { border-color:#ffda7b }
#ui-picture-camera [data-camera=review]:not([hidden]) ~ [data-camera=info] { bottom:123px }
#ui-picture-camera [data-camera=review] button { display:flex; gap:8px; font-size:20px; white-space:nowrap }
#ui-picture-camera [data-camera=info] { position:absolute; bottom:92px; inset-inline:10%; text-align:center;
  text-shadow:0 1px 4px #000,0 0 3px #000; pointer-events:none }
@media (max-height:480px) and (orientation:landscape) {
  #ui-picture-camera .pc-bottom { bottom:50%; left:auto; right:max(16px,env(safe-area-inset-right)); transform:translateY(50%) }
  #ui-picture-camera .pc-zoom { position:absolute; right:100%; top:50%; transform:translateY(-50%) }
  #ui-picture-camera [data-camera=shoot] { width:62px; height:62px }
}
</style>
<canvas data-camera="view" aria-label="Drag or use arrow keys to aim. Scroll or pinch to zoom."></canvas>
<div data-camera="guide" aria-hidden="true"></div>
<div class="pc-shade"></div>
<span data-camera="remaining" aria-live="polite"></span>
<button data-camera="cancel" aria-label="Close" title="Close (Esc)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19L19 5"/></svg></button>
<div data-camera="live">
  <div class="pc-top">
    <button data-camera="grid" aria-label="Grid" title="Grid" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8h20M2 16h20M8 2v20M16 2v20"/></svg></button>
    <button data-camera="reset" aria-label="Reset view" title="Reset view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/></svg></button>
  </div>
  <div class="pc-bottom">
    <div class="pc-zoom">
      <button data-camera="out" aria-label="Zoom out">\u2212</button>
      <span data-camera="zoom"></span>
      <button data-camera="in" aria-label="Zoom in">+</button>
    </div>
    <button data-camera="shoot" aria-label="Take photo" title="Take photo (Space)"></button>
  </div>
</div>
<div data-camera="review" hidden>
  <input data-camera="title" aria-label="Name" placeholder="Name" maxlength="32" autocomplete="off" enterkeyhint="done">
  <button data-camera="retake"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/></svg>Retake</button>
  <button data-camera="keep">Keep photo</button>
</div>
<div data-camera="info" role="status"></div>`;function qt(l=Math.floor(yt())){if(!Number.isSafeInteger(l)||l<0||l>0xffffffffffff)throw new RangeError("Invalid intent time");let m=new Uint8Array(16);if(globalThis.crypto?.getRandomValues)globalThis.crypto.getRandomValues(m);else for(let p=0;p<m.length;p++)m[p]=Math.floor(Math.random()*256);for(let p=5,C=l;p>=0;p--,C=Math.floor(C/256))m[p]=C%256;m[6]=m[6]&15|112,m[8]=m[8]&63|128;let n=Array.from(m,p=>p.toString(16).padStart(2,"0")).join("");return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}var mt="Photo Book",gt=32,xt=new URL("../../assets/booth/PhotoBook.png",import.meta.url).href,pt=l=>kt(l)===mt&&!l.startsWith("note:"),Nt=l=>l.shiftKey||l.ctrlKey||l.altKey||l.metaKey,vt=l=>l.reduce((m,n)=>m+n.qty,0);function Zt(l,m,n){let p=0;for(;p<l.length;){let C=l.slice(p,p+(n?2:4));if(C.length===4&&C.filter(w=>G(w.key)).length%2&&C.pop(),m<p+C.length)return{start:p,visible:C};p+=C.length}return{start:0,visible:[]}}function Qt(l){let m=[],n=[];for(let p of l)(G(p.key)?m:n).push(p);if(!m.length||!n.length){let p=Math.ceil(l.length/2);return[l.slice(0,p),l.slice(p)]}return l[0]===m[0]?[m,n]:[n,m]}function Dt({slots:l,icons:m,send:n,art:p,status:C,isCurrent:w,reconcile:L,holdingsDocument:P,refresh:g,trial:F}){let z=document.createElement("style");z.textContent=Jt,document.head.append(z);let f,d=document.createElement("dialog");d.id="photo-book",d.setAttribute("aria-labelledby","pb-title"),d.innerHTML=`
    <header class="ui-trade-header">
      <span id="pb-title" class="ui-trade-title">Picture Book</span>
      <div role="status"></div>
      <button class="ui-bank-close-btn" data-close aria-label="Close Picture Book">\xD7</button>
    </header>
    <section class="pb-intro">
      <img src="${xt}" alt="">
      <div><p></p><button class="pb-primary" data-claim>Get free Picture Book</button></div>
    </section>
    <section class="pb-album" hidden>
      <nav aria-label="Photos">
        <button data-book></button><button data-bag></button>
        <button data-all class="pb-primary">Add all</button>
      </nav>
      <div class="pb-pages"></div>
      <footer>
        <button data-prev aria-label="Previous page"><svg viewBox="0 0 26 22" aria-hidden="true"><path d="M23 11H3m8-8-8 8 8 8"/></svg></button>
        <button data-next aria-label="Next page"><svg viewBox="0 0 26 22" aria-hidden="true"><path d="M3 11h20M15 3l8 8-8 8"/></svg></button>
      </footer>
    </section>`,document.body.append(d);let S=o=>d.querySelector(o),I=S(".pb-intro"),R=S(".pb-album"),s=S(".pb-pages"),b=S("[role=status]"),B=matchMedia("(max-width:565px)"),E=matchMedia("(prefers-reduced-motion:reduce)"),y;function h(){y&&(y.animation.cancel(),y.left.remove(),y.right.remove(),y=null,s.inert=!1)}let N=0,x,A,K=!1,O="book",k=0,Y=!1,Q,V=!1,D=[];async function nt(){let o=performance.now();for(;D.length&&o-D[0]>=5200;)D.shift();D.length>=12&&(await new Promise(c=>{let e=setTimeout(c,D[0]+5200-o);Q=()=>{clearTimeout(e),c()}}),Q=null,Y||D.shift())}let J=()=>{let o=new Map;for(let c of l())p.matches(c)&&o.set(c,(o.get(c)||0)+1);return[...o].map(([c,e])=>({key:c,qty:e}))},j;function r(o){let c=P?.();if(!(!c||!Number.isSafeInteger(x.revision)||c.rev!==x.revision||c.generation!==x.generation||!Array.isArray(c.stacks))){if(j?.revision!==c.rev||j.generation!==c.generation){let e=c.stacks.filter(a=>a.loc==="stream_bank"&&a.form==="loose"&&a.variant==="-"&&p.matches(a.item)).map(a=>({key:a.item,qty:a.qty,serial:Number(a.item.slice(a.item.lastIndexOf(" ")+1))}));if(e.length!==x.distinctCount||vt(e)!==x.total)return;e.sort((a,u)=>u.serial-a.serial),j={revision:c.rev,generation:c.generation,items:e}}return{...x,offset:o,stored:j.items.slice(o,o+gt)}}}async function M(o,c,e,a=!1){if(D.length>=12&&await nt(),Y||!w())return;let u=qt();return new Promise((v,T)=>{if(!n({type:"book",action:o,key:c,nonce:u,offset:e,...a?{defer:!0}:{}}))return T(Error("The Picture Book is reconnecting."));D.push(performance.now());let _=setTimeout(()=>q(),12e3);A={nonce:u,resolve:v,reject:T,timer:_}})}function Z(o){if(!A||o.nonce!==A.nonce)return;let c=A;A=null,clearTimeout(c.timer),o.error?c.reject(Error(o.error)):c.resolve(o)}function q(){Y=!0,Q?.(),A&&(clearTimeout(A.timer),A.reject(Error("Connection interrupted. Reopen the book to check your photos.")),A=null)}function W(){if(h(),!d.open)return;let o=x?.owned&&!x.banked;if(I.hidden=!!o,R.hidden=!o,!o){S(".pb-intro p").textContent=x?x.banked?"Your Picture Book is in your Bank. Withdraw it to open your photos.":"Keep photos and photo strips in your Bank and browse them anywhere. Your Picture Book takes one Bag slot.":b.textContent?"":"Opening your Picture Book\u2026",S("[data-claim]").hidden=!x||x.owned;return}let c=J(),e=O==="book",a=e?x.stored:c,u=e?x.offset??0:0,v=e?x.distinctCount??a.length:a.length,{start:T,visible:_}=Zt(a,Math.min(a.length-1,k-u),B.matches);k=u+T,N=k+_.length;for(let[H,it]of[["book",x.total??vt(x.stored)],["bag",vt(c)]]){let tt=S("[data-"+H+"]");tt.textContent=(H==="book"?"Book":"Bag")+" ("+it+")",tt.setAttribute("aria-pressed",String(O===H))}S("[data-all]").hidden=!c.length,S("[data-prev]").disabled=k===0,S("[data-next]").disabled=N>=v,S("footer").setAttribute("aria-label",v?"Photos "+(k+1)+" to "+N+" of "+v:"No photos");let U=[document.createElement("div"),document.createElement("div")];if(s.replaceChildren(...U),!_.length){let H=document.createElement("p");H.textContent=e?"Choose a photo or strip from your Bag to add it here.":"No photos in your Bag.",U[0].append(H);return}for(let[H,it]of Qt(_).entries()){it.length&&G(it[0].key)&&(U[H].className="pb-stack");for(let tt of it)U[H].append(X(tt,e))}}function X({key:o,qty:c},e){let a=document.createElement("div");a.className=G(o)?"pb-card pb-wide":"pb-card";let u=document.createElement("button");if(u.className="pb-print",u.setAttribute("aria-label","Enlarge "+o),u.append(p.albumPhoto(o,e)),u.onclick=()=>p.enlarge(o,e?"book":"view"),c>1){let _=document.createElement("span");_.textContent="\xD7"+c,u.append(_)}let v=document.createElement("button");v.className="pb-transfer",v.title=e?"Take out":"Add to Picture Book",v.textContent=e?"\xD7":"+",v.setAttribute("aria-label",(e?"Take out ":"Add ")+o),v.onclick=()=>et(e?"take":"file",[o]);let T=document.createElement("button");return T.className="pb-rename",T.title="Rename",T.setAttribute("aria-label","Rename "+o),T.innerHTML='<svg viewBox="0 0 20 20" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><path d="m3 17 1-4L14 3l3 3L7 16zM12 5l3 3"/></svg>',T.onclick=()=>p.rename(o,e),u.oncontextmenu=_=>{_.preventDefault(),_.stopPropagation(),p.rename(o,e)},a.append(u,v,T),a}function $(o){o&&(h(),(R.contains(document.activeElement)||I.contains(document.activeElement))&&d.focus({preventScroll:!0})),K=o,d.setAttribute("aria-busy",String(o)),I.inert=R.inert=o}function rt(){let o=l().filter(p.matches);return o.length?et("file",o):C("No photos in your Bag.")}async function et(o,c=[void 0]){if(V||!w())return;if(K)return C("Wait for the Picture Book to finish.");if(o==="file"&&!l().some(pt))return C("Carry your Picture Book to add photos.");$(!0),Y=!1,b.textContent="";let e=0;try{for(let a of c){c.length>1&&(b.textContent="Adding "+(e+1)+" of "+c.length+"\u2026");let u=o==="file"&&(!d.open||e+1<c.length),v=await M(o,a,o==="file"?0:x?.offset??0,u);if(!v)break;Array.isArray(v.stored)&&(x=v),e++}if(!e||V)return;if((o==="list"||o==="claim")&&(O=!x.stored.length&&J().length?"bag":"book"),o==="file"&&c.length>1&&(O="book",k=0),o!=="list"&&w()){let a=G(c[0])?"Photo":"Photo strip",u=o==="claim"?"Picture Book added to your Bag.":o==="take"?a+" returned to your Bag.":e===1?a+" added to your book.":e+(c.some(G)?" photos":" strips")+" added to your book.";d.open?b.textContent=u:C(u)}}catch(a){if(d.open){if(b.textContent=a.message,e&&!Y&&!V&&w()){let u=await M("list",void 0,0).catch(()=>null);u&&(x=u)}}else!V&&w()&&C(a.message,"warn")}finally{!V&&o!=="list"&&w()&&(await L().catch(()=>!1),!V&&w()&&(p.sync(),o==="file"&&!J().length&&(O="book",k=0))),$(!1),W()}}function ot(){V||!w()||K||d.open||(x=null,k=0,b.textContent="",d.showModal(),W(),et("list"))}async function t(o){if(K||R.hidden||S(o<0?"[data-prev]":"[data-next]").disabled)return;(s.contains(document.activeElement)||S("footer").contains(document.activeElement))&&d.focus({preventScroll:!0}),h(),b.textContent="";let c=o>0,e=c?N:k-1;if(O==="book"&&x.offset!=null&&(e<x.offset||e>=x.offset+x.stored.length)){$(!0);try{let tt=Math.floor(e/gt)*gt,dt=r(tt)??await M("list",void 0,tt);if(!dt||!d.open||Y||!w())return;x=dt}catch(tt){d.open&&(b.textContent=tt.message);return}finally{$(!1)}}let[a,u]=s.children,v=c?u:a,T=c?a:u;if(k=e,W(),R.hidden||E.matches||!s.animate)return;let _=s.children[c?0:1];s.inert=!0,s.append(a,u);let U={duration:390,easing:"cubic-bezier(.35,.03,.25,1)",fill:"both"},H=tt=>"rotateY("+tt+"deg)";T.animate([{filter:"brightness(1)"},{filter:"brightness(.83)"}],U),v.animate([{transform:H(0)},{transform:H(-180*o)}],U);let it=_.animate([{transform:H(180*o),zIndex:1},{transform:H(0),zIndex:1}],U);y={animation:it,left:a,right:u},it.onfinish=()=>{y?.animation===it&&h()}}S("[data-close]").onclick=()=>d.close(),S("[data-claim]").onclick=()=>et("claim"),S("[data-all]").onclick=rt;for(let o of["bag","book"])S("[data-"+o+"]").onclick=()=>{O=o,k=0,b.textContent="",W()};S("[data-prev]").onclick=()=>t(-1),S("[data-next]").onclick=()=>t(1),d.onclose=()=>{h(),j=null,Y=!0,Q?.(),s.replaceChildren()},d.onkeydown=o=>{!K&&(o.key==="ArrowLeft"||o.key==="ArrowRight")&&(o.preventDefault(),t(o.key==="ArrowLeft"?-1:1))};for(let o of[d,f])for(let c of["keydown","keyup","pointerdown","pointerup","wheel","click"])o?.addEventListener(c,e=>e.stopPropagation());return B.addEventListener("change",W),E.addEventListener("change",h),{matches:pt,open:ot,receive:Z,reset:q,ready(){m()?.set(mt,xt),g(),d.open&&!K&&et("list")},actions(o){if(pt(o))return[{label:"Open Picture Book",fn:ot},{label:"Fill",fn:rt}];if(p.matches(o)){let c=[{label:"Rename",fn:()=>p.rename(o)}];return l().some(pt)&&c.unshift({label:"Add to Picture Book",fn:()=>et("file",[o])}),c}},drop(o,c,e,a,u){let v=e[o];if(!p.matches(v)||!pt(e[c])||Nt(a)||Nt(u))return!1;let T=l();return T[o]!==v||T[c]!==e[c]?!1:(et("file",[v]),!0)},destroy(){V=!0,q(),h(),B.removeEventListener("change",W),E.removeEventListener("change",h),d.remove(),f?.remove(),m()?.get(mt)===xt&&m().delete(mt),z.remove()}}}var Jt=`
#playtest-photo-book,#photo-book {pointer-events:auto; color:#e6f3ff; font:500 15px/1.25 var(--ui-font-body)}
#playtest-photo-book {position:fixed; top:60px; left:231px; height:36px; padding:0 10px 0 4px; z-index:219;
  display:flex; align-items:center; gap:3px; background:#142c41ed; color:#ffde98; border:1px solid #64b4ff55;
  border-radius:8px; cursor:pointer; box-shadow:0 3px 9px #101c2966}
#playtest-photo-book img {height:32px; width:32px}
body:not(:has(#playtest-scrolls)) #playtest-photo-book {left:136px}
#photo-book {--shot:min(41vw,54dvh,325px); --nav:46px; --foot:36px; --actions:39px;
  width:min(730px,96vw); height:calc(60px + var(--nav) + var(--shot) + var(--actions) + var(--foot));
  box-sizing:border-box; padding:0 7px 8px; overflow:hidden; margin:auto; max-height:97dvh;
  background:linear-gradient(#b33347,#cf4148 50%,#a12841); color:#593023;
  border:0; border-radius:6px; box-shadow:0 4px 0 #641735,0 12px 45px #0008, inset 0 2px #f7816e}
#photo-book::backdrop {background:rgba(5,17,27,.68)}
#photo-book [hidden] {display:none!important}
#photo-book :is(.pb-intro,.pb-album) {height:calc(100% - 40px)}
#photo-book * {box-sizing:border-box}
#photo-book .ui-trade-header {position:relative; display:grid; place-items:center; min-height:40px; border:0; background:none}
#photo-book .ui-trade-title {font-size:17px; color:#fff4cc; text-shadow:0 1px 2px #72142e}
#photo-book [data-close] {position:absolute; right:0; top:0; inset-block-end:auto; width:38px; height:38px;
  color:#ffefcb; background:none; border:0; font-size:22px}
#photo-book .pb-intro {display:grid; grid-template-columns:1fr 1fr; place-items:center}
#photo-book .pb-intro img {width:min(79%,205px,45dvh); image-rendering:auto}
#photo-book .pb-intro div {width:80%; text-align:center; max-width:240px}
#photo-book p {margin:0 0 12px; line-height:1.45}
#photo-book button {font:inherit; cursor:pointer; border:0; background:none; color:inherit; padding:0}
#photo-book :focus-visible {outline:2px solid #16858c; outline-offset:1px}
#photo-book button:disabled {opacity:.35; cursor:default}
#photo-book [data-claim] {padding:8px 13px; font-weight:700; background:#126a5e; color:white; border-radius:6px}
#photo-book [aria-pressed=true] {font-weight:800; color:#972543; border-bottom:2px solid currentColor}
#photo-book button:enabled:hover {color:#a02845; text-decoration:underline}
#photo-book .pb-print:hover {filter:brightness(1.04)}
#photo-book :is([data-close],[data-claim]):hover {color:white; filter:brightness(1.15); text-decoration:none}
#photo-book[aria-busy=true] {cursor:progress}
#photo-book nav,#photo-book footer {display:flex; position:relative; z-index:2; height:var(--nav);
  align-items:center; gap:18px; padding:0 4%}
#photo-book nav button {height:34px; min-width:50px; font-size:16px; font-weight:600}
#photo-book [data-all] {margin-left:auto; margin-right:7%; font-weight:800; color:#12675a}
#photo-book footer {justify-content:space-between; height:var(--foot); padding:0 1% 3px}
#photo-book footer button {display:grid; place-items:center; width:44px; height:100%; color:#832c38}
#photo-book footer button:disabled {visibility:hidden}
#photo-book footer svg {width:24px; height:21px; fill:none; stroke:currentColor; stroke-width:3; stroke-linecap:round; stroke-linejoin:round}
#photo-book [role=status] {position:absolute; inset:0 40px; display:grid; place-items:center; text-align:center; color:#fff4cc; font-size:14px}
#photo-book .ui-trade-header:has([role=status]:not(:empty)) .ui-trade-title {visibility:hidden}
#photo-book .pb-album,#photo-book .pb-intro {
  --paper:linear-gradient(100deg,#ffecc4,#fff7dc 36%,#fff3d2 87%,#ecd6a3);
  position:relative; border-radius:3px;
  background:linear-gradient(90deg,transparent 46%,#6e3a191c 49.7%,#78432a77 50%,#fffbde 50.3%,#8b51201f 51%,transparent 55%),
    var(--paper) left/50% 100% no-repeat,var(--paper) right/50% 100% no-repeat;
  box-shadow:0 3px #c08956,0 1px 5px #54213a66,inset 0 -2px #f0d19a
}
#photo-book .pb-album {display:flex; flex-direction:column; justify-content:space-between}
#photo-book .pb-album::after {content:""; position:absolute; width:18px; height:37px; right:4%; top:-2px; z-index:2;
 background:linear-gradient(90deg,#178582,#12bba7 20%,#15bda9 85%,#188983); clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%); pointer-events:none}
#photo-book .pb-pages {position:absolute; inset:0; display:grid; grid-template-columns:1fr 1fr; perspective:3200px; overflow:clip; border-radius:inherit}
#photo-book .pb-pages > div {display:flex; align-items:center; min-width:0; padding:calc(var(--nav) + 6px) 4% calc(var(--foot) + 6px)}
#photo-book .pb-pages > :nth-child(odd) {grid-area:1/1; transform-origin:right center}
#photo-book .pb-pages > :nth-child(even) {grid-area:1/2; transform-origin:left center}
#photo-book .pb-pages[inert] > div {backface-visibility:hidden; background:var(--paper); box-shadow:0 2px 18px #59341350}
#photo-book .pb-pages > div {justify-content:center; gap:4%}
#photo-book .pb-card {position:relative; width:min(47%,calc(var(--shot) * 884 / 1882)); aspect-ratio:884/1882}
#photo-book .pb-print {display:block; position:absolute; inset:0; width:100%; height:100%;
  box-shadow:0 2px 7px #6d442b55; cursor:zoom-in}
#photo-book .pb-pages > .pb-stack {flex-direction:column; gap:12px}
#photo-book .pb-wide {width:min(96%,calc((var(--shot) + var(--actions) - 12px) * .75)); aspect-ratio:3/2}
#photo-book .pb-print img {position:absolute; inset:0; display:block; height:100%; width:100%; object-fit:contain}
#photo-book .pb-print::after {content:"";position:absolute; inset:-2px; pointer-events:none;
 background:linear-gradient(135deg,#976143 0 9px,transparent 10px),linear-gradient(-45deg,#976143 0 9px,transparent 10px)}
#photo-book .pb-print span {position:absolute; bottom:8px; right:-4px; padding:1px 7px; color:white; border-radius:10px; background:#513457}
#photo-book .pb-rename {position:absolute; top:0; right:30px; display:grid; place-items:center; width:30px; height:30px;
  color:white; padding:0 0 5px}
#photo-book .pb-rename svg {filter:drop-shadow(0 1px 2px #121821) drop-shadow(0 0 1px #121821)}
#photo-book .pb-rename:enabled:hover, #photo-book .pb-rename:focus-visible {color:#ffdf87; outline:none}
#photo-book .pb-rename:focus-visible svg {border-bottom:2px solid currentColor}
@media (hover:hover) and (pointer:fine) {
  #photo-book .pb-card:not(:hover):not(:focus-within) .pb-rename {opacity:0}
}
#photo-book .pb-transfer {position:absolute; top:0; right:0; width:32px; height:32px; padding:0 0 7px 7px;
  color:white; font:600 20px/1 var(--ui-font-body); text-shadow:0 1px 3px #211309,0 0 2px #211309;
  background:radial-gradient(ellipse at top right,#210f086b,transparent 74%)}
#photo-book .pb-transfer:enabled:hover {color:#fff3bc; text-decoration:none; text-shadow:0 0 3px #651c1d,0 1px 4px #430915}
@media(pointer:coarse) {
  #photo-book .pb-transfer {width:38px;height:38px;padding:0 0 11px 11px}
  #photo-book .pb-rename {right:38px;width:38px;height:38px;padding-bottom:11px}
}
#photo-book .pb-pages p {text-align:center; margin:auto; max-width:80%}
@media(max-width:565px) {
 #photo-book {width:min(422px,96vw); --shot:min(82vw,51dvh,330px)}
 #photo-book .pb-card:not(.pb-wide) {width:min(91%,calc(var(--shot) * 884 / 1882))}
 #photo-book nav {gap:12px}
 #photo-book nav button {font-size:14px; min-width:40px}
 #photo-book [data-all] {margin-right:9%}
}
@media(max-width:370px) {#playtest-photo-book span {display:none} #playtest-photo-book {padding:0 3px}}
@media(max-height:540px) {
 #photo-book {--nav:36px; --foot:29px; --actions:33px; --shot:min(41vw,calc(96dvh - 158px))}
 #photo-book .pb-intro div {font-size:13px}
 #photo-book .pb-intro p {margin-bottom:6px}
 #photo-book [data-claim] {padding:5px 7px}
}
@media(max-width:565px) and (max-height:540px) {
 #photo-book {--shot:min(80vw,calc(96dvh - 158px))}
}
`;async function ze(l){let{isCurrent:m,ui:n,connection:p,trial:C}=l,w=p(),L=new AbortController,P=(r,M="info")=>n.setStatus(r,M),g,F,z,f,d,S,I,R,s,b=()=>!L.signal.aborted&&m();function B(r){return b()?w.sendPhoto(r):!1}function E(r){nt(r).catch(M=>{b()&&(r.type==="seated"&&k(),console.warn("Photo Booth",M),P("Couldn\u2019t load the photo. Try again.","warn"))})}if(!b())return R?.stop();let y=St({send:B,isCurrent:b,roomId:l.roomId}),h=At({...l,send:B}),N=Dt({...l,art:h,send:B,status:P}),x=Bt({...l,art:h,book:N,isCurrent:b,status:P,send:B,onPrint:J,watchLimits:y.watch},Rt),A=Et({...l,sit:K,status:P,openBook:N.open});function K(){let r=A.getSeat();if(!r||g)return;if(l.netState){let{x:q,y:W,z:X}=l.player.position;w.sendStateNow({...l.netState(),x:q,y:W,z:X,moving:!1,instance:r.room})}let M=l.getCompanion(),Z=M&&{shape:M.shape,shade:M.shade,size:M.size,skin:M.skin};if(!B({type:"seat",room:r.room,booth:r.booth,owner:r.owner,pet:Z})){A.leaveSeat(),P("The photo printer is connecting. Try the booth again in a moment.","warn");return}g={...r,pet:Z,started:Date.now()},F=setInterval(Y,450)}function O(){g&&B({type:"leave"}),g=f=I=null,clearInterval(F),z?.dispose(),z=null,A.leaveSeat()}function k(r){d?.close(),g&&O(),r&&P(r,"warn")}function Y(){if(!b())return j();let r=A.getSeat();if(!r||r.room!==g.room||r.booth!==g.booth)return k();!f&&Date.now()-g.started>1e4&&k("Try entering the booth again.")}function Q(r,M,Z){let q={type:"print",nonce:M,partner:f?.partner?.peer};return B({...q,shots:Z})}function V(){return S??=import("./photoBoothCamera-7JHKYU5P.js").then(async({mountPhotoBooth:r})=>{b()&&(d=r({...l,getPet:()=>z?.pet,enterBooth:A.enterBooth,leaveBooth:O,print:Q,watchLimits:y.watch,publish:M=>f?.partner&&B({type:"edit",state:M}),control:(M,Z,q)=>f?.partner&&B({type:"control",action:M,index:Z,value:q})}))}).catch(r=>{throw S=null,r})}async function D(r){if(!A.place(r.leader,!!r.partner))return k();if(f=r,I=null,await V(),f!==r||!b())return;let{partner:M,leader:Z,actors:q}=r,W,X;if(!C){let{createPhotoBoothPortrait:$}=await import("./photoBoothPortrait-PX556M2W.js"),rt=await $({renderer:l.renderer,actors:q});if(f!==r||!b())return rt.dispose();z?.dispose(),z=rt,X={actors:q,portrait:z}}d.open(W,Z,X),g.open=r,I&&d.sync(I),I=null}async function nt(r){if(!b())return j();if(r.type==="ready"){if(y.ready(),r.refresh&&await l.reconcile(),!b())return;h.sync(),N.ready()}else r.type==="limits"?y.receive(r):r.type==="notice"?r.message&&P(r.message,"warn"):r.type==="disconnect"?(y.stop(),x.reset(),h.reset(),N.reset(),g&&k("Disconnected from the Photo Booth.")):r.type==="camera"?(r.title&&h.rememberTitle(r.key,r.title),x.receive(r)):r.type==="book"?N.receive(r):r.type==="error"?(g&&!d?.isOpen()&&O(),g&&d?.isOpen()&&d.error(r.message),P(r.message,"warn")):r.type==="left"?k():r.type==="seated"&&g?await D(r):r.type==="edit"&&g&&f?.partner?g.open!==f?I=r.state:d.sync(r.state):r.type==="control"&&g&&f?.partner&&g.open===f?d.control(r.action,r.index,r.value):r.type==="printed"?(k(),await J("Photo strip "+r.serial)):await h.receive(r)}async function J(r){if(await l.reconcile().catch(()=>!1),!!b()){if(!l.slots().includes(r))return P("Photo printed. Your Bag is syncing.");h.sync(),document.getElementById("ui-inventory-grid")?.getClientRects().length||document.querySelector('.ui-tab-btn[data-tab="inventory"]')?.click(),P((h.title(r)||r)+" added to your Bag.")}}function j(){L.signal.aborted||(y.stop(),k(),L.abort(),s?.(),A.dispose(),d?.destroy(),x.destroy(),N.destroy(),h.destroy(),R?.stop())}return window.addEventListener("q529-stop",j,{signal:L.signal}),window.addEventListener("pagehide",r=>{r.persisted||j()},{signal:L.signal}),C?await V():(s=w.listenPhotos(E),w.getTransportToken()&&E({type:"ready"})),j}export{ze as startPhotoBooth};

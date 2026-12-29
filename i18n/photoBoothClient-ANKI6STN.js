import"./chunk-CPBPJSEI.js";import"./chunk-Q5SBA2UP.js";import"./chunk-SQWDTCLO.js";import"./chunk-K7JD6QEF.js";import{k as Le}from"./chunk-LNMK43UB.js";import"./chunk-7VETXTMY.js";import"./chunk-N5QQR5XB.js";import"./chunk-IY7YPJGT.js";import"./chunk-T35YXTVW.js";import"./chunk-XPUA62YN.js";import"./chunk-F54CVYZO.js";import"./chunk-HJ7U4IEU.js";import"./chunk-TXWPBIRP.js";import"./chunk-YJSORFJM.js";import"./chunk-5Z7FH2SB.js";import{w as Ee}from"./chunk-MHQ32J77.js";import"./chunk-IMU4R6O3.js";import"./chunk-2G53YAKD.js";import"./chunk-PVMUBEMN.js";import{g as Be,h as ze}from"./chunk-LV7DPBGT.js";import"./chunk-5E5OECE5.js";import"./chunk-33JYDR5C.js";import{a as J,b as ce,e as ge}from"./chunk-YB7CB6FN.js";import"./chunk-M7DQPPOH.js";import"./chunk-ATMKP4YA.js";import"./chunk-NSPKDHUS.js";import"./chunk-I73BXIBW.js";import{d as ke}from"./chunk-KKFMZMD6.js";import"./chunk-HWZSX2SH.js";import"./chunk-7EYI3LCX.js";import"./chunk-5CJY6EJN.js";import"./chunk-5JYZLYF6.js";import"./chunk-JP6H2J4J.js";import"./chunk-MNYR3OSR.js";import"./chunk-U75CMGYF.js";import"./chunk-DCNXHO72.js";import"./chunk-7MXHSGKT.js";import"./chunk-YSXLP2TO.js";import"./chunk-BLAIVZZ7.js";import"./chunk-QBHJIVDB.js";import"./chunk-EZJMVEFB.js";import{Pc as Pe}from"./chunk-QWGWQP7C.js";import"./chunk-CLNBYTZE.js";import"./chunk-3TRLAQRP.js";import"./chunk-LGIN7MZL.js";import{lb as Ce,mb as Se}from"./chunk-YH336QAI.js";import"./chunk-TFAEAYYS.js";import"./chunk-IST2QSU7.js";import"./chunk-FHHB4EV7.js";import"./chunk-4KZ3JMP3.js";import"./chunk-7MI2BWQZ.js";function Te(s){return Le(s)}function Me({send:s,isCurrent:m,trial:n}){let l=new Map,S=a=>l.get(a)?.title,w,I,C;function x(a){let b=a.dataset.strip,E=S(b),M=a.parentElement;if(!M||!a.classList.contains("strip-detail"))return;a.alt=E||b;let y=M.querySelector(".photo-caption");if(E?(y||(y=document.createElement("b"),y.className="photo-caption",y.dir="auto",a.after(y)),y.textContent=E):y?.remove(),M.matches(".strip-lightbox")&&M.setAttribute("aria-label",a.alt),M.matches(".pb-print")){M.setAttribute("aria-label","Enlarge "+a.alt);let h=M.parentElement,_=h.querySelector(".pb-transfer");_&&_.setAttribute("aria-label",(_.textContent==="\xD7"?"Take out ":"Add ")+a.alt),h.querySelector(".pb-rename")?.setAttribute("aria-label","Rename "+a.alt)}}function ee(a,b,E=0){if(!ce(a)||typeof b!="string"||b.length>32||!Number.isSafeInteger(E)||E<0)return;let M=l.get(a);if(!(M&&M.revision>=E)&&(l.set(a,{title:b,revision:E}),l.size>512&&l.delete(l.keys().next().value),w?.key===a&&w.revision==null&&(w.revision=E,C.input.value||(C.input.value=b,C.input.select())),!(!M&&!b))){for(let y of document.querySelectorAll('img[data-strip="'+a+'"]'))x(y);for(let y of document.querySelectorAll('[data-photo-offer="'+a+'"]'))y.textContent="Click to view "+(b||a)}}function L(){clearTimeout(I),w=null,C?.dialog.close()}function f(a){clearTimeout(I),w&&(w.nonce=null,C.input.disabled=C.save.disabled=!1,C.error.textContent=a,C.input.focus())}function p(a){if(!(!w?.nonce||a.nonce!==w.nonce||a.key!==w.key)){if(typeof a.title=="string"&&Number.isSafeInteger(a.revision)&&(ee(a.key,a.title,a.revision),w.revision=a.revision),a.error)return f(a.error);L()}}function B(a){if(a.preventDefault(),!w||w.nonce||!m())return;let{key:b,book:E,revision:M}=w,y=C.input.value.trim();if(M!=null&&y===S(b))return L();let h=w.nonce=crypto.randomUUID();if(!s({type:"rename",key:b,book:E,nonce:h,title:y,revision:M??0}))return f("Disconnected. Try again.");C.error.textContent="",C.input.disabled=C.save.disabled=!0,I=setTimeout(()=>f("Couldn\u2019t confirm the name. Try again."),12e3)}function N(){let a=document.createElement("dialog");a.id="photo-rename",a.setAttribute("aria-label","Rename"),a.innerHTML=`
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
      </form><div role="alert"></div>`;let b=a.querySelector("input"),E=a.querySelector("button"),M=a.querySelector("[role=alert]");a.querySelector("form").onsubmit=B,a.querySelector('[type="button"]').onclick=L,a.oncancel=y=>{y.preventDefault(),L()};for(let y of["pointerdown","pointerup","keydown","keyup","click","contextmenu"])a.addEventListener(y,h=>h.stopPropagation());return document.body.append(a),{dialog:a,input:b,save:E,error:M}}function D(a,b){!m()||!ce(a)||w||(C??=N(),w={key:a,book:b,revision:l.get(a)?.revision},C.input.disabled=C.save.disabled=!1,C.input.value=S(a)||"",C.error.textContent="",C.dialog.showModal(),C.input.focus(),C.input.select())}return{title:S,caption:x,rememberTitle:ee,open:D,receive:p,close:L,destroy(){L(),C?.dialog.remove(),l.clear()}}}var He="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 58"><rect width="28" height="58" fill="#fff4dc"/><path fill="#315672" d="M2 2h24v16H2zm0 18h24v16H2zm0 18h24v16H2z"/></svg>');function Ae(s){let m=document.createElement("canvas");m.width=m.height=128;let n=m.getContext("2d");if(n.translate(64,64),n.rotate(.12),n.fillStyle="#302438",J(s))return n.fillRect(-58,-41,116,86),n.fillStyle="#fff4d4",n.fillRect(-55,-38,110,80),n.fillStyle="#52a3b8",n.fillRect(-49,-32,98,64),n.fillStyle="#ffd678",n.beginPath(),n.arc(27,-14,10,0,Math.PI*2),n.fill(),n.fillStyle="#357161",n.beginPath(),n.moveTo(-49,12),n.lineTo(-20,-14),n.lineTo(31,32),n.lineTo(-49,32),n.fill(),n.fillStyle="#88be4c",n.beginPath(),n.moveTo(-18,32),n.lineTo(12,4),n.lineTo(49,20),n.lineTo(49,32),n.fill(),m;n.fillRect(-32,-60,64,120),n.fillStyle="#fff6dc",n.fillRect(-29,-57,58,114),n.fillStyle="#315672";for(let l=0;l<3;l++)n.fillRect(-25,-53+36*l,50,32);return m}var Ye;function Ke(s,m,n){let l=s.getContext("2d");l.imageSmoothingQuality="high";let S=m.width/884,w=m.height/(n?1736:1882);for(let I=0;I<3;I++)n?l.drawImage(m,37*S,(31+563*I)*w,810*S,540*w,-25,-53+36*I,50,32):l.drawImage(m,16*S,(16+588*I)*w,852*S,568*w,-25,-53+36*I,50,32)}function Ve(){let s=document.createElement("dialog");s.className="strip-lightbox";let m=document.createElement("style");return m.textContent=`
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

  `,document.head.append(m),document.body.append(s),s.onpointerdown=s.onkeydown=n=>n.stopPropagation(),s.onclick=n=>{n.stopPropagation(),s.close()},s.onclose=()=>s.replaceChildren(),{show(n,l){if(!(s.open||!n))return s.setAttribute("aria-label",n.alt),s.replaceChildren(n),l&&s.addEventListener("close",l,{once:!0}),s.showModal(),!0},destroy(){s.remove(),m.remove()}}}var Ie=64,We=4,de=40;async function Xe(s,m){let{actors:n,shots:l}=m;if(!Array.isArray(n)||n.length<1||n.length>2||n.some(x=>!x||typeof x.name!="string"||x.name.length>32)||!Array.isArray(l)||l.length!==3)return null;let[{renderPhotoStrip:S},{poses:w,emotes:I,themes:C}]=await Promise.all([import("./photoBoothPortrait-5UI7BFUG.js"),import("./photoBoothArt-VI5N5AOK.js")]);return l.some(x=>!x||!w.includes(x.pose)||!C.includes(x.theme)||!I.includes(x.emote)||!I.includes(x.visitorEmote)||typeof x.pet!="boolean"||x.visitorPet!==void 0&&typeof x.visitorPet!="boolean"||x.pet&&!n[0].pet||x.visitorPet&&!n[1]?.pet)?null:S({renderer:s,actors:n,shots:l,name:n.map(x=>x.name).join(" & ")})}function Re({isCurrent:s,send:m,slots:n,icons:l,renderer:S,storageOrigin:w,trial:I=!1}){let C=Ve(),x=Me({send:m,isCurrent:s,trial:I}),{title:ee,caption:L,rememberTitle:f}=x,p=new Map,B=new Map,N=new Map,D=new Map,a=new Map,b=new Set,E=new Set,M=!1,y=null,h=0,_=0,v=0,q=!1,V=0,j=0,k=()=>!M&&s(),U=e=>k()&&ce(e);function te(e){if(!w||e?.kind!=="photo"||e.v!==2||e.width!==1440||e.height!==960)return;let i=w+"/storage/v1/object/sign/camera-photos/",{url:t,thumb:c}=e;if(typeof t!="string"||typeof c!="string"||!t.startsWith(i))return;let d=/^([a-f0-9]{64})\.webp\?token=[\w.-]+$/.exec(t.slice(i.length)),u=d&&i+d[1]+".thumb.webp?token=";if(u&&c.startsWith(u)&&/^[\w.-]+$/.test(c.slice(u.length)))return{url:c,detail:t,title:e.title,revision:e.revision,until:performance.now()+3e5}}function W(e,i){if(!i)return;f(e,i.title??"",i.revision);let t=p.get(e);if(!(t?.url===i.url&&t.detail===i.detail)){p.delete(e),p.set(e,i),p.size>Ie&&H(p.keys().next().value),l()?.set(e,i.url);for(let c of document.querySelectorAll('img[data-strip="'+e+'"]'))c.src=c.classList.contains("strip-full")?i.detail:i.url}}function H(e){let i=l();i?.get(e)===p.get(e)?.url&&i.delete(e),p.delete(e)}function re(e){URL.revokeObjectURL(B.get(e)),B.delete(e)}function oe(e){let i=N.get(e);if(i)return clearTimeout(i.timeout),N.delete(e),i}function $(){if(v=0,!k())return;let e=Array.from(D.values());D.clear();for(let i of e)r(i.key,i.mode,i.dropId,i.zoom)}function r(e,i="view",t=null,c=!1){if(J(e)){if(c=!1,(i==="world"||i==="label")&&ee(e)!=null)return;p.get(e)?.until<=performance.now()&&H(e)}if(!U(e)||(c?B.has(e):p.has(e))||a.has(e)||y===e||i==="world"&&(!t||I))return;let d=N.get(e);if(d){i!=="label"&&(i!==d.mode||t!==d.dropId)&&(d.next={mode:i,dropId:t});return}let u=performance.now();if(u-j>=5200&&(j=u,V=0),N.size+a.size>=de||V>=de){if(D.size>=de&&!D.has(e)){if(!c)return;D.delete(D.keys().next().value)}D.set(e,{key:e,mode:i,dropId:t,zoom:c}),v||(v=setTimeout($,V>=de?j+5200-u:400));return}let P={type:"art",key:e,mode:i};i==="world"&&(P.dropId=t),m(P)?(V++===0&&(j=u),N.set(e,{mode:i,dropId:t,timeout:setTimeout(()=>oe(e),12e3)})):i==="world"&&(q=!0)}function R(e,i,t){b.has(e)&&(Ke(e.canvas,i,t),e.painted=!0,e.update())}async function Q({key:e,recipe:i,image:t,legacy:c}){let d;if(!d&&i&&(d=await Xe(S,i)),!k()||!d)return;let u=document.createElement("canvas");u.width=192,u.height=Math.round(d.height*u.width/d.width);let P=u.getContext("2d");P.imageSmoothingQuality="high",P.drawImage(d,0,0,u.width,u.height);let T=u.toDataURL("image/webp",.94),o=await new Promise(z=>d.toBlob(z,"image/webp",.94));if(!k()||!o)return;B.has(e)&&re(e),B.set(e,URL.createObjectURL(o)),B.size>We&&re(B.keys().next().value),p.delete(e);let g={url:T,legacy:c};p.set(e,g),p.size>Ie&&H(p.keys().next().value),l()?.set(e,T);for(let z of document.querySelectorAll('img[data-strip="'+e+'"]'))z.src=z.classList.contains("strip-detail")?B.get(e):T;for(let z of b)z.key===e&&R(z,d,c)}function O(){!k()||h||y||!a.size||(h=setTimeout(async()=>{if(h=0,!k())return;let e=a.values().next().value;a.delete(e.key),y=e.key;try{await Q(e)}catch{}finally{y=null,O()}},0))}function Y(e){!U(e.key)||y===e.key||a.has(e.key)||a.size>=de||(a.set(e.key,e),O())}function G(e,i=""){let t=new Image;if(t.className=i+" strip-art",(i==="strip-full"||i==="strip-preview"||i==="strip-album")&&t.classList.add("strip-detail"),t.alt=ee(e)||e,t.draggable=!1,t.dataset.strip=e,t.classList.contains("strip-detail")&&(t.onload=()=>L(t)),J(e)){t.classList.add("camera-photo"),t.referrerPolicy="no-referrer",t.onerror=()=>{t.classList.contains("photo-missing")||((t.src===p.get(e)?.url||t.src===p.get(e)?.detail)&&H(e),t.classList.add("photo-missing"),t.alt="Photo unavailable. Reopen to try again.")};let c=p.get(e);return t.src=(i==="strip-full"?c?.detail:c?.url)||(Ye??=Ae(e).toDataURL()),t}return t.src=t.classList.contains("strip-detail")&&B.get(e)||p.get(e)?.url||He,t}let F=new IntersectionObserver(e=>{for(let{target:i,isIntersecting:t}of e)!t&&i.isConnected||(F.unobserve(i),E.delete(i),t&&i.isConnected&&r(i.dataset.strip,"book"))},{rootMargin:"48px"});function Z(){_=0;for(let e of E)e.isConnected?F.observe(e):(F.unobserve(e),E.delete(e))}function ie(e,i){if(!U(e))return!1;if(J(e)){let c=te(ge(i,e));return c?(W(e,c),!0):!1}let t=ge(i,e);return t?(f(e,t.title??"",t.revision),B.has(e)||Y({key:e,recipe:t}),!0):!1}let ne={matches:ce,title:ee,rememberTitle:f,rename(e,i=!1){U(e)&&(ee(e)==null&&r(e,i?"book":"view"),x.open(e,i))},groundIcon:Ae,broadcast(e){},icon(e,i){let t=G(e,i);return!p.has(e)&&i?.includes("ui-bank-slot-icon")&&(E.add(t),_||(_=requestAnimationFrame(Z))),t},albumPhoto(e,i){return r(e,i?"book":"view",null,!0),G(e,"strip-album")},enlarge(e,i="view"){U(e)&&(r(e,i,null,!0),C.show(G(e,"strip-full")))},tip(e,i){return U(i)?(e.replaceChildren(G(i,"strip-preview")),!0):!1},chatTip(e,i,t){return ie(i,t)&&ne.tip(e,i)},openChat(e,i,t){return ie(e,i)?C.show(G(e,"strip-full"),t):!1},offer(e,i,t,c){if(J(t)&&c){i.dataset.photoOffer=t,i.textContent="Click to view "+(ee(t)||t),I||e.addEventListener("pointerenter",()=>r(t,"label")),e.style.cursor="zoom-in",e.addEventListener("click",()=>ne.enlarge(t));return}ne.tip(i,t),!p.has(t)&&(e.addEventListener("pointerenter",()=>r(t)),setTimeout(()=>{e.isConnected&&r(t)},300))},bind(e,i){e.addEventListener("pointerenter",()=>r(i)),e.addEventListener("click",()=>ne.enlarge(i))},bindGround(e,i,t,c,d){if(J(e))return i&&!I&&r(e,"world",i),()=>{};let u={key:e,dropId:i,canvas:t,update:c,detach:d};b.add(u);let P=p.get(e);if(P){let T=new Image;T.onload=()=>R(u,T,P.legacy),T.src=P.url}else r(e,"world",i);return()=>b.delete(u)},sync(){if(k()){for(let e of n())ce(e)&&r(e);if(q){q=!1;for(let e of b)e.painted||r(e.key,"world",e.dropId)}}},receive(e){if(e.type==="rename")return x.receive(e);if(!U(e?.key)||!["art","missing"].includes(e.type))return;let i=oe(e.key);if(e.type==="missing"){i?.next&&r(e.key,i.next.mode,i.next.dropId);return}if(J(e.key)){i?.mode==="world"||i?.mode==="label"?(f(e.key,e.title??"",e.revision),i.next&&r(e.key,i.next.mode,i.next.dropId)):i&&W(e.key,te(e.recipe));return}i&&e.recipe&&f(e.key,e.recipe.title??"",e.recipe.revision),i&&e.recipe&&Y({key:e.key,recipe:e.recipe})},reset(){x.close();for(let e of N.keys())oe(e);clearTimeout(v),v=V=0,q=!0,D.clear()},destroy(){M=!0,ne.reset(),cancelAnimationFrame(_),clearTimeout(h),F.disconnect(),E.clear();for(let e of b)e.detach();b.clear(),a.clear(),x.destroy();for(let e of p.keys())H(e);for(let e of B.keys())re(e);C.destroy()}};return import("./worldDrops-2LYPPRAQ.js").then(({refreshPhotoDrops:e})=>{k()&&e()}),ne}import{Euler as $e,Vector2 as Ge,Vector3 as Fe,Vector4 as Ze}from"three";var he=1440,me=960,Qe=440*1024,qe=(s,m,n)=>Math.min(n,Math.max(m,s));async function Je(s,m){for(let n of[.95,.9,.82,.72,.58,.42,.28]){let l=await new Promise(S=>s.toBlob(S,"image/webp",n));if(!m())return null;if(!l?.size||l.type!=="image/webp")break;if(l.size<=Qe)return l}throw new Error("Couldn\u2019t prepare this photo. Try another shot.")}function Ne({renderer:s,scene:m,camera:n,player:l,playerBlob:S,isCurrent:w,roomId:I,status:C,save:x,watchLimits:ee}){let L=document.createElement("dialog");L.id="ui-picture-camera",L.setAttribute("aria-label","Camera"),L.innerHTML=et;let f=o=>L.querySelector("[data-camera="+o+"]"),p=f("view"),B=p.getContext("2d",{alpha:!1}),N=new Set,D=new Set,a=new Map,b=new AbortController,E=new $e(0,0,0,"YXZ"),M=new Fe,y=n.quaternion.clone(),h="closed",_,v,q=0,V,j,k,U,te,W,H,re=[],oe=()=>{H=p.clientWidth/Math.max(1,p.clientHeight)},$=new ResizeObserver(oe),r=()=>h!=="closed"&&w()&&I()===_,R=()=>{N.clear(),a.clear()};function Q(o){te=o,f("remaining").textContent=o==null?"":o===0?"0 left today \xB7 Resets at midnight ET":o+" left today",f("keep").disabled=h!=="review"||o===0}function O(o,g){h=o,R();let z=o==="live";f("live").hidden=!z,f("review").hidden=z,f("keep").disabled=o!=="review"||te===0,f("title").disabled=o!=="review",f("retake").disabled=o==="saving",f("cancel").disabled=o==="saving",L.classList.toggle("aiming",z),z&&f("guide").replaceChildren(),f("info").textContent=g||"",p.style.cursor=z?"grab":"default",z&&f("shoot").focus({preventScroll:!0})}function Y(o){let g=qe(o,1,5);k!==g&&(k=g,f("zoom").textContent=k.toFixed(1)+"\xD7",f("out").disabled=k===1,f("in").disabled=k===5)}function G(){V=U,j=-.14,Y(1)}function F(){if(b.signal.aborted||h!=="closed"||!w()||!m||!l)return!1;if(_=I(),n.getWorldDirection(M),U=Math.atan2(-M.x,-M.z),G(),f("title").value="",f("keep").textContent="Keep photo",document.getElementById("q529-titlebar")){document.documentElement.append(L),L.show();for(let o of[document.body,document.getElementById("q529")])!o||o.inert||(o.inert=!0,re.push(o))}else document.body.append(L),L.showModal();return O("live"),oe(),$.observe(p),Ce(),W=ee?.("camera",Q),q=performance.now(),!0}function Z(){if(h!=="closed"){h="closed",W?.(),W=null,Q(null),v=null,R(),$.disconnect();for(let o of re)o.inert=!1;re.length=0,L.close(),L.remove(),f("guide").replaceChildren(),p.width=p.height=1}}function ie(){Z(),D.clear(),b.abort()}function ne(){h!=="live"||!r()||(v={nonce:crypto.randomUUID()},f("keep").textContent="Keep photo",O("shutter","Taking photo\u2026"))}function e(){h==="closed"||h==="saving"||(v=null,O("live"),q=performance.now())}async function i(o,g){let z=()=>g===v&&r();try{let A=await Je(o,z);if(!A||!z())return;if(g.blob=A,typeof createImageBitmap=="function"){let K=await createImageBitmap(A);try{z()&&o.getContext("2d").drawImage(K,0,0)}finally{K.close()}}z()&&O("review")}catch(A){z()&&O("failed",A.message)}}async function t(){if(h!=="review"||te===0||!v?.blob||!r())return;let o=v;O("saving","Saving photo\u2026");try{await x(o.blob,o.nonce,f("title").value.trim()),o===v&&r()&&Z()}catch(g){if(o!==v||!r())return;f("keep").textContent="Try again",O("review",g?.message||"Couldn\u2019t save your photo. Please try again.")}}function c(o,g){V+=o/k,j=qe(j+g/k,-1.5,1.5)}function d(o=!1){let g=performance.now(),z=o?.025:Math.min(.08,(g-q)/1e3);if(q=g,!N.size)return;let A=(K,X)=>Number(N.has(K)||N.has(X));c((A("ArrowLeft","KeyA")-A("ArrowRight","KeyD"))*z*1.8,(A("ArrowUp","KeyW")-A("ArrowDown","KeyS"))*z*1.35),Y(k*Math.exp((A("Equal","NumpadAdd")-A("Minus","NumpadSubtract"))*z*1.4))}function u(o){if(!r())return Z(),o();if(h!=="live"&&h!=="shutter")return o();let g=h==="shutter",{fov:z,aspect:A,near:K,zoom:X}=n;M.copy(n.position),y.copy(n.quaternion);let ae=l.visible,le=S?.visible,ye=g&&s.getSize(new Ge),je=g&&s.getViewport(new Ze),Ue=g&&s.getPixelRatio(),se;try{g||d(),l.getWorldPosition(n.position),n.position.y+=1.5,n.quaternion.setFromEuler(E.set(j,V,0));let fe=Math.max(1,he/me/H);n.fov=62,n.near=.12,n.zoom=k*(g?fe:1)/Math.min(1.6,fe),n.aspect=g?he/me:H,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),l.visible=!1,S&&(S.visible=!1),g&&s.setDrawingBufferSize(he,me,1),o();let pe=s.domElement;g?(se=document.createElement("canvas"),se.width=he,se.height=me,se.getContext("2d",{alpha:!1}).drawImage(pe,0,0),f("guide").replaceChildren(se)):((p.width!==pe.width||p.height!==pe.height)&&(p.width=pe.width,p.height=pe.height),B.drawImage(pe,0,0))}catch(fe){Z(),C("Couldn\u2019t take a photo here. Try again in a moment.","warn"),console.warn("Camera render failed",fe);return}finally{l.visible=ae,S&&(S.visible=le),n.position.copy(M),n.quaternion.copy(y),n.fov=z,n.zoom=X,n.near=K,n.aspect=A,n.updateProjectionMatrix(),n.updateMatrixWorld(!0),g&&(s.setDrawingBufferSize(ye.x,ye.y,Ue),s.setViewport(je))}se&&h==="shutter"&&(h="encoding",i(se,v),Se())}function P(o){if(!(h==="closed"&&!D.has(o.code))){if(o.stopImmediatePropagation(),o.type==="keyup"){N.delete(o.code),D.delete(o.code);return}if(h==="closed"){if(o.repeat){o.preventDefault();return}D.delete(o.code);return}if(D.add(o.code),!(o.ctrlKey||o.metaKey||o.altKey||o.key==="Tab")){if(o.target===f("title")){if(o.isComposing)return;(o.key==="Escape"||o.key==="Enter")&&(o.preventDefault(),o.target.blur());return}if(!(o.code==="Enter"&&o.target?.tagName==="BUTTON")&&(o.preventDefault(),!o.repeat)){if(o.key==="Escape"){h!=="saving"&&Z();return}h==="live"?o.code==="Space"||o.code==="Enter"?ne():o.code==="Digit0"?G():(N.add(o.code),d(!0)):o.code==="KeyR"&&e()}}}}let T={signal:b.signal,capture:!0};window.addEventListener("keydown",P,T),window.addEventListener("keyup",P,T),window.addEventListener("blur",()=>{R(),D.clear()},{signal:b.signal}),window.addEventListener("wheel",o=>{h!=="closed"&&(o.stopImmediatePropagation(),o.preventDefault(),h==="live"&&Y(k*Math.exp(-o.deltaY*(o.deltaMode?.065:.0018))))},{...T,passive:!1}),p.onpointerdown=o=>{h!=="live"||a.size>=2||o.button!==0||(o.preventDefault(),p.setPointerCapture(o.pointerId),a.set(o.pointerId,o),p.style.cursor="grabbing")},p.onpointermove=o=>{let g=a.get(o.pointerId);if(!g)return;let z=o.clientX-g.clientX,A=o.clientY-g.clientY,K=1.22/(p.clientHeight*a.size);if(c(z*K,A*K),a.size===2){let X=[...a.values()].find(le=>le!==g),ae=le=>Math.max(8,Math.hypot(X.clientX-le.clientX,X.clientY-le.clientY));Y(k*ae(o)/ae(g))}a.set(o.pointerId,o)},p.onlostpointercapture=o=>{a.delete(o.pointerId),!a.size&&h==="live"&&(p.style.cursor="grab")},L.oncancel=o=>{o.preventDefault(),h!=="saving"&&Z()},L.oncontextmenu=o=>o.preventDefault();for(let o of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","touchmove","touchend"])L.addEventListener(o,g=>g.stopPropagation());return f("shoot").onclick=ne,f("keep").onclick=t,f("cancel").onclick=Z,f("retake").onclick=e,f("reset").onclick=G,f("in").onclick=()=>Y(k+.25),f("out").onclick=()=>Y(k-.25),f("grid").onclick=()=>{let o=f("guide").classList.toggle("show-grid");f("grid").setAttribute("aria-pressed",String(o))},{open:F,render:u,close:Z,destroy:ie,get active(){return h!=="closed"}}}var et=`
<style>
#ui-picture-camera {
  --pc-height:calc(100dvh - var(--q-bar,0px));
  position:fixed; inset:var(--q-bar,0px) 0 0; width:100dvw; height:var(--pc-height);
  z-index:2147483599; padding:0; margin:0;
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
  width:min(100%,var(--pc-height) * 1.5); aspect-ratio:3/2; pointer-events:none;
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
<div data-camera="info" role="status"></div>`;function De(s=Math.floor(ke())){if(!Number.isSafeInteger(s)||s<0||s>0xffffffffffff)throw new RangeError("Invalid intent time");let m=new Uint8Array(16);if(globalThis.crypto?.getRandomValues)globalThis.crypto.getRandomValues(m);else for(let l=0;l<m.length;l++)m[l]=Math.floor(Math.random()*256);for(let l=5,S=s;l>=0;l--,S=Math.floor(S/256))m[l]=S%256;m[6]=m[6]&15|112,m[8]=m[8]&63|128;let n=Array.from(m,l=>l.toString(16).padStart(2,"0")).join("");return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}var be="Photo Book",xe=32,ve=new URL("../../assets/booth/PhotoBook.png",import.meta.url).href,ue=s=>Pe(s)===be&&!s.startsWith("note:"),_e=s=>s.shiftKey||s.ctrlKey||s.altKey||s.metaKey,we=s=>s.reduce((m,n)=>m+n.qty,0);function tt(s,m,n){let l=0;for(;l<s.length;){let S=s.slice(l,l+(n?2:4));if(S.length===4&&S.filter(w=>J(w.key)).length%2&&S.pop(),m<l+S.length)return{start:l,visible:S};l+=S.length}return{start:0,visible:[]}}function ot(s){let m=[],n=[];for(let l of s)(J(l.key)?m:n).push(l);if(!m.length||!n.length){let l=Math.ceil(s.length/2);return[s.slice(0,l),s.slice(l)]}return s[0]===m[0]?[m,n]:[n,m]}function Oe({slots:s,icons:m,send:n,art:l,status:S,isCurrent:w,reconcile:I,holdingsDocument:C,refresh:x,trial:ee}){let L=document.createElement("style");L.textContent=it,document.head.append(L);let f,p=document.createElement("dialog");p.id="photo-book",p.setAttribute("aria-labelledby","pb-title"),p.innerHTML=`
    <header class="ui-trade-header">
      <span id="pb-title" class="ui-trade-title">Picture Book</span>
      <div role="status"></div>
      <button class="ui-bank-close-btn" data-close aria-label="Close Picture Book">\xD7</button>
    </header>
    <section class="pb-intro">
      <img src="${ve}" alt="">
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
    </section>`,document.body.append(p);let B=t=>p.querySelector(t),N=B(".pb-intro"),D=B(".pb-album"),a=B(".pb-pages"),b=B("[role=status]"),E=matchMedia("(max-width:565px)"),M=matchMedia("(prefers-reduced-motion:reduce)"),y;function h(){y&&(y.animation.cancel(),y.left.remove(),y.right.remove(),y=null,a.inert=!1)}let _=0,v,q,V=!1,j="book",k=0,U=!1,te,W=!1,H=[];async function re(){let t=performance.now();for(;H.length&&t-H[0]>=5200;)H.shift();H.length>=12&&(await new Promise(c=>{let d=setTimeout(c,H[0]+5200-t);te=()=>{clearTimeout(d),c()}}),te=null,U||H.shift())}let oe=()=>{let t=new Map;for(let c of s())l.matches(c)&&t.set(c,(t.get(c)||0)+1);return[...t].map(([c,d])=>({key:c,qty:d}))},$;function r(t){let c=C?.();if(!(!c||!Number.isSafeInteger(v.revision)||c.rev!==v.revision||c.generation!==v.generation||!Array.isArray(c.stacks))){if($?.revision!==c.rev||$.generation!==c.generation){let d=c.stacks.filter(u=>u.loc==="stream_bank"&&u.form==="loose"&&u.variant==="-"&&l.matches(u.item)).map(u=>({key:u.item,qty:u.qty,serial:Number(u.item.slice(u.item.lastIndexOf(" ")+1))}));if(d.length!==v.distinctCount||we(d)!==v.total)return;d.sort((u,P)=>P.serial-u.serial),$={revision:c.rev,generation:c.generation,items:d}}return{...v,offset:t,stored:$.items.slice(t,t+xe)}}}async function R(t,c,d,u=!1){if(H.length>=12&&await re(),U||!w())return;let P=De();return new Promise((T,o)=>{if(!n({type:"book",action:t,key:c,nonce:P,offset:d,...u?{defer:!0}:{}}))return o(Error("The Picture Book is reconnecting."));H.push(performance.now());let g=setTimeout(()=>O(),12e3);q={nonce:P,resolve:T,reject:o,timer:g}})}function Q(t){if(!q||t.nonce!==q.nonce)return;let c=q;q=null,clearTimeout(c.timer),t.error?c.reject(Error(t.error)):c.resolve(t)}function O(){U=!0,te?.(),q&&(clearTimeout(q.timer),q.reject(Error("Connection interrupted. Reopen the book to check your photos.")),q=null)}function Y(){if(h(),!p.open)return;let t=v?.owned&&!v.banked;if(N.hidden=!!t,D.hidden=!t,!t){B(".pb-intro p").textContent=v?v.banked?"Your Picture Book is in your Bank. Withdraw it to open your photos.":"Keep photos and photo strips in your Bank and browse them anywhere. Your Picture Book takes one Bag slot.":b.textContent?"":"Opening your Picture Book\u2026",B("[data-claim]").hidden=!v||v.owned;return}let c=oe(),d=j==="book",u=d?v.stored:c,P=d?v.offset??0:0,T=d?v.distinctCount??u.length:u.length,{start:o,visible:g}=tt(u,Math.min(u.length-1,k-P),E.matches);k=P+o,_=k+g.length;for(let[A,K]of[["book",v.total??we(v.stored)],["bag",we(c)]]){let X=B("[data-"+A+"]");X.textContent=(A==="book"?"Book":"Bag")+" ("+K+")",X.setAttribute("aria-pressed",String(j===A))}B("[data-all]").hidden=!c.length,B("[data-prev]").disabled=k===0,B("[data-next]").disabled=_>=T,B("footer").setAttribute("aria-label",T?"Photos "+(k+1)+" to "+_+" of "+T:"No photos");let z=[document.createElement("div"),document.createElement("div")];if(a.replaceChildren(...z),!g.length){let A=document.createElement("p");A.textContent=d?"Choose a photo or strip from your Bag to add it here.":"No photos in your Bag.",z[0].append(A);return}for(let[A,K]of ot(g).entries()){K.length&&J(K[0].key)&&(z[A].className="pb-stack");for(let X of K)z[A].append(G(X,d))}}function G({key:t,qty:c},d){let u=document.createElement("div");u.className=J(t)?"pb-card pb-wide":"pb-card";let P=document.createElement("button");if(P.className="pb-print",P.setAttribute("aria-label","Enlarge "+t),P.append(l.albumPhoto(t,d)),P.onclick=()=>l.enlarge(t,d?"book":"view"),c>1){let g=document.createElement("span");g.textContent="\xD7"+c,P.append(g)}let T=document.createElement("button");T.className="pb-transfer",T.title=d?"Take out":"Add to Picture Book",T.textContent=d?"\xD7":"+",T.setAttribute("aria-label",(d?"Take out ":"Add ")+t),T.onclick=()=>ie(d?"take":"file",[t]);let o=document.createElement("button");return o.className="pb-rename",o.title="Rename",o.setAttribute("aria-label","Rename "+t),o.innerHTML='<svg viewBox="0 0 20 20" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><path d="m3 17 1-4L14 3l3 3L7 16zM12 5l3 3"/></svg>',o.onclick=()=>l.rename(t,d),P.oncontextmenu=g=>{g.preventDefault(),g.stopPropagation(),l.rename(t,d)},u.append(P,T,o),u}function F(t){t&&(h(),(D.contains(document.activeElement)||N.contains(document.activeElement))&&p.focus({preventScroll:!0})),V=t,p.setAttribute("aria-busy",String(t)),N.inert=D.inert=t}function Z(){let t=s().filter(l.matches);return t.length?ie("file",t):S("No photos in your Bag.")}async function ie(t,c=[void 0]){if(W||!w())return;if(V)return S("Wait for the Picture Book to finish.");if(t==="file"&&!s().some(ue))return S("Carry your Picture Book to add photos.");F(!0),U=!1,b.textContent="";let d=0;try{for(let u of c){c.length>1&&(b.textContent="Adding "+(d+1)+" of "+c.length+"\u2026");let P=t==="file"&&(!p.open||d+1<c.length),T=await R(t,u,t==="file"?0:v?.offset??0,P);if(!T)break;Array.isArray(T.stored)&&(v=T),d++}if(!d||W)return;if((t==="list"||t==="claim")&&(j=!v.stored.length&&oe().length?"bag":"book"),t==="file"&&c.length>1&&(j="book",k=0),t!=="list"&&w()){let u=J(c[0])?"Photo":"Photo strip",P=t==="claim"?"Picture Book added to your Bag.":t==="take"?u+" returned to your Bag.":d===1?u+" added to your book.":d+(c.some(J)?" photos":" strips")+" added to your book.";p.open?b.textContent=P:S(P)}}catch(u){if(p.open){if(b.textContent=u.message,d&&!U&&!W&&w()){let P=await R("list",void 0,0).catch(()=>null);P&&(v=P)}}else!W&&w()&&S(u.message,"warn")}finally{!W&&t!=="list"&&w()&&(await I().catch(()=>!1),!W&&w()&&(l.sync(),t==="file"&&!oe().length&&(j="book",k=0))),F(!1),Y()}}function ne(){W||!w()||V||p.open||(v=null,k=0,b.textContent="",p.showModal(),Y(),ie("list"))}async function e(t){if(V||D.hidden||B(t<0?"[data-prev]":"[data-next]").disabled)return;(a.contains(document.activeElement)||B("footer").contains(document.activeElement))&&p.focus({preventScroll:!0}),h(),b.textContent="";let c=t>0,d=c?_:k-1;if(j==="book"&&v.offset!=null&&(d<v.offset||d>=v.offset+v.stored.length)){F(!0);try{let X=Math.floor(d/xe)*xe,ae=r(X)??await R("list",void 0,X);if(!ae||!p.open||U||!w())return;v=ae}catch(X){p.open&&(b.textContent=X.message);return}finally{F(!1)}}let[u,P]=a.children,T=c?P:u,o=c?u:P;if(k=d,Y(),D.hidden||M.matches||!a.animate)return;let g=a.children[c?0:1];a.inert=!0,a.append(u,P);let z={duration:390,easing:"cubic-bezier(.35,.03,.25,1)",fill:"both"},A=X=>"rotateY("+X+"deg)";o.animate([{filter:"brightness(1)"},{filter:"brightness(.83)"}],z),T.animate([{transform:A(0)},{transform:A(-180*t)}],z);let K=g.animate([{transform:A(180*t),zIndex:1},{transform:A(0),zIndex:1}],z);y={animation:K,left:u,right:P},K.onfinish=()=>{y?.animation===K&&h()}}B("[data-close]").onclick=()=>p.close(),B("[data-claim]").onclick=()=>ie("claim"),B("[data-all]").onclick=Z;for(let t of["bag","book"])B("[data-"+t+"]").onclick=()=>{j=t,k=0,b.textContent="",Y()};B("[data-prev]").onclick=()=>e(-1),B("[data-next]").onclick=()=>e(1),p.onclose=()=>{h(),$=null,U=!0,te?.(),a.replaceChildren()},p.onkeydown=t=>{!V&&(t.key==="ArrowLeft"||t.key==="ArrowRight")&&(t.preventDefault(),e(t.key==="ArrowLeft"?-1:1))};for(let t of[p,f])for(let c of["keydown","keyup","pointerdown","pointerup","wheel","click"])t?.addEventListener(c,d=>d.stopPropagation());return E.addEventListener("change",Y),M.addEventListener("change",h),{matches:ue,open:ne,receive:Q,reset:O,ready(){m()?.set(be,ve),x(),p.open&&!V&&ie("list")},actions(t){if(ue(t))return[{label:"Open Picture Book",fn:ne},{label:"Fill",fn:Z}];if(l.matches(t)){let c=[{label:"Rename",fn:()=>l.rename(t)}];return s().some(ue)&&c.unshift({label:"Add to Picture Book",fn:()=>ie("file",[t])}),c}},drop(t,c,d,u,P){let T=d[t];if(!l.matches(T)||!ue(d[c])||_e(u)||_e(P))return!1;let o=s();return o[t]!==T||o[c]!==d[c]?!1:(ie("file",[T]),!0)},destroy(){W=!0,O(),h(),E.removeEventListener("change",Y),M.removeEventListener("change",h),p.remove(),f?.remove(),m()?.get(be)===ve&&m().delete(be),L.remove()}}}var it=`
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
`;async function At(s){let{isCurrent:m,ui:n,connection:l,trial:S}=s,w=l(),I=new AbortController,C=(r,R="info")=>n.setStatus(r,R),x,ee,L,f,p,B,N,D,a,b=()=>!I.signal.aborted&&m();function E(r){return b()?w.sendPhoto(r):!1}function M(r){re(r).catch(R=>{b()&&(r.type==="seated"&&k(),console.warn("Photo Booth",R),C("Couldn\u2019t load the photo. Try again.","warn"))})}if(!b())return D?.stop();let y=Be({send:E,isCurrent:b,roomId:s.roomId}),h=Re({...s,send:E}),_=Oe({...s,art:h,send:E,status:C}),v=ze({...s,art:h,book:_,isCurrent:b,status:C,send:E,onPrint:oe,watchLimits:y.watch},Ne),q=Te({...s,sit:V,status:C,openBook:_.open});function V(){let r=q.getSeat();if(!r||x)return;if(s.netState){let{x:Y,y:G,z:F}=s.player.position;w.sendStateNow({...s.netState(),x:Y,y:G,z:F,moving:!1,instance:r.room})}let R=s.getCompanion(),Q=R&&{shape:R.shape,shade:R.shade,size:R.size,skin:R.skin},O=Ee()!=="off";if(!E({type:"seat",room:r.room,booth:r.booth,owner:r.owner,pet:Q,showArmor:O})){q.leaveSeat(),C("The photo printer is connecting. Try the booth again in a moment.","warn");return}x={...r,pet:Q,started:Date.now()},ee=setInterval(U,450)}function j(){x&&E({type:"leave"}),x=f=N=null,clearInterval(ee),L?.dispose(),L=null,q.leaveSeat()}function k(r){p?.close(),x&&j(),r&&C(r,"warn")}function U(){if(!b())return $();let r=q.getSeat();if(!r||r.room!==x.room||r.booth!==x.booth)return k();!f&&Date.now()-x.started>1e4&&k("Try entering the booth again.")}function te(r,R,Q){let O={type:"print",nonce:R,partner:f?.partner?.peer};return E({...O,shots:Q})}function W(){return B??=import("./photoBoothCamera-NCO5KN4P.js").then(async({mountPhotoBooth:r})=>{b()&&(p=r({...s,getPet:()=>L?.pet,enterBooth:q.enterBooth,leaveBooth:j,print:te,watchLimits:y.watch,publish:R=>f?.partner&&E({type:"edit",state:R}),control:(R,Q,O)=>f?.partner&&E({type:"control",action:R,index:Q,value:O})}))}).catch(r=>{throw B=null,r})}async function H(r){if(!q.place(r.leader,!!r.partner))return k();if(f=r,N=null,await W(),f!==r||!b())return;let{partner:R,leader:Q,actors:O}=r,Y,G;if(!S){let{createPhotoBoothPortrait:F}=await import("./photoBoothPortrait-5UI7BFUG.js"),Z=await F({renderer:s.renderer,actors:O});if(f!==r||!b())return Z.dispose();L?.dispose(),L=Z,G={actors:O,portrait:L}}p.open(Y,Q,G),x.open=r,N&&p.sync(N),N=null}async function re(r){if(!b())return $();if(r.type==="ready"){if(y.ready(),r.refresh&&await s.reconcile(),!b())return;h.sync(),_.ready()}else r.type==="limits"?y.receive(r):r.type==="notice"?r.message&&C(r.message,"warn"):r.type==="disconnect"?(y.stop(),v.reset(),h.reset(),_.reset(),x&&k("Disconnected from the Photo Booth.")):r.type==="camera"?(r.title&&h.rememberTitle(r.key,r.title),v.receive(r)):r.type==="book"?_.receive(r):r.type==="error"?(x&&!p?.isOpen()&&j(),x&&p?.isOpen()&&p.error(r.message),C(r.message,"warn")):r.type==="left"?k():r.type==="seated"&&x?await H(r):r.type==="edit"&&x&&f?.partner?x.open!==f?N=r.state:p.sync(r.state):r.type==="control"&&x&&f?.partner&&x.open===f?p.control(r.action,r.index,r.value):r.type==="printed"?(k(),await oe("Photo strip "+r.serial)):await h.receive(r)}async function oe(r){if(await s.reconcile().catch(()=>!1),!!b()){if(!s.slots().includes(r))return C("Photo printed. Your Bag is syncing.");h.sync(),document.getElementById("ui-inventory-grid")?.getClientRects().length||document.querySelector('.ui-tab-btn[data-tab="inventory"]')?.click(),C((h.title(r)||r)+" added to your Bag.")}}function $(){I.signal.aborted||(y.stop(),k(),I.abort(),a?.(),q.dispose(),p?.destroy(),v.destroy(),_.destroy(),h.destroy(),D?.stop())}return window.addEventListener("q529-stop",$,{signal:I.signal}),window.addEventListener("pagehide",r=>{r.persisted||$()},{signal:I.signal}),S?await W():(a=w.listenPhotos(M),w.getTransportToken()&&M({type:"ready"})),$}export{At as startPhotoBooth};

import{A as F,a as D,b as W,d as A,l as _,m as w,w as N,z}from"./chunk-TXWPBIRP.js";import{e as H,f as $,j as C,s as k}from"./chunk-XICUGPA6.js";import{g as I}from"./chunk-YJSORFJM.js";import{d as B,e as L,f as M}from"./chunk-MN6B4SUG.js";import*as n from"three";var O=Object.freeze({x:8,z:8}),ae=15,re=4.5;import*as a from"three";var U=`
float vh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`;function ce({pool:e=!1}={}){return new a.ShaderMaterial({transparent:!0,depthWrite:!e,uniforms:{uTime:{value:0},uPool:{value:e?1:0},uFlowOffset:{value:0},uNeighbors:{value:new a.Vector2},uLand:{value:new a.Vector2(_.landRadius.x,_.landRadius.z)},uShoreRipple:{value:new a.Vector4(...D)},uBeach:{value:new a.Vector3(w.crest,w.slope,w.maxDrop)}},vertexShader:"uniform float uTime; varying vec3 vW; void main(){vec3 p=position;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`${U}
      uniform float uTime;uniform float uPool;uniform float uFlowOffset;uniform vec2 uNeighbors;uniform vec2 uLand;uniform vec4 uShoreRipple;uniform vec3 uBeach;varying vec3 vW;
      void main(){
        vec2 coast=vW.xz;
        const float spacing=${A.spacing.toFixed(1)};
        coast.y-=spacing*clamp(floor(coast.y/spacing+.5),uNeighbors.x,uNeighbors.y);
        vec2 p=vW.xz+vec2(0.,uFlowOffset);float t=uTime;float n=vn(p*mix(.035,.095,uPool)+vec2(t*.026,t*.013));
        float n2=vn(p*mix(.09,.24,uPool)-vec2(t*.025,t*.018));float field=n*2.5+n2*.7;
        float line=(1.-smoothstep(.018,.045+min(.04,fwidth(field)),abs(fract(field+t*.017)-.5)))*mix(.11,.65,uPool);
        // Same superellipse and ripples as shoreDistance, measured in world units.
        vec2 q=abs(coast/uLand);float angle=atan(sign(coast.y)*q.y*q.y,sign(coast.x)*q.x*q.x+.00000001);
        float edgeRipple=1.+sin(angle*uShoreRipple.x)*uShoreRipple.y+cos(angle*uShoreRipple.z)*uShoreRipple.w;
        vec2 direction=vec2(cos(angle),sin(angle));
        float edgeLength=length(sqrt(abs(direction))*uLand*edgeRipple);
        float coastDistance=(pow(dot(q*q,q*q),.25)/edgeRipple-1.)*edgeLength;
        float depth=max(0.,min(uBeach.z,max(0.,coastDistance-uBeach.x)*uBeach.y)-.10);
        float shallow=1.-smoothstep(.25,3.2,depth);
        vec3 c=mix(vec3(.025,.30,.58),vec3(.065,.67,.56),max(uPool*.8,shallow));
        c+=vec3(.01,.045,.06)*(n2-.5);c=mix(c,vec3(.55,.91,.88),line*.36);
        // Small, broken wavelets follow the wet sand instead of a glowing ring.
        float wetEdge=coastDistance-(uBeach.x+.10/uBeach.y);
        float wash=.32+.18*sin(t*.85+n*5.)+.16*(vn(p*.45-vec2(t*.08))-.5);
        float shoreAA=max(.06,fwidth(wetEdge));
        float shore=(1.-smoothstep(.06,.16+shoreAA,abs(wetEdge-wash)))*smoothstep(.30,.65,vn(p*.7+vec2(t*.04,-t*.06)))*(1.-uPool);
        c=mix(c,vec3(.74,.90,.83),shore*.55);
        float sparkle=pow(max(0.,sin(p.x*2.1+t*.9)*cos(p.y*2.7-t*.6)),42.);
        c+=vec3(.38,.44,.36)*sparkle*.25*uPool*(1.-smoothstep(.4,1.8,length(fwidth(p))));
        if(uPool>.5){float r=length(p);float ripple=1.-smoothstep(.025,.075,abs(fract(r*.7-t*.32)-.5));c+=vec3(.04,.13,.11)*ripple;}
        float alpha=mix(.24+.48*smoothstep(0.,2.2,depth)+.28*smoothstep(45.,80.,coastDistance),.32,uPool);
        gl_FragColor=vec4(c,clamp(alpha+shore*.12+line*.06,0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function ue(){let e=[],o=[],s=[],i=[];for(let t=0;t<6;t++)for(let c=0;c<2;c++){let v=t*Math.PI/3,l=Math.cos(v),f=Math.sin(v),p=e.length/3;for(let d=0;d<=30;d++){let u=d/30,x=1.4+2.9*u,T=4.47+.65*u-3.97*u*u,g=.65-7.94*u,E=Math.hypot(2.9,g),b=(.15+.055*u)*(c===0?1:.7);for(let h of[-1,1]){let y=b*h,R=c===0?-f:l*(-g/E),Q=c===0?l:f*(-g/E);e.push(l*x+R*y,T+(c===0?0:2.9/E*y),f*x+Q*y),o.push(h,u),i.push(t*.19)}if(d<30){let h=p+d*2;s.push(h,h+1,h+2,h+1,h+3,h+2)}}}let r=new a.BufferGeometry;r.setAttribute("position",new a.Float32BufferAttribute(e,3)),r.setAttribute("uv",new a.Float32BufferAttribute(o,2)),r.setAttribute("flowPhase",new a.Float32BufferAttribute(i,1)),r.setIndex(s),r.computeBoundingSphere();let m=new a.ShaderMaterial({transparent:!0,depthWrite:!1,side:a.DoubleSide,uniforms:{uTime:{value:0}},vertexShader:"attribute float flowPhase;varying vec2 vUv;varying float vPhase;void main(){vUv=uv;vPhase=flowPhase;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uTime;varying vec2 vUv;varying float vPhase;
      void main(){
        float edge=1.-smoothstep(.65,1.,abs(vUv.x));
        float run=fract(vUv.y*2.7-uTime*1.45+vPhase);
        float streak=smoothstep(.06,.18,run)*(1.-smoothstep(.60,.89,run));
        float highlight=1.-smoothstep(.10,.55,abs(vUv.x+.20));
        vec3 c=mix(vec3(.19,.67,.70),vec3(.77,.99,.93),streak*.38+highlight*.32);
        gl_FragColor=vec4(c,edge*(.66+.24*streak));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return{geometry:r,material:m}}function fe(){let e=new a.PlaneGeometry(1.25,1.25);e.rotateX(-Math.PI/2);let o=new a.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p;}`,fragmentShader:`uniform float uTime;varying vec2 vUv;void main(){
      vec2 p=vUv-.5;float r=length(p),t=fract(uTime*.8),r2=fract(t+.5);
      float a=(1.-smoothstep(.012,.035,abs(r-(.08+t*.39))))*(1.-t);
      a+=(1.-smoothstep(.01,.027,abs(r-(.08+r2*.39))))*(1.-r2);
      float core=1.-smoothstep(.045,.105,r);gl_FragColor=vec4(.78,1.,.95,min(.72,a*.65+core*.55));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});return{geometry:e,material:o}}function me(e,o=!1,{vertexColors:s=!1}={}){o===!0?o="paving":o||(o="grass");let i=new a.MeshBasicMaterial({color:e,vertexColors:s});i.userData.villeTime={value:0};let r=o==="terrain"?i.userData.villeNeighbors={value:new a.Vector2}:null,m=A.spacing.toFixed(1),t=o==="paving"?i.userData.villePaving={seam:{value:new a.Color(.6,.59,.45)},seamMix:{value:.45},seamWidth:{value:.025},stoneDark:{value:new a.Color},stoneLight:{value:new a.Color},stoneTint:{value:0}}:null,c=o==="terrain"&&s?i.userData.villeGrass={dark:{value:new a.Color},light:{value:new a.Color},mix:{value:0},snow:{value:0}}:null,v=()=>!!c&&c.snow.value>0;return i.onBeforeCompile=l=>{l.uniforms.uVilleTime=i.userData.villeTime,r&&(l.uniforms.uNeighbors=r),c&&Object.assign(l.uniforms,{uGrassDark:c.dark,uGrassLight:c.light,uGrassMix:c.mix,uGrassSnow:c.snow}),t&&Object.assign(l.uniforms,{uSeam:t.seam,uSeamMix:t.seamMix,uSeamWidth:t.seamWidth,uStoneDark:t.stoneDark,uStoneLight:t.stoneLight,uStoneTint:t.stoneTint}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vVilleWorld;varying float vVilleTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 villeLocal=vec4(position,1.0);
#ifdef USE_INSTANCING
villeLocal=instanceMatrix*villeLocal;
#endif
vVilleTile=floor(modelMatrix[3].z/${m}+.5);vVilleWorld=(modelMatrix*villeLocal).xyz;vVilleWorld.z-=vVilleTile*${m};`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uVilleTime;varying vec3 vVilleWorld;${r?"uniform vec2 uNeighbors;varying float vVilleTile;":""}${c?"uniform vec3 uGrassDark;uniform vec3 uGrassLight;uniform float uGrassMix;"+(v()?"uniform float uGrassSnow;":""):""}${t?"uniform vec3 uSeam;uniform float uSeamMix;uniform float uSeamWidth;uniform vec3 uStoneDark;uniform vec3 uStoneLight;uniform float uStoneTint;":""}
${U}`).replace("#include <color_fragment>",`#include <color_fragment>
        ${r?`if((vVilleWorld.z>${m}*.5 && vVilleTile<uNeighbors.y)||(vVilleWorld.z<-${m}*.5 && vVilleTile>uNeighbors.x))discard;`:""}
        vec2 vp=vVilleWorld.xz;
        float cloud=vn(vp*.027+vec2(uVilleTime*.009,uVilleTime*.005));
        diffuseColor.rgb*=mix(.80,1.05,smoothstep(.22,.72,cloud));
        ${o==="paving"?`
        vec2 q=vp*.60;vec2 cell=floor(q);vec2 f=fract(q);float first=9.,second=9.,seed=0.;
        for(int yy=-1;yy<=1;yy++)for(int xx=-1;xx<=1;xx++){vec2 off=vec2(float(xx),float(yy));vec2 id=cell+off;vec2 at=off+vec2(.22+.56*vh(id),.22+.56*vh(id+31.))-f;float d=dot(at,at);if(d<first){second=first;first=d;seed=vh(id+6.);}else if(d<second)second=d;}
        float seam=1.-smoothstep(uSeamWidth,uSeamWidth+max(fwidth(second-first)*1.5,.014),second-first);
        diffuseColor.rgb*=mix(.86,1.06,seed);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(uStoneDark,uStoneLight,seed)*mix(.80,1.05,smoothstep(.22,.72,cloud)),uStoneTint);
        diffuseColor.rgb=mix(diffuseColor.rgb,uSeam,seam*uSeamMix);
        `:o==="sand"?`
        diffuseColor.rgb*=1.0+(vn(vp*.55)-.5)*.05;
        `:`
        float meadow=vn(vp*.042+vn(vp*.017)*2.4);
        float grassVariation=smoothstep(.16,.84,meadow);
        float grassMask=${o==="terrain"?"smoothstep(.02,.10,vColor.g-vColor.r)":"1."};
        diffuseColor.rgb*=mix(1.,mix(.78,1.06,grassVariation)+vn(vp*.26)*.025,grassMask);
        diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.90,.99,1.04),vec3(1.06,1.02,.94),grassVariation),grassMask);
        ${c?`if(uGrassMix>0.){
          float shade=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))/max(dot(vColor.rgb,vec3(.2126,.7152,.0722)),.001);
          float near=1.-smoothstep(.035,.11,length(fwidth(vp)));      // fine detail fades out before it can shimmer
          vec3 soil=mix(uGrassDark,uGrassLight,smoothstep(.2,.8,vn(vp*.09)*.55+vn(vp*.37)*.30+vn(vp*1.3)*.15));
          soil*=mix(vec3(1.07,.98,.91),vec3(.93,.97,1.03),vn(vp*.21+4.1));   // warm and cool drift
          soil*=1.+(vn(vp*3.7)-.5)*.24*near;                          // soil grain
          vec2 pc=floor(vp*1.7),pf=fract(vp*1.7)-.5-(vec2(vh(pc+3.),vh(pc+7.))-.5)*.6;
          soil=mix(soil,mix(uGrassLight*1.5,vec3(.30,.28,.26),.5),step(.84,vh(pc))*(1.-smoothstep(.07,.12,length(pf)))*near*.85);   // little pebbles
          vec2 lc=floor(vp*1.5+7.3),lf=fract(vp*1.5+7.3)-.5-(vec2(vh(lc+13.),vh(lc+17.))-.5)*.5;
          soil=mix(soil,mix(vec3(.33,.09,.02),vec3(.52,.24,.04),vh(lc+19.)),step(.87,vh(lc+11.))*(1.-smoothstep(.09,.14,length(lf*vec2(1.,1.8))))*near*.9);  // fallen leaves, rust to amber
          diffuseColor.rgb=mix(diffuseColor.rgb,soil*shade,grassMask*uGrassMix);
        }${v()?`
        if(uGrassSnow>0.){
          float near=1.-smoothstep(.035,.11,length(fwidth(vp)));
          vec3 snow=mix(uGrassDark,uGrassLight,smoothstep(.25,.8,vn(vp*.05)*.55+vn(vp*.19)*.30+vn(vp*.9)*.15));   // soft drifts
          snow*=mix(.90,1.02,smoothstep(.22,.72,cloud));                                              // cloud shade, softer than on grass
          vec2 gc=floor(vp*4.),gf=fract(vp*4.)-.5;float glint=step(.9,vh(gc))*(1.-smoothstep(.03,.08,length(gf)))*near;
          snow+=vec3(.20,.22,.26)*glint*(.55+.45*sin(uVilleTime*1.7+vh(gc+5.)*31.));               // sparkles up close
          float cover=mix(.80,1.,grassMask)*smoothstep(-.25,.2,vVilleWorld.y);                        // dry sand takes a lighter dusting; the wet shore stays
          diffuseColor.rgb=mix(diffuseColor.rgb,snow,cover*uGrassSnow);
        }`:""}`:""}
        `}`)},i.customProgramCacheKey=()=>`ville_${o}_v8${s?"_vc":""}${v()?"_snow":""}`,i}function pe(e=0,o=.12){let s=[],i=[];s.push(0,o,0);for(let t=0;t<192;t++){let c=W(t/192*Math.PI*2,e);s.push(c.x,o,c.z)}for(let t=0;t<192;t++)i.push(0,(t+1)%192+1,t+1);let m=new a.BufferGeometry;return m.setAttribute("position",new a.Float32BufferAttribute(s,3)),m.setIndex(i),m.computeVertexNormals(),m}function ve(){let o=[-70,-48,-36,-27,-19,-w.inlandDepth,-w.inlandDepth+1.8,-7,-3,-1,w.crest,0,2,5,10,18,w.maxDrop/w.slope+w.crest,30,48,70,w.depth].sort((f,p)=>f-p),s=[0,.1,0],i=[],r=[],m=new a.Color("#89b969"),t=new a.Color("#ecd7a8"),c=new a.Color("#c2b392"),v=new a.Color;i.push(m.r,m.g,m.b);for(let f of o)for(let p=0;p<384;p++){let d=p/384*Math.PI*2,{x:u,z:x}=F(d,f),T=z(d),g=N(u,x),E=Math.max(0,Math.min(1,(f+T)/1.8));v.copy(m).lerp(t,E),g<0&&v.lerp(c,Math.min(1,-g/2)),s.push(u,g,x),i.push(v.r,v.g,v.b)}for(let f=0;f<384;f++)r.push(0,1+(f+1)%384,1+f);for(let f=0;f<o.length-1;f++)for(let p=0;p<384;p++){let d=1+f*384+p,u=1+f*384+(p+1)%384;r.push(d,u,d+384,u,u+384,d+384)}let l=new a.BufferGeometry;return l.setAttribute("position",new a.Float32BufferAttribute(s,3)),l.setAttribute("color",new a.Float32BufferAttribute(i,3)),l.setIndex(r),l.computeVertexNormals(),l.computeBoundingSphere(),l}function he(e,o=5,s=.045){let i=new a.CircleGeometry(e,96),r=i.attributes.position;i.rotateX(-Math.PI/2);for(let m=1;m<r.count;m++){let t=r.getX(m),c=r.getZ(m),v=1+s*Math.cos(Math.atan2(-c,t)*o);r.setXYZ(m,t*v,0,c*v)}return i}function de(e,o,s=.205){let i=new a.CatmullRomCurve3(e.map(l=>new a.Vector3(l[0],s,l[1]))),r=Math.max(12,Math.ceil(i.getLength()/1.5)),m=[],t=[],c=[];for(let l=0;l<=r;l++){let f=i.getPoint(l/r),p=i.getTangent(l/r),d=Math.hypot(p.x,p.z)||1;for(let u of[-1,1])m.push(f.x+p.z/d*o*.5*u,s,f.z-p.x/d*o*.5*u),t.push(l/r,u>0?1:0);if(l<r){let u=l*2;c.push(u,u+2,u+1,u+1,u+2,u+3)}}let v=new a.BufferGeometry;return v.setAttribute("position",new a.Float32BufferAttribute(m,3)),v.setAttribute("uv",new a.Float32BufferAttribute(t,2)),v.setIndex(c),v.computeVertexNormals(),v}function j(){let e=document.createElement("canvas");e.width=e.height=64;let o=e.getContext("2d"),s=o.createRadialGradient(32,32,3,32,32,31);s.addColorStop(0,"rgba(29,53,49,.48)"),s.addColorStop(.48,"rgba(29,53,49,.25)"),s.addColorStop(1,"rgba(29,53,49,0)"),o.fillStyle=s,o.fillRect(0,0,64,64);let i=new a.CanvasTexture(e);return i.colorSpace=a.SRGBColorSpace,{texture:i,canvas:e}}var ee=.24;function Y(){let e=H({name:"Candy Corn",baseColor:"#ffffff",opacity:1,specular:"#3b3020",bob:0}),o=e.body.geometry,s=o.attributes.position,i=new Float32Array(s.count*3),r=new n.Color("#fff7e6"),m=new n.Color("#ff7c1d"),t=new n.Color("#ffd337");for(let c=0;c<s.count;c+=3){let v=(s.getY(c)+s.getY(c+1)+s.getY(c+2))/3,l=v>.389?r:v>0?m:t;for(let f=0;f<3;f++)l.toArray(i,(c+f)*3)}return o.setAttribute("color",new n.BufferAttribute(i,3)),e.body.material.vertexColors=!0,e}function Re(e){return K(e,Y(),O,"halloween","Candy Corn","#f1b667")}var G="Npc_Santa_Slime_Gear",S=null,P=null;function te(){return P??=I(e=>globalThis.window?._modelAssetUrl?.(e)||e,`models/${G}.glb`,[G],"Santa Slime gear").then(e=>{S=e.get(G);for(let o of e.values())o!==S&&o.dispose();return S}).catch(e=>(P=null,console.warn("[Ville] Santa Slime gear did not load",e),null)),P}function q(e,o){if(!o||!e.body.parent)return;let s=new n.Mesh(o.clone(),new n.MeshBasicMaterial({vertexColors:!0}));s.name="santa_slime_gear",e.body.add(s)}function X(){let e=H({name:L,baseColor:"#ba293c",opacity:1,specular:"#692832",bob:0});return S?q(e,S):e.gearReady=te().then(o=>q(e,o)),e}function Z(){return H({...$.christmas_elf,name:M,bob:0})}function Se(e){return K(e,Z(),B,"christmas",M,"#b8f0bd")}function K(e,o,s,i,r,m){let t=o.root;t.name=`ville_${i}_host`,t.userData.villeAnimated=!0,o.body.geometry.computeBoundingBox();let c=o.body.geometry.boundingBox.min.y,v=()=>{o.body.position.y=-c*o.body.scale.y};v(),t.rotation.y=s.facing??-.44,t.position.set(s.x,ee,s.z);let l=j(),f=new n.Mesh(new n.PlaneGeometry(1.4,1.4),new n.MeshBasicMaterial({map:l.texture,transparent:!0,depthWrite:!1}));f.name=`ville_${i}_host_shadow`,f.rotation.x=-Math.PI/2,f.position.y=.002;let p=new n.Mesh(new n.BufferGeometry,new n.MeshBasicMaterial({visible:!1,colorWrite:!1}));function d(){let g=t.position.clone(),E=t.parent;E?.remove(t),f.removeFromParent(),t.position.set(0,0,0),t.updateMatrixWorld(!0);let b=new n.Box3().setFromObject(t,!0),h=b.getSize(new n.Vector3);t.position.copy(g),t.add(f),E?.add(t),t.updateMatrixWorld(!0),p.geometry.dispose(),p.geometry=new n.BoxGeometry(h.x+.4,h.y+.3,h.z+.4),p.position.copy(b.getCenter(new n.Vector3)).add(g)}d();let u=new n.Object3D;u.position.copy(t.position),e.add(u),Object.assign(p.userData,{serviceType:`ville_${i}`,resourceLabel:r,_interactAnchor:u,_preferAnchorInteract:!0,_arrivalDistance:1.6,_hoverColor:m},i==="halloween"?{villeHalloweenHost:!0}:{villeChristmasHost:!0}),e.add(t,p),t.visible=p.visible=!1;let x=!1,T=0;return o.gearReady&&(p.userData.villeAnimated=!0,o.gearReady.then(()=>{x||d()})),{node:p,setActive(g){x||(t.visible=p.visible=!!g)},update(g,E=!1){let b=Math.min(.1,Math.max(0,g-T));T=g,!x&&t.visible&&!E&&(o.update(b),v())},dispose(){x||(x=!0,u.removeFromParent(),C({root:t,box:p}),l.canvas.width=l.canvas.height=0)}}}var V=new Map;function He(e){return J(e,Y)}var oe={elf:Z,santa:X,frosty:k};function Ce(e,o){return J(e,oe[o]||X)}function J(e,o){if(V.has(o))return V.get(o);if(!e)return null;let s=o();if(s.gearReady)return C({root:s.root}),null;let i=new n.Scene,r=192,m=new n.WebGLRenderTarget(r,r,{format:n.RGBAFormat,samples:4,depthBuffer:!0,colorSpace:n.SRGBColorSpace}),t=document.createElement("canvas");t.width=t.height=r,i.add(s.root,new n.AmbientLight(16777215,1.5));let c=new n.DirectionalLight(16777215,1.3);c.position.set(3,4,-2),i.add(c),s.root.rotation.y=.16,s.root.updateMatrixWorld(!0);let v=new n.Box3().setFromObject(s.root,!0),l=v.getSize(new n.Vector3),f=v.getCenter(new n.Vector3),p=Math.max(l.x,l.y)*.55,d=new n.OrthographicCamera(-p,p,p,-p,.01,100);d.position.set(f.x,f.y,f.z+l.z/2+3),d.lookAt(f);let u={target:e.getRenderTarget(),face:e.getActiveCubeFace?.()||0,mip:e.getActiveMipmapLevel?.()||0,clear:e.getClearColor(new n.Color),alpha:e.getClearAlpha(),exposure:e.toneMappingExposure,autoClear:e.autoClear,shadows:e.shadowMap.enabled};try{e.toneMappingExposure=1,e.autoClear=!0,e.shadowMap.enabled=!1,e.setRenderTarget(m),e.setClearColor(0,0),e.clear(!0,!0,!0),e.render(i,d);let x=new Uint8Array(r*r*4);e.readRenderTargetPixels(m,0,0,r,r,x);let T=t.getContext("2d"),g=T.createImageData(r,r),E=r*4;for(let h=0;h<r;h++)g.data.set(x.subarray((r-h-1)*E,(r-h)*E),h*E);for(let h=0;h<g.data.length;h+=4){let y=g.data[h+3];if(y>0&&y<255)for(let R=0;R<3;R++)g.data[h+R]=Math.min(255,Math.round(g.data[h+R]*255/y))}T.putImageData(g,0,0);let b=t.toDataURL("image/webp",.92);return V.set(o,b),b}catch{return null}finally{e.setRenderTarget(u.target,u.face,u.mip),e.setClearColor(u.clear,u.alpha),e.toneMappingExposure=u.exposure,e.autoClear=u.autoClear,e.shadowMap.enabled=u.shadows,m.dispose(),C({root:s.root}),t.width=t.height=0}}export{O as a,ae as b,re as c,ce as d,ue as e,fe as f,me as g,pe as h,ve as i,he as j,de as k,j as l,Re as m,X as n,Se as o,He as p,Ce as q};

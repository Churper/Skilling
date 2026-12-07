import{A as F,a as D,b as W,d as A,l as _,m as w,w as N,z}from"./chunk-TXWPBIRP.js";import{e as H,f as $,j as C}from"./chunk-HUDNWRE7.js";import{g as I}from"./chunk-YJSORFJM.js";import{d as B,e as L,f as M}from"./chunk-NYCHZCRK.js";import*as s from"three";var k=Object.freeze({x:8,z:8}),te=15,oe=4.5;import*as a from"three";var O=`
float vh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(vh(i),vh(i+vec2(1,0)),f.x),mix(vh(i+vec2(0,1)),vh(i+vec2(1,1)),f.x),f.y);}
`;function ie({pool:e=!1}={}){return new a.ShaderMaterial({transparent:!0,depthWrite:!e,uniforms:{uTime:{value:0},uPool:{value:e?1:0},uFlowOffset:{value:0},uNeighbors:{value:new a.Vector2},uLand:{value:new a.Vector2(_.landRadius.x,_.landRadius.z)},uShoreRipple:{value:new a.Vector4(...D)},uBeach:{value:new a.Vector3(w.crest,w.slope,w.maxDrop)}},vertexShader:"uniform float uTime; varying vec3 vW; void main(){vec3 p=position;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`${O}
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
      }`})}function le(){let e=[],o=[],n=[],l=[];for(let t=0;t<6;t++)for(let u=0;u<2;u++){let v=t*Math.PI/3,c=Math.cos(v),f=Math.sin(v),p=e.length/3;for(let d=0;d<=30;d++){let i=d/30,x=1.4+2.9*i,T=4.47+.65*i-3.97*i*i,g=.65-7.94*i,E=Math.hypot(2.9,g),b=(.15+.055*i)*(u===0?1:.7);for(let h of[-1,1]){let R=b*h,S=u===0?-f:c*(-g/E),K=u===0?c:f*(-g/E);e.push(c*x+S*R,T+(u===0?0:2.9/E*R),f*x+K*R),o.push(h,i),l.push(t*.19)}if(d<30){let h=p+d*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}}}let r=new a.BufferGeometry;r.setAttribute("position",new a.Float32BufferAttribute(e,3)),r.setAttribute("uv",new a.Float32BufferAttribute(o,2)),r.setAttribute("flowPhase",new a.Float32BufferAttribute(l,1)),r.setIndex(n),r.computeBoundingSphere();let m=new a.ShaderMaterial({transparent:!0,depthWrite:!1,side:a.DoubleSide,uniforms:{uTime:{value:0}},vertexShader:"attribute float flowPhase;varying vec2 vUv;varying float vPhase;void main(){vUv=uv;vPhase=flowPhase;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uTime;varying vec2 vUv;varying float vPhase;
      void main(){
        float edge=1.-smoothstep(.65,1.,abs(vUv.x));
        float run=fract(vUv.y*2.7-uTime*1.45+vPhase);
        float streak=smoothstep(.06,.18,run)*(1.-smoothstep(.60,.89,run));
        float highlight=1.-smoothstep(.10,.55,abs(vUv.x+.20));
        vec3 c=mix(vec3(.19,.67,.70),vec3(.77,.99,.93),streak*.38+highlight*.32);
        gl_FragColor=vec4(c,edge*(.66+.24*streak));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return{geometry:r,material:m}}function ce(){let e=new a.PlaneGeometry(1.25,1.25);e.rotateX(-Math.PI/2);let o=new a.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;vec4 p=vec4(position,1.);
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
    }`});return{geometry:e,material:o}}function ue(e,o=!1,{vertexColors:n=!1}={}){o===!0?o="paving":o||(o="grass");let l=new a.MeshBasicMaterial({color:e,vertexColors:n});l.userData.villeTime={value:0};let r=o==="terrain"?l.userData.villeNeighbors={value:new a.Vector2}:null,m=A.spacing.toFixed(1),t=o==="paving"?l.userData.villePaving={seam:{value:new a.Color(.6,.59,.45)},seamMix:{value:.45},seamWidth:{value:.025},stoneDark:{value:new a.Color},stoneLight:{value:new a.Color},stoneTint:{value:0}}:null,u=o==="terrain"&&n?l.userData.villeGrass={dark:{value:new a.Color},light:{value:new a.Color},mix:{value:0},snow:{value:0}}:null,v=()=>!!u&&u.snow.value>0;return l.onBeforeCompile=c=>{c.uniforms.uVilleTime=l.userData.villeTime,r&&(c.uniforms.uNeighbors=r),u&&Object.assign(c.uniforms,{uGrassDark:u.dark,uGrassLight:u.light,uGrassMix:u.mix,uGrassSnow:u.snow}),t&&Object.assign(c.uniforms,{uSeam:t.seam,uSeamMix:t.seamMix,uSeamWidth:t.seamWidth,uStoneDark:t.stoneDark,uStoneLight:t.stoneLight,uStoneTint:t.stoneTint}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vVilleWorld;varying float vVilleTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 villeLocal=vec4(position,1.0);
#ifdef USE_INSTANCING
villeLocal=instanceMatrix*villeLocal;
#endif
vVilleTile=floor(modelMatrix[3].z/${m}+.5);vVilleWorld=(modelMatrix*villeLocal).xyz;vVilleWorld.z-=vVilleTile*${m};`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uVilleTime;varying vec3 vVilleWorld;${r?"uniform vec2 uNeighbors;varying float vVilleTile;":""}${u?"uniform vec3 uGrassDark;uniform vec3 uGrassLight;uniform float uGrassMix;"+(v()?"uniform float uGrassSnow;":""):""}${t?"uniform vec3 uSeam;uniform float uSeamMix;uniform float uSeamWidth;uniform vec3 uStoneDark;uniform vec3 uStoneLight;uniform float uStoneTint;":""}
${O}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        ${u?`if(uGrassMix>0.){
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
        `}`)},l.customProgramCacheKey=()=>`ville_${o}_v8${n?"_vc":""}${v()?"_snow":""}`,l}function fe(e=0,o=.12){let n=[],l=[];n.push(0,o,0);for(let t=0;t<192;t++){let u=W(t/192*Math.PI*2,e);n.push(u.x,o,u.z)}for(let t=0;t<192;t++)l.push(0,(t+1)%192+1,t+1);let m=new a.BufferGeometry;return m.setAttribute("position",new a.Float32BufferAttribute(n,3)),m.setIndex(l),m.computeVertexNormals(),m}function me(){let o=[-70,-48,-36,-27,-19,-w.inlandDepth,-w.inlandDepth+1.8,-7,-3,-1,w.crest,0,2,5,10,18,w.maxDrop/w.slope+w.crest,30,48,70,w.depth].sort((f,p)=>f-p),n=[0,.1,0],l=[],r=[],m=new a.Color("#89b969"),t=new a.Color("#ecd7a8"),u=new a.Color("#c2b392"),v=new a.Color;l.push(m.r,m.g,m.b);for(let f of o)for(let p=0;p<384;p++){let d=p/384*Math.PI*2,{x:i,z:x}=F(d,f),T=z(d),g=N(i,x),E=Math.max(0,Math.min(1,(f+T)/1.8));v.copy(m).lerp(t,E),g<0&&v.lerp(u,Math.min(1,-g/2)),n.push(i,g,x),l.push(v.r,v.g,v.b)}for(let f=0;f<384;f++)r.push(0,1+(f+1)%384,1+f);for(let f=0;f<o.length-1;f++)for(let p=0;p<384;p++){let d=1+f*384+p,i=1+f*384+(p+1)%384;r.push(d,i,d+384,i,i+384,d+384)}let c=new a.BufferGeometry;return c.setAttribute("position",new a.Float32BufferAttribute(n,3)),c.setAttribute("color",new a.Float32BufferAttribute(l,3)),c.setIndex(r),c.computeVertexNormals(),c.computeBoundingSphere(),c}function pe(e,o=5,n=.045){let l=new a.CircleGeometry(e,96),r=l.attributes.position;l.rotateX(-Math.PI/2);for(let m=1;m<r.count;m++){let t=r.getX(m),u=r.getZ(m),v=1+n*Math.cos(Math.atan2(-u,t)*o);r.setXYZ(m,t*v,0,u*v)}return l}function ve(e,o,n=.205){let l=new a.CatmullRomCurve3(e.map(c=>new a.Vector3(c[0],n,c[1]))),r=Math.max(12,Math.ceil(l.getLength()/1.5)),m=[],t=[],u=[];for(let c=0;c<=r;c++){let f=l.getPoint(c/r),p=l.getTangent(c/r),d=Math.hypot(p.x,p.z)||1;for(let i of[-1,1])m.push(f.x+p.z/d*o*.5*i,n,f.z-p.x/d*o*.5*i),t.push(c/r,i>0?1:0);if(c<r){let i=c*2;u.push(i,i+2,i+1,i+1,i+2,i+3)}}let v=new a.BufferGeometry;return v.setAttribute("position",new a.Float32BufferAttribute(m,3)),v.setAttribute("uv",new a.Float32BufferAttribute(t,2)),v.setIndex(u),v.computeVertexNormals(),v}function U(){let e=document.createElement("canvas");e.width=e.height=64;let o=e.getContext("2d"),n=o.createRadialGradient(32,32,3,32,32,31);n.addColorStop(0,"rgba(29,53,49,.48)"),n.addColorStop(.48,"rgba(29,53,49,.25)"),n.addColorStop(1,"rgba(29,53,49,0)"),o.fillStyle=n,o.fillRect(0,0,64,64);let l=new a.CanvasTexture(e);return l.colorSpace=a.SRGBColorSpace,{texture:l,canvas:e}}var J=.24;function q(){let e=H({name:"Candy Corn",baseColor:"#ffffff",opacity:1,specular:"#3b3020",bob:0}),o=e.body.geometry,n=o.attributes.position,l=new Float32Array(n.count*3),r=new s.Color("#fff7e6"),m=new s.Color("#ff7c1d"),t=new s.Color("#ffd337");for(let u=0;u<n.count;u+=3){let v=(n.getY(u)+n.getY(u+1)+n.getY(u+2))/3,c=v>.389?r:v>0?m:t;for(let f=0;f<3;f++)c.toArray(l,(u+f)*3)}return o.setAttribute("color",new s.BufferAttribute(l,3)),e.body.material.vertexColors=!0,e}function Te(e){return X(e,q(),k,"halloween","Candy Corn","#f1b667")}var V="Npc_Santa_Slime_Gear",y=null,G=null;function Q(){return G??=I(e=>globalThis.window?._modelAssetUrl?.(e)||e,`models/${V}.glb`,[V],"Santa Slime gear").then(e=>{y=e.get(V);for(let o of e.values())o!==y&&o.dispose();return y}).catch(e=>(G=null,console.warn("[Ville] Santa Slime gear did not load",e),null)),G}function j(e,o){if(!o||!e.body.parent)return;let n=new s.Mesh(o.clone(),new s.MeshBasicMaterial({vertexColors:!0}));n.name="santa_slime_gear",e.body.add(n)}function ee(){let e=H({name:L,baseColor:"#ba293c",opacity:1,specular:"#692832",bob:0});return y?j(e,y):e.gearReady=Q().then(o=>j(e,o)),e}function Y(){return H({...$.christmas_elf,name:M,bob:0})}function be(e){return X(e,Y(),B,"christmas",M,"#b8f0bd")}function X(e,o,n,l,r,m){let t=o.root;t.name=`ville_${l}_host`,t.userData.villeAnimated=!0,o.body.geometry.computeBoundingBox();let u=o.body.geometry.boundingBox.min.y,v=()=>{o.body.position.y=-u*o.body.scale.y};v(),t.rotation.y=n.facing??-.44,t.position.set(n.x,J,n.z);let c=U(),f=new s.Mesh(new s.PlaneGeometry(1.4,1.4),new s.MeshBasicMaterial({map:c.texture,transparent:!0,depthWrite:!1}));f.name=`ville_${l}_host_shadow`,f.rotation.x=-Math.PI/2,f.position.y=.002;let p=new s.Mesh(new s.BufferGeometry,new s.MeshBasicMaterial({visible:!1,colorWrite:!1}));function d(){let g=t.position.clone(),E=t.parent;E?.remove(t),f.removeFromParent(),t.position.set(0,0,0),t.updateMatrixWorld(!0);let b=new s.Box3().setFromObject(t,!0),h=b.getSize(new s.Vector3);t.position.copy(g),t.add(f),E?.add(t),t.updateMatrixWorld(!0),p.geometry.dispose(),p.geometry=new s.BoxGeometry(h.x+.4,h.y+.3,h.z+.4),p.position.copy(b.getCenter(new s.Vector3)).add(g)}d();let i=new s.Object3D;i.position.copy(t.position),e.add(i),Object.assign(p.userData,{serviceType:`ville_${l}`,resourceLabel:r,_interactAnchor:i,_preferAnchorInteract:!0,_arrivalDistance:1.6,_hoverColor:m},l==="halloween"?{villeHalloweenHost:!0}:{villeChristmasHost:!0}),e.add(t,p),t.visible=p.visible=!1;let x=!1,T=0;return o.gearReady&&(p.userData.villeAnimated=!0,o.gearReady.then(()=>{x||d()})),{node:p,setActive(g){x||(t.visible=p.visible=!!g)},update(g,E=!1){let b=Math.min(.1,Math.max(0,g-T));T=g,!x&&t.visible&&!E&&(o.update(b),v())},dispose(){x||(x=!0,i.removeFromParent(),C({root:t,box:p}),c.canvas.width=c.canvas.height=0)}}}var P=new Map;function Re(e){return Z(e,q)}function Se(e,o){return Z(e,o==="elf"?Y:ee)}function Z(e,o){if(P.has(o))return P.get(o);if(!e)return null;let n=o();if(n.gearReady)return C({root:n.root}),null;let l=new s.Scene,r=192,m=new s.WebGLRenderTarget(r,r,{format:s.RGBAFormat,samples:4,depthBuffer:!0,colorSpace:s.SRGBColorSpace}),t=document.createElement("canvas");t.width=t.height=r,l.add(n.root,new s.AmbientLight(16777215,1.5));let u=new s.DirectionalLight(16777215,1.3);u.position.set(3,4,-2),l.add(u),n.root.rotation.y=.16,n.root.updateMatrixWorld(!0);let v=new s.Box3().setFromObject(n.root,!0),c=v.getSize(new s.Vector3),f=v.getCenter(new s.Vector3),p=Math.max(c.x,c.y)*.55,d=new s.OrthographicCamera(-p,p,p,-p,.01,100);d.position.set(f.x,f.y,f.z+c.z/2+3),d.lookAt(f);let i={target:e.getRenderTarget(),face:e.getActiveCubeFace?.()||0,mip:e.getActiveMipmapLevel?.()||0,viewport:e.getViewport(new s.Vector4),scissor:e.getScissor(new s.Vector4),scissorTest:e.getScissorTest(),clear:e.getClearColor(new s.Color),alpha:e.getClearAlpha(),exposure:e.toneMappingExposure,autoClear:e.autoClear,shadows:e.shadowMap.enabled};try{e.toneMappingExposure=1,e.autoClear=!0,e.shadowMap.enabled=!1,e.setRenderTarget(m),e.setViewport(0,0,r,r),e.setScissorTest(!1),e.setClearColor(0,0),e.clear(!0,!0,!0),e.render(l,d);let x=new Uint8Array(r*r*4);e.readRenderTargetPixels(m,0,0,r,r,x);let T=t.getContext("2d"),g=T.createImageData(r,r),E=r*4;for(let h=0;h<r;h++)g.data.set(x.subarray((r-h-1)*E,(r-h)*E),h*E);for(let h=0;h<g.data.length;h+=4){let R=g.data[h+3];if(R>0&&R<255)for(let S=0;S<3;S++)g.data[h+S]=Math.min(255,Math.round(g.data[h+S]*255/R))}T.putImageData(g,0,0);let b=t.toDataURL("image/webp",.92);return P.set(o,b),b}catch{return null}finally{e.setRenderTarget(i.target,i.face,i.mip),e.setViewport(i.viewport),e.setScissor(i.scissor),e.setScissorTest(i.scissorTest),e.setClearColor(i.clear,i.alpha),e.toneMappingExposure=i.exposure,e.autoClear=i.autoClear,e.shadowMap.enabled=i.shadows,m.dispose(),C({root:n.root}),t.width=t.height=0}}export{k as a,te as b,oe as c,ie as d,le as e,ce as f,ue as g,fe as h,me as i,pe as j,ve as k,U as l,Te as m,ee as n,be as o,Re as p,Se as q};

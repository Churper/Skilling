import{a as p,c as g,d as f}from"./chunk-IST2QSU7.js";import*as c from"three";import{GLTFLoader as y}from"three/addons/loaders/GLTFLoader.js";import{mergeGeometries as d,mergeVertices as v}from"three/addons/utils/BufferGeometryUtils.js";var m,b,x="Plasmaberry_Bush";function T(){return b||=(async()=>{let{scene:a}=await new y().loadAsync(new URL(`../../models/terrain/${x}.glb`,import.meta.url).href);a.updateMatrixWorld(!0);let i=[];a.traverse(o=>{if(!o.isMesh)return;let r=o.geometry.clone().applyMatrix4(o.matrixWorld);if(r.index){let t=r;r=t.toNonIndexed(),t.dispose()}let l=B(r),u=r.attributes.position.count,h=new Float32Array(u*3);for(let t=0;t<u;t++){let s=l[t];h.set(s===1?[.025,.3,.012]:s===2?[.45,.008,.012]:[.82,.025,.045],t*3)}for(let t of Object.keys(r.attributes))["position","normal"].includes(t)||r.deleteAttribute(t);r.setAttribute("bushData",new c.BufferAttribute(l,1)),r.setAttribute("candyColor",new c.BufferAttribute(h,3)),i.push(r),o.geometry.dispose();for(let t of Array.isArray(o.material)?o.material:[o.material])t.dispose()}),m=d(i,!1),i.forEach(o=>o.dispose());let e=m.attributes.bushData,n=Array.from({length:e.count/3},(o,r)=>r);n.sort((o,r)=>e.getX(o*3)-e.getX(r*3));for(let o of Object.values(m.attributes)){let r=o.array.slice(),l=o.itemSize*3;n.forEach((u,h)=>o.array.set(r.subarray(u*l,(u+1)*l),h*l))}m.computeBoundingBox(),m.translate(0,-m.boundingBox.min.y,0)})()}function B(a){let i=a.attributes.position,e=new Int32Array(i.count),n=new Map,o=[],r=t=>{for(;o[t]!==t;)o[t]=o[o[t]],t=o[t];return t};for(let t=0;t<i.count;t++){let s=`${Math.round(i.getX(t)*1e5)},${Math.round(i.getY(t)*1e5)},${Math.round(i.getZ(t)*1e5)}`;n.has(s)||(n.set(s,o.length),o.push(o.length)),e[t]=n.get(s)}for(let t=0;t<e.length;t+=3){let s=r(e[t]);o[r(e[t+1])]=s,o[r(e[t+2])]=s}let l=new Map,u=new c.Vector3;for(let t=0;t<e.length;t++)e[t]=r(e[t]),l.has(e[t])||l.set(e[t],new c.Box3),l.get(e[t]).expandByPoint(u.set(i.getX(t),i.getY(t),i.getZ(t)));let h=new Map(Array.from(l,([t,s])=>[t,s.min.y<.1?2:s.max.y-s.min.y<.6?1:0]));return Uint8Array.from(e,t=>h.get(t))}function H(a,i=0){if(!m)throw new Error("The berry bush model has not loaded");let e=m.clone();if(i===1&&e.scale(1.16,.86,1.04).rotateY(.45),i===2&&e.scale(.94,1.1,1.08).rotateY(-.6),a!=="gummy"&&e.deleteAttribute("candyColor"),a==="gummy"){let n=e.clone();n.deleteAttribute("normal");let o=v(n);n.dispose(),o.computeVertexNormals();let r=o.toNonIndexed();o.dispose(),e.setAttribute("smoothNormal",r.attributes.normal.clone()),r.dispose()}else e.setAttribute("smoothNormal",e.attributes.normal.clone());return e.computeBoundingBox(),e.computeBoundingSphere(),a==="holo"?f(e,a):e}function L(a,i){let e=g(a,i,{...p[a],gloss:.38,reflection:.48,facets:1});return e.name=`MaterialBush_${a}`,e.depthWrite=!0,e.uniforms.stemEffect.value=0,e.vertexShader=`attribute float bushData; varying float vBush;
`+e.vertexShader.replace("vHeight = position.y;","vBush = bushData; vHeight = position.y;"),a==="gummy"?(e.blending=c.NormalBlending,e.fragmentShader=w,e):(e.fragmentShader=`varying float vBush;
`+e.fragmentShader.replace("gl_FragColor = vec4(color, opacity);",`
    float berry = step(.5, vBush) * (1. - step(1.5, vBush));
    float bushStem = step(1.5, vBush);
    color *= mix(.83, .5, bushStem);
    ${a==="ghost"?"color = mix(color, vec3(.62, .80, 1.), berry * .55); opacity = max(opacity, mix(.42, .86, berry));":""}
    ${a==="glass"?"color = mix(color, vec3(.10, .62, .67) * (.55 + sun * .4), berry * .66); opacity = max(opacity, mix(.36, .83, berry));":""}
    ${a==="holo"?"color = mix(color, vec3(.82, .28, .85), berry * .55); opacity = max(opacity, mix(.40, .83, berry));":""}
    opacity = mix(opacity, .9, bushStem);
    gl_FragColor = vec4(color, opacity);`),e)}var w=`
  varying vec3 vCandy, vWorld, vFlat, vSmooth;
  varying float vBush;
  #include <common>
  void main() {
    vec3 n = normalize(mix(vSmooth, vFlat, .18));
    vec3 view = normalize(cameraPosition - vWorld);
    vec3 light = normalize(vec3(.5, .75, .65));
    float wrapped = clamp(dot(n, light) * .65 + .35, 0., 1.);
    float rim = pow(1. - max(dot(n, view), 0.), 3.);
    float backlight = pow(max(dot(-n, light), 0.), 2.);
    vec3 coatNormal = normalize(vSmooth);
    vec3 halfLight = normalize(light + view);
    float coatLight = max(dot(coatNormal, halfLight), 0.);
    float softCoat = pow(coatLight, 14.);
    float berry = step(.5, vBush) * (1. - step(1.5, vBush));
    float stem = step(1.5, vBush);
    // A tapered upper crescent follows each lobe's curvature. Using the
    // smooth normals keeps the shine rounded as the camera moves.
    vec3 arcUp = normalize(vec3(0., 1., 0.) - halfLight * halfLight.y + vec3(.0001, 0., 0.));
    float arcBand = smoothstep(.80, .84, coatLight) * (1. - smoothstep(.865, .90, coatLight));
    float arch = arcBand * smoothstep(.12, .35, dot(coatNormal, arcUp));
    float wetHighlight = mix(arch, pow(coatLight, 72.), berry);
    vec3 color = vCandy * (.22 + wrapped * .74 + backlight * .16 + rim * .08);
    vec3 coat = mix(vCandy, vec3(1., .90, .86), .32) * softCoat * .28;
    coat += vec3(1., .92, .88) * wetHighlight * mix(.60, .85, berry);
    color += coat * mix(1., .6, berry) * (1. - stem * .8);
    color *= mix(1., .65, stem);
    float opacity = mix(.91 - rim * .04 + wetHighlight * .07, .97, berry);
    opacity = mix(opacity, .98, stem);
    gl_FragColor = vec4(color, opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;export{x as a,T as b,H as c,L as d};

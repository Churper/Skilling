import*as m from"three";var R=Object.freeze({gummy:{color:"#ff1005",opacity:.62,gloss:.88,facets:0,reflection:.7,bend:0,crown:1},glass:{color:"#91e5f4",opacity:.52,gloss:.95,facets:1,reflection:.9,bend:0,crown:1},ghost:{color:"#c5c4ff",opacity:.22,gloss:.35,facets:.2,reflection:.75,bend:0,crown:.9},holo:{color:"#30e7ff",opacity:.36,gloss:.55,facets:.7,reflection:.8,bend:0,crown:1.08}});function b({bend:t=0,crown:u=1}={}){let i=[],r=[],o=[],l=(a,n=14)=>{o.push({start:i.length/3,count:n});for(let s=0;s<n;s++)i.push(...a(s/n*Math.PI*2,s))},f=[[0,0],[0,.34],[.12,.29]];for(let a of[.3,.6,.9,1.2,1.5,1.8,2.1])f.push([a,.245-(a-.3)*.025]);f.push([2.23,.24],[2.32,.48],[2.43,1.02],[2.7,1.37],[3.13,1.48],[3.61,1.29],[4.02,.93],[4.29,.43],[4.4,0]);let h=f.findIndex(([a])=>a>=2.43);f.forEach(([a,n],s)=>l((c,v)=>{let g=a>=2.43,E=s-h+7,x=c+(g?E%2*.13:0),S=g?1+.055*Math.sin(v*2.7+E*1.9):1,T=n*S*(g?u:1),M=t*(a/4.4)**2*1.8;return[Math.cos(x)*T+M,a+(g&&n?Math.sin(x*3+E)*.045:0),Math.sin(x)*T*.86]},n?14:1));for(let a=0;a<o.length-1;a++){let n=o[a],s=o[a+1];if(n.count===1)for(let c=0;c<s.count;c++)r.push(n.start,s.start+c,s.start+(c+1)%s.count);else if(s.count===1)for(let c=0;c<n.count;c++)r.push(n.start+c,s.start,n.start+(c+1)%n.count);else{let c=0,v=0;for(;c<n.count||v<s.count;){let g=n.start+c%n.count,E=s.start+v%s.count;(c+1)*s.count<=(v+1)*n.count?(r.push(g,E,n.start+(c+1)%n.count),c++):(r.push(g,E,s.start+(v+1)%s.count),v++)}}}let d=new m.BufferGeometry;d.setAttribute("position",new m.Float32BufferAttribute(i,3)),d.setIndex(r),d.computeVertexNormals();let e=d.toNonIndexed();return e.setAttribute("smoothNormal",e.attributes.normal.clone()),e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere(),d.dispose(),e}function C(){let t=[];for(let p=0;p<6;p++){let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),o=r.createLinearGradient(0,0,0,64);p===2?(o.addColorStop(0,"#76ade0"),o.addColorStop(1,"#d3eef7")):p===3?(o.addColorStop(0,"#4b9994"),o.addColorStop(1,"#a5d5bb")):(o.addColorStop(0,"#559ed4"),o.addColorStop(.48,"#ddf6ff"),o.addColorStop(.53,"#95cbbf"),o.addColorStop(1,"#397a7c")),r.fillStyle=o,r.fillRect(0,0,64,64),p!==3&&(r.fillStyle="#fff9e5",r.beginPath(),r.ellipse(14+p*4,19,15,4,-.28,0,Math.PI*2),r.fill(),r.fillStyle="rgba(255,255,255,0.8)",r.fillRect(43,8,5,24)),t.push(i)}let u=new m.CubeTexture(t);return u.generateMipmaps=!0,u.minFilter=m.LinearMipmapLinearFilter,u.needsUpdate=!0,u}function B(t,u,p=R[t]){return new m.ShaderMaterial({name:`MaterialTree_${t}`,transparent:!0,depthWrite:t==="ghost"||t==="gummy",side:m.FrontSide,defines:t==="gummy"?{TREE_GUMMY:1}:t==="ghost"?{TREE_GHOST:1}:t==="holo"?{TREE_HOLO:1}:{},blending:t==="gummy"?m.CustomBlending:m.NormalBlending,blendSrc:m.SrcAlphaFactor,blendDst:m.SrcColorFactor,blendSrcAlpha:m.OneFactor,blendDstAlpha:m.OneMinusSrcAlphaFactor,uniforms:{dye:{value:new m.Color(p.color)},alpha:{value:p.opacity},gloss:{value:p.gloss},facets:{value:p.facets},reflection:{value:p.reflection},palette:{value:0},time:{value:0},holoStyle:{value:0},stemEffect:{value:1},environment:{value:u}},vertexShader:`
      attribute vec3 smoothNormal;
      #ifdef TREE_GUMMY
      attribute vec3 candyColor;
      varying vec3 vCandy;
      #endif
      #ifdef TREE_HOLO
      attribute vec3 barycentric;
      varying vec3 vBarycentric;
      #endif
      varying vec3 vWorld, vFlat, vSmooth;
      varying float vHeight;
      void main() {
        #ifdef TREE_GUMMY
        vCandy = candyColor;
        #endif
        #ifdef TREE_HOLO
        vBarycentric = barycentric;
        #endif
        vHeight = position.y;
        vec4 p = vec4(position, 1.0);
        vec3 nf = normal, ns = smoothNormal;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
          nf = mat3(instanceMatrix) * nf;
          ns = mat3(instanceMatrix) * ns;
        #endif
        vec4 world = modelMatrix * p;
        vWorld = world.xyz;
        vFlat = normalize(mat3(modelMatrix) * nf);
        vSmooth = normalize(mat3(modelMatrix) * ns);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 dye;
      uniform float alpha, gloss, facets, reflection;
      uniform float time;
      uniform float holoStyle;
      uniform float stemEffect;
      uniform samplerCube environment;
      #ifdef TREE_GUMMY
      uniform float palette;
      varying vec3 vCandy;
      #endif
      #ifdef TREE_HOLO
      varying vec3 vBarycentric;
      #endif
      varying vec3 vWorld, vFlat, vSmooth;
      varying float vHeight;
      #include <common>
      void main() {
        vec3 n = normalize(mix(vSmooth, vFlat, facets));
        vec3 v = normalize(cameraPosition - vWorld);
        float facing = max(dot(n, v), 0.0);
        float rim = pow(1.0 - facing, 3.0);
        vec3 light = normalize(vec3(-0.45, 0.8, 0.65));
        float sun = max(dot(n, light), 0.0);
        #ifdef TREE_GUMMY
        // Candy-dyed background and white glaze, rather than a pale alpha overlay.
        // Custom blending adds the surface and multiplies the background by its tint.
        vec3 tint = mix(dye, vCandy, palette);
        vec3 candyLight = normalize(vec3(0.5, 0.75, 0.65));
        float wrappedLight = clamp(dot(n, candyLight) * 0.55 + 0.45, 0.0, 1.0);
        float shine = pow(max(dot(n, normalize(candyLight + v)), 0.0), mix(20.0, 95.0, gloss));
        float inner = textureCube(environment, refract(-v, n, 0.74)).r;
        vec3 body = tint * (0.30 + wrappedLight * 0.65 + inner * 0.16);
        vec3 glow = mix(tint, vec3(1.0, 0.12, 0.005), 0.35) * rim * 0.65;
        vec3 reflected = textureCube(environment, reflect(-v, n)).rgb;
        float card = smoothstep(0.80, 0.98, dot(reflected, vec3(0.333)));
        vec3 color = body + glow + vec3(1.0, 0.97, 0.93) * (shine * gloss * 1.6 + card * reflection * 0.6);
        float opacity = mix(0.12, 0.66, alpha) + (1.0 - alpha) * (shine + card) * gloss;
        #elif defined(TREE_GHOST)
        float edge = pow(1.0 - facing, mix(1.1, 2.2, gloss));
        float pulse = 0.94 + 0.06 * sin(time * 0.8 + vHeight * 1.3);
        float stem = (1.0 - smoothstep(2.1, 2.43, vHeight)) * stemEffect;
        vec3 color = mix(dye, vec3(0.80, 0.95, 1.0), edge * reflection);
        color *= 0.9 + edge * reflection * 0.4;
        float opacity = clamp((alpha * 0.62 + edge * reflection * 0.58 + stem * 0.10) * pulse, 0.0, 1.0);
        #elif defined(TREE_HOLO)
        vec3 color;
        float opacity;
        if (holoStyle < 0.5 || holoStyle > 2.5) {
          float phase = vHeight * 62.0 - time * 2.5;
          float line = smoothstep(-fwidth(phase), fwidth(phase) + 0.15, sin(phase));
          float shift = 0.5 + 0.5 * sin(facing * 5.0 + vHeight * 0.6 - time * 0.12);
          color = mix(dye, vec3(0.68, 0.12, 1.0), shift * 0.75);
          color = mix(color, vec3(0.60, 1.0, 1.0), rim * reflection);
          color *= 0.70 + line * 0.38 + rim * gloss * 0.35;
          opacity = clamp(alpha * (0.22 + line * 0.78) + rim * reflection * 0.50, 0.0, 1.0);
          if (holoStyle > 2.5) {
            vec3 antialias = max(fwidth(vBarycentric), vec3(0.0001));
            vec3 interior = smoothstep(vec3(0.0), antialias * 1.8, vBarycentric);
            float wire = 1.0 - min(interior.x, min(interior.y, interior.z));
            // Keep Scanlines' color and shading exactly; the grid only adds coverage.
            opacity += wire * 0.55 * (1.0 - opacity);
          }
        } else if (holoStyle < 1.5) {
          vec3 rainbow = 0.55 + 0.45 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + facing * 0.55 + vHeight * 0.08 + time * 0.025));
          float sheen = pow(max(dot(n, normalize(v + normalize(vec3(-0.6, 0.8, 0.7)))), 0.0), mix(24.0, 70.0, gloss));
          color = mix(dye, rainbow, 0.88) + vec3(0.7, 0.9, 1.0) * sheen * reflection;
          opacity = clamp(alpha * 0.85 + rim * reflection * 0.38 + sheen * gloss * 0.22, 0.0, 1.0);
        } else {
          vec3 antialias = max(fwidth(vBarycentric), vec3(0.0001));
          vec3 interior = smoothstep(vec3(0.0), antialias * 1.35, vBarycentric);
          float wire = 1.0 - min(interior.x, min(interior.y, interior.z));
          float sweep = pow(0.5 + 0.5 * sin(vHeight * 2.0 - time * 1.2), 6.0);
          float shift = 0.5 + 0.5 * sin(facing * 5.0 + vHeight * 0.6 - time * 0.12);
          vec3 spectrum = mix(dye, vec3(0.68, 0.12, 1.0), shift * 0.75);
          color = spectrum * (0.95 + wire * 0.30 + sweep * 0.25);
          opacity = clamp(alpha * 0.82 + wire * (0.40 + reflection * 0.32) + rim * 0.30, 0.0, 1.0);
        }
        #else
        vec3 reflected = pow(textureCube(environment, reflect(-v, n)).rgb, vec3(2.2));
        vec3 refracted = pow(textureCube(environment, refract(-v, n, 0.72)).rgb, vec3(2.2));
        float shine = pow(max(dot(n, normalize(light + v)), 0.0), mix(20.0, 140.0, gloss));
        vec3 body = dye * (0.40 + sun * 0.63);
        body = mix(body, refracted * (dye * 0.38 + 0.62), 0.52);
        float refl = reflection * (0.50 + rim * 0.68);
        float card = smoothstep(0.68, 0.96, dot(reflected, vec3(0.333)));
        vec3 color = mix(body, reflected, refl) + vec3(1.0, 0.97, 0.88) * (shine * 1.3 + card * 0.55) * gloss;
        color += rim * vec3(0.12, 0.30, 0.34);
        // Tall fake reflection cards keep the entire straight stem readable.
        // Their highlights move with the view and remain attached to its flat faces.
        vec2 reflectionAxis = normalize(reflect(-v, n).xz + vec2(0.0001));
        float stem = (1.0 - smoothstep(2.12, 2.43, vHeight)) * stemEffect;
        float stripe = pow(max(dot(reflectionAxis, vec2(-0.6, 0.8)), 0.0), 16.0)
          + 0.65 * pow(max(dot(reflectionAxis, vec2(0.9, 0.43589)), 0.0), 24.0);
        float stemShine = stem * stripe * reflection;
        color += vec3(0.8, 0.95, 1.0) * stemShine * 1.15;
        float opacity = mix(alpha, 1.0, clamp(rim * 0.55 + (shine + card) * gloss * 0.65 + stemShine * 0.6, 0.0, 0.85));
        #endif
        gl_FragColor = vec4(color, opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}import*as y from"three";import{mergeVertices as w}from"three/addons/utils/BufferGeometryUtils.js";function G(t,u,p=1){if(u==="ghost"){let i=t.attributes.position,r=Array.from({length:i.count/3},(l,f)=>f),o=l=>{let f=i.getY(l*3)+i.getY(l*3+1)+i.getY(l*3+2),h=f/3>2.23*p;return f+(h?1e3:0)};r.sort((l,f)=>o(f)-o(l));for(let l of Object.values(t.attributes)){let f=l.array.slice(),h=l.itemSize*3;r.forEach((d,e)=>l.array.set(f.subarray(d*h,(d+1)*h),e*h))}}else if(u==="holo"){let i=new Float32Array(t.attributes.position.count*3);for(let r=0;r<t.attributes.position.count;r++)i[r*3+r%3]=1;t.setAttribute("barycentric",new y.BufferAttribute(i,3))}return t}function z({canopy:t="original",trunk:u="original",bend:p=0,crown:i=1,height:r=1}={}){if(t==="original"&&u==="original"&&r===1)return b({bend:p,crown:i});let o;t==="original"?o=b({crown:i}):o=H(t,i);let l=o.attributes.position;for(let h=0;h<l.count;h++){let d=l.getX(h),e=l.getY(h),a=l.getZ(h);if(u!=="original"&&e<=2.23){let n=Math.hypot(d,a),s=e/2.23,c=u==="slender"?.22-.04*s:.24-.04*s;n>0&&(d*=c/n,a*=c/n),u==="curved"&&(d+=.38*Math.sin(s*Math.PI)**2)}l.setXYZ(h,d+p*(e/4.4)**2*1.8,e*r,a)}o.deleteAttribute("normal"),o.deleteAttribute("smoothNormal");let f=w(o);return o.dispose(),f.computeVertexNormals(),o=f.toNonIndexed(),f.dispose(),o.setAttribute("smoothNormal",o.attributes.normal.clone()),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Y(t,u,p=1){if(!u)return t;let i=t.attributes.position,r=2.23*p,o=t.attributes.normal.clone(),l=t.attributes.smoothNormal.clone();for(let e=0;e<i.count;e++){let a=i.getX(e),n=i.getY(e),s=i.getZ(e);if(n<=r)continue;let c=y.MathUtils.clamp((n-r)/(2.17*p),0,1),v=y.MathUtils.smoothstep(c,0,.16),g=Math.atan2(s,a);if(u===1){let E=1+v*(.44+.08*Math.cos(3*g+.6));i.setXYZ(e,a*E-.28*Math.sin(c*Math.PI/2),r+(n-r)*.68,s*(1+.16*v))}else{let E=1+v*(-.36+.62*c);i.setXYZ(e,a*E+.62*c*c,r+(n-r)*1.28,s*E-.18*c)}}let f=t.clone();f.deleteAttribute("normal"),f.deleteAttribute("smoothNormal");let h=w(f);f.dispose(),h.computeVertexNormals();let d=h.toNonIndexed();h.dispose(),t.setAttribute("smoothNormal",d.attributes.normal.clone()),d.dispose(),t.computeVertexNormals();for(let e=0;e<i.count;e++)i.getY(e)<=r&&(t.attributes.normal.setXYZ(e,o.getX(e),o.getY(e),o.getZ(e)),t.attributes.smoothNormal.setXYZ(e,l.getX(e),l.getY(e),l.getZ(e)));return t.computeBoundingBox(),t.computeBoundingSphere(),t}function H(t,u){let i=[[0,0],[0,.34],[.12,.29]];for(let d of[.3,.6,.9,1.2,1.5,1.8,2.1])i.push([d,.245-(d-.3)*.025]);i.push([2.23,.24],[2.3,.6],[2.39,.91],[2.59,1.22],[2.88,1.42],[3.21,1.49],[3.55,1.4],[3.89,1.15],[4.16,.78],[4.34,.4],[4.4,0]);let r=[],o=[],l=[];for(let[d,e]of i){let a=e?16:1;l.push({start:r.length/3,count:a});let n=y.MathUtils.clamp((d-2.23)/.35,0,1),c=e*(1+(u*(t==="tall"?.69:t==="wide"?1.25:1)-1)*n);for(let v=0;v<a;v++){let g=v/16*Math.PI*2;r.push(Math.cos(g)*c,d,Math.sin(g)*c*(t==="wide"?.85:1))}}for(let d=0;d<l.length-1;d++){let e=l[d],a=l[d+1];for(let n=0;n<16;n++){let s=(n+1)%16;e.count===1?o.push(e.start,a.start+n,a.start+s):a.count===1?o.push(e.start+n,a.start,e.start+s):o.push(e.start+n,a.start+n,e.start+s,e.start+s,a.start+n,a.start+s)}}let f=new y.BufferGeometry;f.setAttribute("position",new y.Float32BufferAttribute(r,3)),f.setIndex(o);let h=f.toNonIndexed();return f.dispose(),h}export{R as a,C as b,B as c,G as d,z as e,Y as f};

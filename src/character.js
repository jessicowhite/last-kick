import * as THREE from 'three';
import {A,arr} from './assets.js';
import {drawKit} from './kits.js';
import {initFace,buildFace} from './face.js';
export {HAIR_STYLES,BEARDS} from './face.js';
const V3=THREE.Vector3,Q=THREE.Quaternion;
export let J,PARENT,IX={};
let foldNormal,skinTex,srcCache={};
const rnd=(s=>()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0;return((s^s>>>13)>>>0)/4294967296})(7);
export function initCharacters(renderer){
  J=A.char.joints;PARENT=A.char.parents;J.forEach((n,i)=>IX[n]=i);
  skinTex=new THREE.Texture(A.skinImg);skinTex.needsUpdate=true;skinTex.anisotropy=8;skinTex.generateMipmaps=true;skinTex.minFilter=THREE.LinearMipmapLinearFilter;
  foldNormal=makeFolds();initFace();
}
// tileable value noise -> fabric-fold height -> tangent-space normal map
function makeFolds(){
  const S=512,h=new Float32Array(S*S);
  const lay=(nx,ny,amp,sh)=>{const g=new Float32Array(nx*ny).map(()=>rnd()*2-1);
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){let u=x/S*nx+Math.sin(y/S*6.283)*sh,v=y/S*ny;u=(u%nx+nx)%nx;const i=u|0,j=v|0,f=u-i,t=v-j,a=f*f*(3-2*f),b=t*t*(3-2*t),i1=(i+1)%nx,j1=(j+1)%ny,ii=i%nx;
      const n=(g[j*nx+ii]*(1-a)+g[j*nx+i1]*a)*(1-b)+(g[j1*nx+ii]*(1-a)+g[j1*nx+i1]*a)*b;h[y*S+x]+=amp*(1-Math.abs(n)*1.6)}};
  lay(7,3,1.1,.9);lay(13,5,.6,-1.3);lay(5,9,.5,.6);lay(26,14,.22,.8);lay(64,64,.035,0);
  const d=new Uint8Array(S*S*4);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const l=h[y*S+(x+S-1)%S],r=h[y*S+(x+1)%S],u=h[((y+S-1)%S)*S+x],w=h[((y+1)%S)*S+x];
    const nx=(l-r)*7,ny=(u-w)*7,q=1/Math.hypot(nx,ny,1),o=(y*S+x)*4;d[o]=(nx*q*.5+.5)*255;d[o+1]=(ny*q*.5+.5)*255;d[o+2]=(q*.5+.5)*255;d[o+3]=255}
  const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=8;t.needsUpdate=true;return t}

const BPC=new Map();
function blendPos(d,w){if(w[0]===1&&!w[1]&&!w[2]){let c=BPC.get(d);if(!c)BPC.set(d,c=blendPos1(d,w));return c}return blendPos1(d,w)}
function blendPos1(d,w){const n=d.n,o=new Float32Array(n*3);for(let k=0;k<3;k++){if(!w[k])continue;const p=arr(d.pos[k]);for(let i=0;i<n*3;i++)o[i]+=(p[i]/65535*3.4-1.2)*w[k]}return o}
function geo(name,w,opt={}){
  const d=A.char[name],g=new THREE.BufferGeometry(),p=blendPos(d,w);let idx=arr(d.idx);
  if(opt.keepTri){const o=[];for(let i=0;i<idx.length;i+=3)if(opt.keepTri(idx[i],idx[i+1],idx[i+2]))o.push(idx[i],idx[i+1],idx[i+2]);idx=new Uint16Array(o)}
  g.setIndex(new THREE.BufferAttribute(idx,1));g.setAttribute('position',new THREE.BufferAttribute(p,3));
  g.setAttribute('skinIndex',new THREE.BufferAttribute(arr(d.ji),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(arr(d.jw),4,true));
  // welded normals
  const src=arr(d.src),all=arr(d.idx),m=new Map(),N=[];const id=new Int32Array(d.n);for(let i=0;i<d.n;i++){let k=m.get(src[i]);if(k===undefined){k=N.length/3;m.set(src[i],k);N.push(0,0,0)}id[i]=k}
  for(let i=0;i<all.length;i+=3){const a=all[i]*3,b=all[i+1]*3,c=all[i+2]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const v of[all[i],all[i+1],all[i+2]]){const k=id[v]*3;N[k]+=nx;N[k+1]+=ny;N[k+2]+=nz}}
  const no=new Float32Array(d.n*3);for(let i=0;i<d.n;i++){const k=id[i]*3,l=Math.hypot(N[k],N[k+1],N[k+2])||1;no[i*3]=N[k]/l;no[i*3+1]=N[k+1]/l;no[i*3+2]=N[k+2]/l}
  g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.userData={p,d};return g}
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};

// ------- materials
const SSS=THREE.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;',
 `float rawNL=dot(geometryNormal,directLight.direction);vec3 wr=vec3(.34,.13,.08)*uSSS;vec3 irradiance=clamp((vec3(rawNL)+wr)/((1.+wr)*(1.+wr)),0.,1.)*directLight.color;`).replace('reflectedLight.directSpecular += irradiance *','reflectedLight.directSpecular += dotNL*directLight.color *').replace('irradiance * BRDF_GGX_Multiscatter','dotNL*directLight.color * BRDF_GGX_Multiscatter');
export function skinMaterial(tone){
  const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.56,map:skinTex});
  m.userData.u={uTone:{value:new THREE.Color(tone)},uSSS:{value:1},uSweat:{value:.35},uBrow:{value:new THREE.Color(0x15100c)},uDirt:{value:0}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);
    s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>',SSS).replace('#include <common>','#include <common>\nuniform vec3 uTone,uBrow;uniform float uSSS,uSweat;')
    .replace('#include <map_fragment>',`vec4 sk=texture2D(map,vMapUv);float dt=sk.r*2.;vec3 tn=uTone;float lum=dot(tn,vec3(.33));
      vec3 redd=mix(tn*vec3(1.12,.62,.56),vec3(.42,.12,.10),.30*smoothstep(.02,.4,lum)+.05);vec3 c=tn*mix(.42,1.,smoothstep(.0,1.,dt))*mix(1.,dt,.45);
      c=mix(c,redd*mix(.6,1.,dt*.5+.3),smoothstep(.1,.95,sk.g)*.85);c=mix(c,uBrow,sk.b*.92);diffuseColor.rgb=c;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness;roughnessFactor=mix(roughnessFactor,.34,uSweat*smoothstep(.45,.6,sk.r))-.1*smoothstep(.6,.95,sk.g);')};
  return m}
function clothMaterial(o,u){
  const m=new THREE.MeshStandardMaterial({roughness:.80,normalMap:foldNormal,normalScale:new THREE.Vector2(.34,.34),side:THREE.DoubleSide,...o});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float flap;uniform float uTime;uniform vec3 uVel;')
     .replace('#include <begin_vertex>',`#include <begin_vertex>
      float fw=flap*(.0035+.0045*min(length(uVel),4.));transformed+=objectNormal*fw*(sin(position.x*23.+position.y*17.+uTime*13.)+.6*sin(position.y*31.-uTime*19.+position.z*20.));`);
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      {vec2 w=vNormalMapUv*vec2(300.,300.);float f=clamp(1.-fwidth(w.x)*1.4,0.,1.);diffuseColor.rgb*=1.-.10*f*step(.55,fract(w.x))*step(.55,fract(w.y+.5*floor(w.x)));}`)};
  return m}
export class Player{
  constructor(o){ // o:{body:[c,a,s],height,skin,hair,hairColor,beard,eye,kit,gk,name,num,boots,foot}
    this.o=o;this.group=new THREE.Group();this.root=new THREE.Group();this.group.add(this.root);
    const w=o.body,jp=J.map((_,i)=>{const v=new V3();for(let k=0;k<3;k++)v.addScaledVector(new V3(...A.char.jpos[k][i]),w[k]);return v});this.jp=jp;
    this.bones=J.map((n,i)=>{const b=new THREE.Bone();b.name=n;return b});J.forEach((n,i)=>{const p=PARENT[i];if(p<0){this.root.add(this.bones[i]);this.bones[i].position.copy(jp[i])}else{this.bones[p].add(this.bones[i]);this.bones[i].position.copy(jp[i]).sub(jp[p])}});
    const inv=jp.map(p=>new THREE.Matrix4().makeTranslation(-p.x,-p.y,-p.z));this.skel=new THREE.Skeleton(this.bones,inv);
    this.scale=(o.height||1.82)/1.80;this.group.scale.setScalar(this.scale);
    this.u={uTime:{value:0},uVel:{value:new V3()}};this.meshes=[];
    const add=(g,m,sh=true)=>{const s=new THREE.SkinnedMesh(g,m);s.frustumCulled=false;s.castShadow=sh;s.receiveShadow=true;s.bind(this.skel,new THREE.Matrix4());this.root.add(s);this.meshes.push(s);return s};
    // skin
    const sd=A.char.skin,arm=arr(sd.arm),ta=arr(sd.tarm);const g=geo('skin',w,{keepTri:o.gk?(a,b,c)=>!(arm[a]&&arm[b]&&arm[c]):null});g.setAttribute('uv',new THREE.BufferAttribute(arr(sd.uv),2,true));
    skinTex.flipY=true;
    this.skinMat=skinMaterial(o.skin);this.skinMat.userData.u.uBrow.value.set(o.hairColor).multiplyScalar(.6);this.skin=add(g,this.skinMat);const F=this.F=buildFace(o,w,this.skel,this.bones,IX,o.lod);this.root.add(F.mesh);this.meshes.push(F.mesh);this.morphIx=F.mIx;this.eyes=F.eyes;
    // kit
    const k=drawKit(o.kit,o);const ktex=new THREE.CanvasTexture(k);ktex.onUpdate=()=>{k.width=k.height=1;ktex.onUpdate=null};ktex.colorSpace=THREE.SRGBColorSpace;ktex.anisotropy=8;this.ktex=ktex;
    const wrap=(g,fn)=>{const p=g.userData.p,n=p.length/3,uv=new Float32Array(n*2),fl=new Float32Array(n);const base=blendPos(g.userData.d,[1,0,0]);for(let i=0;i<n;i++){const r=fn(base[i*3],base[i*3+1],base[i*3+2],i);uv[i*2]=r[0];uv[i*2+1]=r[1];fl[i]=r[2]}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('flap',new THREE.BufferAttribute(fl,1));return g};
    const sn=o.gk?'shirtGK':'shirt',side=arr(A.char[sn].side),am=arr(A.char[sn].arm);
    const sg=wrap(geo(sn,w),(x,y,z,i)=>[side[i]?.5+(-x/1.12+.5)*.5:(x/1.12+.5)*.5,(y-.80)/.76,am[i]?.25:1-sstep(.88,1.15,y)]);
    this.shirt=add(sg,clothMaterial({map:ktex},this.u));this.shirt.material.normalMap=foldNormal.clone();this.shirt.material.normalMap.repeat.set(2.2,1.1);this.shirt.material.normalScale.set(.36,.36);
    const K=o.kit;const sh=wrap(geo('shorts',w),(x,y,z,i)=>[z*2+x*1.5,y*2.2,1-sstep(.62,.85,y)]);this.shorts=add(sh,clothMaterial({color:K.shorts},this.u));this.shorts.material.onBeforeCompile=this.trimPatch(this.shorts.material.onBeforeCompile,K);
    const so=wrap(geo('socks',w),(x,y,z)=>[Math.atan2(z,x-(x>0?.17:-.17))/3.14*2,y*5,0]);this.socks=add(so,clothMaterial({color:K.socks,normalScale:new THREE.Vector2(.18,.18)},this.u));this.socks.material.onBeforeCompile=this.sockPatch(this.socks.material.onBeforeCompile,K);
    const bg=geo('boots',w);bg.setAttribute('uv',new THREE.BufferAttribute(arr(A.char.boots.uv),2,true));const bm=new THREE.MeshStandardMaterial({color:o.boots||'#e8ff3a',roughness:.32});
    bm.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vBu;').replace('#include <map_fragment>',`float sole=smoothstep(.52,.56,vBu.y)*smoothstep(.98,.94,vBu.y);float lace=step(.36,vBu.x)*step(vBu.x,.66)*smoothstep(.055,.045,abs(vBu.y-.25))*step(.45,fract(vBu.x*26.));
       float str=smoothstep(.02,.012,abs(fract((vBu.x+abs(vBu.y-.25)*.9)*3.5)-.5)-.10)*step(.2,vBu.x)*step(vBu.x,.62);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),sole);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),lace*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05),str*(1.-sole)*(1.-lace)*step(.08,abs(vBu.y-.25)));`);
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vBu;').replace('#include <begin_vertex>','#include <begin_vertex>\nvBu=uv;')};bm.defines={...bm.defines,USE_UV:''};
    this.boots=add(bg,bm);
    if(o.gk){const gg=geo('gloves',w);const gp=blendPos(A.char.gloves,[1,0,0]);const gm=new THREE.MeshStandardMaterial({color:K.gloves||'#f2f4f5',roughness:.6});const ra=new THREE.BufferAttribute(gp,3);gg.setAttribute('rest',ra);
      gm.onBeforeCompile=s=>{s.uniforms.uAcc={value:new THREE.Color(K.gloveAcc||'#ff5a1f')};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 rest;varying vec3 vR;varying vec3 vRn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=rest;vRn=normal;');
        s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR,vRn;uniform vec3 uAcc;').replace('#include <map_fragment>',`float yy=vR.y+abs(vR.x)*-.6;float cuff=step(1.092,vR.y);float bk=smoothstep(.1,.3,vRn.x*sign(vR.x)+vRn.y*.3);diffuseColor.rgb=mix(diffuseColor.rgb,uAcc,cuff*.95);diffuseColor.rgb=mix(diffuseColor.rgb,uAcc,bk*step(.5,fract((vR.y+abs(vR.x)*.2)*38.))*.85*(1.-cuff));`)};
      this.gloves=add(gg,gm)}
    this.face={open:0,smile:0,sad:0,effort:0,blink:0};this.faceT={...this.face};this.blinkT=1;
  }
  trimPatch(prev,K){return s=>{prev(s);s.uniforms.uTrim={value:new THREE.Color(K.trim)};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>','vR=position;\n#include <begin_vertex>');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;uniform vec3 uTrim;').replace('#include <map_fragment>','{float sd=smoothstep(.012,.010,abs(vR.z+.0));diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,sd*step(.13,abs(vR.x)));diffuseColor.rgb*=.93+.07*smoothstep(.0,.004,abs(vR.y-.655));}')}}
  sockPatch(prev,K){return s=>{prev(s);s.uniforms.uTrim={value:new THREE.Color(K.trim)};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>','vR=position;\n#include <begin_vertex>');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;uniform vec3 uTrim;').replace('#include <map_fragment>','{float b=step(.405,vR.y)*step(vR.y,.425);diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,b);diffuseColor.rgb*=.90+.10*step(.4,fract(vR.y*260.));}')}}
  bone(n){return this.bones[IX[n]]}
  setTime(t,dt,vel){this.u.uTime.value=t;if(vel)this.u.uVel.value.lerp(vel,.2);const f=this.face,T=this.faceT,k=1-Math.exp(-dt*9);for(const n in f)if(n!=='blink')f[n]+=(T[n]-f[n])*k;this.blinkT-=dt;f.blink=this.blinkT<.12&&this.blinkT>0?1:0;if(this.blinkT<0)this.blinkT=1.5+Math.random()*3.5;for(const n in f)this.F.mesh.morphTargetInfluences[this.morphIx[n]]=f[n];this.F.teeth.visible=f.open>.06||f.smile>.12;for(const m of this.F.sm)m.material.userData.u&&m.material.userData.u.uM.value.set(f.open,f.smile,f.sad)}
  expr(o){for(const k in this.faceT)this.faceT[k]=o[k]||0}
  dispose(){this.group.parent&&this.group.parent.remove(this.group);this.group.traverse(o=>{if(o.isMesh&&!this.eyes.includes(o)){o.geometry.dispose()}if(o.isMesh)o.material.dispose()});this.ktex.dispose();this.skel.dispose()}
}

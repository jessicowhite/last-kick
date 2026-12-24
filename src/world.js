import * as THREE from 'three';
import {Player,IX} from './character.js';
import {A} from './assets.js';
const V3=THREE.Vector3,C=THREE.Color;
export const GOAL={w:7.32,h:2.44,r:.06,spot:11,ball:.11};
let seed=11;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const PRESETS={
 night:{name:'Floodlit night',sky:['#04060d','#0c1424','#1a2438'],exp:1.3,hemi:['#8fb0e0','#3d5a2a',.55],sun:['#fff4e2',2.7,[-26,30,24]],sun2:['#e8f0ff',1.9,[27,30,20]],fill:['#dfe9ff',.9,[-20,28,-24]],fill2:['#dfe9ff',.9,[22,28,-26]],fog:['#141d2c',.0042],crowd:1.55,lamp:26,stars:1},
 dusk:{name:'Golden hour',sky:['#24406e','#c98a63','#ffb877'],exp:1.3,hemi:['#a8bfe6','#55642c',.85],sun:['#ffc487',3.4,[-34,17,27]],sun2:['#fff0dc',.9,[24,30,18]],fill:['#ffe9cf',.5,[-20,28,-24]],fill2:['#cfdcff',.5,[22,28,-26]],fog:['#7a6a68',.0035],crowd:1.05,lamp:12,stars:.15},
 day:{name:'Afternoon sun',sky:['#2f6fc4','#8fbbe6','#dcebf5'],exp:1.7,hemi:['#c4daff','#5f7a34',1.25],sun:['#fff3dc',4.2,[-22,34,22]],sun2:['#ffffff',.0,[24,30,18]],fill:['#dbe8ff',.35,[-20,28,-24]],fill2:['#dbe8ff',.35,[22,28,-26]],fog:['#b4c8da',.0024],crowd:1.55,lamp:2,stars:0}};
// ---- shared pitch colour (ground AND blades use it, so lines stay crisp through the grass)
export const PITCH=`
uniform sampler2D uNoise;uniform vec3 uBoard;uniform float uBoardI;
float ln(float d,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(d));}
float pitchLines(vec2 p,float aa){float l=0.,w=.055;vec2 q=vec2(abs(p.x),p.y>52.5?105.-p.y:p.y);
 float inX=step(q.x,34.06),inZ=step(-.06,q.y);
 l=max(l,ln(q.y,.06,aa)*inX);l=max(l,ln(q.x-34.,w,aa)*inZ);l=max(l,ln(q.y-52.5,w,aa)*inX);
 l=max(l,ln(q.y-5.5,w,aa)*step(q.x,9.215));l=max(l,ln(q.x-9.16,w,aa)*step(q.y,5.555)*inZ);
 l=max(l,ln(q.y-16.5,w,aa)*step(q.x,20.215));l=max(l,ln(q.x-20.16,w,aa)*step(q.y,16.555)*inZ);
 float r=length(q-vec2(0.,11.));l=max(l,1.-smoothstep(.11-aa,.11+aa,r));l=max(l,ln(r-9.15,w,aa)*step(16.5,q.y));
 l=max(l,ln(length(p-vec2(0.,52.5))-9.15,w,aa));return l;}
vec3 pitchCol(vec2 p,out float wear,vec3 vdir){
 vec4 n=texture2D(uNoise,p*.045),n2=texture2D(uNoise,p*.31+.37),n3=texture2D(uNoise,p*1.7);
 float bz=smoothstep(-.03,.03,sin((p.y-5.5)*3.14159/5.5)),bx=smoothstep(-.03,.03,sin(p.x*3.14159/5.5));
 float dirn=mix(-1.,1.,bz)*.62+mix(-1.,1.,bx)*.38;
 vec3 c=mix(vec3(.050,.128,.022),vec3(.078,.180,.030),.5+.5*dirn);
 c*=.80+.42*n.r;c=mix(c,c*vec3(1.25,1.08,.7),smoothstep(.50,.80,n2.g)*.35);c*=.86+.28*n3.r;
 float m=length((p-vec2(0.,.75))*vec2(.42,1.25)),s=length((p-vec2(.05,11.25))*vec2(1.,.8)),s2=length((p-vec2(-.55,11.7))*vec2(1.2,1.));
 wear=smoothstep(1.25,.15,m)*.75+smoothstep(.75,.1,s)*.6+smoothstep(.5,.1,s2)*.4;wear=clamp(wear*smoothstep(.28,.72,n2.r*.6+n3.g*.45),0.,.85);
 c=mix(c,vec3(.115,.088,.045)*(.7+.6*n3.r),wear);
 float out_=max(step(34.06,abs(p.x)),max(step(p.y,-.06),step(105.06,p.y)));c=mix(c,vec3(.046,.115,.022)*(.85+.3*n.r),out_*.8);
 c+=uBoard*uBoardI*.012*exp(-max(p.y+4.6,0.)*.42);return c;}
`;
function noiseTex(){const S=256,d=new Uint8Array(S*S*4),o=[4,8,16,32,64];const gs=[0,1].map(()=>o.map(n=>new Float32Array(n*n).map(()=>rnd())));
  for(let y=0;y<S;y++)for(let x=0;x<S;x++)for(let c=0;c<2;c++){let v=0,a=.5,t=0;o.forEach((n,k)=>{const g=gs[c][k],u=x/S*n,w=y/S*n,i=u|0,j=w|0,f=u-i,h=w-j,s=f*f*(3-2*f),q=h*h*(3-2*h),i1=(i+1)%n,j1=(j+1)%n;v+=a*((g[j*n+i]*(1-s)+g[j*n+i1]*s)*(1-q)+(g[j1*n+i]*(1-s)+g[j1*n+i1]*s)*q);t+=a;a*=.6});d[(y*S+x)*4+c]=Math.min(255,Math.max(0,((v/t-.5)*1.9+.5)*255));d[(y*S+x)*4+3]=255}
  const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=16;t.needsUpdate=true;return t}
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const ctex=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
// stadium ring: rounded rectangle offset d from inner rail
const RX=41,RZ0=-7.6,RZ1=112.6,RC=(RZ0+RZ1)/2,RH=(RZ1-RZ0)/2,R0=9;
function ringPt(u,d,out){const a=RX+d-(R0+d),b=RH+d-(R0+d),r=R0+d,q=Math.PI*r/2,P=4*a+4*b+4*q;let s=((u%1)+1)%1*P;
  // start centre of near end (z=RZ0) heading +x
  const seg=[[a,'l',0,-1,1,0],[q],[2*b,'l'],[q],[2*a,'l'],[q],[2*b,'l'],[q],[a,'l']];let x,z,nx,nz;
  const line=(x0,z0,dx,dz,n1,n2)=>{x=x0+dx*s;z=z0+dz*s;nx=n1;nz=n2},arc=(cx,cz,a0)=>{const t=a0+s/r;nx=Math.cos(t);nz=Math.sin(t);x=cx+nx*r;z=cz+nz*r};
  if(s<a)line(0,-b-r,1,0,0,-1);else if((s-=a)<q)arc(a,-b,-Math.PI/2);else if((s-=q)<2*b)line(a+r,-b,0,1,1,0);else if((s-=2*b)<q)arc(a,b,0);else if((s-=q)<2*a)line(a,b+r,-1,0,0,1);else if((s-=2*a)<q)arc(-a,b,Math.PI/2);else if((s-=q)<2*b)line(-a-r,b,0,-1,-1,0);else if((s-=2*b)<q)arc(-a,-b,Math.PI);else{s-=q;line(-a,-b-r,1,0,0,-1)}
  out.x=x;out.z=z+RC;out.nx=nx;out.nz=nz;out.P=P;return out}
const TIERS=[{y:1.35,d:1.0,rows:22,rise:.40,run:.82},{y:14.2,d:20.5,rows:24,rise:.56,run:.80}];
export class World{
  constructor(renderer,q){this.r=renderer;this.q=q;this.scene=new THREE.Scene();this.time=0;this.cheer=[.12,.12];this.cheerT=[.12,.12];
    this.noise=noiseTex();this.pu={uNoise:{value:this.noise},uBoard:{value:new C('#9ab8ff')},uBoardI:{value:1},uTime:{value:0},uKick:{value:new THREE.Vector4(0,0,0,0)}};
    this.lights();this.sky();this.pitch();this.goal();this.stands();this.boards();this.particles();this.decals()}
  lights(){const s=this.scene;this.hemi=new THREE.HemisphereLight();s.add(this.hemi);const mk=(shadow,size)=>{const l=new THREE.DirectionalLight();l.target.position.set(0,0,7);s.add(l,l.target);if(shadow){l.castShadow=true;l.shadow.mapSize.set(size,size);const c=l.shadow.camera;c.left=-11;c.right=11;c.top=11;c.bottom=-10;c.near=5;c.far=90;l.shadow.bias=-.0004;l.shadow.normalBias=.018;l.shadow.radius=2.2}return l};
    const S=this.q.shadow;this.sun=mk(1,S);this.sun2=mk(this.q.shadow2,S/2);this.fill=mk(0);this.fill2=mk(0)}
  preset(k){const p=PRESETS[k];this.p=p;this.key=k;const L=(l,a)=>{l.color.set(a[0]);l.intensity=a[1];l.position.set(...a[2]).add(new V3(0,0,7));l.visible=true};L(this.sun,p.sun);L(this.sun2,p.sun2);L(this.fill,p.fill);L(this.fill2,p.fill2);
    this.hemi.color.set(p.hemi[0]);this.hemi.groundColor.set(p.hemi[1]);this.hemi.intensity=p.hemi[2];this.scene.fog=new THREE.FogExp2(p.fog[0],p.fog[1]);
    const u=this.skyM.uniforms;u.a.value.set(p.sky[0]);u.b.value.set(p.sky[1]);u.c.value.set(p.sky[2]);u.st.value=p.stars;u.sd.value.set(...p.sun[2]).normalize();
    this.crowdU.uBr.value=p.crowd;this.lampM.color.set('#fff6e6').multiplyScalar(p.lamp);this.glare.forEach(g=>g.material.opacity=p.lamp>5?Math.min(.55,p.lamp/45):.04);this.shafts.material.uniforms.uI.value=k==='night'?.055:k==='dusk'?.02:0;
    this.seatM.color.set('#ffffff').multiplyScalar(k==='day'?1:.75);this.boardI=k==='day'?1.15:1.0;this.buildEnv()}
  // portrait rig for cutaways: soft key beside the lens, cool rim behind the subject
  portrait(on,cam,tgt,k=.35){const p=this.p;if(!on){if(this.por){this.por=false;for(const [l,a]of[[this.fill,p.fill],[this.fill2,p.fill2]]){l.color.set(a[0]);l.intensity=a[1];l.position.set(...a[2]).add(new V3(0,0,7));l.target.position.set(0,0,7)}}return}
    this.por=true;const d=cam.clone().sub(tgt).setY(0).normalize(),s=new V3(d.z,0,-d.x);const f=(l,v,c,i)=>{l.visible=true;l.target.position.copy(tgt);l.position.copy(tgt).addScaledVector(v,10);l.color.set(c);l.intensity=i};f(this.fill,d.clone().addScaledVector(s,.75).add(new V3(0,.45,0)),'#fff1e2',k*(this.key==='day'?.8:1));f(this.fill2,d.clone().multiplyScalar(-1).addScaledVector(s,-.7).add(new V3(0,.7,0)),this.key==='dusk'?'#ffc998':'#cfe0ff',1.15)}
  buildEnv(){ // image-based light probe: sky + bowl + lamps + grass bounce
    const p=this.p,s=new THREE.Scene(),pm=new THREE.PMREMGenerator(this.r);const sk=new THREE.Mesh(new THREE.SphereGeometry(50,24,16),this.skyM);s.add(sk);
    const m=(c,i=1)=>new THREE.MeshBasicMaterial({color:new C(c).multiplyScalar(i),side:THREE.DoubleSide});
    const g=new THREE.Mesh(new THREE.CircleGeometry(48,32),m('#2f5a1c',.5*p.crowd+.2));g.rotation.x=-Math.PI/2;g.position.y=-1.6;s.add(g);
    const w=new THREE.Mesh(new THREE.CylinderGeometry(40,30,13,32,1,true),m('#4a4754',.35*p.crowd));w.position.y=4.5;s.add(w);
    for(let i=0;i<12;i++){const a=i/12*6.283,l=new THREE.Mesh(new THREE.PlaneGeometry(9,2.2),m('#fff4e0',p.lamp*.55));l.position.set(Math.cos(a)*34,15,Math.sin(a)*34);l.lookAt(0,0,0);s.add(l)}
    const rt=pm.fromScene(s,.02);if(this.env)this.env.dispose();this.env=rt;this.scene.environment=rt.texture;this.scene.environmentIntensity=this.key==='day'?.75:.62;pm.dispose()}
  sky(){this.skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new C()},b:{value:new C()},c:{value:new C()},st:{value:1},sd:{value:new V3(0,1,0)}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 a,b,c,sd;uniform float st;float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
    void main(){vec3 q=normalize(d);float y=max(q.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.12,.75,y));vec3 cp=q/(q.y+.25)*2.2;float cl=n(cp)*.5+n(cp*2.1)*.3+n(cp*4.3)*.2;cl=smoothstep(.48,.85,cl)*smoothstep(.02,.25,q.y);k=mix(k,k*1.25+c*.25,cl*.55);k+=c*.6*pow(max(dot(q,sd),0.),40.)*(1.-st);float s=step(.9985,h(floor(q*220.)));k+=st*s*.5*smoothstep(.1,.4,q.y);gl_FragColor=vec4(k,1.);}`});
    const m=new THREE.Mesh(new THREE.SphereGeometry(320,32,20),this.skyM);m.position.z=50;m.renderOrder=-10;this.scene.add(m)}
  pitch(){const g=new THREE.PlaneGeometry(110,150);g.rotateX(-Math.PI/2);const m=new THREE.MeshStandardMaterial({roughness:.93,envMapIntensity:.35});
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,this.pu);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xz;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vP;float gWear;'+PITCH).replace('#include <map_fragment>',`float aa=max(length(fwidth(vP))*.7,.004);vec3 pc=pitchCol(vP,gWear,vec3(0.));float L=pitchLines(vP,aa);float ch=texture2D(uNoise,vP*2.3).r;pc=mix(pc,vec3(.62,.66,.58)*(.75+.35*ch),L*(1.-gWear*.55)*.88);diffuseColor.rgb=pc;`)
       .replace('#include <normal_fragment_maps>',`{vec2 e=vec2(.0,.006);float f=clamp(1.4-length(vViewPosition)*.045,0.,1.);float h0=texture2D(uNoise,vP*3.1).r,hx=texture2D(uNoise,(vP+e.yx)*3.1).r,hz=texture2D(uNoise,(vP+e.xy)*3.1).r;vec3 wn=normalize(vec3((h0-hx)*.9*f,1.,(h0-hz)*.9*f));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`)};
    const p=new THREE.Mesh(g,m);p.position.z=50;p.receiveShadow=true;this.scene.add(p);this.grass()}
  grass(){const n=this.q.grass;if(this.gr){this.scene.remove(this.gr);this.gr.geometry.dispose()}if(!n)return;const g=new THREE.InstancedBufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,0,0,1,0,0,-.62,.55,0,.62,.55,0,0,1,0]),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]),3));g.setIndex([0,1,2,1,3,2,2,3,4]);
    const d=new Float32Array(n*4);for(let i=0;i<n;i++){const t=Math.pow(rnd(),.75);d[i*4]=(rnd()*2-1)*(4.6+t*0+3.6*(1-t));d[i*4+1]=-.5+t*17.6;d[i*4+2]=rnd();d[i*4+3]=rnd()*6.283}
    g.setAttribute('inst',new THREE.InstancedBufferAttribute(d,4));g.instanceCount=n;
    const m=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,this.pu);
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 inst;uniform float uTime;uniform vec4 uKick;varying vec3 vC;'+PITCH).replace('#include <begin_vertex>',`float hgt=.021+.016*inst.z;float wd=.0034+.0022*fract(inst.z*7.);vec2 dir=vec2(cos(inst.w),sin(inst.w));
        float bend=position.y*position.y;vec2 lean=vec2(fract(inst.z*13.)-.5,fract(inst.z*29.)-.5)*.034;float wnd=sin(uTime*1.7+inst.x*1.3+inst.y*.9)*.004+sin(uTime*4.1+inst.w)*.0015;
        float kd=length(inst.xy-uKick.xy);lean+=normalize(inst.xy-uKick.xy+.001)*uKick.z*exp(-kd*kd*9.)*.05;
        vec3 transformed=vec3(inst.x+dir.x*position.x*wd+(lean.x+wnd)*bend,position.y*hgt,inst.y+dir.y*position.x*wd+lean.y*bend);{float w;vec3 pc=pitchCol(inst.xy,w,vec3(0.));float L=pitchLines(inst.xy,.012);pc*=mix(.62,1.5,position.y)*(.85+.35*inst.z);vC=mix(pc,vec3(.66,.70,.62)*mix(.6,1.05,position.y),L*.86);if(inst.z<w*1.05)transformed=vec3(0.,-5.,0.);}`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vC;').replace('#include <map_fragment>',`diffuseColor.rgb=vC;`)
       .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};
    const me=new THREE.Mesh(g,m);me.frustumCulled=false;me.receiveShadow=true;this.gr=me;this.scene.add(me)}
  goal(){const G=new THREE.Group(),m=new THREE.MeshPhysicalMaterial({color:'#f4f6f8',roughness:.32,clearcoat:.7,clearcoatRoughness:.2});const cyl=(r,h,m2=m)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),m2);c.castShadow=c.receiveShadow=true;G.add(c);return c};
    const w=GOAL.w/2+GOAL.r,h=GOAL.h+GOAL.r;for(const s of[-1,1])cyl(GOAL.r,h).position.set(s*w,h/2,0);const b=cyl(GOAL.r,2*w+GOAL.r*2);b.rotation.z=Math.PI/2;b.position.set(0,h,0);
    const gm=new THREE.MeshStandardMaterial({color:'#2c3036',roughness:.5,metalness:.6});for(const s of[-1,1]){const p=cyl(.035,2.95,gm);p.position.set(s*(w+.35),1.47,-2.55);const r=cyl(.008,2.66,gm);const a=new V3(s*w,h,0),c=new V3(s*(w+.35),2.9,-2.55);r.position.copy(a).add(c).multiplyScalar(.5);r.quaternion.setFromUnitVectors(new V3(0,1,0),c.clone().sub(a).normalize());
      const gb=cyl(.02,2.1,m);gb.rotation.x=Math.PI/2;gb.position.set(s*w,.02,-1.05)}const bb=cyl(.02,2*w,m);bb.rotation.z=Math.PI/2;bb.position.set(0,.02,-2.1);
    this.scene.add(G);this.goalG=G}
  stands(){const sc=this.scene,O={};
    // seats: stepped bowl, one strip mesh per tier
    const [sc1,g]=cv(64,64);g.fillStyle='#27303f';g.fillRect(0,0,64,64);g.fillStyle='#3f5a86';g.beginPath();g.roundRect(8,6,48,40,8);g.fill();g.fillStyle='#31476b';g.fillRect(8,40,48,14);g.fillStyle='#1b2230';g.fillRect(0,56,64,8);const st=ctex(sc1,true);
    this.seatM=new THREE.MeshLambertMaterial({map:st});const seats=[];const NS=168;
    TIERS.forEach((t,ti)=>{const v=[],uv=[],ix=[];for(let r=0;r<t.rows;r++){const y=t.y+r*t.rise,d=t.d+r*t.run;const base=v.length/3;for(let i=0;i<=NS;i++){const u=i/NS;ringPt(u,d,O);const P=O.P;v.push(O.x,y-t.rise,O.z);uv.push(u*P/.56,.0);v.push(O.x,y+.42,O.z);uv.push(u*P/.56,1);const q=ringPt(u,d+t.run,O);v.push(q.x,y,q.z);uv.push(u*P/.56,.06)}
        for(let i=0;i<NS;i++){const a=base+i*3,b=a+3;ix.push(a,a+1,b,b,a+1,b+1,a+1,a+2,b+1,b+1,a+2,b+2)}
        const per=ringPt(0,d,O).P,cnt=Math.floor(per/.54);for(let i=0;i<cnt;i++){const u=i/cnt;ringPt(u,d+.18,O);const aisle=(i%26)<2;const vom=ti===0&&r<7&&r>2&&(i%104)>96;if(aisle||vom||rnd()<.05)continue;const far=O.z>30?1:0;if(far&&rnd()>this.q.crowdFar)continue;seats.push([O.x+(rnd()-.5)*.1,y-.02,O.z+(rnd()-.5)*.1,ti])}}
      const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(v,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));ge.setIndex(ix);ge.computeVertexNormals();this.seatM.side=THREE.DoubleSide;sc.add(new THREE.Mesh(ge,this.seatM))});
    this.seats=seats;
    // walls, fascia, roof
    const ring=(d0,y0,d1,y1,mat,n=NS,uvs)=>{const v=[],uv=[],ix=[];for(let i=0;i<=n;i++){const u=i/n;ringPt(u,d0,O);v.push(O.x,y0,O.z);uv.push(u*(uvs||60),0);ringPt(u,d1,O);v.push(O.x,y1,O.z);uv.push(u*(uvs||60),1)}for(let i=0;i<n;i++){const a=i*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(v,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));ge.setIndex(ix);ge.computeVertexNormals();const me=new THREE.Mesh(ge,mat);sc.add(me);return me};
    const D=THREE.DoubleSide,wall=new THREE.MeshStandardMaterial({color:'#1b2a4a',roughness:.7,side:D}),conc=new THREE.MeshStandardMaterial({color:'#4d535c',roughness:.9,side:D}),dark=new THREE.MeshStandardMaterial({color:'#12161d',roughness:.8,side:D}),roof=new THREE.MeshStandardMaterial({color:'#8d97a5',roughness:.6,metalness:.2,side:D});
    ring(.2,0,.2,1.55,wall);ring(-1.6,.02,.2,.02,conc);ring(19.2,10.2,19.2,13.2,dark);ring(19.0,10.2,24,10.2,dark);ring(40.2,27,40.2,36,dark);
    this.ribbon=ring(19.05,11.7,19.05,12.7,new THREE.MeshBasicMaterial({color:'#fff',side:D}),NS,10);
    ring(41,36,13,33.5,roof);ring(41,36.6,12.8,34.6,dark);ring(12.8,33.0,12.8,34.6,roof);
    const beam=new THREE.InstancedMesh(new THREE.BoxGeometry(.35,.9,29),roof,56);const M=new THREE.Object3D();for(let i=0;i<56;i++){ringPt(i/56,27,O);M.position.set(O.x,34.2,O.z);M.rotation.set(0,Math.atan2(O.nx,O.nz),0);M.updateMatrix();beam.setMatrixAt(i,M.matrix)}sc.add(beam);
    // floodlights along roof edge
    this.lampM=new THREE.MeshBasicMaterial({color:'#fff',fog:false});const NL=88,lamp=new THREE.InstancedMesh(new THREE.BoxGeometry(1.25,.5,.18),this.lampM,NL);for(let i=0;i<NL;i++){ringPt((i+.5)/NL,12.6,O);M.position.set(O.x,33.1,O.z);M.lookAt(0,0,O.z*.5+26);M.updateMatrix();lamp.setMatrixAt(i,M.matrix)}sc.add(lamp);
    const [gc,gg]=cv(128,128);const rg=gg.createRadialGradient(64,64,0,64,64,64);rg.addColorStop(0,'rgba(255,250,235,1)');rg.addColorStop(.12,'rgba(255,245,225,.42)');rg.addColorStop(.45,'rgba(190,215,255,.09)');rg.addColorStop(1,'rgba(160,190,255,0)');gg.fillStyle=rg;gg.fillRect(0,0,128,128);const gt=ctex(gc);this.glare=[];
    for(let i=0;i<22;i++){ringPt((i+.5)/22,12.4,O);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false,opacity:.5}));s.position.set(O.x,33,O.z);s.scale.set(11,7,1);sc.add(s);this.glare.push(s)}
    // light shafts
    const sg=new THREE.InstancedBufferGeometry().copy(new THREE.CylinderGeometry(1.2,9,38,20,1,true));sg.translate(0,-19,0);const off=[];for(let i=0;i<14;i++){ringPt((i+.5)/14,12.4,O);off.push(O.x,33,O.z)}sg.setAttribute('o',new THREE.InstancedBufferAttribute(new Float32Array(off),3));sg.instanceCount=14;
    this.shafts=new THREE.Mesh(sg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{uI:{value:.05}},vertexShader:`attribute vec3 o;varying float h;varying vec3 vN,vV;void main(){vec3 tg=normalize(vec3(0.,0.,o.z*.4+30.)-o);vec3 y=-tg,x=normalize(cross(vec3(0,1,0),y)),z=cross(x,y);mat3 R=mat3(x,y,z);vec3 p=o+R*position;h=-position.y/38.;vec4 mv=viewMatrix*vec4(p,1.);vV=-mv.xyz;vN=mat3(viewMatrix)*(R*normal);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform float uI;varying float h;varying vec3 vN,vV;void main(){float e=pow(clamp(abs(dot(normalize(vN),normalize(vV))),0.,1.),2.5);gl_FragColor=vec4(vec3(.8,.9,1.)*uI*e*pow(clamp(1.-h,0.,1.),1.6),1.);}`}));this.shafts.frustumCulled=false;sc.add(this.shafts);
    this.crowdU={uAtlas:{value:null},uMask:{value:null},uTime:{value:0},uCheer:{value:new THREE.Vector2(.1,.1)},uBr:{value:.6},uFlash:{value:0}};
    // big screens
    this.scr=cv(512,288);this.scrT=ctex(this.scr[0]);for(const x of[-27,27]){const m=new THREE.Mesh(new THREE.PlaneGeometry(14,7.9),new THREE.MeshBasicMaterial({map:this.scrT}));m.position.set(x,24.5,-20.5);m.lookAt(0,4,26);sc.add(m);const b=new THREE.Mesh(new THREE.BoxGeometry(14.8,8.7,.6),dark);b.position.copy(m.position);b.quaternion.copy(m.quaternion);b.translateZ(-.4);sc.add(b)}}
  // ---- crowd impostor atlas rendered from the real player rig
  bakeCrowd(){const R=this.r,CW=128,CH=256,NC=8,NP=4,W=CW*NC,H=CH*NP;const s=new THREE.Scene();s.add(new THREE.HemisphereLight('#ffffff','#50505a',2.2));const k=new THREE.DirectionalLight('#fff',2.2);k.position.set(1.5,4,3);s.add(k);
    const mk=(o)=>new THREE.WebGLRenderTarget(W,H,{type:THREE.UnsignedByteType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,...o});const a=mk({colorSpace:THREE.SRGBColorSpace}),b=mk({});const cam=new THREE.OrthographicCamera(-.62,.62,2.38,-.1,.1,10);cam.position.set(0,0,5);
    const S=[['#d9a07c',[1,0,0],'short','#2a1a10','none'],['#5a3420',[0,1,0],'fade','#0c0806','short'],['#cf9068',[1,0,0],'wavy','#5b3a1e','none'],['#dcae84',[0,0,1],'quiff','#120d0a','none'],['#8f5b39',[.3,.7,0],'curls','#0c0806','none'],['#e8b794',[1,0,0],'crop','#a9793f','full'],['#c98f68',[.6,0,.4],'buzz','#1a110b','stubble'],['#7a4a2d',[.2,.8,0],'afro','#0c0806','none']];
    const kit={shirt:'#ffffff',second:'#ffffff',trim:'#ffffff',shorts:'#20242e',socks:'#20242e',pat:'plain',num:'#ffffff'};R.setClearColor(0,0);const old=R.toneMapping;R.toneMapping=THREE.NoToneMapping;R.setScissorTest(true);
    const E=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));const set=(p,n,q)=>p.bone(n).quaternion.copy(q);
    S.forEach((q,c)=>{const p=new Player({lod:1,body:q[1],skin:q[0],hair:q[2],hairColor:q[3],beard:q[4],kit,num:'',name:'',height:1.78,boots:'#30333a'});p.skin.material.userData.u.uSweat.value=0;s.add(p.group);p.group.rotation.y=(c%3-1)*.25;
      for(let po=0;po<NP;po++){p.bones.forEach(b=>b.quaternion.identity());
        if(po===0){set(p,'armL',E(0,0,-.55));set(p,'armR',E(0,0,.55));set(p,'foreL',E(-.3,0,0));set(p,'foreR',E(-.3,0,0));set(p,'thighL',E(0,0,-.1));set(p,'thighR',E(0,0,.1))}
        if(po===1){set(p,'armL',E(-1.0,0,-.7));set(p,'armR',E(-1.0,0,.7));set(p,'foreL',E(-1.0,0,-1.0));set(p,'foreR',E(-1.0,0,1.0))}
        if(po===2){set(p,'armL',E(-.2,0,1.75));set(p,'armR',E(-.2,0,-1.75));set(p,'foreL',E(0,0,.35));set(p,'foreR',E(0,0,-.35));set(p,'head',E(-.2,0,0));p.expr({open:1});p.setTime(0,9)}
        if(po===3){set(p,'armL',E(-1.5,0,1.15));set(p,'armR',E(-1.5,0,-1.15));set(p,'foreL',E(-.5,0,1.9));set(p,'foreR',E(-.5,0,-1.9));set(p,'spB',E(.12,0,0))}
        const vp=[c*CW,(NP-1-po)*CH,CW,CH];for(const rt of[a,b]){rt.viewport.set(...vp);rt.scissor.set(...vp);rt.scissorTest=true;let sv;if(rt===b){sv=[];p.group.traverse(o=>{if(o.isMesh){sv.push([o,o.material]);o.material=o===p.shirt?maskW:maskB}})}R.setRenderTarget(rt);R.clear();R.render(s,cam);if(sv)sv.forEach(([o,m])=>o.material=m)}}
      s.remove(p.group);p.dispose()});
    R.setRenderTarget(null);R.setScissorTest(false);R.toneMapping=old;for(const rt of[a,b]){rt.viewport.set(0,0,W,H);rt.scissor.set(0,0,W,H);rt.scissorTest=false}
    this.crowdU.uAtlas.value=a.texture;this.crowdU.uMask.value=b.texture;
    const seats=this.seats,xtra=[];const put=(x,z,side,tint,fr)=>xtra.push([x,0,z,side,tint,fr]);
    this.nStand=seats.length;const n=seats.length+90,g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-.62,-.1,0,.62,-.1,0,-.62,2.38,0,.62,2.38,0]),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,1,0,0,1,1,1]),2));g.setIndex([0,1,2,2,1,3]);
    this.cPos=new Float32Array(n*4);this.cTint=new Float32Array(n*4);g.setAttribute('ip',new THREE.InstancedBufferAttribute(this.cPos,4));g.setAttribute('it',new THREE.InstancedBufferAttribute(this.cTint,4));g.instanceCount=n;
    const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,fog:true,uniforms:{...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),...this.crowdU},vertexShader:`#include <fog_pars_vertex>
      attribute vec4 ip,it;uniform float uTime;uniform vec2 uCheer;varying vec2 vU;varying vec3 vT;varying float vS;float h(float n){return fract(sin(n)*43758.5453);}
      void main(){float sd=ip.w,side=floor(it.w/10.),ch=mod(it.w,10.);float c=side<.5?uCheer.x:side<1.5?uCheer.y:0.;float r=h(sd*91.7),e=clamp(c*1.5-r*.55,0.,1.);
       float beat=floor(uTime*(1.2+r)+sd*9.);float k=h(beat*7.1+sd*33.);float pose=0.;if(side<1.5){if(c<0.)pose=(r>.45)?3.:0.;else if(k<e*1.15)pose=(h(beat+sd)>.32)?2.:1.;else if(k<.18+e*.5)pose=1.;}else pose=side>2.5?1.:0.;
       float hop=abs(sin(uTime*(5.5+2.*r)+sd*40.))*.26*smoothstep(.35,.9,e)*step(.25,r);vec3 cd=cameraPosition-ip.xyz;cd.y=0.;vec3 f=normalize(cd),rt=vec3(f.z,0.,-f.x);float flip=h(sd*5.)>.5?1.:-1.;
       float sc=.9+.16*h(sd*17.);vec3 p=ip.xyz+rt*position.x*flip*sc+vec3(0.,position.y*sc-.12*step(side,1.5)+hop,0.)+rt*sin(uTime*1.3+sd*20.)*.03;
       vU=(vec2(ch,3.-pose)+uv)/vec2(8.,4.);vT=it.rgb;vS=side>1.5?1.35:(ip.y>13.?.72:1.)*(.72+.5*h(sd*3.));vec4 mvPosition=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
       #include <fog_vertex>
      }`,fragmentShader:`#include <common>
      #include <fog_pars_fragment>
      uniform sampler2D uAtlas,uMask;uniform float uBr;varying vec2 vU;varying vec3 vT;varying float vS;void main(){vec4 c=texture2D(uAtlas,vU);if(c.a<.45)discard;c.rgb/=max(c.a,.4);float m=texture2D(uMask,vU).r;vec3 k=mix(c.rgb,c.rgb*vT,smoothstep(.3,.7,m));gl_FragColor=vec4(k*uBr*vS*.62,1.);
      #include <fog_fragment>
      }`});
    this.crowd=new THREE.Mesh(g,m);this.crowd.frustumCulled=false;this.scene.add(this.crowd)}
  setTeams(a,b,ka,kb){ // paint the bowl: near end + left = A, right = B, neutrals sprinkled
    const S=this.seats,P=this.cPos,T=this.cTint,c=new C(),pal=k=>[k.shirt,k.shirt,k.shirt,k.second,k.trim].map(x=>new C(x)),pa=pal(ka),pb=pal(kb),ne=['#d9dde3','#232833','#7b8594','#30475e','#b9a58c','#5c2b2b'].map(x=>new C(x));
    S.forEach((s,i)=>{const nearA=s[0]<(s[2]<20?2+Math.sin(s[1])*1.2:0);const side=nearA?0:1,pl=side?pb:pa;const r=rnd();c.copy(r<.72?pl[r*7%5|0]:ne[r*37%6|0]);P[i*4]=s[0];P[i*4+1]=s[1];P[i*4+2]=s[2];P[i*4+3]=rnd()*100;T[i*4]=c.r;T[i*4+1]=c.g;T[i*4+2]=c.b;T[i*4+3]=side*10+(rnd()*8|0)});
    let i=S.length;const add=(x,y,z,side,col)=>{c.set(col);P.set([x,y,z,rnd()*100],i*4);T.set([c.r,c.g,c.b,side*10+(rnd()*8|0)],i*4);i++};
    for(let k=0;k<9;k++){add(-6.4+k*.72,0,52.2,2,ka.shirt);add(1.0+k*.72,0,52.2,2,kb.shirt)}
    for(let k=0;k<16;k++)add(-30+k*4+rnd()*1.5,0,-6.6-rnd()*.5,2,k%3?'#e6ff2e':'#ff7a1a');for(let k=0;k<10;k++)add((k<5?-1:1)*(6+rnd()*14),-.55,-6.1,3,'#20242e');for(let k=0;k<10;k++)add((k&1?-1:1)*(37.5+rnd()),0,10+k*8,2,'#e6ff2e');add(-9.6,0,1.2,2,'#101010');
    while(i<S.length+90)add(0,-50,0,2,'#000');this.crowd.geometry.attributes.ip.needsUpdate=this.crowd.geometry.attributes.it.needsUpdate=true;this.flags(a,b);this.boardArt(a,b,ka,kb)}
  flags(a,b){if(this.fl)this.fl.forEach(f=>{this.scene.remove(f);f.geometry.dispose();f.material.map?.dispose()});this.fl=[];const S=this.seats;[a,b].forEach((t,side)=>{const [c,g]=cv(300,200);g.fillStyle=t.kit.shirt;g.fillRect(0,0,300,200);const tx=ctex(c);const im=new Image();im.onload=()=>{g.drawImage(im,0,0,300,200);tx.needsUpdate=true};im.src='data:image/svg+xml;utf8,'+encodeURIComponent(A.flags[t.flag]);
      const ge=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1.9,1.25,14,6));ge.translate(.95,0,0);const N=46,o=[];let tr=0;while(o.length<N*4&&tr++<9000){const s=S[rnd()*S.length|0];if((s[0]<0?0:1)!==side||(s[2]>40&&rnd()<.8))continue;o.push(s[0],s[1]+2.6,s[2],rnd()*50)}
      ge.setAttribute('o',new THREE.InstancedBufferAttribute(new Float32Array(o),4));ge.instanceCount=o.length/4;const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,fog:true,uniforms:{...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),map:{value:tx},uTime:this.crowdU.uTime,uBr:this.crowdU.uBr,uC:{value:0}},vertexShader:`#include <fog_pars_vertex>
       attribute vec4 o;uniform float uTime,uC;varying vec2 vU;varying float vL;void main(){vU=uv;vec3 cd=cameraPosition-o.xyz;cd.y=0.;vec3 f=normalize(cd),r=vec3(f.z,0.,-f.x);float a=sin(uTime*(2.2+uC*2.5)+o.w)*(.35+uC*.4);float ph=uv.x*7.-uTime*7.+o.w;float w=sin(ph)*uv.x*.16;vL=.85+.3*cos(ph)*uv.x;vec2 q=vec2(position.x*cos(a)-position.y*sin(a),position.x*sin(a)+position.y*cos(a));vec3 p=o.xyz+r*q.x+vec3(0.,q.y,0.)+f*(w+.3);vec4 mvPosition=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
       #include <fog_vertex>
       }`,fragmentShader:`#include <common>
       #include <fog_pars_fragment>
       uniform sampler2D map;uniform float uBr;varying vec2 vU;varying float vL;void main(){gl_FragColor=vec4(texture2D(map,vU).rgb*vL*uBr*.75,1.);
       #include <fog_fragment>
       }`});const me=new THREE.Mesh(ge,m);me.frustumCulled=false;this.scene.add(me);this.fl.push(me)})}
  boards(){const [c,g]=cv(4096,96);this.bC=[c,g];this.bT=ctex(c,true);this.bT.repeat.set(1,1);const m=new THREE.MeshBasicMaterial({map:this.bT,toneMapped:true});this.bM=m;const mk=(w,x,z,ry,rep)=>{const ge=new THREE.PlaneGeometry(w,.95);const u=ge.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*w/38);const p=new THREE.Mesh(ge,m);p.position.set(x,.52,z);p.rotation.y=ry;this.scene.add(p);const b=new THREE.Mesh(new THREE.BoxGeometry(w,1.06,.22),new THREE.MeshStandardMaterial({color:'#0c0f14',roughness:.5}));b.position.set(x,.5,z);b.rotation.y=ry;b.translateZ(-.13);this.scene.add(b)};
    mk(76,0,-4.9,0);mk(108,-38.6,52.5,Math.PI/2);mk(108,38.6,52.5,-Math.PI/2);mk(76,0,109.9,Math.PI);this.ribbon.material.map=this.bT.clone();this.ribbon.material.map.repeat.set(1,1)}
  boardArt(a,b,ka,kb){const [c,g]=this.bC;const W=4096,seg=W/4;const item=(x,bg,fg,t,ac)=>{const q=g.createLinearGradient(x,0,x+seg,0);q.addColorStop(0,bg);q.addColorStop(1,ac);g.fillStyle=q;g.fillRect(x,0,seg,96);g.fillStyle=fg;g.font='800 74px "Saira Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.letterSpacing='6px';g.fillText(t,x+seg/2,51,seg-60);g.globalAlpha=.25;for(let i=0;i<6;i++){g.beginPath();g.moveTo(x+i*26,96);g.lineTo(x+i*26+40,0);g.lineTo(x+i*26+52,0);g.lineTo(x+i*26+12,96);g.fill()}g.globalAlpha=1};
    const lt=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>140};
    item(0,'#0a1230','#ffffff','LAST KICK','#1b3cff');item(seg,ka.shirt,lt(ka.shirt)?'#101420':'#ffffff',a.name.toUpperCase(),ka.shirt);item(seg*2,'#0b0d12','#e8ff3a','THE WORLD FINAL','#1c2233');item(seg*3,kb.shirt,lt(kb.shirt)?'#101420':'#ffffff',b.name.toUpperCase(),kb.shirt);
    this.bT.needsUpdate=true;const rt=this.ribbon.material.map;rt.image=c;rt.needsUpdate=true;this.pu.uBoard.value.set('#7f9cff').lerp(new C(ka.shirt),.3).lerp(new C(kb.shirt),.3)}
  screen(fn){fn(this.scr[1],512,288);this.scrT.needsUpdate=true}
  particles(){const n=this.pn=700,g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3));g.setIndex([0,1,2,2,1,3]);this.pA=new Float32Array(n*4);this.pB=new Float32Array(n*4);g.setAttribute('a',new THREE.InstancedBufferAttribute(this.pA,4).setUsage(THREE.DynamicDrawUsage));g.setAttribute('b',new THREE.InstancedBufferAttribute(this.pB,4).setUsage(THREE.DynamicDrawUsage));g.instanceCount=n;
    this.P=[...Array(n)].map(()=>({life:0}));this.pi=0;this.pM=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{uL:{value:.8}},vertexShader:`attribute vec4 a,b;varying vec3 c;varying float s;void main(){float r=b.w;vec3 q=vec3(position.xy*a.w*vec2(1.,.6),0.);float cr=cos(r),sr=sin(r);q=vec3(q.x*cr-q.y*sr,q.x*sr+q.y*cr,0.);float t=r*1.7;q=vec3(q.x*cos(t)+q.z*sin(t),q.y,-q.x*sin(t)+q.z*cos(t));c=b.rgb;s=.7+.5*abs(cos(t));gl_Position=projectionMatrix*viewMatrix*vec4(a.xyz+q,1.);}`,fragmentShader:`uniform float uL;varying vec3 c;varying float s;void main(){gl_FragColor=vec4(c*s*uL,1.);}`});
    const m=new THREE.Mesh(g,this.pM);m.frustumCulled=false;this.scene.add(m);this.pG=g;
    // camera flashes in the stands
    const N=260,f=new Float32Array(N*3),fs=new Float32Array(N);for(let i=0;i<N;i++){const s=this.seats[rnd()*this.seats.length|0];f.set([s[0],s[1]+1.4,s[2]],i*3);fs[i]=rnd()*100}const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(f,3));fg.setAttribute('s',new THREE.BufferAttribute(fs,1));this.fM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:this.crowdU.uTime,k:{value:.25}},vertexShader:`attribute float s;uniform float t,k;varying float v;void main(){float b=floor(t*7.+s);v=step(1.-.035*k*4.,fract(sin(b*12.9+s*78.2)*43758.5));vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=v*(260./-m.z+2.);}`,fragmentShader:`varying float v;void main(){if(v<.5)discard;float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.9,.95,1.)*pow(max(1.-d,0.),2.2)*3.,1.);}`});this.scene.add(new THREE.Points(fg,this.fM))}
  emit(p,v,col,size,life,g=9.8,drag=.6,spin=6){const o=this.P[this.pi=(this.pi+1)%this.pn];o.life=life;o.x=p.x;o.y=p.y;o.z=p.z;o.vx=v.x;o.vy=v.y;o.vz=v.z;o.c=col;o.s=size;o.g=g;o.d=drag;o.r=Math.random()*6;o.sp=(Math.random()-.5)*spin}
  turf(p,dir,n=26,pow=1){const cs=[[.10,.22,.04],[.07,.16,.03],[.16,.12,.06],[.12,.09,.05]];for(let i=0;i<n;i++)this.emit({x:p.x+(Math.random()-.5)*.18,y:.03,z:p.z+(Math.random()-.5)*.18},{x:dir.x*(1+Math.random()*3)*pow+(Math.random()-.5)*1.4,y:(1+Math.random()*2.6)*pow,z:dir.z*(1+Math.random()*3)*pow+(Math.random()-.5)*1.4},cs[i%4],.006+Math.random()*.013,1.6)}
  confetti(cols,n=9){for(let i=0;i<n;i++){const c=new C(cols[Math.random()*cols.length|0]);this.emit({x:(Math.random()-.5)*16,y:9+Math.random()*3,z:2+Math.random()*16},{x:(Math.random()-.5)*3,y:-1,z:(Math.random()-.5)*3},[c.r,c.g,c.b],.035+Math.random()*.03,7,1.6,1.6,14)}}
  decals(){const [c,g]=cv(128,128);const rg=g.createRadialGradient(64,64,6,64,64,60);rg.addColorStop(0,'rgba(62,44,22,.95)');rg.addColorStop(.6,'rgba(66,50,26,.55)');rg.addColorStop(1,'rgba(66,50,26,0)');g.fillStyle=rg;g.fillRect(0,0,128,128);g.globalCompositeOperation='destination-out';for(let i=0;i<420;i++){g.fillStyle=`rgba(0,0,0,${Math.random()})`;g.fillRect(Math.random()*128,Math.random()*128,3,3)}
    const m=new THREE.MeshStandardMaterial({map:ctex(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,roughness:1});this.dI=0;this.dc=[...Array(26)].map(()=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);p.rotation.x=-Math.PI/2;p.visible=false;p.receiveShadow=true;p.renderOrder=1;this.scene.add(p);return p})}
  scuff(x,z,w,h,rot){const d=this.dc[this.dI=(this.dI+1)%this.dc.length];d.visible=true;d.position.set(x,.012+this.dI*.0003,z);d.scale.set(w,h,1);d.rotation.z=rot}
  update(dt,rdt){this.time+=dt;const t=this.time;this.pu.uTime.value=t;this.crowdU.uTime.value+=rdt;const k=1-Math.exp(-rdt*3.5);for(let i=0;i<2;i++)this.cheer[i]+=(this.cheerT[i]-this.cheer[i])*k;this.crowdU.uCheer.value.set(...this.cheer);if(this.fl)this.fl.forEach((f,i)=>f.material.uniforms.uC.value=Math.max(0,this.cheer[i]));
    this.bT.offset.x=(this.bT.offset.x+rdt*.012)%1;this.ribbon.material.map.offset.x=(this.ribbon.material.map.offset.x-rdt*.01)%1;this.bM.color.setScalar(this.boardI||1);this.pu.uKick.value.z*=Math.exp(-dt*5);
    const a=this.pA,b=this.pB;let any=false;for(let i=0;i<this.pn;i++){const o=this.P[i];if(o.life<=0){a[i*4+3]=0;continue}any=true;o.life-=dt;const f=Math.exp(-o.d*dt);o.vx*=f;o.vz*=f;o.vy=o.vy*f-o.g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.y<.012){o.y=.012;o.vx*=.6;o.vz*=.6;o.vy=0;o.sp*=.8}o.r+=o.sp*dt;a[i*4]=o.x;a[i*4+1]=o.y;a[i*4+2]=o.z;a[i*4+3]=o.s*Math.min(1,o.life*2);b[i*4]=o.c[0];b[i*4+1]=o.c[1];b[i*4+2]=o.c[2];b[i*4+3]=o.r}
    if(any||this.pWas){this.pG.attributes.a.needsUpdate=this.pG.attributes.b.needsUpdate=true}this.pWas=any}
}
const maskW=new THREE.MeshBasicMaterial({color:'#fff'}),maskB=new THREE.MeshBasicMaterial({color:'#000'});

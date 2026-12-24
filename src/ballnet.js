import * as THREE from 'three';import {GOAL} from './world.js';
const V3=THREE.Vector3;
// ---------------- ball: 32-panel classification -> albedo + normal
export function makeBall(){
  const ph=(1+Math.sqrt(5))/2,ico=[];for(const a of[-1,1])for(const b of[-ph,ph])ico.push([0,a,b],[a,b,0],[b,0,a]);const n3=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};const P=ico.map(n3);const H=[];
  for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){const d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];if(d(P[i],P[j])>.4&&d(P[j],P[k])>.4&&d(P[i],P[k])>.4)H.push(n3([0,1,2].map(q=>P[i][q]+P[j][q]+P[k][q])))}
  const W=1024,HH=512,c=document.createElement('canvas');c.width=W;c.height=HH;const g=c.getContext('2d'),im=g.createImageData(W,HH),h=new Float32Array(W*HH);const ap=Math.cos(.3648),ah=Math.cos(.4);
  for(let y=0;y<HH;y++)for(let x=0;x<W;x++){const th=y/HH*Math.PI,f=x/W*2*Math.PI,v=[-Math.cos(f)*Math.sin(th),Math.cos(th),Math.sin(f)*Math.sin(th)];let b1=-9,b2=-9,id=0,cc=null;
    for(let i=0;i<32;i++){const q=i<12?P[i]:H[i-12];const a=Math.acos(Math.min(1,v[0]*q[0]+v[1]*q[1]+v[2]*q[2]));const s=i<12?-(a/.3475):-(a/.4113);const s2=-a+(i<12?0:.0637);if(s2>b1){b2=b1;b1=s2;id=i;cc=q}else if(s2>b2)b2=s2}
    const e=b1-b2,o=(y*W+x)*4;let r=.93,gg=.94,b=.95;const tw=Math.atan2(v[0]*cc[1]-v[1]*cc[0]+v[2]*.3,v[2]*cc[1]-v[1]*cc[2]+.2*v[0]);const a=Math.acos(Math.min(1,v[0]*cc[0]+v[1]*cc[1]+v[2]*cc[2]));
    if(id<12){const k=Math.sin(tw*5+a*14);if(k>.1){r=.06;gg=.09;b=.22}else{r=.95;gg=.32;b=.12}if(a<.10){r=.93;gg=.95;b=.2}}else{const k=Math.sin(tw*3-a*9);if(k>.86&&a<.34&&a>.12){r=.08;gg=.35;b=.86}}
    const sm=Math.min(1,e/.035);h[y*W+x]=Math.sqrt(sm)+(((x*7^y*13)&7)/7)*.02;const d=.45+.55*Math.min(1,e/.012);im.data[o]=r*d*255;im.data[o+1]=gg*d*255;im.data[o+2]=b*d*255;im.data[o+3]=255}
  g.putImageData(im,0,0);const nd=new Uint8Array(W*HH*4);for(let y=0;y<HH;y++)for(let x=0;x<W;x++){const a=h[y*W+(x+W-1)%W],b=h[y*W+(x+1)%W],u=h[Math.max(0,y-1)*W+x],d=h[Math.min(HH-1,y+1)*W+x],nx=(a-b)*2,ny=(d-u)*2,q=1/Math.hypot(nx,ny,1),o=((HH-1-y)*W+x)*4;nd[o]=(nx*q*.5+.5)*255;nd[o+1]=(ny*q*.5+.5)*255;nd[o+2]=(q*.5+.5)*255;nd[o+3]=255}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const nt=new THREE.DataTexture(nd,W,HH);nt.wrapS=THREE.RepeatWrapping;nt.generateMipmaps=true;nt.minFilter=THREE.LinearMipmapLinearFilter;nt.magFilter=THREE.LinearFilter;nt.needsUpdate=true;
  const m=new THREE.Mesh(new THREE.SphereGeometry(GOAL.ball,48,32),new THREE.MeshPhysicalMaterial({map:t,normalMap:nt,roughness:.42,clearcoat:.45,clearcoatRoughness:.35}));m.castShadow=true;m.receiveShadow=true;return m}
// ---------------- net: Verlet box cloth with shared edges
export class Net{
  constructor(scene){const W=GOAL.w/2+.03,H=GOAL.h+.03,D=2.1,TD=1.25,nx=34,ny=11,nz=8;this.p=[];this.map=new Map();this.fix=[];
    const id=(x,y,z,f)=>{const k=[x,y,z].map(v=>v.toFixed(3)).join();if(this.map.has(k)){const i=this.map.get(k);if(f)this.fix[i]=1;return i}const i=this.p.length/3;this.p.push(x,y,z);this.fix.push(f?1:0);this.map.set(k,i);return i};
    const ix=[],uv=new Map(),links=new Set();this.L=[];const link=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(a!==b&&!links.has(k)){links.add(k);const p=this.p;this.L.push(a,b,Math.hypot(p[a*3]-p[b*3],p[a*3+1]-p[b*3+1],p[a*3+2]-p[b*3+2])*1.015)}};
    const V=[],U=[],ref=[];const sheet=(nu,nv,f,su,sv)=>{const b=V.length;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,y,z,fx]=f(i/nu,j/nv);V.push(id(x,y,z,fx));U.push(i/nu*su,j/nv*sv)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);const q=[V[a],V[a+1],V[a+nu+1],V[a+nu+2]];link(q[0],q[1]);link(q[0],q[2]);link(q[1],q[3]);link(q[2],q[3])}};
    const depth=v=>D+(TD-D)*v; // v height 0..1
    sheet(nx,ny,(u,v)=>[-W+2*W*u,H*v,-depth(v),v===0||(v===1&&(u===0||u===1))],2*W,H); // back
    sheet(nx,nz,(u,v)=>[-W+2*W*u,H,-TD*(1-v),v===1||(v===0&&(u===0||u===1))],2*W,TD);   // top
    for(const s of[-1,1])sheet(nz,ny,(u,v)=>[s*W,H*v,-depth(v)*(1-u),u===1||v===0||(u===0&&v===1)],D,H);
    this.P=new Float32Array(this.p);this.O=this.P.slice();this.R=this.P.slice();this.V=V;this.n=this.fix.length;this.L=new Float32Array(this.L);
    const g=new THREE.BufferGeometry();this.pos=new Float32Array(V.length*3);g.setAttribute('position',new THREE.BufferAttribute(this.pos,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.Float32BufferAttribute(U.map(x=>x/.24),2));g.setIndex(ix);
    // hex mesh tile
    const S=256,c=document.createElement('canvas');c.width=S;c.height=S;const x=c.getContext('2d');x.strokeStyle='#fff';x.lineCap='round';const a=S/3; // hex tile: width 3a', approximated on a square tile
    const hex=(cx,cy)=>{x.beginPath();for(let i=0;i<=6;i++){const t=i*Math.PI/3;x.lineTo(cx+Math.cos(t)*S/3,cy+Math.sin(t)*S/Math.sqrt(3)/2*1.1547)}x.stroke()};x.lineWidth=9;for(const [i,j]of[[0,0],[1,0],[0,1],[1,1],[.5,.5]])hex(i*S,j*S);
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=16;t.colorSpace=THREE.SRGBColorSpace;
    const m=new THREE.MeshStandardMaterial({color:'#f3f5f7',map:t,alphaMap:null,transparent:true,side:THREE.DoubleSide,depthWrite:false,roughness:.8,opacity:.92});this.mesh=new THREE.Mesh(g,m);this.mesh.frustumCulled=false;this.mesh.renderOrder=3;this.mesh.castShadow=false;scene.add(this.mesh);for(let i=0;i<120;i++)this.step(1/120);this.O.set(this.P);this.rest=this.P.slice();this.wake=0;this.sync()}
  reset(){this.P.set(this.rest);this.O.set(this.rest);this.wake=0;this.sync()}
  step(dt,ball,br){const P=this.P,O=this.O,n=this.n,F=this.fix;const g=-4.2*dt*dt,dm=.988;for(let i=0;i<n;i++){if(F[i])continue;const k=i*3;for(let q=0;q<3;q++){const v=(P[k+q]-O[k+q])*dm;O[k+q]=P[k+q];P[k+q]+=v+(q===1?g:0)}}
    let hit=null;const L=this.L;for(let it=0;it<5;it++){for(let i=0;i<L.length;i+=3){const a=L[i]*3,b=L[i+1]*3,r=L[i+2];const dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6;if(d<r)continue;const e=(d-r)/d,wa=F[L[i]]?0:1,wb=F[L[i+1]]?0:1,w=wa+wb;if(!w)continue;const k=e/w;P[a]+=dx*k*wa;P[a+1]+=dy*k*wa;P[a+2]+=dz*k*wa;P[b]-=dx*k*wb;P[b+1]-=dy*k*wb;P[b+2]-=dz*k*wb}
      if(ball){const R=.24;for(let i=0;i<n;i++){const k=i*3,dx=P[k]-ball.x,dy=P[k+1]-ball.y,dz=P[k+2]-ball.z,d2=dx*dx+dy*dy+dz*dz;if(d2<R*R){const d=Math.sqrt(d2)||1e-5;hit=hit||{x:0,y:0,z:0,n:0};
          // push outward (net always sits outside the goal volume)
          let ox=0,oy=0,oz=0;const rx=this.rest?this.rest[k]:0,ry=this.rest?this.rest[k+1]:0,rz=this.rest?this.rest[k+2]:0;if(Math.abs(rx)>GOAL.w/2)ox=Math.sign(rx);else if(ry>GOAL.h-.02)oy=1;else oz=-1;
          hit.x+=ox;hit.y+=oy;hit.z+=oz;hit.n++;if(!F[i]){const pen=R*.62-(dx*ox+dy*oy+dz*oz);if(pen>0){P[k]+=ox*pen*.55;P[k+1]+=oy*pen*.55;P[k+2]+=oz*pen*.55}}}}}}
    return hit}
  sync(){const V=this.V,P=this.P,q=this.pos;for(let i=0;i<V.length;i++){const k=V[i]*3;q[i*3]=P[k];q[i*3+1]=P[k+1];q[i*3+2]=P[k+2]}const g=this.mesh.geometry;g.attributes.position.needsUpdate=true;g.computeVertexNormals()}
}

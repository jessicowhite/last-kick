import * as THREE from 'three';
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post{
  constructor(r,q){this.r=r;this.q=q;this.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.quad.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(this.quad);this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    this.ao=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tD:{value:null},iP:{value:new THREE.Matrix4()},P:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()},n:{value:.1},f:{value:500}},vertexShader:VS,fragmentShader:`varying vec2 u;uniform sampler2D tD;uniform mat4 iP,P;uniform vec2 px;
      vec3 vp(vec2 c){float d=texture2D(tD,c).x;vec4 q=iP*vec4(c*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}
      float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){vec3 p=vp(u);if(-p.z>45.){gl_FragColor=vec4(1.);return;}vec3 r=vp(u+vec2(px.x,0.)),l=vp(u-vec2(px.x,0.)),t=vp(u+vec2(0.,px.y)),b=vp(u-vec2(0.,px.y));vec3 dx=abs(r.z-p.z)<abs(l.z-p.z)?r-p:p-l,dy=abs(t.z-p.z)<abs(b.z-p.z)?t-p:p-b;vec3 n=normalize(cross(dx,dy));
       float a=ign(gl_FragCoord.xy)*6.2831,o=0.;float R=.42;float s=R*P[1][1]/-p.z*.5;s=min(s,.12);const int N=9;
       for(int i=0;i<N;i++){float k=(float(i)+.6)/float(N);float g=a+float(i)*2.39996;vec2 q=u+vec2(cos(g)*P[0][0]/P[1][1],sin(g))*s*sqrt(k)*k;vec3 v=vp(q)-p;float d2=dot(v,v);float c=max(dot(v,n)-.012+p.z*.0006,0.)/sqrt(d2+1e-5);o+=c*smoothstep(R*R*1.6,0.,d2);}
       o=1.-clamp(o/float(N)*1.9,0.,1.);gl_FragColor=vec4(o,-p.z,0.,1.);}`});
    this.fin=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tC:{value:null},tD:{value:null},tA:{value:null},px:{value:new THREE.Vector2()},apx:{value:new THREE.Vector2()},near:{value:.1},far:{value:500},focus:{value:10},dof:{value:0},ao:{value:1},t:{value:0},expo:{value:1},lift:{value:new THREE.Vector3(1,1,1)},gain:{value:new THREE.Vector3(1,1,1)},sat:{value:1.08},vig:{value:.2},fade:{value:0},flash:{value:0}},vertexShader:VS,fragmentShader:`varying vec2 u;uniform sampler2D tC,tD,tA;uniform vec2 px,apx;uniform float near,far,focus,dof,ao,t,expo,sat,vig,fade,flash;uniform vec3 lift,gain;
      float lz(vec2 c){float d=texture2D(tD,c).x;return near*far/(far-d*(far-near));}
      vec3 aces(vec3 v){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;vec3 n=v*(v+.0245786)-.000090537,d=v*(.983729*v+.4329510)+.238081;return clamp(b*(n/d),0.,1.);}
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}
      float aoB(float z){float s=0.,w=0.;for(int y=-2;y<=1;y++)for(int x=-2;x<=1;x++){vec2 a=texture2D(tA,u+(vec2(x,y)+.5)*apx).xy;float k=exp(-abs(a.y-z)*6./(1.+z*.15));s+=a.x*k;w+=k;}return s/max(w,1e-4);}
      void main(){vec2 c=u-.5;float r2=dot(c,c);float z=lz(u);vec3 k;
       if(dof>.01){float cf=clamp((z-focus)/z*1.6,-1.,1.);float rad=abs(cf)*dof;vec3 s=texture2D(tC,u).rgb;float w=1.;for(int i=0;i<18;i++){float g=float(i)*2.39996+h(u)*.6,q=sqrt((float(i)+.5)/18.)*rad;vec2 o=u+vec2(cos(g),sin(g))*q*px;float zz=lz(o);float cc=abs(clamp((zz-focus)/zz*1.6,-1.,1.))*dof;float m=zz<z-.3?smoothstep(q-1.,q+1.,cc):1.;vec3 v=min(texture2D(tC,o).rgb,vec3(9.));s+=v*m;w+=m;}k=s/w;}
       else{vec2 ca=c*r2*.0022;k=vec3(texture2D(tC,u+ca).r,texture2D(tC,u).g,texture2D(tC,u-ca).b);vec3 bl=(texture2D(tC,u+vec2(px.x,0.)).rgb+texture2D(tC,u-vec2(px.x,0.)).rgb+texture2D(tC,u+vec2(0.,px.y)).rgb+texture2D(tC,u-vec2(0.,px.y)).rgb)*.25;vec3 dd=clamp(k-bl,-.12,.12);k=max(k+dd*.32,0.);}
       float A=mix(1.,aoB(z),ao*step(z,45.));k*=mix(vec3(A),vec3(1.),vec3(.10,.05,.03)*(1.-A));
       k*=expo;k=aces(k*1.05);k=pow(k,vec3(1./2.2));k=pow(max(k*gain,0.),lift);float L=dot(k,vec3(.2126,.7152,.0722));k=mix(vec3(L),k,sat);k=mix(k,k*k*(3.-2.*k),.22);
       k*=1.-vig*smoothstep(.12,.62,r2*1.25);k+=(h(u*vec2(917.,613.))-.5)*.018*(1.-L*.6);k=mix(k,vec3(1.),flash);k*=1.-fade;gl_FragColor=vec4(k,1.);}`})}
  size(w,h){const q=this.q;this.rt?.dispose();this.rt?.depthTexture?.dispose();this.ra?.dispose();const d=new THREE.DepthTexture(w,h);d.type=THREE.UnsignedIntType;this.rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:q.msaa,depthTexture:d});const aw=Math.max(2,w>>1),ah=Math.max(2,h>>1);this.ra=new THREE.WebGLRenderTarget(aw,ah,{type:THREE.HalfFloatType,depthBuffer:false});
    this.fin.uniforms.px.value.set(1/w,1/h);this.fin.uniforms.apx.value.set(1/aw,1/ah);this.ao.uniforms.px.value.set(1/w,1/h)}
  render(sc,cam){const r=this.r,F=this.fin.uniforms,U=this.ao.uniforms;r.setRenderTarget(this.rt);r.clear();r.render(sc,cam);if(this.q.ao){U.tD.value=this.rt.depthTexture;U.iP.value.copy(cam.projectionMatrixInverse);U.P.value.copy(cam.projectionMatrix);this.quad.material=this.ao;r.setRenderTarget(this.ra);r.render(this.sc,this.cam)}
    F.ao.value=this.q.ao?.92:0;F.tC.value=this.rt.texture;F.tD.value=this.rt.depthTexture;F.tA.value=this.ra.texture;F.near.value=cam.near;F.far.value=cam.far;F.t.value=(F.t.value+.17)%10;this.quad.material=this.fin;r.setRenderTarget(null);r.render(this.sc,this.cam)}
}

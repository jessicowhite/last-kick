// Original kit artwork: colours + patterns only, no federation crests or maker marks.
const F='"Saira Condensed","Arial Narrow",sans-serif';
function pattern(g,k,x,y,w,h){g.fillStyle=k.shirt;g.fillRect(x,y,w,h);const c=x+w/2;g.fillStyle=k.second||k.trim;const p=k.pat||'plain';
  if(p==='stripes')for(let i=-8;i<=8;i+=2)g.fillRect(c+(i-.5)*46,y,46,h);
  else if(p==='pin')for(let i=-14;i<=14;i++)g.fillRect(c+i*34-2,y,4,h);
  else if(p==='hoops')for(let i=0;i<14;i+=2)g.fillRect(x,y+i*76,w,76);
  else if(p==='checks'){for(let r=0;r<16;r++)for(let q=-9;q<9;q++)if((r+q)&1)g.fillRect(c+q*64,y+r*64,64,64)}
  else if(p==='sash'){g.save();g.beginPath();g.moveTo(c-250,y+60);g.lineTo(c-120,y+60);g.lineTo(c+290,y+h);g.lineTo(c+150,y+h);g.fill();g.restore()}
  else if(p==='half')g.fillRect(c,y,w/2,h);
  else if(p==='centre')g.fillRect(c-58,y,116,h);
  else if(p==='band')g.fillRect(x,y+h*.42,w,110);
  else if(p==='chevron'){g.lineWidth=52;g.strokeStyle=k.second;for(let i=0;i<3;i++){g.beginPath();g.moveTo(c-300,y+250+i*120);g.lineTo(c,y+390+i*120);g.lineTo(c+300,y+250+i*120);g.stroke()}}
  else if(p==='fadeDown'){const q=g.createLinearGradient(0,y+250,0,y+h);q.addColorStop(0,k.shirt);q.addColorStop(1,k.second);g.fillStyle=q;g.fillRect(x,y,w,h)}
  else if(p==='wave'){g.lineWidth=9;g.strokeStyle=k.second;for(let i=0;i<22;i++){g.beginPath();for(let q=0;q<=w;q+=16)g.lineTo(x+q,y+i*48+Math.sin(q*.02+i*.7)*16);g.stroke()}}
  else if(p==='shards'){let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.globalAlpha=.55;for(let i=0;i<46;i++){const a=x+r()*w,b=y+r()*h;g.beginPath();g.moveTo(a,b);g.lineTo(a+80*r()+30,b+60*r());g.lineTo(a+40*r(),b+130*r()+30);g.fill()}g.globalAlpha=1}
}
export function drawKit(k,o){const c=document.createElement('canvas');const Z=drawKit.z||.75;c.width=2048*Z;c.height=1024*Z;const g=c.getContext('2d');g.scale(Z,Z);
  pattern(g,k,0,0,1024,1024);pattern(g,k,1024,0,1024,1024);
  // px helpers: rest-pose metres -> atlas
  const X=(x,b)=>b?1024+(-x/1.12+.5)*1024:(x/1.12+.5)*1024,Y=y=>(1-(y-.80)/.76)*1024;
  // sleeve colour
  for(const b of[0,1]){g.fillStyle=k.sleeve||k.shirt;if(k.sleeve){g.beginPath();g.moveTo(X(.215,b),Y(1.56));g.lineTo(X(.185,b),Y(1.24));g.lineTo(X(.56,b),Y(.8));g.lineTo(X(.56,b),Y(1.56));g.fill();g.beginPath();g.moveTo(X(-.215,b),Y(1.56));g.lineTo(X(-.185,b),Y(1.24));g.lineTo(X(-.56,b),Y(.8));g.lineTo(X(-.56,b),Y(1.56));g.fill()}
    // collar + cuffs + side piping
    g.strokeStyle=k.trim;g.lineWidth=20;g.beginPath();g.ellipse(X(0,b),Y(b?1.545:1.520),84,b?44:66,0,0,7);g.stroke();
    if(!o.gk)for(const s of[-1,1]){g.save();g.translate(X(s*.345,b),Y(1.256));g.rotate((b?-1:1)*s*-.86+ (0));g.fillStyle=k.trim;g.fillRect(-13,-110,20,220);g.restore()}
    g.fillStyle=k.trim;g.globalAlpha=.9;for(const s of[-1,1])g.fillRect(X(s*.178,b)-5,Y(1.18),10,400);g.globalAlpha=1;
    const sh=g.createLinearGradient(0,Y(1.45),0,Y(.85));sh.addColorStop(0,'rgba(255,255,255,.05)');sh.addColorStop(1,'rgba(0,0,0,.14)');g.fillStyle=sh;g.fillRect(b*1024,0,1024,1024)}
  const ink=k.num||k.trim,ol=k.numOl;g.textAlign='center';g.textBaseline='middle';
  const txt=(t,x,y,s,w,sp)=>{g.font=`800 ${s}px ${F}`;g.letterSpacing=(sp||0)+'px';if(ol){g.lineJoin='round';g.strokeStyle=ol;g.lineWidth=s*.09;g.strokeText(t,x,y,w)}g.fillStyle=ink;g.fillText(t,x,y,w)};
  txt(String(o.num),X(0,0),Y(1.235),120,200);txt(String(o.num),X(0,1),Y(1.175),300,360);
  const nm=(o.name||'').toUpperCase();txt(nm,X(0,1),Y(1.352),66,330,4);
  // original star-shield badge
  g.save();g.translate(X(.085,0),Y(1.335));g.fillStyle=k.trim;g.beginPath();g.moveTo(-26,-30);g.lineTo(26,-30);g.lineTo(26,6);g.quadraticCurveTo(20,30,0,40);g.quadraticCurveTo(-20,30,-26,6);g.fill();g.fillStyle=k.shirt;g.font=`800 24px ${F}`;g.letterSpacing='0px';g.fillText(k.code||'',0,2,44);g.restore();
  return c}

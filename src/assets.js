import PACK from 'assets-pack';
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function gunzip(u8){const s=new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));return new Uint8Array(await new Response(s).arrayBuffer())}
export const A={};
export async function loadAssets(){
  const [cb,ab]=await Promise.all([gunzip(b64(PACK.charBin)),gunzip(b64(PACK.animBin))]);
  A.cbuf=cb.buffer;A.abuf=ab.buffer;A.char=PACK.char;A.anim=PACK.anim;A.flags=PACK.flags;
  const im=b=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src='data:image/webp;base64,'+b});[A.skinImg,A.fcol,A.fmask,A.fnrm]=await Promise.all([PACK.skin,PACK.fcol,PACK.fmask,PACK.fnrm].map(im));
}
const T={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array,f4:Float32Array};
export const arr=d=>new T[d[2]](A.cbuf,d[0],d[1]);

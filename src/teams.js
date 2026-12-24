// Nations, colours and FICTIONAL squads. Names are generated from common surnames; edit any of them in Squad.
const N={
 lat:'Rojas Paredes Cabrera Medina Salinas Fuentes Ibarra Duarte Quiroga Montes Arce Villalba Ocampo Rivas Peralta Sosa',
 bra:'Teixeira Barreto Moura Caldas Arantes Peixoto Brandao Siqueira Faria Queiroz Lacerda Pimentel Tavares Vilela',
 fra:'Marchand Lefort Garnier Beaumont Diarra Koulibre Perrin Sylla Chevalier Bakary Renaud Colin Morel Tessier',
 esp:'Aranda Vidal Olmeda Cuesta Prieto Lozano Serna Castells Urrutia Beltran Galan Marin Robles Cano',
 por:'Fonseca Valente Couto Seabra Queiros Matos Leal Pinho Varela Nobre Sampaio Freitas Neto Rocha',
 ger:'Brandt Keller Lindner Vogt Sommer Falk Reinhardt Bauer Hartmann Ziegler Kessler Dietrich Engel Roth',
 dut:'Verhoeven Dekker Smit Brouwer Hoekstra Postma Vermeer Kuipers Mulder Claes Peeters Wouters Lambrecht Bos',
 eng:'Harcourt Whitlock Barnes Ellison Mercer Hale Prescott Radley Thornton Ashby Calloway Fenwick Marlow Doyle',
 ita:'Moretti Galli Ferrante Bassi Colombo Rinaldi Conti Leone Marchetti Serra Bellini Greco Parisi Vitale',
 sla:'Kovac Horvat Babic Maric Novak Juric Pavlov Vukas Dragan Petrov Simic Zoric Tomas Kral',
 nor:'Halvorsen Lindqvist Nygaard Solberg Ekstrom Dahl Berglund Strand Holm Aasen Lund Vestergaard Krogh Nyman',
 tur:'Aydin Kaplan Demirel Polat Aksoy Tekin Erdem Yavuz Koray Sahin Bulut Acar Ozkan Duman',
 ara:'Haddad Mansour Khalil Farouk Nasser Rahmani Bensaid Zerouali Saleh Karim Jabari Othman Tahir Hamdan',
 waf:'Mensah Okafor Diallo Boateng Kone Traore Nkemba Sarr Owusu Adeyemi Camara Toure Eze Balogun',
 saf:'Dlamini Mokoena Ndlovu Khumalo Mabena Kabongo Ilunga Mbala Tshala Lopes Tavares Andrade Zulu Sithole',
 per:'Karimi Rostami Yusupov Azizov Rahimov Moradi Shirazi Tursunov Jafari Kazemi Ismoilov Hosseini Nazarov Farahani',
 jpn:'Mori Hayashi Shimizu Ogawa Fujita Okada Nishida Sakai Arai Kuroda Hoshino Maeda Ueda Tachibana',
 kor:'Han Seo Kwon Bae Noh Ryu Shin Moon Baek Yang Jeon Hong Ahn Cha',
 car:'Charles Baptiste Pierre Martina Joseph Etienne Maduro Laurent Alexis Bernard Francisca Desir Janga Paul'
};
// code|name|flag|names|body mix c,a,s|rating|shirt second trim shorts socks pattern num
const T=`ARG|Argentina|AR|lat|8,1,1|92|#ffffff #75b5e6 #14213d #14213d #ffffff stripes #14213d
BRA|Brazil|BR|bra|4,5,1|91|#ffd91a #0f8a43 #0f8a43 #1c4fb8 #ffffff plain #0f8a43
FRA|France|FR|fra|3,6,1|93|#16296b #20398c #e63946 #ffffff #e63946 chevron #ffffff
ENG|England|ENG|eng|6,4,0|90|#ffffff #e9edf5 #16244f #16244f #ffffff plain #16244f
ESP|Spain|ES|esp|8,2,0|93|#c60b1e #a00817 #ffc400 #1b2a5e #1b2a5e pin #ffc400
POR|Portugal|PT|por|7,3,0|90|#a4152a #0b6b3a #0b6b3a #0b6b3a #a4152a fadeDown #ffe08a
NED|Netherlands|NL|dut|5,5,0|88|#ff6a13 #e85a06 #14213d #ff6a13 #ff6a13 shards #14213d
GER|Germany|DE|ger|7,3,0|89|#ffffff #1a1a1a #d8232a #1a1a1a #ffffff chevron #1a1a1a
BEL|Belgium|BE|dut|5,5,0|86|#c8102e #1a1a1a #f5c518 #c8102e #c8102e fadeDown #f5c518
CRO|Croatia|HR|sla|10,0,0|86|#ffffff #d8232a #1f3a93 #ffffff #1f3a93 checks #1f3a93
URU|Uruguay|UY|lat|8,2,0|86|#6db3e8 #5aa2da #101820 #101820 #101820 plain #101820
COL|Colombia|CO|lat|4,5,1|87|#fcd116 #f0c000 #17357a #17357a #c8102e wave #17357a
USA|United States|US|eng|5,4,1|83|#ffffff #c8102e #16244f #16244f #ffffff wave #16244f
MEX|Mexico|MX|lat|6,1,3|83|#0c6b45 #0a5839 #ffffff #ffffff #a5122a shards #ffffff
CAN|Canada|CA|eng|5,4,1|81|#d5202b #a81620 #ffffff #d5202b #d5202b half #ffffff
ITA|Italy|IT|ita|9,1,0|87|#1c4fb8 #17439e #ffffff #ffffff #1c4fb8 shards #ffffff
MAR|Morocco|MA|ara|7,3,0|88|#b3142b #0c6b3c #0c6b3c #0c6b3c #b3142b centre #ffffff
SEN|Senegal|SN|waf|0,10,0|86|#ffffff #0c8a4a #0c8a4a #ffffff #ffffff chevron #0c8a4a
JPN|Japan|JP|jpn|0,0,10|85|#10237a #1d3bb0 #ffffff #ffffff #10237a shards #ffffff
KOR|South Korea|KR|kor|0,0,10|82|#e0233a #1a1a1a #1a1a1a #1a1a1a #e0233a fadeDown #ffffff
AUS|Australia|AU|eng|7,2,1|79|#ffc72c #0b6b45 #0b6b45 #0b6b45 #ffffff wave #0b6b45
IRN|Iran|IR|per|8,0,2|80|#ffffff #d8232a #0c8a4a #ffffff #ffffff plain #d8232a
KSA|Saudi Arabia|SA|ara|6,4,0|77|#0b7a3b #096632 #ffffff #ffffff #0b7a3b pin #ffffff
QAT|Qatar|QA|ara|6,4,0|75|#7a1538 #651030 #ffffff #7a1538 #7a1538 plain #ffffff
UZB|Uzbekistan|UZ|per|4,0,6|77|#ffffff #2aa3dc #1a6fb0 #ffffff #ffffff band #1a6fb0
JOR|Jordan|JO|ara|8,2,0|75|#ffffff #c8102e #c8102e #ffffff #ffffff sash #1a1a1a
IRQ|Iraq|IQ|ara|8,2,0|75|#0b7a3b #ffffff #ffffff #0b7a3b #0b7a3b centre #1a1a1a
EGY|Egypt|EG|ara|6,4,0|82|#c8102e #1a1a1a #ffffff #ffffff #1a1a1a plain #ffffff
ALG|Algeria|DZ|ara|8,2,0|82|#ffffff #0c8a4a #0c8a4a #ffffff #ffffff half #c8102e
TUN|Tunisia|TN|ara|8,2,0|78|#d8232a #b91a22 #ffffff #ffffff #d8232a hoops #ffffff
CIV|Ivory Coast|CI|waf|0,10,0|83|#ff8200 #e87400 #0c8a4a #ffffff #0c8a4a wave #ffffff
GHA|Ghana|GH|waf|0,10,0|80|#ffffff #1a1a1a #d8a514 #ffffff #ffffff band #1a1a1a
RSA|South Africa|ZA|saf|1,9,0|77|#ffc81f #0c6b45 #0c6b45 #0c6b45 #ffffff chevron #0c6b45
CPV|Cape Verde|CV|saf|2,8,0|76|#1b3f94 #16347a #ffffff #1b3f94 #1b3f94 band #ffffff
COD|DR Congo|CD|saf|0,10,0|79|#2f7fd6 #d8232a #ffd21f #2f7fd6 #d8232a sash #ffd21f
NGA|Nigeria|NG|waf|0,10,0|83|#0c8a4a #0a713d #ffffff #ffffff #0c8a4a shards #ffffff
CMR|Cameroon|CM|waf|0,10,0|79|#0b7a4b #d8232a #ffd21f #d8232a #ffd21f plain #ffd21f
ECU|Ecuador|EC|lat|3,5,2|84|#ffdd00 #1f3a93 #1f3a93 #1f3a93 #c8102e plain #1f3a93
PAR|Paraguay|PY|lat|7,1,2|80|#ffffff #d8232a #1f3a93 #1f3a93 #1f3a93 stripes #1f3a93
CHI|Chile|CL|lat|7,0,3|79|#c8102e #a80d26 #ffffff #1f3a93 #ffffff plain #ffffff
PAN|Panama|PA|lat|3,6,1|75|#c8102e #a80d26 #ffffff #c8102e #c8102e wave #ffffff
CUW|Curaçao|CW|car|2,8,0|73|#17357a #122a62 #f5d21f #17357a #17357a band #ffffff
HAI|Haiti|HT|car|0,10,0|73|#1b3f94 #c8102e #ffffff #c8102e #1b3f94 half #ffffff
NZL|New Zealand|NZ|eng|8,1,1|74|#ffffff #1a1a1a #1a1a1a #ffffff #ffffff pin #1a1a1a
SUI|Switzerland|CH|ger|6,4,0|85|#d8232a #b91a22 #ffffff #ffffff #d8232a pin #ffffff
AUT|Austria|AT|ger|8,2,0|83|#c8102e #ffffff #ffffff #ffffff #c8102e plain #ffffff
NOR|Norway|NO|nor|8,2,0|86|#ba0c2f #14213d #ffffff #ffffff #14213d centre #ffffff
SWE|Sweden|SE|nor|8,2,0|83|#fecc02 #f0be00 #005293 #005293 #fecc02 pin #005293
DEN|Denmark|DK|nor|8,2,0|84|#c8102e #ac0d27 #ffffff #ffffff #c8102e chevron #ffffff
SCO|Scotland|SCT|eng|9,1,0|80|#13204d #1c2f6b #ffffff #ffffff #c8102e checks #ffffff
WAL|Wales|WLS|eng|9,1,0|78|#d5202b #0c6b3c #ffffff #d5202b #d5202b plain #ffffff
CZE|Czechia|CZ|sla|10,0,0|80|#c8102e #17357a #ffffff #ffffff #17357a half #ffffff
BIH|Bosnia & Herz.|BA|sla|10,0,0|77|#1b3f94 #16347a #ffd21f #1b3f94 #1b3f94 sash #ffffff
SRB|Serbia|RS|sla|10,0,0|81|#b3142b #98102 #ffffff #1b3f94 #ffffff plain #ffffff
POL|Poland|PL|sla|10,0,0|80|#ffffff #d8232a #d8232a #d8232a #ffffff band #d8232a
TUR|Türkiye|TR|tur|10,0,0|84|#ffffff #d8232a #d8232a #ffffff #ffffff band #d8232a`.replace('#98102 ','#981022 ');
export const TEAMS=T.split('\n').map(l=>{const [code,name,flag,pool,mix,r,k]=l.split('|');const [shirt,second,trim,shorts,socks,pat,num]=k.split(' ');return{code,name,flag,pool,mix:mix.split(',').map(Number),rating:+r,kit:{code,shirt,second,trim,shorts,socks,pat,num}}});
import {randomFace} from './face.js';
const TONES=[['#cf9d82','#c79174','#ba8263','#aa7152'],['#875a42','#6d4632','#523425','#9a6c50'],['#c79877','#bb8967','#cd9f80','#ad7b59']];
const HC=[['#2a1a10','#1a110b','#5b3a1e','#a9793f','#3c2615','#7a4a22'],['#0c0806','#120b08','#0c0806','#150d09','#0c0806','#120b08','#0c0806','#0c0806','#c9a24a','#0c0806','#120b08','#0c0806'],['#0e0a08','#120d0a','#16100c','#0e0a08','#0e0a08','#3a2414']];
const HS=[['sidepart','slick','crop','short','quiff','wavy','buzz','sidepart','slick','curls'],['fade','twists','curls','buzz','fade','afro','twists','mohawk','fade'],['sidepart','quiff','crop','short','slick','wavy','quiff','crop']];
const EY=[['#5c7284','#62684a','#4a2f1c','#6a4a2c','#3c2616'],['#2a180e'],['#2a180e','#3a2414']];
const BT=['#e8ff3a','#ff3d6e','#ffffff','#21d4fd','#ff7a1a','#16181d','#b6ff5c'];
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cache={};
const load=()=>{try{return JSON.parse(localStorage.getItem('lk.squads')||'{}')}catch{return{}}};let edits=load();
export function squad(code){if(cache[code])return cache[code];const t=TEAMS.find(x=>x.code===code);let h=0;for(const c of code)h=h*131+c.charCodeAt(0)|0;h=Math.imul(h^h>>>15,2654435761)|0;h^=h>>>13;const r=rng(h),names=N[t.pool].split(' ').sort(()=>r()-.5),pick=a=>a[r()*a.length|0];
  const nums=[10,9,7,11,8,6].slice();const roles=['Playmaker','Striker','Winger','Winger','Midfield','Captain'];
  const L=[...Array(7)].map((_,i)=>{const gk=i===6;const sum=t.mix[0]+t.mix[1]+t.mix[2];let q=r()*sum,e=0;while(q>t.mix[e]&&e<2)q-=t.mix[e++];const b=[0,0,0];b[e]=.75+r()*.25;b[(e+1+(r()*2|0))%3]+=1-b[e];
    const base=t.rating-10;const st=()=>Math.round(Math.min(97,Math.max(55,base+r()*18-(i>2?4:0))));
    return{id:i,gk,name:names[i],num:gk?1:nums[i],role:gk?'Goalkeeper':roles[i],body:b,height:gk?1.88+r()*.08:1.74+r()*.16,skin:pick(TONES[e]),hair:pick(HS[e]),hairColor:pick(HC[e]),beard:pick(['none','stubble','stubble','short','short','goatee','full']),face:randomFace(h+i*7919|0,b),flip:r()<.5,brow:{t:.03+r()*.15,y:(r()-.5)*.006,d:.72+r()*.22},beardColor:e===1?'#0c0806':null,freckles:e===0&&r()<.25?.8:0,eye:pick(EY[e]),boots:pick(BT),foot:r()<.24?'L':'R',
      fin:st(),comp:st(),pow:st(),curl:st(),ref:st(),reach:st()}});
  const e=edits[code];if(e)L.forEach((p,i)=>Object.assign(p,e[i]||{}));return cache[code]=L}
export function savePlayer(code,p,ch){Object.assign(p,ch);(edits[code]=edits[code]||{})[p.id]={...(edits[code][p.id]||{}),...ch};try{localStorage.setItem('lk.squads',JSON.stringify(edits))}catch{}}
export function resetSquad(code){delete edits[code];delete cache[code];try{localStorage.setItem('lk.squads',JSON.stringify(edits))}catch{}}
const lum=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},dist=(a,b)=>{const p=lum(a),q=lum(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])};
const light=h=>{const p=lum(h);return p[0]*.3+p[1]*.59+p[2]*.11>140};
export function awayKit(t){const k=t.kit;const s=light(k.shirt)?(light(k.trim)?'#16203f':k.trim):'#ffffff';const acc=light(k.shirt)?k.shirt:k.shirt;return{code:k.code,shirt:s,second:acc,trim:acc,shorts:s,socks:s,pat:'band',num:light(s)?(light(acc)?'#16203f':acc):'#ffffff'}}
export function kitsFor(a,b){let ka={...a.kit},kb={...b.kit};if(dist(ka.shirt,kb.shirt)<110)kb=awayKit(b);
  const G=[{shirt:'#d9f22e',second:'#b8d41a',trim:'#16181d'},{shirt:'#ff6a3d',second:'#e4511f',trim:'#16181d'},{shirt:'#16181d',second:'#2a2e37',trim:'#e8ff3a'},{shirt:'#8a5cf0',second:'#6f42d8',trim:'#ffffff'},{shirt:'#1fc7b6',second:'#12a496',trim:'#0b1f2a'}];
  const pickG=(...c)=>G.slice().sort((x,y)=>Math.min(...c.map(q=>dist(y.shirt,q)))-Math.min(...c.map(q=>dist(x.shirt,q))))[0];
  const g=(k)=>({...k,pat:'shards',shorts:k.shirt,socks:k.shirt,num:k.trim,code:'',gloves:'#f4f6f8',gloveAcc:k.trim==='#16181d'?'#ff4d2e':k.trim});
  const ga=pickG(ka.shirt,kb.shirt),gb=pickG(ka.shirt,kb.shirt,ga.shirt);return{a:ka,b:kb,ga:{...g(ga),code:a.code},gb:{...g(gb),code:b.code}}}

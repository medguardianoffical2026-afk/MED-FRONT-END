import qrcode from 'qrcode-generator'
import {
  clearAuthSession,
  getStoredSession,
  getStoredToken,
  loginUser,
  registerUser,
  saveAuthSession,
} from '../api/authApi.js'

// accounts, card carousel, card builder, booking, login and delete account
export default function initSite() {

/* ===== data ===== */
const MASK={"step":2,"cols":180,"rows":72,"lat0":84,"land":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/87/+gAAAAAAAAAAAAAAAAAAAAAAA9/v///4AAPwAAAADwAAAAAAAAAAACFB5////wAAZAAAAAAAAAAAAAAAAABNmYAA///wAAAAAA4ABf4AGAAAAAAADwAQAAP//wAAAAAGAAf/gAAAAAAAAAHfzH+AP//AAAAAAMDd///8D4AAAH/gof8x3wH//gAAD4AADf//////wQwf///w59h4H/wAAAP/yf//////////e//////+B2H/AuAA/+P///////////AD/////5Q4D8AcAB9/f//////////+Af/////gHAB4AAAH5///////////78AP8f///gHkAAAAAH5H/////////+GAABgB///wH+AAAAEAw/////////8AYAACAA///8D/AAAAECh/////////4A4AAAABf///v/gAAAZD//////////8AwAAAAAP///n/wAAAXv///////////AgAAAAAL////4QAAAA///////////9AAAAAAAB////48AAAD///////////8AAAAAAAD////9AAAAB//4fH//////4AAAAAAAD////kAAAAB9PwPf//////xgAAAAAAD////gAAAAfyzxHP/////+CAAAAAAAD///+AAAAAfCCf/n/////cCAAAAAAAB///8AAAAAPAxf/n////+MAAAAAAAAB///8AAAAAA+AA///////GMAAAAAAAAf//4AAAAAP+AA///////BgAAAAAAAAP//wAAAAAf/zB///////hAAAAAAAAAL/5gAAAAAf////f/////gAAAAAAAAAH/AQAAAAA///+/P/////gAAAAAAAAAB+AQAAAAB///+/h/////AAAAAAAAAAA+AAAAAAD////f+D///+gAAAAAAAAAAeAIAAAAD////P/B/7/4AAAAAAAAAAAfEGAAAAD////v+A/j+AAAAAAAAAAAAH8EIAAAD////n8AfB+AgAAAAAAAAAABcAAAAAD////3wAcBfAgAAAAAAAAAAAPAAAAAD////7AAcAfgwAAAAAAAAAAABAAAAAD////8QAMAXgIAAAAAAAAAAABD+AAAB/////gAMASBQAAAAAAAAAAAAX/AAAB/////gACAQAYAAAAAAAAAAAAH/oAAAfv///AAAAICIAAAAAAAAAAAAH/8AAAAD///AAAAsGAAAAAAAAAAAAAH/+AAAAB//+AAAAcOAAAAAAAAAAAAAP/+AAAAB//4AAAAMeAAAAAAAAAAAAAP//wAAAB//4AAAAMcgsAAAAAAAAAAAf//+AAAA//wAAAAGEA/CAAAAAAAAAAf///AAAA//gAAAABAAH5AAAAAAAAAAP///gAAAf/wAAAAAYAHQQAAAAAAAAAH///AAAAf/wAAAAAAAAIAAAAAAAAAAH//+AAAAf/wAAAAAAAhAAAAAAAAAAAD//+AAAA//wgAAAAAFxAAAAAAAAAAAB//+AAAA//xgAAAAAP5gAAAAAAAAAAAf/8AAAA//DgAAAAAf/gAAAAAAAAAAAf/8AAAA/+DAAAAAA//wAAAAAAAAAAAf/4AAAAf/DAAAAAH//4AAAAAAAAAAAf/gAAAAf/DAAAAAH//8AAAAAAAAAAAf/AAAAAf8AAAAAAH//+AAAAAAAAAAA//AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAH4AAAAAAD//+AAAAAAAAAAA/8AAAAAH4AAAAAAD8/8AAAAAAAAAAA/4AAAAAGAAAAAAADAH8AAAAAAAAAAA/gAAAAAAAAAAAAAAAD4AAAAAAAAAAB/gAAAAAAAAAAAAAAADQAGAAAAAAAAB+AAAAAAAAAAAAAAAAAAAEAAAAAAAAB8AAAAAAAAAAAAAAAAAQAIAAAAAAAAB4AAAAAAAAAAAAAAAAAAAwAAAAAAAABwAAAAAAAAAAAAAAAAAABgAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAADxgAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","india":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+DgAAAAAAAAAAAAAAAAAAAAAAAAAAB/3AAAAAAAAAAAAAAAAAAAAAAAAAAAD/yAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"};
const BARS="11011001100 11001101100 11001100110 10010011000 10010001100 10001001100 10011001000 10011000100 10001100100 11001001000 11001000100 11000100100 10110011100 10011011100 10011001110 10111001100 10011101100 10011100110 11001110010 11001011100 11001001110 11011100100 11001110100 11101101110 11101001100 11100101100 11100100110 11101100100 11100110100 11100110010 11011011000 11011000110 11000110110 10100011000 10001011000 10001000110 10110001000 10001101000 10001100010 11010001000 11000101000 11000100010 10110111000 10110001110 10001101110 10111011000 10111000110 10001110110 11101110110 11010001110 11000101110 11011101000 11011100010 11011101110 11101011000 11101000110 11100010110 11101101000 11101100010 11100011010 11101111010 11001000010 11110001010 10100110000 10100001100 10010110000 10010000110 10000101100 10000100110 10110010000 10110000100 10011010000 10011000010 10000110100 10000110010 11000010010 11001010000 11110111010 11000010100 10001111010 10100111100 10010111100 10010011110 10111100100 10011110100 10011110010 11110100100 11110010100 11110010010 11011011110 11011110110 11110110110 10101111000 10100011110 10001011110 10111101000 10111100010 11110101000 11110100010 10111011110 10111101110 11101011110 11110101110 11010000100 11010010000 11010011100 1100011101011".split(' ');
const SAMPLE_NUM='6073 7220 4775 8767';
const SAMPLE_NAME='Keerthi Varman';
const MAP_COL={blue:'#5f86cf',gold:'#d4ae5c',pearl:'#8aa0d6'};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ===== graphics helpers ===== */
function unpack(b64){const bin=atob(b64),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a}
const LAND=unpack(MASK.land), IND=unpack(MASK.india);
const bit=(a,i)=>(a[i>>3]>>(7-(i&7)))&1;
function drawMap(cv){
  const mode=cv.dataset.map, col=cv.dataset.col, ctx=cv.getContext('2d'), W=cv.width, H=cv.height;
  ctx.clearRect(0,0,W,H);
  const {cols,rows,step,lat0}=MASK;
  if(mode==='flat'){
    const cw=W/cols, ch=H/rows;
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c; if(!bit(LAND,i))continue;
      const hi=bit(IND,i); ctx.fillStyle=hi?'#8fc4ff':col; ctx.globalAlpha=hi?1:.8;
      ctx.beginPath();ctx.arc((c+.5)*cw,(r+.5)*ch,cw*(hi?.46:.34),0,6.2832);ctx.fill();}
    ctx.globalAlpha=1;return;
  }
  // orthographic globe centred on India
  const R=W*.47,cx=W/2,cy=H/2,l0=78*Math.PI/180,p0=20*Math.PI/180;
  const C=[Math.cos(p0)*Math.cos(l0),Math.cos(p0)*Math.sin(l0),Math.sin(p0)];
  const E=[-Math.sin(l0),Math.cos(l0),0];
  const N=[-Math.sin(p0)*Math.cos(l0),-Math.sin(p0)*Math.sin(l0),Math.cos(p0)];
  const vec=(lon,lat)=>{const a=lon*Math.PI/180,b=lat*Math.PI/180;return[Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]};
  const dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
  const proj=(v,k=1)=>({x:cx+R*k*dot(v,E),y:cy-R*k*dot(v,N),z:dot(v,C)});
  const g=ctx.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);g.addColorStop(0,'#16306a55');g.addColorStop(1,'#07102800');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R,0,6.2832);ctx.fill();
  ctx.strokeStyle='#58a6ff44';ctx.lineWidth=2;ctx.stroke();
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c; if(!bit(LAND,i))continue;
    const p=proj(vec(-180+c*step+step/2,lat0-r*step)); if(p.z<=.03)continue;
    const hi=bit(IND,i), s=R*.0105*(.5+.5*p.z)*(hi?1.45:1);
    ctx.fillStyle=hi?'#9fd0ff':col;ctx.globalAlpha=(hi?1:.55+.45*p.z);
    if(hi){ctx.shadowColor='#58a6ff';ctx.shadowBlur=12}else ctx.shadowBlur=0;
    ctx.beginPath();ctx.arc(p.x,p.y,s,0,6.2832);ctx.fill();}
  ctx.shadowBlur=0;ctx.globalAlpha=1;
  const o=vec(78.5,21.5);
  [[-0.1,51.5],[-74,40.7],[55.3,25.2],[103.8,1.35],[151.2,-33.9],[139.7,35.7],[36.8,-1.3]].forEach(([lo,la])=>{
    const t=vec(lo,la),om=Math.acos(Math.min(1,dot(o,t)));ctx.beginPath();let started=false;
    for(let k=0;k<=40;k++){const f=k/40,a=Math.sin((1-f)*om)/Math.sin(om),b=Math.sin(f*om)/Math.sin(om);
      const v=[0,1,2].map(j=>a*o[j]+b*t[j]),lift=1+.2*Math.sin(Math.PI*f),p=proj(v,lift);
      if(p.z<-.05){started=false;continue}
      started?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);started=true;}
    ctx.strokeStyle='#58a6ffcc';ctx.lineWidth=2;ctx.stroke();
    const e=proj(t);if(e.z>0){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(e.x,e.y,4,0,6.2832);ctx.fill()}});
}
function code128c(digits){
  let d=digits.replace(/\D/g,'');if(d.length%2)d='0'+d;
  const codes=[105];for(let i=0;i<d.length;i+=2)codes.push(+d.slice(i,i+2));
  let sum=105;for(let i=1;i<codes.length;i++)sum+=codes[i]*i;
  codes.push(sum%103,106);return codes.map(c=>BARS[c]).join('');
}
function barcodeSVG(digits){
  const m=code128c(digits);let p='',i=0;
  while(i<m.length){if(m[i]==='1'){let j=i;while(m[j]==='1')j++;p+=`M${i} 0h${j-i}v40h-${j-i}z`;i=j}else i++}
  return `<svg viewBox="-8 0 ${m.length+16} 40" preserveAspectRatio="none" aria-hidden="true"><path d="${p}" fill="currentColor"/></svg>`;
}
function qrSVG(text){
  try{
    const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount();let p='';
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))p+=`M${c} ${r}h1v1h-1z`;
    return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true"><path d="${p}" fill="#050a1c"/></svg>`;
  }catch(e){
    let p='';for(let r=0;r<21;r++)for(let c=0;c<21;c++){const f=(r<7&&c<7)||(r<7&&c>13)||(r>13&&c<7);if(f?(r%6===0||c%6===0||(r%6>1&&r%6<5&&c%6>1&&c%6<5)):((r*7+c*13+r*c)%5<2))p+=`M${c} ${r}h1v1h-1z`}
    return `<svg viewBox="0 0 21 21" aria-hidden="true"><path d="${p}" fill="#050a1c"/></svg>`;
  }
}
function mandala(){
  let s='';
  const ring=(n,r,L,w,fill)=>{for(let i=0;i<n;i++)s+=`<path d="M0 -${r}Q${w} -${r+L/2} 0 -${r+L}Q-${w} -${r+L/2} 0 -${r}Z" transform="rotate(${i*360/n})" fill-opacity="${fill}"/>`};
  ring(36,92,8,3.5,.1);ring(24,76,16,6,.14);ring(18,58,18,7.5,.18);ring(12,40,20,9,.22);ring(8,22,16,8,.3);
  for(let i=0;i<72;i++){const a=i*5*Math.PI/180;s+=`<circle cx="${(86*Math.sin(a)).toFixed(1)}" cy="${(-86*Math.cos(a)).toFixed(1)}" r=".9" fill="currentColor" stroke="none"/>`}
  [98,70,52,34,12].forEach(r=>s+=`<circle r="${r}" fill="none" opacity=".7"/>`);
  for(let i=0;i<12;i++)s+=`<path d="M0 -12L${(Math.sin(i*.5236)*0).toFixed(1)} -34" transform="rotate(${i*30})" opacity=".6"/>`;
  return `<svg viewBox="-102 -102 204 204" fill="currentColor" stroke="currentColor" stroke-width=".7" aria-hidden="true">${s}</svg>`;
}
const NFC_SVG=`<svg viewBox="0 0 16 24" aria-hidden="true"><path d="M3 9.5a4 4 0 0 1 0 5M7 6.500a8.500 8.500 0 0 1 0 11M11 3.500a13 13 0 0 1 0 17"/></svg>`;
const CHIP_SVG=`<svg viewBox="0 0 52 40" aria-hidden="true"><rect x=".5" y=".5" width="51" height="39" rx="6"/><path d="M0 13h14M0 27h14M38 13h14M38 27h14M14 0v9c0 2.500 2 4 4 4h16c2 0 4-1.500 4-4V0M14 40v-9c0-2.500 2-4 4-4h16c2 0 4 1.500 4 4v9M18 13v14M34 13v14"/></svg>`;
const PERSON=`<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.200"/><path d="M4 21c.6-4.800 4-7 8-7s7.400 2.200 8 7z"/></svg>`;
const GLOBE=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500c3 3 3 16.500 0 19M12 2.500c-3 3-3 16.500 0 19"/></svg>`;
const PHONE=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 6.500l2 .5 1 3-1.500 1a7 7 0 0 0 3.500 3.500l1-1.500 3 1 .5 2c-1 1.500-3 2-5 1-3.500-1.500-6.500-4.500-7.500-8-.5-2 0-3.500 2-3.500z"/></svg>`;
const fmtNum=v=>{const d=String(v).replace(/\D/g,'').slice(0,16);return d.replace(/(.{4})(?=.)/g,'$1 ')};
const initials=n=>n.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase()||'MG';

/* ===== card faces ===== */
function front(o){
  const num=fmtNum(o.number||SAMPLE_NUM), name=(o.name||'Your Name').toUpperCase(), digits=num.replace(/\D/g,''), col=MAP_COL[o.theme];
  const qr=`<div class="qr" style="left:{{L}}cqw;top:{{T}}cqw;width:12.5cqw;height:12.5cqw">${qrSVG('MEDGUARDIAN|HID|'+digits)}</div>`;
  if(o.type==='barcode') return `
   <div class="mandala" style="left:40cqw;top:-18cqw;width:92cqw;color:var(--acc);opacity:.2">${mandala()}</div>
   <div class="mark" style="left:5cqw;top:5cqw;width:27cqw"></div>
   <div class="nfc" style="left:89.5cqw;top:5cqw;width:4.4cqw;height:6.6cqw;stroke:var(--acc)">${NFC_SVG}</div>
   <div class="cap" style="left:86cqw;top:12.4cqw;width:11cqw;font-size:2cqw;color:var(--acc)">NFC</div>
   <div class="avatar" style="left:5cqw;top:33.2cqw;width:9cqw;height:9cqw">${PERSON}</div>
   <div class="small" style="left:17cqw;top:33.2cqw;color:var(--fg);opacity:.85;font-size:2.3cqw">Your Card Number</div>
   <div class="num gold-txt" style="left:17cqw;top:36.4cqw;font-size:4.3cqw;${o.theme==='gold'?'':'background:none;color:var(--fg)'}">${num}</div>
   <div class="barcode" style="left:5cqw;top:46cqw;width:60cqw;height:9.5cqw;color:var(--acc)">${barcodeSVG(digits)}</div>
   <div class="small" style="left:5cqw;width:60cqw;top:57.2cqw;text-align:center;color:var(--acc);font-size:2.7cqw">Your Health. Our Guardian.</div>
   ${(o.name||o.live)?`<div class="hold" style="right:6cqw;top:54cqw;font-size:2.3cqw;color:var(--fg);opacity:.8;max-width:30cqw;overflow:hidden;text-overflow:ellipsis">${esc(name)}</div>`:''}`;
  const lines=`<div class="panel-r"></div><div class="strip"></div><div class="vline"></div><div class="hline"></div><div class="spark"></div>`;
  if(o.type==='qr') return `
   <div style="--vx:76%;--hy:66%;position:absolute;inset:0">
   <div class="map" style="left:6cqw;top:5cqw;width:70cqw;height:34cqw;opacity:.6"><canvas data-map="flat" data-col="${col}" width="720" height="285"></canvas></div>
   ${lines}<div class="mark"></div>
   <div class="nfc" style="left:84.2cqw;top:8cqw">${NFC_SVG}</div>
   <div class="ttl" style="top:25.500cqw">Smart <b>Health</b> Card</div>
   <div class="sub" style="top:32cqw;color:var(--acc);letter-spacing:.2em;font-size:2.6cqw">One card. One Health ID.</div>
   <div class="small" style="left:6.4cqw;top:43.600cqw;z-index:6;color:var(--fg);opacity:.75;letter-spacing:.2em;text-transform:uppercase;font-size:1.9cqw">Card number</div>
   <div class="num" style="left:6.4cqw;top:47.4cqw;font-size:4.9cqw;color:var(--fg)">${num}</div>
   ${(o.name||o.live)?`<div class="hold" style="left:6.4cqw;top:56.200cqw;font-size:2.7cqw;color:var(--fg);opacity:.85">${esc(name)}</div>`:''}
   ${qr.replace('{{L}}','81.200').replace('{{T}}','43.200')}
   <div class="cap" style="left:76cqw;width:24cqw;top:56.500cqw;font-size:1.75cqw">Scan for<br>instant access</div></div>`;
  if(o.type==='nfc') return `
   <div style="--vx:80%;--hy:68%;position:absolute;inset:0">
   <div class="panel-r"></div><div class="strip"></div><div class="vline"></div><div class="hline"></div><div class="spark"></div>
   <div class="mark"></div>
   <div class="chip" style="left:6.4cqw;top:23cqw">${CHIP_SVG}</div>
   <div class="nfc" style="left:85.800cqw;top:9cqw;width:9cqw;height:13.500cqw">${NFC_SVG}</div>
   <div class="cap" style="left:80cqw;width:20cqw;top:25cqw;color:var(--acc)">NFC</div>
   <div class="cap" style="left:80cqw;width:20cqw;top:48cqw;font-size:2cqw">Tap to<br>identify</div>
   <div class="ttl" style="top:47cqw;font-size:4cqw">Smart <b>Health</b> Card</div>
   <div class="hold" style="left:6.4cqw;top:55cqw;font-size:3.5cqw;color:var(--fg)">${esc(name)}</div></div>`;
  return `
   <div style="--vx:76%;--hy:66%;position:absolute;inset:0">
   <div class="map" style="left:30cqw;top:2.500cqw;width:38cqw;height:38cqw"><canvas data-map="globe" data-col="${col}" width="640" height="640"></canvas></div>
   ${lines}<div class="mark"></div>
   <div class="chip" style="left:6.4cqw;top:23cqw">${CHIP_SVG}</div>
   <div class="nfc" style="left:84.200cqw;top:8cqw">${NFC_SVG}</div>
   <div class="small" style="left:6.4cqw;top:43.600cqw;color:var(--acc);letter-spacing:.24em;text-transform:uppercase;font-weight:700;font-size:2cqw">Smart Health Card</div>
   <div class="num" style="left:6.4cqw;top:47.200cqw;font-size:4.9cqw;color:var(--fg)">${num}</div>
   <div class="hold" style="left:6.4cqw;top:56cqw;font-size:3cqw;color:var(--fg);max-width:66cqw;overflow:hidden;text-overflow:ellipsis">${esc(name)}</div>
   ${qr.replace('{{L}}','81.200').replace('{{T}}','43.200')}
   <div class="cap" style="left:76cqw;width:24cqw;top:56.500cqw;font-size:1.75cqw">Scan for<br>instant access</div></div>`;
}
function back(o){
  if(o.theme==='gold') return `
   <div class="mandala" style="left:-5cqw;top:14cqw;width:100cqw;color:var(--acc);opacity:.9">${mandala()}</div>
   <div class="mark" style="left:66cqw;top:5cqw;width:28cqw"></div>
   <div class="contact" style="left:5cqw;bottom:5cqw;color:var(--fg)">${GLOBE}<span>www.medguardian.in</span></div>
   <div class="contact" style="right:5cqw;bottom:5cqw;color:var(--fg)">${PHONE}<span>1800 123 4567</span></div>`;
  return `
   <div style="position:absolute;left:0;right:0;top:7cqw;height:11cqw;background:#02040a;z-index:2;${o.theme==='pearl'?'background:#0b246b':''}"></div>
   <div class="mark" style="left:6.4cqw;top:23cqw;width:26cqw"></div>
   <div class="sub" style="left:6.4cqw;top:42cqw;color:var(--acc);letter-spacing:.22em;font-size:2.6cqw">One card. One Health ID.</div>
   <div class="contact" style="left:6.4cqw;bottom:6cqw;color:var(--fg)">${GLOBE}<span>www.medguardian.in</span></div>
   <div class="contact" style="right:6.4cqw;bottom:6cqw;color:var(--fg)">${PHONE}<span>1800 123 4567</span></div>
   <div class="finep" style="top:56cqw;display:none"></div>`;
}
function cardHTML(o){
  return `<div class="card3d t-${o.theme}" data-type="${o.type}" data-theme="${o.theme}" tabindex="0" aria-label="${esc(o.label||'Med Guardian card')}. Press Enter to flip.">
   <div class="shadow"></div>
   <div class="tilt"><div class="flip">
    <div class="face front">${front(o)}<div class="glare"></div></div>
    <div class="face back">${back(o)}<div class="glare"></div></div>
   </div></div></div>`;
}
function hydrate(root){$$('canvas[data-map]',root).forEach(drawMap)}
function enhance(card,guard){
  const tilt=$('.tilt',card);
  const flip=()=>{if(guard&&guard())return;card.classList.toggle('flipped')};
  card.addEventListener('click',flip);
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.classList.toggle('flipped')}});
  card.addEventListener('pointermove',e=>{
    
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    tilt.classList.add('live');tilt.style.transform=`rotateY(${(x-.5)*22}deg) rotateX(${(.5-y)*18}deg)`;
    card.style.setProperty('--gx',x*100+'%');card.style.setProperty('--gy',y*100+'%');
    $$('.glare',card).forEach(g=>{g.style.setProperty('--gx',x*100+'%');g.style.setProperty('--gy',y*100+'%')});
  });
  card.addEventListener('pointerleave',()=>{tilt.classList.remove('live');tilt.style.transform=''});
}
function mountCard(host,o,guard){host.innerHTML=cardHTML(o);const c=$('.card3d',host);hydrate(c);enhance(c,guard);return c}
/* ===== card content ===== */
const CARDS=[
 {"type": "barcode", "theme": "gold", "name": "Barcode Card", "full": "Med Guardian Barcode Card", "tag": "Identify your Health ID.", "desc": "Your Health ID is identified through compatible barcode scanners.", "chips": ["Barcode identification", "Unique Health ID", "Consent-based access"], "blocks": [{"h": "Key features", "t": "ul", "i": ["Barcode functionality", "Unique Health ID number", "Access controlled by authentication and consent"]}, {"h": "How it works", "t": "ol", "i": ["Scan the barcode with a compatible scanner.", "Complete authentication.", "Approve the requested information.", "The authorised doctor reviews the permitted information."]}, {"h": "Good to know", "t": "p", "x": "Registration: pre-register, receive confirmation, then activate your card when it is issued.", "n": "A card scan alone does not grant access to medical records."}], "foot": "Med Guardian — Every Second Counts."},
 {"type": "qr", "theme": "blue", "name": "QR Health ID Card", "full": "Med Guardian QR Health ID Card", "tag": "Scan your card.", "desc": "Scan your card using a compatible smartphone or registered device.", "chips": ["QR code scanning", "Unique Health ID", "Consent-based access"], "blocks": [{"h": "Key features", "t": "ul", "i": ["QR functionality", "Unique Health ID number", "Access controlled by authentication and consent"]}, {"h": "How it works", "t": "ol", "i": ["Scan the QR code with a compatible smartphone or registered device.", "Complete authentication.", "Approve the requested information.", "The authorised doctor reviews the permitted information."]}, {"h": "Good to know", "t": "p", "x": "Registration: pre-register, receive confirmation, then activate your card when it is issued.", "n": "A card scan alone does not grant access to medical records."}], "foot": "Med Guardian — Every Second Counts."},
 {"type": "nfc", "theme": "blue", "name": "NFC Smart Health ID Card", "full": "Med Guardian NFC Smart Health ID Card", "tag": "Tap your card.", "desc": "Tap your Smart Health ID Card on a compatible NFC-enabled device.", "chips": ["NFC tap", "Unique Health ID", "Consent-based access"], "blocks": [{"h": "Key features", "t": "ul", "i": ["NFC availability", "Unique Health ID number", "Access controlled by authentication and consent"]}, {"h": "How it works", "t": "ol", "i": ["Tap the card on a compatible NFC-enabled device.", "Complete authentication.", "Approve the requested information.", "The authorised doctor reviews the permitted information."]}, {"h": "Good to know", "t": "p", "x": "Registration: pre-register, receive confirmation, then activate your card when it is issued.", "n": "An NFC tap alone does not grant access to medical records."}], "foot": "Med Guardian — Every Second Counts."},
 {"type": "health", "theme": "blue", "name": "Health ID Card", "full": "Med Guardian Smart Health ID Card", "tag": "One Health ID. More organised healthcare.", "desc": "A unique Health ID that helps identify and connect to available records through the configured platform.", "chips": ["One Health ID", "Organised information", "Patient consent"], "blocks": [{"h": "Key features", "t": "ul", "i": ["Prescriptions", "Laboratory and imaging reports", "Medical history and allergies", "Medication information", "Hospital records", "Emergency profile"]}, {"h": "How it works", "t": "ol", "i": ["Present your card or QR code at a participating provider.", "Complete authentication.", "Approve the requested information.", "The authorised doctor reviews the permitted information."]}, {"h": "Good to know", "t": "p", "x": "The card does not physically store your medical history.", "n": "Record availability depends on patient uploads, authorised hospital integrations and participating providers."}], "foot": "Med Guardian — Every Second Counts."}
];
const blockHTML=b=>`<div class="blk"><h4>${esc(b.h)}</h4>${b.t==='p'?`<p>${esc(b.x)}</p>`:`<${b.t}>${b.i.map(x=>`<li>${esc(x)}</li>`).join('')}</${b.t}>`}${b.n?`<div class="note">${esc(b.n)}</div>`:''}</div>`;

/* ===== toast ===== */
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),3200)}

/* ===== carousel ===== */
let cur=0,moved=false;
const stage=$('#stage'),N=CARDS.length;
const sample={name:SAMPLE_NAME,number:SAMPLE_NUM};
function buildStage(){
  stage.innerHTML='';
  CARDS.forEach((c,i)=>{
    const s=document.createElement('div');s.className='slide';s.setAttribute('role','group');s.setAttribute('aria-roledescription','slide');s.setAttribute('aria-label',`${i+1} of ${N}`);
    stage.appendChild(s);mountCard(s,{...sample,type:c.type,theme:c.theme,label:c.full},()=>moved);
    c.type==='barcode'&&0;
  });
  $('#dots').innerHTML=CARDS.map((c,i)=>`<button type="button" role="tab" aria-label="${esc(c.name)}" data-i="${i}"></button>`).join('');
  $$('#dots button').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.i)));
}
function offsets(){$$('.slide',stage).forEach((s,i)=>{let o=((i-cur)%N+N)%N;if(o>N/2)o-=N;if(o===2)o=2;s.dataset.off=o;s.setAttribute('aria-hidden',o!==0);$('.card3d',s).tabIndex=o===0?0:-1;if(o!==0)$('.card3d',s).classList.remove('flipped')})}
function renderInfo(anim){
  const c=CARDS[cur],info=$('#info');
  info.innerHTML=`<div class="count">Card ${cur+1} of ${N}</div><h3>${esc(c.name)}</h3><div class="tag">${esc(c.tag)}</div><p class="desc">${esc(c.desc)}</p>
   <div class="chips">${c.chips.map(x=>`<span>${esc(x)}</span>`).join('')}</div>
   <div class="btns"><button class="btn btn-primary" id="seeMore" type="button" aria-expanded="false" aria-controls="more">See more</button><button class="btn btn-ghost" id="flipBtn" type="button">Flip card</button></div>`;
  if(anim){info.classList.remove('swap');void info.offsetWidth;info.classList.add('swap')}
  $('#seeMore').addEventListener('click',()=>toggleMore());
  $('#flipBtn').addEventListener('click',()=>$('.slide[data-off="0"] .card3d').classList.toggle('flipped'));
  $('#stageFrame').dataset.theme=c.theme;
  $('#cards').classList.toggle('gold-mode',c.theme==='gold');
  $$('#dots button').forEach((b,i)=>b.setAttribute('aria-current',i===cur));
}
function toggleMore(force){
  const m=$('#more'),open=force??!m.classList.contains('open'),c=CARDS[cur];
  if(open){$('#moreIn').innerHTML=c.blocks.map(blockHTML).join('')+`<div class="more-foot">${esc(c.full)}<span>${esc(c.foot)}</span></div>`}
  m.classList.toggle('open',open);
  const b=$('#seeMore');if(b){b.textContent=open?'See less':'See more';b.setAttribute('aria-expanded',open)}
  if(open)setTimeout(()=>m.scrollIntoView({behavior:'smooth',block:'nearest'}),250);
}
function go(i){
  const n=((i%N)+N)%N;if(n===cur)return;
  const wasOpen=$('#more').classList.contains('open');cur=n;
  offsets();renderInfo(true);
  if(wasOpen){toggleMore(false)}
}
$('#prevBtn').addEventListener('click',()=>go(cur-1));
$('#nextBtn').addEventListener('click',()=>go(cur+1));
$('#cards').addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
(()=>{let x0=null,y0=0;
 stage.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;moved=false});
 stage.addEventListener('pointermove',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>12)moved=true});
 stage.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){go(cur+(dx<0?1:-1))}setTimeout(()=>moved=false,50)});
 stage.addEventListener('pointercancel',()=>{x0=null;moved=false});
})();
buildStage();offsets();renderInfo(false);

/* ===== hero + auth card ===== */
mountCard($('#heroCard'),{type:'health',theme:'blue',...sample,label:'Sample Med Guardian Health ID card'});
$('#heroCard .card3d').style.setProperty('--cw','min(470px,100%)');
$('#heroCard').classList.add('float');
$('#heroCard').style.width='min(470px,100%)';

/* ===== builder ===== */
const bf=$('#builderForm'),bst={type:'barcode',theme:'blue'};
const rnd=()=>fmtNum(String(Math.floor(Math.random()*9000)+1000)+Array.from({length:12},()=>Math.floor(Math.random()*10)).join(''));
let bCard;
function renderBuilder(keepFlip){
  const flipped=keepFlip&&bCard&&bCard.classList.contains('flipped');
  bCard=mountCard($('#builderCard'),{type:$('input[name=ctype]:checked').value,theme:$('input[name=cfin]:checked').value,name:$('#bName').value.trim(),number:$('#bNum').value||SAMPLE_NUM,label:'Your sample card'});
  $('#builderCard .card3d').style.setProperty('--cw','min(470px,100%)');$('#builderCard').style.width='min(470px,100%)';
  if(flipped)bCard.classList.add('flipped');
}
$('#bNum').value=SAMPLE_NUM;$('#bName').value='';
let rt;const redraw=()=>{clearTimeout(rt);rt=setTimeout(()=>renderBuilder(true),120)};
$('#bName').addEventListener('input',redraw);
$('#bNum').addEventListener('input',e=>{e.target.value=fmtNum(e.target.value);redraw()});
$$('input[name=ctype],input[name=cfin]').forEach(r=>r.addEventListener('change',()=>renderBuilder(true)));
$('#shuffle').addEventListener('click',()=>{$('#bNum').value=rnd();renderBuilder(true)});
$('#bFlip').addEventListener('click',()=>bCard&&bCard.classList.toggle('flipped'));
$('#resetBtn').addEventListener('click',()=>{bf.reset();$('#bNum').value=SAMPLE_NUM;prefillName();renderBuilder()});
bf.addEventListener('submit',e=>{e.preventDefault();
  const d={name:$('#bName').value.trim(),number:$('#bNum').value,type:$('input[name=ctype]:checked').value,theme:$('input[name=cfin]:checked').value,at:Date.now()};
  if(!d.name){$('#bName').classList.add('bad');$('#bName').focus();toast('Add the name for your card first.');return}
  $('#bName').classList.remove('bad');
  try{localStorage.setItem('mg_sample_card',JSON.stringify(d))}catch(_){}
  toast('Sample saved in this browser.');$('#saveHint').textContent='Saved: '+d.name+' · '+d.type+' · '+d.theme+'. It stays in this browser only.';
});
$('#bName').addEventListener('input',()=>$('#bName').classList.remove('bad'));
try{const sv=JSON.parse(localStorage.getItem('mg_sample_card')||'null');if(sv){$('#bName').value=sv.name||'';$('#bNum').value=sv.number||SAMPLE_NUM;const t=$(`input[name=ctype][value=${sv.type}]`),f=$(`input[name=cfin][value=${sv.theme}]`);t&&(t.checked=true);f&&(f.checked=true)}}catch(_){}
renderBuilder();

/* ===== in-page card booking with review step ===== */
(function(){
 const f=$('#bookForm');if(!f)return;
 const TO='medguardian2026@gmail.com',M=$('#bkModal');
 const TN={barcode:'Barcode',qr:'QR',nfc:'NFC',health:'Health ID'},FN={blue:'Midnight blue',gold:'Black & gold',pearl:'Pearl & navy'};
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const d=new Date();$('#kDob').max=d.toISOString().slice(0,10);
 const F=['kName','kPhone','kHosp1','kHosp2','kEmail','kDob','kAddr','kCity','kState','kPin'];
 F.forEach(id=>$('#'+id).addEventListener('input',()=>{$('#'+id).classList.remove('bad');$('#'+id+'E').textContent=''}));
 $('#kPhone').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 $('#kPin').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,6));
 function val(){
  const v={name:$('#kName').value.trim(),phone:$('#kPhone').value.trim(),email:$('#kEmail').value.trim(),dob:$('#kDob').value,addr:$('#kAddr').value.trim(),city:$('#kCity').value.trim(),state:$('#kState').value.trim(),pin:$('#kPin').value.trim(),qty:$('#kQty').value,h1:$('#kHosp1').value.trim(),h2:$('#kHosp2').value.trim(),
   cardName:$('#bName').value.trim(),cardNum:$('#bNum').value,type:$('input[name=ctype]:checked').value,theme:$('input[name=cfin]:checked').value};
  const e={};
  if(v.h1.length<3)e.kHosp1='Enter the name of your nearby hospital.';
  if(v.name.length<2)e.kName='Enter your full name.';
  if(!/^[6-9]\d{9}$/.test(v.phone))e.kPhone='Enter a valid 10-digit WhatsApp mobile number.';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email))e.kEmail='Enter a valid email address.';
  if(!v.dob||v.dob>d.toISOString().slice(0,10))e.kDob='Enter your date of birth.';
  if(v.addr.length<8)e.kAddr='Enter your full delivery address.';
  if(v.city.length<2)e.kCity='Enter your city.';
  if(v.state.length<2)e.kState='Enter your state.';
  if(!/^[1-9]\d{5}$/.test(v.pin))e.kPin='Enter a valid 6-digit PIN code.';
  return {v,e};
 }
 const fmtD=s=>{if(!s)return'-';const[y,m,dd]=s.split('-');return dd+'/'+m+'/'+y};
 let cur=null;
 f.addEventListener('submit',ev=>{ev.preventDefault();
  if($('#kHp').value)return;
  const {v,e}=val();F.forEach(id=>{$('#'+id).classList.toggle('bad',!!e[id]);$('#'+id+'E').textContent=e[id]||''});
  if(!v.cardName){$('#bName').classList.add('bad');$('#bName').scrollIntoView({behavior:'smooth',block:'center'});toast('Add the name for your card first.');return}
  const first=F.find(id=>e[id]);if(first){$('#'+first).focus();return}
  cur=v;
  const row=(k,x)=>`<dt>${k}</dt><dd>${esc(x)}</dd>`;
  $('#bkmList').innerHTML=`<div class="sec">Card design</div>${row('Name on card',v.cardName.toUpperCase())}${row('Card number',v.cardNum)}${row('Card type',TN[v.type])}${row('Finish',FN[v.theme])}${row('Quantity',v.qty)}<div class="sec">Your details</div>${row('Full name',v.name)}${row('Mobile (WhatsApp)',v.phone)}${row('Primary hospital',v.h1)}${row('Second hospital',v.h2||'Not given')}${row('Email',v.email)}${row('Date of birth',fmtD(v.dob))}<div class="sec">Delivery address</div>${row('Address',v.addr)}${row('City',v.city)}${row('State',v.state)}${row('PIN code',v.pin)}`;
  try{const c=mountCard($('#bkmCard'),{type:v.type,theme:v.theme,name:v.cardName,number:v.cardNum,label:'Your card'});const k=$('#bkmCard .card3d');k&&k.style.setProperty('--cw','min(340px,100%)');$('#bkmCard').style.width='min(340px,100%)'}catch(_){}
  $('#kSure').checked=false;$('#kAgree').checked=false;$('#kSureE').textContent='';
  $('#bkReviewV').hidden=false;$('#bkDoneV').hidden=true;M.hidden=false;document.body.style.overflow='hidden';$('#kEdit').focus();
 });
 const close=()=>{M.hidden=true;document.body.style.overflow=''};
 $('#kEdit').addEventListener('click',()=>{close();$('#kName').focus()});
 M.addEventListener('click',e=>{if(e.target===M&&$('#bkDoneV').hidden)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!M.hidden)close()});
 $('#kConfirm').addEventListener('click',async()=>{
  if(!$('#kSure').checked){$('#kSureE').textContent='Please tick to confirm all details are correct.';return}
  if(!$('#kAgree').checked){$('#kSureE').textContent='Please agree so we can contact you about this booking.';return}
  const v=cur,ref='MG-'+Date.now().toString(36).toUpperCase().slice(-6),btn=$('#kConfirm');
  btn.disabled=true;btn.textContent='Sending…';
  const body=`Booking ref: ${ref}\n\nCARD\nName on card: ${v.cardName}\nCard number: ${v.cardNum}\nType: ${TN[v.type]}\nFinish: ${FN[v.theme]}\nQuantity: ${v.qty}\n\nCUSTOMER\nFull name: ${v.name}\nMobile (WhatsApp): ${v.phone}\nPrimary hospital: ${v.h1}\nSecond hospital: ${v.h2||'Not given'}\nEmail: ${v.email}\nDate of birth: ${fmtD(v.dob)}\n\nDELIVERY\n${v.addr}\n${v.city}, ${v.state} - ${v.pin}`;
  let sent=false;
  try{const r=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:'Card booking '+ref+': '+v.name,_template:'table',_captcha:'false',booking_ref:ref,name_on_card:v.cardName,card_number:v.cardNum,card_type:TN[v.type],finish:FN[v.theme],quantity:v.qty,full_name:v.name,mobile_whatsapp:v.phone,email:v.email,date_of_birth:fmtD(v.dob),address:v.addr,city:v.city,state:v.state,pin_code:v.pin})});sent=r.ok}catch(_){}
  if(!sent){const a=document.createElement('a');a.href=`mailto:${TO}?subject=${encodeURIComponent('Card booking '+ref)}&body=${encodeURIComponent(body)}`;document.body.appendChild(a);a.click();a.remove()}
  try{localStorage.setItem('mg_last_booking',JSON.stringify({ref,at:Date.now(),name:v.name,card:v.cardName}))}catch(_){}
  btn.disabled=false;btn.textContent='Confirm booking';
  $('#bkDoneV').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.500 12.500l3 3 6-7"/></svg><h3>Booking confirmed</h3><div class="ref">${ref}</div><p class="hint">Thank you, ${esc(v.name)}. ${sent?'We have received your booking':'Your email app has opened with the booking. Please press send to complete it'}. The Med Guardian team will contact you at ${esc(v.phone)} or ${esc(v.email)}.</p><div class="bkm-act" style="justify-content:center"><button class="btn btn-dark" type="button" id="kDone">Done</button></div>`;
  $('#bkReviewV').hidden=true;$('#bkDoneV').hidden=false;
  $('#kDone').addEventListener('click',()=>{close();f.reset()});
 });
})();



/* =====================================================================
   NEW SECTIONS: ecosystem, pipeline, emergency, field, security, stakeholders
   ===================================================================== */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ===== accounts (Spring Boot backend + browser token storage) ===== */
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}},del(k){try{localStorage.removeItem(k)}catch(_){}}};
let mem={users:{},session:null};
const users=()=>store.get('mg_users',mem.users),session=()=>getStoredSession()||mem.session;
const isIn=()=>{const s=session();return !!(s&&(s.token||getStoredToken()))};
const firstName=n=>(n||'').trim().split(/\s+/)[0]||'';
function applySession(){
  const s=session(),on=isIn();
  const displayName=on?(s.fullName||s.name||''):'';
  document.body.classList.toggle('is-in',on);document.documentElement.classList.toggle('is-in',on);$('.top').classList.toggle('is-in',on);
  if(on){const f=firstName(displayName);$('#whoName').textContent='Welcome back, '+f;$('#whoIni').textContent=initials(displayName);$('#welcomeLine').textContent='Welcome back, '+f;$('#logoutBtn').setAttribute('aria-label','Log out '+displayName)}
  else{$('#welcomeLine').textContent="Welcome to Med Guardian";$('#whoName').textContent=''}
  prefillName();
}
function prefillName(){const s=session();const n=s&&(s.fullName||s.name);if(isIn()&&n&&!$('#bName').value){$('#bName').value=n;renderBuilder(true)}}

/* ===== auth overlay ===== */
const auth=$('#auth');let gated=false,authTab='register',lastFocus=null,gateT=null,preview=null;
const GATE_SECONDS=30;
const HEAD={register:['Your health. Our guardian.','Create a free account to continue exploring the cards and to design your own sample.'],login:['Welcome back.','Log in to unlock the full site and carry on where you left off.']};
function setPreviewName(n){if(!preview)return;const v=(n||'').slice(0,26);$$('.hold',preview).forEach(h=>{h.textContent=(v||'Your Name').toUpperCase();h.classList.toggle('ph',!v)})}
const ENVELOPE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
function setPreviewEmail(v){
  if(!preview)return;const m=$('.mail',preview);if(!m)return;
  const t=(v||'').trim().slice(0,40);$('.mt',m).textContent=t||'yourname@gmail.com';m.classList.toggle('ph',!t);
}
function previewNameFor(tab){
  if(tab==='register')return $('#rName').value.trim();
  const u=users()[$('#lEmail').value.trim().toLowerCase()];return u?u.name:'';
}
function mountPreview(tab){
  const host=$('#authCard');
  preview=mountCard(host,{type:tab==='register'?'health':'nfc',theme:'blue',...sample,name:'',live:true,label:'Live preview of your Med Guardian card'});
  host.style.width='min(400px,100%)';preview.style.setProperty('--cw','min(400px,100%)');preview.classList.add('swapin');
  setPreviewName(previewNameFor(tab));
  const fr=$('.face.front',preview);
  if(fr){const m=document.createElement('div');m.className='mail ph';m.innerHTML=ENVELOPE+'<span class="mt">yourname@gmail.com</span>';fr.appendChild(m)}
  setPreviewEmail(tab==='register'?$('#rEmail').value:$('#lEmail').value);
  $('#liveHint').textContent=tab==='register'?'Live preview. Type your name and email.':'Live preview. Type your Gmail address.';
}
function setTab(t){
  const reg=t==='register';authTab=t;
  $('#fReg').hidden=!reg;$('#fLog').hidden=reg;$('#fForgot').hidden=true;
  $('#tabReg').setAttribute('aria-selected',reg);$('#tabLog').setAttribute('aria-selected',!reg);
  $('#tabReg').tabIndex=reg?0:-1;$('#tabLog').tabIndex=reg?-1:0;
  $('#authHead').textContent=HEAD[t][0];$('#authSub').textContent=HEAD[t][1];
  mountPreview(t);
}
function openAuth(tab,gate){
  const wasOpen=auth.classList.contains('show');
  if(!wasOpen)lastFocus=document.activeElement;
  gated=!!gate;auth.classList.toggle('gated',gated);
  if(!wasOpen||tab!==authTab||!preview)setTab(tab);
  auth.classList.add('show');document.documentElement.classList.add('locked');auth.scrollTop=0;
  $$('header.top,main,footer,.skip').forEach(e=>e.inert=true);
  if(gate)history.replaceState(null,'','#'+tab);
  setTimeout(()=>{const f=tab==='register'?$('#rName'):($('#lEmail').value?$('#lPass'):$('#lEmail'));f&&f.focus({preventScroll:true})},80);
}
function hideAuth(){
  auth.classList.remove('show','gated');document.documentElement.classList.remove('locked');gated=false;
  $$('header.top,main,footer,.skip').forEach(e=>e.inert=false);
  if(/^#(login|register)$/.test(location.hash))history.replaceState(null,'','#home');
  if(lastFocus&&lastFocus.focus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true});
}
function closeAuth(){if(gated&&!isIn())return;hideAuth()}
$('#authClose').addEventListener('click',closeAuth);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&auth.classList.contains('show'))closeAuth()});
$('#tabReg').addEventListener('click',()=>{setTab('register');history.replaceState(null,'','#register')});
$('#tabLog').addEventListener('click',()=>{setTab('login');history.replaceState(null,'','#login')});
$('.tabs').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const t=authTab==='register'?'login':'register';setTab(t);history.replaceState(null,'','#'+t);$(t==='register'?'#tabReg':'#tabLog').focus()}});
$('#lEmail').addEventListener('input',()=>{if(authTab==='login')setPreviewEmail($('#lEmail').value)});
$('#rEmail').addEventListener('input',()=>{if(authTab==='register')setPreviewEmail($('#rEmail').value)});
$('#authFlip').addEventListener('click',()=>preview&&preview.classList.toggle('flipped'));
$('#rName').addEventListener('input',()=>{if(authTab==='register')setPreviewName($('#rName').value.trim())});
$('#lEmail').addEventListener('input',()=>{if(authTab==='login'){const n=previewNameFor('login');setPreviewName(n);$('#authHead').textContent=n?'Welcome back, '+firstName(n)+'.':HEAD.login[0]}});
/* pointer-reactive glare + parallax on the left panel */
(()=>{
  const art=$('#authArt'),wrap=$('#authCardWrap'),orb=$('.a-orbit',art);if(RM)return;
  art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
    art.style.setProperty('--gx',px*100+'%');art.style.setProperty('--gy',py*100+'%');
    wrap.style.setProperty('--ary',((px-.5)*14).toFixed(2)+'deg');wrap.style.setProperty('--arx',((.5-py)*10).toFixed(2)+'deg');
    orb.style.setProperty('--ox',((py-.5)*-16)+'deg');orb.style.setProperty('--oz',((px-.5)*30)+'deg')},{passive:true});
  art.addEventListener('pointerleave',()=>{wrap.style.setProperty('--ary','0deg');wrap.style.setProperty('--arx','0deg')});
})();
function route(){
  const h=location.hash;
  if(h==='#login'||h==='#register'){if(isIn()){hideAuth();return}openAuth(h==='#login'?'login':'register',gated)}
  else if(auth.classList.contains('show')&&!gated)hideAuth();
}
window.addEventListener('hashchange',route);
$$('[data-show]').forEach(b=>b.addEventListener('click',()=>{const i=$('#'+b.dataset.show),sh=i.type==='password';i.type=sh?'text':'password';b.textContent=sh?'Hide':'Show';b.setAttribute('aria-pressed',sh)}));

const setErr=(id,m)=>{const e=$('#'+id+'E');if(e)e.textContent=m||'';const i=$('#'+id);if(i){i.classList.toggle('bad',!!m);i.setAttribute('aria-invalid',!!m);if(e&&m)i.setAttribute('aria-describedby',id+'E')}};
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function finishAuth(s,msg){
  mem.session=s;clearTimeout(gateT);applySession();
  hideAuth();
  history.replaceState(null,'','#home');
  window.dispatchEvent(new CustomEvent('mg-auth-change',{detail:{session:s,message:msg}}));
  scrollTo({top:0,behavior:RM?'auto':'smooth'});
  document.body.classList.add('just-in');setTimeout(()=>document.body.classList.remove('just-in'),1800);
  toast(msg);
}
$('#fReg').addEventListener('submit',async e=>{
  e.preventDefault();
  const name=$('#rName').value.trim(),email=$('#rEmail').value.trim().toLowerCase(),p=$('#rPass').value,p2=$('#rPass2').value,ag=$('#rAgree').checked;
  let bad=false;const chk=(id,m)=>{setErr(id,m);if(m)bad=true};
  chk('rName',name.length<2?'Enter your full name.':'');
  chk('rEmail',!emailOk(email)?'Enter a valid email address.':'');
  chk('rPass',p.length<8?'Use at least 8 characters.':'');
  chk('rPass2',p2!==p?'Passwords do not match.':'');
  $('#rAgreeE').textContent=ag?'':'Please accept to continue.';if(!ag)bad=true;
  const msg=$('#rMsg');msg.classList.remove('show','ok');msg.textContent='';
  if(bad){const f=$('.bad',$('#fReg'));f&&f.focus();return}
  const btn=$('#rSubmit');if(btn){btn.disabled=true;btn.textContent='Creating account...'}
  try{
    const res=await registerUser({fullName:name,email,password:p,confirmPassword:p2});
    e.target.reset();
    /* registration done: move on to the login page with the email filled in */
    setTab('login');history.replaceState(null,'','#login');
    $('#lEmail').value=res.email||email;setPreviewName(res.fullName||name);setPreviewEmail(res.email||email);$('#authHead').textContent='Welcome, '+firstName(res.fullName||name)+'.';
    const lm=$('#lMsg');lm.textContent=res.message||'Account created. Log in to continue.';lm.classList.add('show','ok');
    toast(res.message||'Account created. Please log in.');
    setTimeout(()=>$('#lPass').focus(),80);
  }catch(err){
    if(err.fieldErrors){
      if(err.fieldErrors.fullName)setErr('rName',err.fieldErrors.fullName);
      if(err.fieldErrors.email)setErr('rEmail',err.fieldErrors.email);
      if(err.fieldErrors.password)setErr('rPass',err.fieldErrors.password);
      if(err.fieldErrors.confirmPassword)setErr('rPass2',err.fieldErrors.confirmPassword);
    }
    msg.textContent=err.message||'Registration failed. Please check your details.';
    msg.classList.add('show');
  }finally{
    if(btn){btn.disabled=false;btn.textContent='Create account'}
  }
});
$('#fLog').addEventListener('submit',async e=>{
  e.preventDefault();
  const email=$('#lEmail').value.trim().toLowerCase(),p=$('#lPass').value;
  setErr('lEmail',emailOk(email)?'':'Enter a valid email address.');setErr('lPass',p?'':'Enter your password.');
  const msg=$('#lMsg');msg.classList.remove('show','ok');msg.textContent='';
  if(!emailOk(email)||!p)return;
  const btn=$('#lSubmit');if(btn){btn.disabled=true;btn.textContent='Logging in...'}
  try{
    const res=await loginUser({email,password:p});
    const saved=saveAuthSession({token:res.token,expiresAt:res.expiresAt,fullName:res.fullName,email:res.email});
    msg.textContent=res.message||'Login successful';
    msg.classList.add('show','ok');
    e.target.reset();
    finishAuth(saved,res.message||'Welcome back, '+firstName(res.fullName)+'.');
  }catch(err){
    if(err.fieldErrors){
      if(err.fieldErrors.email)setErr('lEmail',err.fieldErrors.email);
      if(err.fieldErrors.password)setErr('lPass',err.fieldErrors.password);
    }
    msg.textContent=err.message||'Email or password is incorrect.';
    msg.classList.add('show');
  }finally{
    if(btn){btn.disabled=false;btn.textContent='Log in'}
  }
});
/* ===== forgot password (requires backend endpoint) ===== */
function showForgot(){
  setTab('login');$('#fLog').hidden=true;$('#fForgot').hidden=false;
  $('#authHead').textContent='Reset your password.';$('#authSub').textContent='Password reset is managed by the Med Guardian backend.';
  const le=$('#lEmail').value.trim();if(le)$('#fEmail').value=le;
  $('#fMsg').classList.remove('show','ok');setTimeout(()=>$(le?'#fPass':'#fEmail').focus(),60);
}
$('#forgotBtn').addEventListener('click',showForgot);
$('#fBack').addEventListener('click',e=>{e.preventDefault();setTab('login');$('#lEmail').focus()});
$('#fForgot').addEventListener('submit',async e=>{
  e.preventDefault();
  const msg=$('#fMsg');
  msg.textContent='Password reset is not available on the current backend API yet.';
  msg.classList.remove('ok');msg.classList.add('show');
});
function performLogout(toastMessage){
  clearAuthSession();mem.session=null;applySession();armGate();
  window.dispatchEvent(new CustomEvent('mg-auth-change',{detail:{session:null,message:''}}));
  toast(toastMessage||'You are logged out.');
}
$('#logoutBtn').addEventListener('click',()=>performLogout('You are logged out.'));
window.addEventListener('mg-auth-change',e=>{
  const detail=e&&e.detail||{};
  if(detail.session===null){mem.session=null;applySession();armGate();if(detail.logoutToast)toast(detail.logoutToast)}
  else if(detail.session){mem.session=detail.session;clearTimeout(gateT);applySession()}
});
/* ===== delete account (requires backend endpoint) ===== */
(function(){
 const dm=$('#delModal'),dP=$('#dPass'),dC=$('#dConfirm'),dE=$('#dErr'),perm=$('#dPerm');let last=null;
 const err=m=>{dE.textContent=m||'';dE.classList.toggle('show',!!m)};
 function open(){if(!isIn())return;dP.value='';dC.value='';perm.disabled=true;err('');last=document.activeElement;dm.hidden=false;document.body.style.overflow='hidden';setTimeout(()=>dP.focus(),50)}
 function close(){dm.hidden=true;document.body.style.overflow='';last&&last.focus&&last.focus()}
 $('#delOpen').addEventListener('click',open);
 $('#delOpenM').addEventListener('click',()=>{$('#navLinks').classList.remove('open');open()});
 $('#dCancel').addEventListener('click',close);
 dm.addEventListener('click',e=>{if(e.target===dm)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dm.hidden)close()});
 dC.addEventListener('input',()=>{perm.disabled=dC.value.trim()!=='DELETE'});
 $('#dSoft').addEventListener('click',()=>{err('Account deletion is not available on the current backend API yet.')});
 perm.addEventListener('click',()=>{err('Account deletion is not available on the current backend API yet.')});
})();


/* ===== 30-second gate on the landing page ===== */
function armGate(){
  clearTimeout(gateT);
  gateT=setTimeout(()=>{if(!isIn())openAuth(auth.classList.contains('show')?authTab:'register',true)},GATE_SECONDS*1000);
}
armGate();

/* ===== demo request form (to medguardian2026@gmail.com) ===== */
(function(){
  const f=$('#demoForm');if(!f)return;const TO='medguardian2026@gmail.com';
  const d=new Date(),pad=n=>String(n).padStart(2,'0'),today=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  $('#dDate').min=today;
  const clearOnInput=()=>$$('.in,select,textarea',f).forEach(i=>i.addEventListener('input',()=>setErr(i.id,'')));clearOnInput();
  const lines=v=>`Full name: ${v.name}\nOrganization: ${v.org}\nWork email: ${v.email}\nPhone: ${v.phone}\nOrganization type: ${v.type}\nArea of interest: ${v.area}\nPreferred demo date: ${v.date}\nAdditional requirements: ${v.req||'-'}`;
  function done(){
    f.innerHTML=`<div class="c-done" role="status"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.500 12.500l3 3 6-7"/></svg><h3>Thank you. Your request is in.</h3><p>The Med Guardian team will get back to you at the email you gave to arrange the demo.</p></div>`;
  }
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const v={name:$('#dName').value.trim(),org:$('#dOrg').value.trim(),email:$('#dEmail').value.trim(),phone:$('#dPhone').value.trim(),type:$('#dType').value,area:$('#dArea').value,date:$('#dDate').value,req:$('#dReq').value.trim()};
    let bad=false;const chk=(id,m)=>{setErr(id,m);if(m)bad=true};
    chk('dName',v.name.length<2?'Enter your full name.':'');
    chk('dOrg',v.org.length<2?'Enter your organization name.':'');
    chk('dEmail',!emailOk(v.email)?'Enter a valid work email.':'');
    const digits=v.phone.replace(/\D/g,'');chk('dPhone',digits.length<8||digits.length>15?'Enter a valid phone number.':'');
    chk('dType',!v.type?'Select an organization type.':'');chk('dArea',!v.area?'Select an area of interest.':'');
    chk('dDate',!v.date?'Pick a preferred date.':v.date<today?'Pick a date that is today or later.':'');
    const ag=$('#dAgree').checked;$('#dAgreeE').textContent=ag?'':'Please give your consent to continue.';if(!ag)bad=true;
    const msg=$('#dMsg');msg.classList.remove('show','ok');
    if(bad){const x=$('.bad',f);x&&x.focus();return}
    if($('#dHp').value){done();return}
    const btn=$('#dSend');btn.disabled=true;btn.textContent='Sending...';
    const mailto=()=>{const a=document.createElement('a');a.href=`mailto:${TO}?subject=${encodeURIComponent('Demo request: '+v.org)}&body=${encodeURIComponent(lines(v))}`;document.body.appendChild(a);a.click();a.remove()};
    try{
      const r=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:'Demo request: '+v.org,_template:'table',_captcha:'false',name:v.name,organization:v.org,email:v.email,phone:v.phone,organization_type:v.type,area_of_interest:v.area,preferred_demo_date:v.date,additional_requirements:v.req||'-'})});
      const j=await r.json();
      if(r.ok&&(j.success===true||j.success==='true')){done();return}
      throw new Error('not sent');
    }catch(_){
      mailto();btn.disabled=false;btn.textContent='Request a demo';
      msg.textContent='We could not send this automatically, so your email app has opened with the details filled in. Please press send there.';msg.classList.add('show');
    }
  });
})();

/* ===== misc ===== */
$('#yr').textContent=new Date().getFullYear();
const hamb=$('#hamb'),nl=$('#navLinks');
const closeNav=()=>{nl.classList.remove('open');hamb.setAttribute('aria-expanded','false');hamb.setAttribute('aria-label','Open menu');hamb.innerHTML='&#9776;'};
hamb.addEventListener('click',()=>{const o=nl.classList.toggle('open');hamb.setAttribute('aria-expanded',o);hamb.setAttribute('aria-label',o?'Close menu':'Open menu');hamb.innerHTML=o?'&times;':'&#9776;'});
$$('#navLinks a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nl.classList.contains('open')){closeNav();hamb.focus()}});
applySession();route();


/* =====================================================================
   MOTION: line-by-line reveal, scroll physics, particles, cascade, scroll-spy
   ===================================================================== */
(()=>{
const R=Math.random,rm=RM;
/* --- stagger helpers --- */
$$('[data-stagger]').forEach(g=>[...g.children].forEach((c,i)=>{c.setAttribute('data-reveal','');c.style.setProperty('--d',i*100)}));
$$('[data-d]').forEach(e=>e.style.setProperty('--d',e.dataset.d));
$$('[data-shine]').forEach(e=>{if(!e.querySelector(':scope>.shine')){const s=document.createElement('i');s.className='shine';s.setAttribute('aria-hidden','true');e.appendChild(s)}});

/* --- line splitting (measures real wrapped lines, re-splits on resize) --- */
function splitLines(el){
  const text=el.dataset.orig||(el.dataset.orig=el.textContent.replace(/\s+/g,' ').trim());
  el.innerHTML=text.split(' ').map(w=>`<span style="display:inline">${esc(w)}</span>`).join(' ');
  const out=[];let top=null;
  [...el.children].forEach(s=>{const t=s.offsetTop;if(top===null||Math.abs(t-top)>4){out.push([]);top=t}out[out.length-1].push(s.textContent)});
  el.innerHTML=out.map((l,i)=>`<span class="ln" style="--li:${i}"><span>${esc(l.join(' '))}</span></span>`).join('');
}
const lineEls=$$('[data-lines]');
function splitAll(){lineEls.forEach(el=>{if(el.dataset.lines!=='manual'){try{splitLines(el)}catch(_){}}el.classList.add('split')})}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.classList.add('seen');
  if(el.hasAttribute('data-reveal'))setTimeout(()=>el.removeAttribute('data-reveal'),1600+(+el.style.getPropertyValue('--d')||0));
}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
function start(){
  if(rm){lineEls.forEach(el=>el.classList.add('split','seen'));$$('[data-reveal]').forEach(el=>{el.removeAttribute('data-reveal');el.classList.add('seen')});return}
  splitAll();lineEls.forEach(el=>io.observe(el));$$('[data-reveal]').forEach(el=>io.observe(el));
  let rt,lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth===lastW)return;lastW=innerWidth;clearTimeout(rt);rt=setTimeout(splitAll,250)});
}
Promise.race([document.fonts&&document.fonts.ready||Promise.resolve(),new Promise(r=>setTimeout(r,1200))]).then(start,start);

/* --- ambient particles + aurora in hero / cards / builder / contact --- */
const cols=[215,200,45];
const sys=$$('.hero,.dark,.builder').map(h=>{
  h.classList.add('fx-host');
  const r=document.createElement('div');r.className='rgb';r.setAttribute('aria-hidden','true');r.innerHTML='<i></i><i></i><i></i>';
  const c=document.createElement('canvas');c.className='fxc';c.setAttribute('aria-hidden','true');h.prepend(c);h.prepend(r);
  const light=h.classList.contains('builder'),x=c.getContext('2d'),ps=[];let w=0,hh=0,vis=false;
  const size=()=>{const b=h.getBoundingClientRect();w=c.width=Math.max(1,b.width|0);hh=c.height=Math.max(1,b.height|0)};size();
  if('ResizeObserver' in window)new ResizeObserver(size).observe(h);else addEventListener('resize',size);
  const n=Math.round(Math.min(40,Math.max(14,w/30)));
  for(let i=0;i<n;i++)ps.push({x:R()*w,y:R()*hh,s:4+R()*9,v:.15+R()*.4,k:R()<.5,h:cols[i%3],p:R()*6});
  const o={h,r,x,ps,light,vis:false,w:()=>w,hh:()=>hh};
  new IntersectionObserver(e=>{o.vis=e[0].isIntersecting;if(o.vis)kick()}).observe(h);
  return o;
});
let t=0,running=false,mx=-999,my=-999;
function kick(){if(!running&&!rm&&!document.hidden){running=true;requestAnimationFrame(loop)}}
function loop(){
  if(document.hidden||!sys.some(s=>s.vis)){running=false;return}
  t+=.012;
  sys.forEach(s=>{if(!s.vis)return;const W=s.w(),H=s.hh(),x=s.x,b=s.h.getBoundingClientRect();x.clearRect(0,0,W,H);
    s.ps.forEach(p=>{p.y-=p.v;p.x+=Math.sin(t+p.p)*.35;if(p.y<-20){p.y=H+20;p.x=R()*W}
      const dx=p.x-(mx-b.left),dy=p.y-(my-b.top),d=Math.hypot(dx,dy);if(d<130&&d>0){p.x+=dx/d*(130-d)*.06;p.y+=dy/d*(130-d)*.06}
      const col=`hsla(${p.h},90%,${s.light?48:68}%,${s.light?.3:.55})`;x.strokeStyle=x.fillStyle=col;x.lineWidth=2;
      if(p.k){x.beginPath();x.moveTo(p.x-p.s/2,p.y);x.lineTo(p.x+p.s/2,p.y);x.moveTo(p.x,p.y-p.s/2);x.lineTo(p.x,p.y+p.s/2);x.stroke()}
      else{x.beginPath();x.arc(p.x,p.y,p.s/3,0,7);x.fill()}});
  });
  requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange',kick);

/* --- pointer: particle repel + cursor-tracking spotlights + button ripple --- */
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;
  const p=e.target.closest&&e.target.closest('.spot');if(p){const r=p.getBoundingClientRect();p.style.setProperty('--mx',e.clientX-r.left+'px');p.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});

/* --- scroll: progress bar, header, parallax, scroll-linked 3D physics --- */
const bar=$('#fxbar'),top=$('header.top'),art=$('.hero-art');
const physEls=$$('.phys,.pillars,.hub,.field,.sec-grid,.who-grid,.em-grid,.stage-frame').map(el=>{el.classList.add('phys');return{el,vis:false,depth:+(el.dataset.depth||0)}});
physEls.forEach(p=>new IntersectionObserver(e=>{p.vis=e[0].isIntersecting;if(p.vis)ask()},{rootMargin:'20% 0px'}).observe(p.el));
let sm=scrollY,vel=0,pend=false;
function ask(){if(!pend){pend=true;requestAnimationFrame(frame)}}
function frame(){
  pend=false;const y=scrollY,h=document.documentElement;
  bar.style.width=y/(h.scrollHeight-innerHeight||1)*100+'%';top&&top.classList.toggle('fx-s',y>10);
  if(rm)return;
  if(art)art.style.setProperty('--py',Math.min(y,700)*.12+'px');
  sys.forEach(s=>{if(s.vis)s.r.style.translate=`0 ${(y-s.h.offsetTop)*.1}px`});
  /* critically-damped follow of the scroll position -> velocity drives a small 3D lean */
  const d=y-sm;sm+=d*.16;vel+=(d-vel)*.25;
  const moving=Math.abs(d)>.4||Math.abs(vel)>.4,lean=Math.max(-1,Math.min(1,vel/50)),k=Math.min(1,Math.abs(vel)/14);
  physEls.forEach(p=>{if(!p.vis)return;
    if(!moving){p.el.style.transform='';return}
    const r=p.el.getBoundingClientRect(),c=((r.top+r.height/2)-innerHeight/2)/innerHeight;
    p.el.style.transform=`perspective(1300px) translate3d(0,${(c*-16*k).toFixed(2)}px,0) rotateX(${(lean*2.2+c*-1.6*k).toFixed(3)}deg)`});
  if(moving)requestAnimationFrame(frame);
}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ask();

/* --- hero: mouse-reactive parallax tilt of the card + orbit --- */
const hero=$('.hero'),stack=$('.hero-art .stack');
if(hero&&stack&&!rm){
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    stack.style.setProperty('--hry',(px*14).toFixed(2)+'deg');stack.style.setProperty('--hrx',(py*-10).toFixed(2)+'deg')},{passive:true});
  hero.addEventListener('pointerleave',()=>{stack.style.setProperty('--hry','0deg');stack.style.setProperty('--hrx','0deg')});
}

/* --- cards showcase: 3D cascade when the stage scrolls into view --- */
const stg=$('#stage');
if(stg&&!rm){
  $$('.slide',stg).forEach((s,i)=>s.style.setProperty('--i',i));
  const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();
    stg.classList.add('fan');setTimeout(()=>stg.classList.remove('fan'),2300)},{threshold:.45});
  o.observe($('#stageFrame'));
}

/* --- scroll-spy for the nav --- */
const links=$$('#navLinks a'),map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.removeAttribute('aria-current'));const a=map.get(e.target.id);a&&a.setAttribute('aria-current','true')}}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));
})();

/* ===== health story (scroll-scrubbed) ===== */
(()=>{
const S=document.querySelector('.story'),tr=S.querySelector('.story-track'),pin=S.querySelector('.story-pin'),st=S.querySelector('.s-stage');
const ws=[...st.querySelectorAll('.w')],blob=st.querySelector('.s-blob'),gl=st.querySelector('.s-glass'),bowl=st.querySelector('.s-bowl'),ring=st.querySelector('.s-ring'),cross=st.querySelector('.s-cross'),orbs=[...st.querySelectorAll('.orb')],fill=S.querySelector('.s-prog i');
const rm=matchMedia('(prefers-reduced-motion: reduce)'),mob=matchMedia('(max-width:760px)');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,3);
let off=[],px=0,py=0,q=false;
function measure(){const W=st.clientWidth,H=st.clientHeight;off=ws.map(w=>({dx:W/2-(w.offsetLeft+w.offsetWidth/2),dy:gl.offsetTop-(w.offsetTop+w.offsetHeight/2)}))}
function render(){q=false;const flat=rm.matches;S.classList.toggle('flat',flat);
 if(flat){[...ws,gl,bowl,ring,cross,blob].forEach(e=>e.style.cssText='');ws.forEach(w=>{w.querySelectorAll('[data-n]').forEach(n=>n.textContent=n.dataset.n);w.style.setProperty('--e',1)});S.querySelector('.rg').style.setProperty('--v',78);return}
 const r=tr.getBoundingClientRect(),p=cl((68-r.top)/(r.height-pin.offsetHeight));
 const g=cl(p/.28),b=ease(cl((p-.16)/.16)),c=ease(cl((p-.3)/.15));
 blob.style.transform=`translate(${px*-16}px,${py*-16}px) scale(${1.15-p*.3}) rotate(${p*140}deg)`;
 gl.style.opacity=1-g;gl.style.transform=`translate(${px*12}px,${py*12}px) scale(${1+g*.45}) rotate(${-g*8}deg)`;gl.style.filter=`blur(${g*10}px)`;gl.style.pointerEvents=g>.9?'none':'auto';
 bowl.style.opacity=b;bowl.style.transform=`translateY(${(1-b)*50}px)`;ring.style.opacity=b;
 cross.style.opacity=c;cross.style.transform=`scale(${.6+.4*c})`;orbs.forEach(o=>o.style.opacity=c);
 ws.forEach((w,i)=>{const e=ease(cl((p-(+w.dataset.s))/.14)),z=+w.dataset.z,o=off[i]||{dx:0,dy:0};
  w.style.opacity=e;w.style.filter=`blur(${(1-e)*10}px)`;w.style.transform=`translate(${(1-e)*o.dx+px*z}px,${(1-e)*o.dy+py*z}px) scale(${.5+.5*e})`;w.style.setProperty('--e',e);
  w.querySelectorAll('[data-n]').forEach(n=>n.textContent=Math.round(+n.dataset.n*e));const rg=w.querySelector('.rg');if(rg)rg.style.setProperty('--v',78*e)});
 fill.style.width=p*100+'%'}
const ask=()=>{if(!q){q=true;requestAnimationFrame(render)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{measure();ask()});
st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;ask()});
addEventListener('load',()=>{measure();ask()});measure();ask();
})();
/* ===== 3D cursor, tilt, magnetic buttons ===== */
(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;if(rm)return;
// 3D tilt + glare on cards and panels
document.querySelectorAll('.pillar,.more-in,.info,.ftile,.sp,.wc').forEach(el=>{
 el.classList.add('tilt3d');
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
  el.classList.add('live');el.style.setProperty('--gx',px*100+'%');el.style.setProperty('--gy',py*100+'%');
  el.style.transform=`perspective(900px) rotateX(${(.5-py)*7}deg) rotateY(${(px-.5)*9}deg) translateZ(0)`});
 const off=()=>{el.classList.remove('live');el.style.transform=''};el.addEventListener('pointerleave',off);el.addEventListener('pointerup',off)});
// magnetic buttons
document.querySelectorAll('.btn').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
 b.addEventListener('pointerleave',()=>b.style.transform='')});
// hero rings tilt
const hero=document.querySelector('.hero'),ob=document.querySelector('.orbit');
if(hero&&ob)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();ob.style.setProperty('--ox',((e.clientY-r.top)/r.height-.5)*-18+'deg');ob.style.setProperty('--oz',((e.clientX-r.left)/r.width-.5)*30+'deg')},{passive:true});
})();

}

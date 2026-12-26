// رسم بطاقة الإهداء (تُستخدم في الصفحة الرئيسية وصفحة المحررين)
// ثلاثة تصاميم يختار منها المتبرع: 1 الخمري، 2 القوس، 3 صورة القبة
export const CARD_W = 1080, CARD_H = 1350;
export const DESIGNS = [1, 2, 3];
function img(src) {
  const i = new Image(); i.src = src;
  return { i, p: new Promise(r => { i.onload = r; i.onerror = r; if (i.complete) r(); }) };
}
export function loadLogo(src = 'logo.png') {
  const l = img(src), d = img('photos/b3.jpg');
  const ready = Promise.all([l.p, d.p,
    document.fonts ? Promise.all(['700 80px "Aref Ruqaa"', '800 60px Tajawal', '500 40px Tajawal', '700 50px Amiri']
      .map(f => document.fonts.load(f).catch(() => {}))) : null]);
  return { img: l.i, dome: d.i, ready };
}
const W = CARD_W, H = CARD_H, M = '#6e2b2b', MD = '#4a1c1c', PINK = '#e9b9b2', INK = '#1d1a1a', SOFT = '#5f5a59', BG = '#efeeec';
const MOSQUE=[['r',16,96,268,30],['p','M104 96 C92 66 136 56 150 30 C164 56 208 66 196 96 Z'],['p','M150 30 V18'],['p','M146 14 a6 6 0 1 0 9 -7 a5 5 0 1 1 -9 7 Z'],
 ['r',36,44,18,52],['p','M33 44 L45 20 L57 44 Z'],['r',31,58,28,5],['r',246,44,18,52],['p','M243 44 L255 20 L267 44 Z'],['r',241,58,28,5],
 ['p','M70 96 C64 80 80 74 86 66 C92 74 108 80 102 96 Z'],['p','M198 96 C192 80 208 74 214 66 C220 74 236 80 230 96 Z'],['r',122,104,10,16],['r',145,104,10,16],['r',168,104,10,16]];
function mosque(c,x,y,w,mode,color,lw=2.2){const s=w/300;c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=color;c.fillStyle=color;c.lineWidth=lw/s*s;c.lineJoin='round';
 for(const e of MOSQUE){const p=new Path2D(); if(e[0]==='r')p.rect(e[1],e[2],e[3],e[4]); else p.addPath(new Path2D(e[1])); if(mode==='fill')c.fill(p); c.stroke(p);} c.restore();}
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();};
function line(c,t,y,font,size,color,max=880,x=W/2){let s=size;do{c.font=font.replace('#',s);if(c.measureText(t).width<=max)break;s-=2;}while(s>26);c.fillStyle=color;c.fillText(t,x,y);}
function circleLogo(c,x,y,r,ring,logo){if(!logo||!logo.naturalWidth){return;}c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle='#fff';c.fill();c.drawImage(logo,x-r,y-r,2*r,2*r);c.restore();c.strokeStyle=ring;c.lineWidth=5;c.beginPath();c.arc(x,y,r+3,0,7);c.stroke();}

// A: maroon night with skyline
function designA(c,name,donor,logo,dome,tx){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a2222');g.addColorStop(1,'#2f1212');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(255,255,255,.05)';for(let y=60;y<H;y+=60)for(let x=(y/60%2)*30+30;x<W;x+=60){c.beginPath();c.arc(x,y,3,0,7);c.fill();}
 c.strokeStyle='rgba(233,185,178,.55)';c.lineWidth=3;rr(c,50,50,W-100,H-100,34);c.stroke();
 for(let i=0;i<4;i++) mosque(c,-40+i*290,H-200,300,'fill','rgba(0,0,0,.35)');
 circleLogo(c,W/2,230,120,PINK,logo);
 line(c,tx.t,500,'700 #px "Aref Ruqaa", serif',130,'#fff');
 c.fillStyle=PINK;c.fillRect(W/2-90,535,180,4);c.beginPath();c.arc(W/2,537,9,0,7);c.fill();
 line(c,tx.to,625,'500 #px Tajawal, sans-serif',44,PINK);
 line(c,name,720,'800 #px Tajawal, sans-serif',88,'#fff');
 line(c,tx.ln,820,'500 #px Tajawal, sans-serif',44,'#f1e6e4');
 line(c,donor,905,'800 #px Tajawal, sans-serif',66,PINK);
 line(c,'في بناء مسجد العليم',985,'500 #px Tajawal, sans-serif',44,'#f1e6e4');
 line(c,tx.dua,1080,'700 #px Amiri, serif',56,'#fff');
 line(c,'مسجد العليم · العامرات / العتكية - المدر',H-80,'700 #px Tajawal, sans-serif',32,'rgba(255,255,255,.8)');
 }
// B: arch frame on light paper
function designB(c,name,donor,logo,dome,tx){
 c.fillStyle='#f6f2ef';c.fillRect(0,0,W,H);
 const ax=120,aw=W-240,ay=120,ah=H-260,top=ay+300;
 const arch=new Path2D();arch.moveTo(ax,ay+ah);arch.lineTo(ax,top);arch.bezierCurveTo(ax,ay+120,W/2-60,ay+60,W/2,ay);arch.bezierCurveTo(W/2+60,ay+60,ax+aw,ay+120,ax+aw,top);arch.lineTo(ax+aw,ay+ah);arch.closePath();
 c.fillStyle='#fff';c.fill(arch);c.strokeStyle=M;c.lineWidth=10;c.stroke(arch);
 c.save();c.translate(W/2,H/2);c.scale(.92,.95);c.translate(-W/2,-H/2);c.strokeStyle='rgba(110,43,43,.35)';c.lineWidth=3;c.stroke(arch);c.restore();
 c.fillStyle=M;c.fillRect(0,H-110,W,110);
 circleLogo(c,W/2,ay+250,105,'#d9d5d2',logo);
 line(c,tx.t,ay+480,'700 #px "Aref Ruqaa", serif',112,M,700);
 line(c,tx.to,ay+575,'500 #px Tajawal, sans-serif',42,SOFT);
 line(c,name,ay+665,'800 #px Tajawal, sans-serif',82,INK,700);
 line(c,tx.ln,ay+760,'500 #px Tajawal, sans-serif',42,SOFT,700);
 line(c,donor,ay+840,'800 #px Tajawal, sans-serif',62,M,700);
 line(c,'في بناء مسجد العليم',ay+915,'500 #px Tajawal, sans-serif',42,SOFT,700);
 line(c,tx.dua,ay+1000,'700 #px Amiri, serif',52,INK,700);
 line(c,'مسجد العليم · العامرات / العتكية - المدر',H-42,'700 #px Tajawal, sans-serif',34,'#fff');
 }
// C: photo of the dome on top
function designC(c,name,donor,logo,dome,tx){
 c.fillStyle='#fff';c.fillRect(0,0,W,H);
 const ph=560;c.save();c.beginPath();c.rect(0,0,W,ph);c.clip();c.fillStyle='#8a7d78';c.fillRect(0,0,W,ph);if(dome&&dome.naturalWidth){const dw=dome.naturalWidth,dh=dome.naturalHeight,sc=Math.max(W/dw,ph/dh);c.drawImage(dome,(W-dw*sc)/2,(ph-dh*sc)*0.3,dw*sc,dh*sc);}
 const g=c.createLinearGradient(0,ph-260,0,ph);g.addColorStop(0,'rgba(74,28,28,0)');g.addColorStop(1,'rgba(74,28,28,.92)');c.fillStyle=g;c.fillRect(0,0,W,ph);
 c.fillStyle='rgba(74,28,28,.25)';c.fillRect(0,0,W,ph);c.restore();
 line(c,tx.t,ph-70,'700 #px "Aref Ruqaa", serif',130,'#fff');
 circleLogo(c,W-130,130,78,'#fff',logo);
 c.fillStyle=M;c.fillRect(0,ph,W,12);
 line(c,tx.to,ph+110,'500 #px Tajawal, sans-serif',44,SOFT);
 line(c,name,ph+205,'800 #px Tajawal, sans-serif',88,INK);
 line(c,tx.ln,ph+305,'500 #px Tajawal, sans-serif',44,SOFT);
 line(c,donor,ph+390,'800 #px Tajawal, sans-serif',66,M);
 line(c,'في بناء مسجد العليم',ph+470,'500 #px Tajawal, sans-serif',44,SOFT);
 line(c,tx.dua,ph+570,'700 #px Amiri, serif',56,INK);
 c.fillStyle=BG;c.fillRect(0,H-90,W,90);
 line(c,'مسجد العليم · العامرات / العتكية - المدر',H-34,'700 #px Tajawal, sans-serif',32,M);
 }

// نصوص البطاقة حسب المناسبة
export const OCC = {
  none: { label: 'بدون مناسبة', t: 'إهداء بمحبة', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'نسأل الله القبول والبركة' },
  grad: { label: 'تخرج', t: 'مبارك التخرج', to: 'إلى', ln: 'بمناسبة تخرجك، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله لك التوفيق والسداد' },
  wedding: { label: 'زواج', t: 'مبارك الزواج', to: 'إلى', ln: 'بمناسبة زواجك، مساهمة خيرية مهداة إليك من', dua: 'بارك الله لكما وبارك عليكما' },
  parents: { label: 'للوالدين', t: 'إهداء للوالدين', to: 'إلى', ln: 'برًّا وإحسانًا، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويجزيك خير الجزاء' },
  memorial: { label: 'لشخص متوفى', t: 'صدقة جارية', to: 'عن روح', ln: 'مساهمة خيرية صدقة جارية من', dua: 'اللهم ارحم موتانا وموتى المسلمين' }
};
export const NOTE_MAX = 80;
const NOTE_H = 230, QR_H = 270;
function wrapLines(c, t, max, n) {
  const words = String(t).split(/\s+/).filter(Boolean), out = []; let cur = '';
  for (const w of words) { const tr = cur ? cur + ' ' + w : w; if (c.measureText(tr).width <= max || !cur) cur = tr; else { out.push(cur); cur = w; } }
  if (cur) out.push(cur); return out.slice(0, n);
}
export function drawGiftCard(cv, { name, donor, design = 1, occasion = 'none', note = '', qr = '' }, logo, dome) {
  const tx = OCC[occasion] || OCC.none;
  note = String(note || '').trim().slice(0, NOTE_MAX);
  const qrOk = qr && typeof globalThis.qrcode === 'function';
  cv.width = W; cv.height = H + (note ? NOTE_H : 0) + (qrOk ? QR_H : 0);
  const c = cv.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  if (logo && logo.img) { dome = logo.dome; logo = logo.img; }
  const d = Number(design);
  (d === 2 ? designB : d === 3 ? designC : designA)(c, name, donor, logo, dome, tx);
  let y = H;
  if (note) {
    c.fillStyle = '#fbf8f6'; c.fillRect(0, y, W, NOTE_H); c.fillStyle = M; c.fillRect(0, y, W, 8);
    line(c, 'رسالة من المُهدي', y + 62, '700 #px Tajawal, sans-serif', 34, SOFT);
    let fs = 54, ls; do { c.font = `700 ${fs}px Amiri, serif`; ls = wrapLines(c, note, 900, 3); if (ls.length <= 2) break; fs -= 4; } while (fs > 34);
    ls = wrapLines(c, note, 900, 2);
    c.fillStyle = INK; ls.forEach((t, i) => c.fillText(t, W / 2, y + (ls.length === 1 ? 150 : 128 + i * (fs + 12))));
    y += NOTE_H;
  }
  if (qrOk) {
    c.fillStyle = '#ffffff'; c.fillRect(0, y, W, QR_H); c.fillStyle = M; c.fillRect(0, y, W, 8);
    const q = globalThis.qrcode(0, 'M'); q.addData(qr); q.make();
    const n = q.getModuleCount(), box = 220, cell = Math.floor(box / (n + 2)), size = cell * (n + 2), qx = 70, qy = y + (QR_H - size) / 2 + 4;
    c.fillStyle = '#fff'; c.fillRect(qx, qy, size, size); c.fillStyle = '#1d1a1a';
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(qx + (k + 1) * cell, qy + (r + 1) * cell, cell, cell);
    c.textAlign = 'right';
    line(c, 'امسح الرمز', y + 120, '800 #px Tajawal, sans-serif', 52, M, 640, W - 80);
    line(c, 'تفتح صفحة الإهداء الخاصة بهذه البطاقة', y + 190, '500 #px Tajawal, sans-serif', 36, SOFT, 640, W - 80);
    c.textAlign = 'center';
  }
}
// يضغط صورة الإيصال إلى JPEG صغير يناسب Firestore
export async function compressImage(file, limit = 380000) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = url; });
    if (!img) return null;
    let max = 1400, q = 0.75, out = '';
    for (let k = 0; k < 7; k++) {
      const sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * sc); cv.height = Math.round(img.naturalHeight * sc);
      const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(img, 0, 0, cv.width, cv.height);
      out = cv.toDataURL('image/jpeg', q);
      if (out.length < limit) return out;
      max = Math.round(max * 0.82); q = Math.max(0.5, q - 0.05);
    }
    return null;
  } finally { URL.revokeObjectURL(url); }
}
export function normPhone(v) {
  const d = String(v || '').replace(/\D/g, '');
  return /^\d{8}$/.test(d) ? '968' + d : '';
}

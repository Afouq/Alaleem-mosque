// رسم بطاقة الإهداء (تُستخدم في الصفحة الرئيسية وصفحة المحررين)
export const CARD_W = 1080, CARD_H = 1350;
export function loadLogo(src = 'logo.png') {
  const img = new Image(); img.src = src;
  const ready = Promise.all([
    new Promise(r => { img.onload = r; img.onerror = r; if (img.complete) r(); }),
    document.fonts ? Promise.all(['700 80px "Aref Ruqaa"', '800 60px Tajawal', '500 40px Tajawal', '700 50px Amiri']
      .map(f => document.fonts.load(f).catch(() => {}))) : null
  ]);
  return { img, ready };
}
export function drawGiftCard(cv, { name, donor }, logo) {
  const W = CARD_W, H = CARD_H, cx = cv.getContext('2d');
  cv.width = W; cv.height = H;
  const rr = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
  const line = (t, y, font, size, color, max = 880) => {
    let s = size; do { cx.font = font.replace('#', s); if (cx.measureText(t).width <= max) break; s -= 2; } while (s > 26);
    cx.fillStyle = color; cx.fillText(t, W / 2, y);
  };
  cx.direction = 'rtl'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
  cx.fillStyle = '#efeeec'; cx.fillRect(0, 0, W, H);
  cx.fillStyle = '#ffffff'; rr(40, 40, W - 80, H - 80, 44); cx.fill();
  cx.save(); rr(70, 70, W - 140, H - 140, 30); cx.clip(); cx.fillStyle = '#6e2b2b'; cx.fillRect(70, 1205, W - 140, 75); cx.restore();
  cx.strokeStyle = '#6e2b2b'; cx.lineWidth = 10; rr(40, 40, W - 80, H - 80, 44); cx.stroke();
  cx.strokeStyle = 'rgba(110,43,43,.35)'; cx.lineWidth = 3; rr(70, 70, W - 140, H - 140, 30); cx.stroke();
  if (logo && logo.naturalWidth) {
    cx.save(); cx.beginPath(); cx.arc(W / 2, 250, 140, 0, Math.PI * 2); cx.clip(); cx.drawImage(logo, W / 2 - 140, 110, 280, 280); cx.restore();
    cx.strokeStyle = '#d9d5d2'; cx.lineWidth = 4; cx.beginPath(); cx.arc(W / 2, 250, 142, 0, Math.PI * 2); cx.stroke();
  }
  line('إهداء بمحبة', 530, '700 #px "Aref Ruqaa", serif', 118, '#6e2b2b');
  cx.fillStyle = '#6e2b2b'; cx.fillRect(W / 2 - 120, 572, 240, 5);
  line('إلى', 670, '500 #px Tajawal, sans-serif', 46, '#5f5a59');
  line(name, 765, '800 #px Tajawal, sans-serif', 86, '#1d1a1a');
  line('مساهمة خيرية مهداة إليك من', 875, '500 #px Tajawal, sans-serif', 46, '#5f5a59');
  line(donor, 965, '800 #px Tajawal, sans-serif', 70, '#6e2b2b');
  line('في بناء مسجد العليم', 1050, '500 #px Tajawal, sans-serif', 46, '#5f5a59');
  line('نسأل الله القبول والبركة', 1150, '700 #px Amiri, serif', 54, '#1d1a1a');
  line('مسجد العليم · العامرات / العتكية - المدر', 1256, '700 #px Tajawal, sans-serif', 36, '#ffffff');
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
  let d = String(v || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (/^[79]\d{7}$/.test(d)) return '968' + d;
  if (/^\d{10,15}$/.test(d)) return d;
  return '';
}

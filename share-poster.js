// بوستر مشاركة الحملة: الحملة فوق، والإهداء تحت، ورابط الموقع (يشتغل في المتصفح وفي node)
import { drawGiftCard } from './gift-card.js';
const W = 1080, H = 1920, M = '#6e2b2b', MD = '#4a1c1c', INK = '#1d1a1a', SOFT = '#5f5a59', PINK = '#e9b9b2';
let OMR = null;
const num = v => Number(v).toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 3 });
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function money(c, v, x, y, align) {
  OMR = OMR || new Path2D('M671.0 174.5 296.5 174.5 296.2 172.8 284.5 160.0 277.8 151.0 272.8 142.5 269.8 135.2 268.8 130.8 268.8 125.0 270.2 119.2 274.5 112.8 279.8 107.5 285.8 103.5 291.2 100.8 306.0 96.8 323.2 97.0 327.5 98.5 332.0 99.0 344.5 103.2 355.5 108.5 363.8 113.2 378.0 123.5 393.5 136.8 414.2 158.5 416.5 159.2 418.8 157.8 419.5 156.0 422.0 144.5 427.5 126.0 428.0 121.8 429.5 118.0 430.0 113.8 431.5 110.0 440.0 75.8 443.5 64.2 443.8 60.2 442.8 57.5 437.5 52.0 426.0 41.8 413.5 32.0 403.8 25.5 389.5 17.8 375.5 11.8 360.2 7.2 346.8 5.0 337.0 5.0 325.8 7.2 316.2 11.0 308.0 15.5 304.8 17.8 293.8 28.2 286.8 36.8 279.8 46.8 267.0 67.2 258.8 84.2 254.8 94.2 248.2 114.8 247.8 119.2 246.2 123.5 245.8 128.2 244.2 133.5 244.0 138.8 242.0 150.0 242.0 171.5 241.2 174.5 116.0 174.5 74.8 245.5 268.5 245.5 269.0 247.5 278.8 261.0 290.8 275.0 291.8 278.8 290.5 280.5 289.2 280.8 289.2 282.2 45.0 282.5 3.8 353.5 558.8 353.5 600.0 282.5 472.0 282.5 471.8 280.8 461.8 278.8 442.2 272.2 421.2 263.0 396.8 250.0 394.5 248.0 394.2 245.8 629.8 245.5Z');
  const size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(c.font)[1]), h = size * 0.66, sw = h * 676 / 357, gap = size * 0.22;
  const t = num(v); c.save(); c.direction = 'ltr'; c.textAlign = 'left';
  const tw = c.measureText(t).width, tot = tw + gap + sw;
  const left = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
  c.fillText(t, left, y); c.translate(left + tw + gap, y - h - size * 0.04); c.scale(h / 357, h / 357); c.fill(OMR); c.restore();
  return tot;
}
function fit(c, t, font, size, max) { let s = size; do { c.font = font.replace('#', s); if (c.measureText(t).width <= max) break; s -= 2; } while (s > 20); }
// data: { title, items:[{name,amount,done}], paid, total, date }
// a: { logo, logoCard, dome, makeCanvas(w,h) }
export function drawSharePoster(cv, data, a) {
  cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f7f6f4'); g.addColorStop(1, '#e4e1de'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // الشعار والاسم
  if (a.logo) { c.save(); c.beginPath(); c.arc(W / 2, 205, 80, 0, 7); c.clip(); c.fillStyle = '#fff'; c.fill(); c.drawImage(a.logo, W / 2 - 80, 125, 160, 160); c.restore(); c.strokeStyle = '#d9d5d2'; c.lineWidth = 4; c.beginPath(); c.arc(W / 2, 205, 82, 0, 7); c.stroke(); }
  c.fillStyle = M; c.font = '700 92px "Aref Ruqaa", serif'; c.fillText('مسجد العليم', W / 2, 395);
  c.fillStyle = INK; fit(c, data.title || 'الحملة الحالية', '800 #px Tajawal, sans-serif', 52, W - 160); c.fillText(data.title || 'الحملة الحالية', W / 2, 470);
  // البنود
  let y = 505; const its = (data.items || []).slice(0, 4);
  for (const it of its) {
    rr(c, 90, y, W - 180, 74, 18); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = it.done ? M : '#d9d5d2'; c.lineWidth = it.done ? 3 : 2; c.stroke();
    c.fillStyle = it.done ? SOFT : INK; c.textAlign = 'right'; fit(c, it.name, '700 #px Tajawal, sans-serif', 36, 520); c.fillText(it.name, W - 120, y + 49);
    const nw = c.measureText(it.name).width;
    c.fillStyle = it.done ? SOFT : M; c.font = '800 38px Tajawal, sans-serif'; const mw = money(c, it.amount, 120, y + 50, 'left');
    if (it.done) {
      c.strokeStyle = M; c.lineWidth = 3; c.beginPath(); c.moveTo(W - 116, y + 37); c.lineTo(W - 124 - nw, y + 37); c.moveTo(116, y + 37); c.lineTo(124 + mw, y + 37); c.stroke();
      const bx = 124 + mw + 24; rr(c, bx, y + 18, 130, 40, 20); c.fillStyle = M; c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 24px Tajawal, sans-serif'; c.fillText('اكتمل', bx + 65, y + 46);
    }
    c.textAlign = 'center'; y += 88;
  }
  // الأرقام
  const total = Number(data.total) || 0, paid = Math.min(total, Number(data.paid) || 0), left = Math.max(0, total - paid);
  y += 10; rr(c, 70, y, W - 140, 220, 30); c.fillStyle = MD; c.fill();
  c.fillStyle = PINK; c.font = '700 34px Tajawal, sans-serif'; c.fillText('المبلغ المطلوب', W / 2, y + 52);
  c.fillStyle = '#fff'; c.font = '800 72px Tajawal, sans-serif'; money(c, total, W / 2, y + 128, 'center');
  c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(W / 2 - 1, y + 150, 2, 52);
  c.fillStyle = PINK; c.font = '700 30px Tajawal, sans-serif'; c.fillText('المدفوع', W * 0.72, y + 168); c.fillText('المتبقي', W * 0.28, y + 168);
  c.fillStyle = '#fff'; c.font = '800 40px Tajawal, sans-serif'; money(c, paid, W * 0.72, y + 208, 'center'); money(c, left, W * 0.28, y + 208, 'center');
  y += 250; rr(c, 90, y, W - 180, 26, 13); c.fillStyle = '#d9d5d2'; c.fill();
  const pc = total > 0 ? paid / total : 0; if (pc > 0) { const bw = (W - 180) * pc; rr(c, W - 90 - bw, y, bw, 26, 13); c.fillStyle = M; c.fill(); }
  c.fillStyle = SOFT; c.font = '700 30px Tajawal, sans-serif'; c.fillText('تم جمع ' + Math.floor(pc * 100) + '%' + (data.date ? ' · آخر تحديث: ' + data.date : ''), W / 2, y + 66);
  // شريط الإهداء
  y += 100; const gy = y, gh = 440; rr(c, 50, gy, W - 100, gh, 36); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = M; c.lineWidth = 3; c.stroke();
  const cards = [[5, 'wedding', 'أحمد وسارة', 0.12, 300], [4, 'grad', 'مريم', -0.12, 165], [1, 'none', 'أمي', 0, 232]];
  for (const [d, o, n, r, x] of cards) {
    const k = a.makeCanvas(10, 10); drawGiftCard(k, { name: n, donor: 'محمد', design: d, occasion: o }, a.logoCard, a.dome);
    c.save(); c.translate(x, gy + gh / 2 + 8); c.rotate(r); c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 20; c.shadowOffsetY = 8; c.fillStyle = '#fff'; c.fillRect(-118, -148, 236, 296); c.shadowColor = 'transparent'; c.drawImage(k, -112, -140, 224, 280); c.restore();
  }
  c.textAlign = 'right'; const tx = W - 95;
  c.fillStyle = M; fit(c, 'أهدِ الأجر لمن تحب', '700 #px "Aref Ruqaa", serif', 76, 560); c.fillText('أهدِ الأجر لمن تحب', tx, gy + 120);
  c.fillStyle = INK; c.font = '500 32px Tajawal, sans-serif';
  ['تبرّع باسم شخص عزيز عليك', 'ونرسل له بطاقة إهداء', 'في الواتساب'].forEach((t, i) => c.fillText(t, tx, gy + 190 + i * 48));
  c.fillStyle = M; c.font = '800 30px Tajawal, sans-serif'; c.fillText('تخرج · زواج · للوالدين · صدقة جارية', tx, gy + 375);
  c.textAlign = 'center';
  // الرابط
  y = gy + gh + 30; rr(c, 60, y, W - 120, 130, 36); c.fillStyle = MD; c.fill();
  c.fillStyle = '#fff'; c.font = '700 32px Tajawal, sans-serif'; c.fillText('للتبرع والإهداء من موقعنا', W / 2, y + 52);
  c.fillStyle = PINK; c.font = '800 38px Tajawal, sans-serif'; c.direction = 'ltr'; c.fillText('afouq.github.io/Alaleem-mosque', W / 2, y + 102); c.direction = 'rtl';
}

// شهادة المساهمة: ترسم على canvas بحجم 1080×1350
const mar = '#6e2b2b', gold = '#b08a4a';
export function loadImg(src) { const i = new Image(); i.ready = new Promise(r => { i.onload = r; i.onerror = r; }); i.src = src; return i; }
export function drawCert(cv, { name, amount, project, ref, date }, logo, band) {
  const W = 1080, H = 1350; cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  x.fillStyle = '#f7f4ef'; x.fillRect(0, 0, W, H);
  x.strokeStyle = mar; x.lineWidth = 6; x.strokeRect(40, 40, W - 80, H - 80);
  x.strokeStyle = gold; x.lineWidth = 2; x.strokeRect(58, 58, W - 116, H - 116);
  if (band && band.naturalWidth) {
    const bh = 120, bw = band.naturalWidth * bh / band.naturalHeight;
    x.save(); x.beginPath(); x.rect(60, 0, W - 120, H); x.clip(); x.globalAlpha = .8;
    for (let px = (W / 2 - bw / 2) % bw - bw; px < W - 60; px += bw) x.drawImage(band, px, H - 60 - bh - 6, bw, bh);
    x.restore();
  }
  x.fillStyle = mar; x.fillRect(60, H - 66, W - 120, 4);
  if (logo && logo.naturalWidth) { const lh = 150, lw = logo.naturalWidth * lh / logo.naturalHeight; x.drawImage(logo, W / 2 - lw / 2, 95, lw, lh); }
  x.textAlign = 'center';
  const t = (s, y, f, col = mar, dir = 'rtl', max = W - 180) => { x.direction = dir; x.font = f; x.fillStyle = col; x.fillText(s, W / 2, y, max); };
  t('شهادة مساهمة', 330, '700 64px "Aref Ruqaa"');
  x.strokeStyle = gold; x.lineWidth = 2; x.beginPath(); x.moveTo(W / 2 - 170, 360); x.lineTo(W / 2 + 170, 360); x.stroke();
  t('يشكر مسجد العليم', 440, '500 38px Tajawal', '#444');
  t(name, 530, '700 72px Amiri');
  t('على المساهمة الكريمة بمبلغ', 615, '500 38px Tajawal', '#444');
  { // الرقم يمين و«ريال عماني» يساره
    const n = String(amount), u = 'ريال عماني', g = 18;
    x.direction = 'ltr'; x.font = '800 64px Tajawal'; const wn = x.measureText(n).width;
    x.direction = 'rtl'; x.font = '700 44px Tajawal'; const wu = x.measureText(u).width;
    const l = W / 2 - (wn + g + wu) / 2;
    x.fillStyle = mar; x.textAlign = 'left'; x.fillText(u, l, 700);
    x.direction = 'ltr'; x.font = '800 64px Tajawal'; x.fillText(n, l + wu + g, 700); x.textAlign = 'center';
  }
  t('في مشروع', 780, '500 36px Tajawal', '#444');
  t(project, 845, '700 48px Tajawal');
  t('تقبّل الله منكم وجعلها في ميزان حسناتكم', 935, '700 40px Amiri', gold);
  t('الرقم المرجعي', 995, '500 26px Tajawal', '#777');
  t(ref, 1035, '700 30px Tajawal', '#555', 'ltr');
  t(date, 1080, '500 26px Tajawal', '#777', 'ltr');
}

// قراءة إيصال التحويل: يطلع المبلغ والرقم المرجعي من النص اللي يقراه Tesseract
const AR = '٠١٢٣٤٥٦٧٨٩', FA = '۰۱۲۳۴۵۶۷۸۹';
export function normDigits(t) {
  return String(t || '').replace(/[٠-٩]/g, d => AR.indexOf(d)).replace(/[۰-۹]/g, d => FA.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
}
const REF_KEYS = /(ref(erence)?\.?\s*(no|number|#)?|transaction\s*(id|no|number|ref)|txn\s*(id|no)?|trx\s*(id|no)?|utr|رقم\s*المرجع|الرقم\s*المرجعي|المرجع|رقم\s*العملية|رقم\s*الحركة|رقم\s*التحويل)/i;
const AMT_KEYS = /(amount|total|omr|\bro\b|r\.o|المبلغ|مبلغ|ر\.?ع|ريال)/i;
const num = s => Number(String(s).replace(/,/g, ''));
export function parseReceipt(raw) {
  const text = normDigits(raw);
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let ref = '', amount = null;
  // البنك الوطني العماني: OMAB... مع جزء بعد الشرطة المائلة
  const nbo = text.match(/\b(O\s?M\s?A\s?B[0-9A-Z]{6,})\s*\/\s*([0-9]{5,})/i) || text.match(/\b(O\s?M\s?A\s?B[0-9A-Z]{8,})/i);
  if (nbo) ref = (nbo[1].replace(/\s/g, '') + (nbo[2] ? '/' + nbo[2] : '')).toUpperCase();
  // الرقم المرجعي: بنك مسقط يبدأ بـ BMCT، وبنك صحار بـ BSOHO
  const bm = text.match(/\b(b\s?m\s?c\s?t|b\s?s\s?o\s?h\s?o)[\s\-:]*([a-z0-9]{4,})(?:\s([0-9]{2,})(?![a-z]))?/i);
  if (bm && !ref) {
    const pre = bm[1].replace(/\s/g, '').toUpperCase();
    // O بعد BMCT غالباً قراءة غلط للصفر، ورقم بنك مسقط 12 خانة بعد BMCT
    let body = (bm[2] + (bm[3] || '')).replace(/^[oO](?=0)/, '').replace(/[oO]/g, '0').replace(/[iIl|]/g, '1').toUpperCase();
    if (pre === 'BMCT' && /^\d+$/.test(body) && body.length > 12) body = body.slice(-12);
    ref = pre + body;
  }
  // الرقم المرجعي: أطول رمز (6 خانات وأكثر) في سطر الكلمة أو السطر اللي بعده
  for (let i = 0; i < lines.length && !ref; i++) {
    if (!REF_KEYS.test(lines[i])) continue;
    for (const l of [lines[i].replace(REF_KEYS, ' '), lines[i + 1] || '']) {
      const toks = (l.match(/[A-Za-z0-9][A-Za-z0-9\-]{5,}/g) || []).filter(t => /\d/.test(t) && !/^\d{1,2}[-/]\d{1,2}/.test(t));
      if (toks.length) { ref = toks.sort((a, b) => b.length - a.length)[0]; break; }
    }
  }
  // المبلغ: رقم جنب كلمة المبلغ أو العملة، وإلا أول رقم بفاصلة عشرية
  const amtIn = l => (l.match(/\d{1,3}(?:,\d{3})+(?:\.\d{1,3})?|\d+\.\d{1,3}|\d+/g) || []).map(num).filter(v => v > 0 && v <= 100000);
  for (let i = 0; i < lines.length && amount === null; i++) {
    if (!AMT_KEYS.test(lines[i]) || REF_KEYS.test(lines[i])) continue;
    const c = [...amtIn(lines[i]), ...(lines[i + 1] && !REF_KEYS.test(lines[i + 1]) ? amtIn(lines[i + 1]) : [])];
    if (c.length) amount = c[0];
  }
  if (amount === null) { const m = text.match(/\b\d+\.\d{3}\b/); if (m) amount = num(m[0]); }
  return { ref, amount, to: payee(text), seen: payeeSeen(lines) };
}

// حساب المسجد ورقم التحويل الفوري (نفس اللي في الموقع)
export const PAYEES = [{ label: 'حساب المسجد', num: '0633500779380001' }, { label: 'رقم التحويل الفوري', num: '99646582' }];
export function payee(raw) {
  const t = normDigits(raw), d = t.replace(/[^0-9]/g, '');
  for (const p of PAYEES) if (d.includes(p.num) || (p.num.length > 10 && d.includes(p.num.slice(-8)))) return p.label;
  // أرقام مخفية جزئياً مثل XXXX80001 أو 9964****
  const masked = t.replace(/[\s\-]/g, '').match(/[0-9]*[x*•●]{2,}[0-9]*/gi) || [];
  for (const m of masked) { const pre = (m.match(/^[0-9]*/) || [''])[0], suf = (m.match(/[0-9]*$/) || [''])[0];
    if (pre.length + suf.length < 4) continue;
    for (const p of PAYEES) if ((p.num.startsWith(pre) || suf.length >= 5) && suf && p.num.endsWith(suf)) return p.label + ' (مخفي جزئياً)'; }
  return '';
}
// الرقم اللي في الإيصال بعد عنوان المستفيد، عشان يبان لو ما طابق
const PAYEE_KEYS = /(beneficiary\s*(mobile|account|iban)|account\s*number|iban|الهاتف\s*النقال|رقم\s*الهاتف\s*النقال\s*للمستفيد|حساب\s*المستفيد|رقم\s*الحساب)/i;
export function payeeSeen(lines) {
  for (let i = 0; i < lines.length; i++) {
    if (!PAYEE_KEYS.test(lines[i])) continue;
    for (const l of [lines[i], lines[i + 1] || '']) { const m = l.replace(/\s/g, '').match(/(OM\d{2})?\d{8,}/i); if (m) return m[0]; }
  }
  return '';
}

// يكبّر صورة الإيصال ويخليها رمادي بتباين أعلى، عشان الأرقام الصغيرة تنقرا صح
export function prepImage(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => {
      const sc = Math.max(1, Math.min(3, 2400 / im.naturalWidth)), cv = document.createElement('canvas');
      cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc);
      const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.filter = 'grayscale(1) contrast(1.4)';
      c.drawImage(im, 0, 0, cv.width, cv.height); res(cv);
    };
    im.onerror = rej; im.src = src;
  });
}

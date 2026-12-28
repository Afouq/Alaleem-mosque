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
  return { ref, amount };
}

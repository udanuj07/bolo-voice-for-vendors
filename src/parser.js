const BoloParser = (() => {
  const DEV = '०१२३४५६७८९';
  const NUMW = {
    ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, chah: 6, saat: 7, aath: 8, nau: 9, das: 10, dus: 10,
    gyarah: 11, barah: 12, pandrah: 15, bees: 20, pachees: 25, tees: 30, chalis: 40, pachas: 50, saath: 60, sattar: 70, assi: 80, nabbe: 90,
    sau: 100, hazaar: 1000, hazar: 1000, aadha: 0.5, adha: 0.5, dedh: 1.5, dhai: 2.5,
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50,
    hundred: 100, thousand: 1000, half: 0.5,
    'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'पाँच': 5, 'छह': 6, 'छः': 6, 'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10,
    'बीस': 20, 'तीस': 30, 'चालीस': 40, 'पचास': 50, 'साठ': 60, 'सत्तर': 70, 'अस्सी': 80, 'नब्बे': 90,
    'सौ': 100, 'हज़ार': 1000, 'हजार': 1000, 'आधा': 0.5, 'डेढ़': 1.5, 'ढाई': 2.5
  };
  const UNITS = {
    kilo: 'kg', kg: 'kg', kgs: 'kg', kilogram: 'kg', 'किलो': 'kg', 'किग्रा': 'kg',
    gram: 'g', grams: 'g', gm: 'g', 'ग्राम': 'g',
    dozen: 'dozen', darjan: 'dozen', 'दर्जन': 'dozen',
    piece: 'pc', pieces: 'pc', pcs: 'pc', pc: 'pc', pis: 'pc', 'पीस': 'pc', 'नग': 'pc',
    litre: 'L', liter: 'L', litres: 'L', ltr: 'L', 'लीटर': 'L',
    packet: 'packet', packets: 'packet', pkt: 'packet', 'पैकेट': 'packet',
    plate: 'plate', plates: 'plate', 'प्लेट': 'plate',
    cup: 'cup', cups: 'cup', 'कप': 'cup',
    bunch: 'bunch', gaddi: 'bunch', 'गड्डी': 'bunch'
  };
  const SALE = new Set(['becha', 'beche', 'bech', 'bechi', 'bika', 'bike', 'biki', 'bikri', 'sold', 'sale', 'sell', 'kamaya', 'kamai', 'mila', 'mile', 'aaya',
    'बेचा', 'बेचे', 'बेची', 'बिका', 'बिके', 'बिकी', 'बिक्री', 'कमाया', 'कमाई', 'मिला', 'मिले', 'आया']);
  const EXP = new Set(['laya', 'laye', 'laayi', 'laaya', 'lai', 'kharida', 'khareeda', 'kharide', 'kharcha', 'kharch', 'kharche', 'bought', 'buy', 'purchase',
    'expense', 'spent', 'spend', 'diya', 'diye', 'kiraya', 'rent', 'bijli',
    'लाया', 'लाए', 'लाई', 'खरीदा', 'खरीदे', 'खर्चा', 'खर्च', 'खर्चे', 'दिया', 'दिए', 'किराया', 'बिजली']);
  const RS = new Set(['rs', 'rs.', 'rupees', 'rupee', 'rupaye', 'rupay', 'rupaiya', 'rupya', 'inr', '₹', 'रुपये', 'रुपए', 'रुपया', 'रुपयों', 'रु']);
  const PREP = new Set(['mein', 'me', 'for', 'at', 'total', 'kul', 'ka', 'ke', 'ki', 'में', 'का', 'के', 'की', 'कुल']);
  const STOP = new Set(['mein', 'me', 'ka', 'ke', 'ki', 'ko', 'se', 'ne', 'hai', 'hain', 'hua', 'hue', 'ho', 'gaya', 'gayi', 'gaye', 'aaj', 'kal', 'maine', 'mera', 'meri',
    'main', 'i', 'my', 'today', 'for', 'at', 'of', 'the', 'a', 'an', 'total', 'kul', 'tak', 'hisab', 'per', 'each', 'rate', 'bhav', 'ek', 'was', 'worth', 'maal',
    'में', 'का', 'के', 'की', 'को', 'से', 'ने', 'है', 'हैं', 'हुआ', 'हुए', 'गया', 'गई', 'गए', 'आज', 'कल', 'मैंने', 'मैने', 'मेरा', 'मेरी', 'मैं', 'कुल', 'हिसाब', 'प्रति', 'रेट', 'भाव', 'माल', 'रुपये', 'रुपए']);
  const PERUNIT = /(hisab|हिसाब|\bper\b|प्रति|\beach\b|\brate\b|रेट|\bbhav\b|भाव)/;

  function normalise(input) {
    let s = String(input).toLowerCase();
    s = s.replace(/[०-९]/g, d => DEV.indexOf(d));
    s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
    s = s.replace(/₹/g, ' ₹ ');
    s = s.replace(/(\d)([a-zऀ-ॿ])/g, '$1 $2').replace(/([a-zऀ-ॿ])(\d)/g, '$1 $2');
    const toks = s.split(/\s+/).filter(Boolean).map(t => t.replace(/[?!"']/g, ''));
    return mergeNumberWords(toks);
  }

  function mergeNumberWords(toks) {
    const out = [];
    let i = 0;
    while (i < toks.length) {
      if (toks[i] in NUMW) {
        let total = 0, cur = 0, j = i;
        while (j < toks.length && toks[j] in NUMW) {
          const n = NUMW[toks[j]];
          if (n === 100) cur = (cur || 1) * 100;
          else if (n === 1000) { total += (cur || 1) * 1000; cur = 0; }
          else cur += n;
          j++;
        }
        out.push(String(total + cur));
        i = j;
      } else { out.push(toks[i]); i++; }
    }
    return out;
  }

  const isNum = x => /^\d+(\.\d+)?$/.test(x);

  function splitSegments(tokens) {
    const segs = [[]];
    tokens.forEach((t, i) => {
      const hasComma = /[,;|]$/.test(t);
      const clean = t.replace(/[,;|]+$/, '');
      const sep = ['aur', 'and', 'phir', 'then', 'और', 'फिर'].includes(clean);
      const dotEnd = /\.$/.test(clean) && !isNum(clean.slice(0, -1)) && clean !== 'rs.';
      if (sep) { segs.push([]); return; }
      if (clean) segs[segs.length - 1].push(dotEnd ? clean.slice(0, -1) : clean);
      if (hasComma || dotEnd) segs.push([]);
    });
    const out = [];
    let carry = [];
    segs.filter(s => s.length).forEach(seg => {
      if (!seg.some(isNum)) { carry = carry.concat(seg); return; }
      out.push(carry.concat(seg));
      carry = [];
    });
    if (carry.length && out.length) out[out.length - 1] = out[out.length - 1].concat(carry);
    return { segs: out, leftover: out.length ? [] : carry };
  }

  function parseSegment(t) {
    const joined = t.join(' ');
    let type = null;
    for (const w of t) if (SALE.has(w)) { type = 'sale'; break; }
    if (!type) for (const w of t) if (EXP.has(w)) { type = 'expense'; break; }
    type = type || 'sale';
    const nums = [];
    t.forEach((w, i) => { if (isNum(w)) nums.push(i); });
    let qIdx = -1, unit = '';
    for (const i of nums) { const nx = t[i + 1]; if (nx && UNITS[nx]) { qIdx = i; unit = UNITS[nx]; break; } }
    const rest = nums.filter(i => i !== qIdx);
    let aIdx = -1;
    for (const i of rest) if (RS.has(t[i + 1]) || RS.has(t[i - 1])) { aIdx = i; break; }
    if (aIdx < 0) for (const i of rest) if (PREP.has(t[i + 1]) || PREP.has(t[i - 1])) { aIdx = i; break; }
    if (aIdx < 0 && rest.length) aIdx = rest[rest.length - 1];
    if (aIdx < 0) return null;
    if (qIdx < 0) { const other = rest.filter(i => i !== aIdx)[0]; if (other !== undefined) qIdx = other; }
    let amount = parseFloat(t[aIdx]);
    const qty = qIdx >= 0 ? parseFloat(t[qIdx]) : null;
    if (qty && PERUNIT.test(joined) && unit) amount = amount * qty;
    if (!(amount > 0) || amount > 10000000) return null;
    const item = t.filter((w, i) => !isNum(w) && !UNITS[w] && !RS.has(w) && !STOP.has(w) && !SALE.has(w) && !EXP.has(w) && i !== qIdx && i !== aIdx).join(' ');
    return { type, item: item || '—', qty, unit, amount, raw: joined };
  }

  function parse(text) {
    const toks = normalise(text);
    const { segs, leftover } = splitSegments(toks);
    const entries = [];
    const skipped = leftover.length ? [leftover.join(' ')] : [];
    segs.forEach(s => { const e = parseSegment(s); if (e) entries.push(e); else skipped.push(s.join(' ')); });
    return { entries, skipped };
  }

  return { parse, normalise };
})();
if (typeof module !== 'undefined') module.exports = BoloParser;

const BoloParser = (() => {
  const DIGITS = ['०१२३४५६७८९', '০১২৩৪৫৬৭৮৯', '૦૧૨૩૪૫૬૭૮૯', '੦੧੨੩੪੫੬੭੮੯', '௦௧௨௩௪௫௬௭௮௯', '౦౧౨౩౪౫౬౭౮౯', '೦೧೨೩೪೫೬೭೮೯', '൦൧൨൩൪൫൬൭൮൯'];
  const DIGRE = new RegExp('[' + DIGITS.join('') + ']', 'g');
  const digitVal = d => { for (const s of DIGITS) { const i = s.indexOf(d); if (i >= 0) return i; } return d; };
  const NUMW = {
    ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, chah: 6, saat: 7, aath: 8, nau: 9, das: 10, dus: 10,
    gyarah: 11, barah: 12, pandrah: 15, bees: 20, pachees: 25, tees: 30, chalis: 40, pachas: 50, saath: 60, sattar: 70, assi: 80, nabbe: 90,
    sau: 100, hazaar: 1000, hazar: 1000, aadha: 0.5, adha: 0.5, dedh: 1.5, dhai: 2.5,
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50,
    hundred: 100, thousand: 1000, half: 0.5,
    'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'पाँच': 5, 'छह': 6, 'छः': 6, 'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10,
    'बीस': 20, 'तीस': 30, 'चालीस': 40, 'पचास': 50, 'साठ': 60, 'सत्तर': 70, 'अस्सी': 80, 'नब्बे': 90,
    'पाचशे': 500, 'पन्नास': 50, 'शंभर': 100, 'एकशे': 100, 'वीस': 20, 'तीस': 30, 'चाळीस': 40, 'पाच': 5, 'सहा': 6, 'सात': 7, 'आठ': 8, 'नऊ': 9, 'दहा': 10, 'दोन': 2, 'तीन': 3, 'चार': 4, 'પાંચસો': 500, 'પચાસ': 50, 'સો': 100, 'વીસ': 20, 'ત્રીસ': 30, 'ચાલીસ': 40, 'એક': 1, 'બે': 2, 'ત્રણ': 3, 'ચાર': 4, 'પાંચ': 5, 'છ': 6, 'સાત': 7, 'આઠ': 8, 'નવ': 9, 'દસ': 10, 'পাঁচশো': 500, 'পঞ্চাশ': 50, 'একশো': 100, 'শো': 100, 'বিশ': 20, 'ত্রিশ': 30, 'চল্লিশ': 40, 'এক': 1, 'দুই': 2, 'তিন': 3, 'চার': 4, 'পাঁচ': 5, 'ছয়': 6, 'সাত': 7, 'আট': 8, 'নয়': 9, 'দশ': 10, 'ஐநூறு': 500, 'ஐம்பது': 50, 'நூறு': 100, 'இருபது': 20, 'முப்பது': 30, 'நாற்பது': 40, 'ஒன்று': 1, 'இரண்டு': 2, 'மூன்று': 3, 'நான்கு': 4, 'ஐந்து': 5, 'ஆறு': 6, 'ஏழு': 7, 'எட்டு': 8, 'ஒன்பது': 9, 'பத்து': 10, 'ఐదు': 5, 'వందల': 100, 'వంద': 100, 'యాభై': 50, 'ఇరవై': 20, 'ముప్పై': 30, 'నలభై': 40, 'ఒకటి': 1, 'రెండు': 2, 'మూడు': 3, 'నాలుగు': 4, 'ఆరు': 6, 'ఏడు': 7, 'ఎనిమిది': 8, 'తొమ్మిది': 9, 'పది': 10, 'ಐನೂರು': 500, 'ಐವತ್ತು': 50, 'ನೂರು': 100, 'ಇಪ್ಪತ್ತು': 20, 'ಮೂವತ್ತು': 30, 'ನಲವತ್ತು': 40, 'ಒಂದು': 1, 'ಎರಡು': 2, 'ಮೂರು': 3, 'ನಾಲ್ಕು': 4, 'ಐದು': 5, 'ಆರು': 6, 'ಏಳು': 7, 'ಎಂಟು': 8, 'ಒಂಬತ್ತು': 9, 'ಹತ್ತು': 10, 'അഞ്ഞൂറ്': 500, 'അമ്പത്': 50, 'നൂറ്': 100, 'ഇരുപത്': 20, 'മുപ്പത്': 30, 'നാൽപ്പത്': 40, 'ഒന്ന്': 1, 'രണ്ട്': 2, 'മൂന്ന്': 3, 'നാല്': 4, 'അഞ്ച്': 5, 'ആറ്': 6, 'ഏഴ്': 7, 'എട്ട്': 8, 'ഒമ്പത്': 9, 'പത്ത്': 10, 'ਪੰਜ': 5, 'ਸੌ': 100, 'ਪੰਜਾਹ': 50, 'ਵੀਹ': 20, 'ਤੀਹ': 30, 'ਚਾਲੀ': 40, 'ਇੱਕ': 1, 'ਦੋ': 2, 'ਤਿੰਨ': 3, 'ਚਾਰ': 4, 'ਛੇ': 6, 'ਸੱਤ': 7, 'ਅੱਠ': 8, 'ਨੌਂ': 9, 'ਦਸ': 10,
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
  ['किलो','કિલો','কেজি','কিলো','கிலோ','కిలో','ಕಿಲೋ','കിലോ','ਕਿਲੋ','కిలోలు','કિલોગ્રામ'].forEach(u => { UNITS[u] = 'kg'; });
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

  const addAll = (set, words) => words.split(' ').forEach(w => set.add(w));
  addAll(SALE, 'विकले विकली विकला વેચ્યા વેચી વેચ્યું વેચ્યો বিক্রি বেচেছি বিক্রয় விற்றேன் விற்பனை అమ్మాను అమ్మకం ಮಾರಿದೆ ಮಾರಾಟ വിറ്റു വിൽപ്പന ਵੇਚੇ ਵੇਚਿਆ ਵੇਚੀ');
  addAll(EXP, 'आणला आणले आणली લાવ્યો લાવ્યા এনেছি কিনেছি খরচ வாங்கினேன் செலவு తెచ్చాను కొన్నాను ತಂದೆ ಖರೀದಿಸಿದೆ വാങ്ങി ചെലവ് ਲਿਆਂਦਾ ਖਰੀਦਿਆ ਖਰਚ');
  addAll(RS, 'रुपयांना રૂપિયા રૂ টাকা টাকার ரூபாய் ரூபாய்க்கு రూపాయలు రూపాయలకు రూపాయల రూపాయి ರೂಪಾಯಿ ರೂಪಾಯಿಗೆ രൂപ രൂപയ്ക്ക് രൂപയുടെ ਰੁਪਏ ਰੁਪਈਏ');
  addAll(PREP, 'ਵਿੱਚ ला ला');
  addAll(STOP, 'चा ला ना નો ની નું ના মাল মালের சரக்கு సరుకు ಸರಕು സാധനം ਦਾ ਦੇ ਵਿੱਚ ਨਾਲ दराने दर ભાવે ભાવ દરે দরে দর வீதம் చొప్పున ದರದಲ್ಲಿ നിരക്കിൽ ਹਿਸਾਬ ਮਾਲ માલ ಕಿಲೋಗೆ കിലോയ്ക്ക് કિલોના किलोला தின் ఈ આજે আজ இன்று ఇవాళ ಇಂದು ഇന്ന് ਅੱਜ');
  const PERUNIT = /(hisab|हिसाब|\bper\b|प्रति|\beach\b|\brate\b|रेट|\bbhav\b|भाव|दराने|ભાવ|দর|வீதம்|చొప్పున|ದರ|നിരക്ക|ਹਿਸਾਬ)/;

  function normalise(input) {
    let s = String(input).toLowerCase();
    s = s.replace(DIGRE, digitVal);
    s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
    s = s.replace(/₹/g, ' ₹ ');
    s = s.replace(/(\d)(\p{L})/gu, '$1 $2').replace(/(\p{L}|\p{M})(\d)/gu, '$1 $2');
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

  // Example sentences per language: [sale, spent, both, per kilo, in words]
  const EX = {
    en: ['5 kilo aloo becha 200 mein', '120 ka maal laya', '2 kilo pyaz becha 80, 150 ka maal laya', '3 kilo tamatar 40 rupaye kilo ke hisab se becha', 'paanch sau pachas ka maal laya'],
    hi: ['5 किलो आलू बेचा 200 में', '120 का माल लाया', '2 किलो प्याज बेचा 80, 150 का माल लाया', '3 किलो टमाटर 40 रुपये किलो के हिसाब से बेचा', 'पाँच सौ पचास का माल लाया'],
    mr: ['5 किलो बटाटे विकले 200 रुपये', '120 चा माल आणला', '2 किलो कांदे विकले 80, 150 चा माल आणला', '3 किलो टोमॅटो 40 रुपये किलो दराने विकले', 'पाचशे पन्नास चा माल आणला'],
    gu: ['5 કિલો બટાકા વેચ્યા 200 રૂપિયા', '120 નો માલ લાવ્યો', '2 કિલો ડુંગળી વેચી 80, 150 નો માલ લાવ્યો', '3 કિલો ટામેટા 40 રૂપિયા કિલોના ભાવે વેચ્યા', 'પાંચસો પચાસ નો માલ લાવ્યો'],
    bn: ['5 কেজি আলু বিক্রি 200 টাকা', '120 টাকার মাল এনেছি', '2 কেজি পেঁয়াজ বিক্রি 80, 150 টাকার মাল এনেছি', '3 কেজি টমেটো কেজি 40 টাকা দরে বিক্রি', 'পাঁচশো পঞ্চাশ টাকার মাল এনেছি'],
    ta: ['5 கிலோ உருளைக்கிழங்கு விற்றேன் 200 ரூபாய்', '120 ரூபாய்க்கு சரக்கு வாங்கினேன்', '2 கிலோ வெங்காயம் விற்றேன் 80, 150 ரூபாய்க்கு சரக்கு வாங்கினேன்', '3 கிலோ தக்காளி கிலோ 40 ரூபாய் வீதம் விற்றேன்', 'ஐநூறு ஐம்பது ரூபாய்க்கு சரக்கு வாங்கினேன்'],
    te: ['5 కిలో బంగాళదుంపలు అమ్మాను 200 రూపాయలు', '120 రూపాయల సరుకు తెచ్చాను', '2 కిలో ఉల్లిపాయలు అమ్మాను 80, 150 రూపాయల సరుకు తెచ్చాను', '3 కిలో టమాటాలు కిలో 40 రూపాయల చొప్పున అమ్మాను', 'ఐదు వందల యాభై రూపాయల సరుకు తెచ్చాను'],
    kn: ['5 ಕಿಲೋ ಆಲೂಗಡ್ಡೆ ಮಾರಿದೆ 200 ರೂಪಾಯಿ', '120 ರೂಪಾಯಿ ಸರಕು ತಂದೆ', '2 ಕಿಲೋ ಈರುಳ್ಳಿ ಮಾರಿದೆ 80, 150 ರೂಪಾಯಿ ಸರಕು ತಂದೆ', '3 ಕಿಲೋ ಟೊಮೆಟೊ ಕಿಲೋಗೆ 40 ರೂಪಾಯಿ ದರದಲ್ಲಿ ಮಾರಿದೆ', 'ಐನೂರು ಐವತ್ತು ರೂಪಾಯಿ ಸರಕು ತಂದೆ'],
    ml: ['5 കിലോ ഉരുളക്കിഴങ്ങ് വിറ്റു 200 രൂപ', '120 രൂപയുടെ സാധനം വാങ്ങി', '2 കിലോ ഉള്ളി വിറ്റു 80, 150 രൂപയുടെ സാധനം വാങ്ങി', '3 കിലോ തക്കാളി കിലോയ്ക്ക് 40 രൂപ നിരക്കിൽ വിറ്റു', 'അഞ്ഞൂറ് അമ്പത് രൂപയുടെ സാധനം വാങ്ങി'],
    pa: ['5 ਕਿਲੋ ਆਲੂ ਵੇਚੇ 200 ਰੁਪਏ', '120 ਦਾ ਮਾਲ ਲਿਆਂਦਾ', '2 ਕਿਲੋ ਪਿਆਜ਼ ਵੇਚੇ 80, 150 ਦਾ ਮਾਲ ਲਿਆਂਦਾ', '3 ਕਿਲੋ ਟਮਾਟਰ 40 ਰੁਪਏ ਕਿਲੋ ਦੇ ਹਿਸਾਬ ਨਾਲ ਵੇਚੇ', 'ਪੰਜ ਸੌ ਪੰਜਾਹ ਦਾ ਮਾਲ ਲਿਆਂਦਾ']
  };

  return { parse, normalise, examples: EX };
})();
if (typeof module !== 'undefined') module.exports = BoloParser;

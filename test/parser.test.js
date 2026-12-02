const P = require('../src/parser.js');
// [input sentence, expected entries as [type, item, qty, unit, amount]]
const cases = [
  ['aaj 5 kilo aloo becha 200 mein', [['sale', 'aloo', 5, 'kg', 200]]],
  ['5 kilo aloo becha 200 mein, 120 ka maal laya', [['sale', 'aloo', 5, 'kg', 200], ['expense', '—', null, '', 120]]],
  ['do kilo pyaz becha 80 rupaye', [['sale', 'pyaz', 2, 'kg', 80]]],
  ['paanch sau pachas ka maal laya', [['expense', '—', null, '', 550]]],
  ['3 kilo tamatar 40 rupaye kilo ke hisab se becha', [['sale', 'tamatar', 3, 'kg', 120]]],
  ['आज 5 किलो आलू बेचा 200 रुपये में', [['sale', 'आलू', 5, 'kg', 200]]],
  ['२ दर्जन केले बिके ३०० रुपये', [['sale', 'केले', 2, 'dozen', 300]]],
  ['sold 10 samosa for 100 rupees and bought oil for 250', [['sale', 'samosa', 10, '', 100], ['expense', 'oil', null, '', 250]]],
  ['kiraya 1,200 diya', [['expense', '—', null, '', 1200]]],
  ['ek hazaar paanch sau becha', [['sale', '—', null, '', 1500]]],
  ['hello bhai', []]
];
let failed = 0;
for (const [text, expected] of cases) {
  const got = P.parse(text).entries.map(e => [e.type, e.item, e.qty, e.unit, e.amount]);
  if (JSON.stringify(got) !== JSON.stringify(expected)) {
    failed++;
    console.error('FAIL:', text, '\n  got     ', JSON.stringify(got), '\n  expected', JSON.stringify(expected));
  }
}

// every example sentence shown in the app must parse to the amounts it promises
const want = [[200], [120], [80, 150], [120], [550]];
for (const [lang, list] of Object.entries(P.examples)) {
  list.forEach((s, i) => {
    const got = P.parse(s).entries.map(e => e.amount);
    if (JSON.stringify(got) !== JSON.stringify(want[i])) { failed++; console.error('FAIL example', lang, i, s, got); }
  });
}
console.log(failed ? `${failed} of ${cases.length} failed` : `All ${cases.length} parser tests passed`);
process.exit(failed ? 1 : 0);

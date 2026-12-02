/* Bolo scheme rules. Shared by the browser app and the serverless API. Indicative only. */
const BoloSchemes = (function () {
const SCHEMES=[
  {n:'PM-KISAN',i:'sprout',b:'₹6,000 a year in three instalments of ₹2,000 for landholding farmer families.',d:'Aadhaar, land records, bank account',w:'pmkisan.gov.in or a CSC',
  r:p=>p.land||p.job==='farmer'?(p.land?[2,'You are a farmer who owns land.']:[1,'Farmers qualify when the family holds cultivable land in its name.']):[0]},
  {n:'PM SVANidhi',i:'cart',b:'Collateral-free loan for street vendors: ₹10,000 first, then ₹20,000 and ₹50,000 as you repay on time.',d:'Aadhaar, mobile linked to Aadhaar, vendor certificate or Letter of Recommendation from the municipality',w:'pmsvanidhi.mohua.gov.in or a bank',
  r:p=>p.job==='vendor'?(p.area==='urban'?[2,'You are a street vendor in an urban area.']:[1,'Built for urban and nearby vendors; ask the block office whether your market is covered.']):[0]},
  {n:'PM Mudra Yojana',i:'rupee',b:'Collateral-free small-business loans: Shishu up to ₹50,000, Kishor up to ₹5 lakh, Tarun up to ₹10 lakh.',d:'Identity and address proof, business proof or plan, bank statements',w:'Any bank, small finance bank or MFI',
  r:p=>['vendor','shop','artisan'].includes(p.job)?[2,'You run a small non-farm business.']:['labour','home'].includes(p.job)?[1,'Useful if you start a small business of your own.']:[0]},
  {n:'PM Vishwakarma',i:'wrench',b:'For artisans in 18 traditional trades: ₹15,000 toolkit support, paid training and low-interest loans from ₹1 lakh.',d:'Aadhaar, mobile, bank account, proof of trade',w:'pmvishwakarma.gov.in or a CSC',
  r:p=>p.job==='artisan'?((p.age===''||p.age>=18)?[2,'You are an artisan aged 18 or above.']:[0]):p.job==='shop'?[1,'Applies if your trade is one of the 18 listed, for example a tailor or barber.']:[0]},
  {n:'PM Jeevan Jyoti Bima',i:'shield',b:'₹2 lakh life cover for about ₹436 a year, auto-debited from your bank account.',d:'Bank account, Aadhaar',w:'Your bank branch or net banking',
  r:p=>{const ok=p.age===''||(p.age>=18&&p.age<=50);if(!ok)return[0];return p.bank&&p.age!==''?[2,'You are aged 18 to 50 with a bank account.']:[1,p.bank?'Open to ages 18 to 50; enter your age to confirm.':'Open a bank account first (see PM Jan Dhan).'];}},
  {n:'PM Suraksha Bima',i:'shield',b:'₹2 lakh cover for accidental death or full disability for about ₹20 a year.',d:'Bank account, Aadhaar',w:'Your bank branch or net banking',
  r:p=>{const ok=p.age===''||(p.age>=18&&p.age<=70);if(!ok)return[0];return p.bank&&p.age!==''?[2,'You are aged 18 to 70 with a bank account.']:[1,p.bank?'Open to ages 18 to 70; enter your age to confirm.':'Open a bank account first.'];}},
  {n:'Atal Pension Yojana',i:'rupee',b:'A fixed monthly pension of ₹1,000 to ₹5,000 from age 60, depending on what you contribute.',d:'Bank account, mobile number, Aadhaar',w:'Your bank branch',
  r:p=>{const ok=p.age===''||(p.age>=18&&p.age<=40);if(!ok)return[0];return p.bank&&p.age!==''?[2,'You are aged 18 to 40 with a bank account. Not open to income-tax payers.']:[1,p.bank?'Open to ages 18 to 40; enter your age to confirm.':'Open a bank account first.'];}},
  {n:'Ayushman Bharat PM-JAY',i:'heart',b:'Health cover of ₹5 lakh per family per year in listed hospitals.',d:'Aadhaar, ration card, eligibility check',w:'mera.pmjay.gov.in or an empanelled hospital',
  r:p=>p.age!==''&&p.age>=70?[2,'Everyone aged 70 and above can get this cover.']:p.bpl?[2,'Poor households on the official list are covered.']:['vendor','farmer','artisan','labour','home'].includes(p.job)?[1,'Check on the PM-JAY site whether your household is on the eligibility list.']:[0]},
  {n:'PM Ujjwala Yojana',i:'flame',b:'A free LPG connection for women from poor households.',d:'Aadhaar, ration card, bank account, BPL proof',w:'Nearest LPG distributor',
  r:p=>p.gender==='female'&&p.nolpg?(p.bpl?[2,'You are a woman from a ration-card household with no LPG connection.']:[1,'Needs poor-household (BPL) proof; check at the distributor.']):[0]},
  {n:'PM Awas Yojana (Gramin)',i:'home',b:'Help to build a pucca house for rural families without one (about ₹1.2 lakh in plain areas).',d:'Aadhaar, bank account, job card',w:'Gram Panchayat or block office',
  r:p=>p.area==='rural'&&p.nohouse?(p.bpl?[2,'You live in a village without a pucca house and have a ration card.']:[1,'Selection uses the housing survey list; ask the Gram Panchayat.']):[0]},
  {n:'MGNREGA',i:'hat',b:'Up to 100 days of guaranteed paid unskilled work a year for rural households.',d:'Job card (apply at Gram Panchayat), Aadhaar, bank account',w:'Gram Panchayat',
  r:p=>p.area!=='rural'?[0]:(p.job==='labour'||p.bpl)?[2,'Rural household that can use paid manual work.']:[1,'Any rural adult willing to do manual work can register.']},
  {n:'Old Age Pension (NSAP)',i:'user',b:'Monthly pension for the elderly in poor households (central share ₹200 to ₹500; many states add more).',d:'Age proof, BPL proof, bank account',w:'Gram Panchayat or municipal office',
  r:p=>p.age!==''&&p.age>=60?(p.bpl?[2,'You are 60 or above in a ration-card household.']:[1,'Needs BPL status; check with your state social-welfare office.']):[0]},
  {n:'Sukanya Samriddhi',i:'heart',b:'A savings account for a girl child with a government-set interest rate and tax benefits.',d:'Girl\'s birth certificate, parent ID and address proof',w:'Post office or bank',
  r:p=>p.girl?[2,'You have a daughter under 10.']:[0]},
  {n:'PM Matru Vandana',i:'heart',b:'Cash support of ₹5,000 in instalments for a first child, for nutrition and rest.',d:'Aadhaar, bank account, health-card or pregnancy proof',w:'Anganwadi centre or health centre',
  r:p=>p.preg?[2,'You are expecting or recently had your first child.']:[0]},
  {n:'PM Jan Dhan Yojana',i:'bank',b:'A zero-balance bank account with a RuPay debit card and accident cover.',d:'Aadhaar or other ID',w:'Any bank branch or banking correspondent',
  r:p=>!p.bank?[2,'You do not have a bank account yet, and most schemes pay into one.']:[0]},
  {n:'e-Shram card',i:'id',b:'A national ID for unorganised workers with free accident insurance of ₹2 lakh.',d:'Aadhaar, mobile linked to Aadhaar, bank account',w:'eshram.gov.in or a CSC',
  r:p=>{const ageOk=p.age===''||(p.age>=16&&p.age<=59);if(!ageOk)return[0];return['labour','vendor','artisan'].includes(p.job)?[2,'You work in the unorganised sector and are aged 16 to 59.']:p.job==='farmer'?[1,'Agricultural workers can register.']:[0];}}
];
const DEFAULT_PROFILE = {age:'',gender:'any',job:'vendor',area:'urban',land:false,bank:true,bpl:false,nohouse:false,nolpg:false,girl:false,preg:false};
function normaliseProfile(p) {
  const o = Object.assign({}, DEFAULT_PROFILE, p || {});
  o.age = (o.age === '' || o.age == null || isNaN(+o.age)) ? '' : Math.max(0, Math.min(110, +o.age));
  ['land','bank','bpl','nohouse','nolpg','girl','preg'].forEach(k => { o[k] = !!o[k]; });
  if (!['male','female','any'].includes(o.gender)) o.gender = 'any';
  if (!['rural','urban'].includes(o.area)) o.area = 'urban';
  if (!['vendor','shop','artisan','farmer','labour','home','student','other'].includes(o.job)) o.job = 'other';
  return o;
}
function match(profile) {
  const p = normaliseProfile(profile);
  return SCHEMES.map(s => ({ s, r: s.r(p) })).filter(x => x.r[0] > 0).sort((a, b) => b.r[0] - a.r[0]);
}
return { SCHEMES, match, normaliseProfile, DEFAULT_PROFILE };
})();
if (typeof module !== 'undefined') module.exports = BoloSchemes;

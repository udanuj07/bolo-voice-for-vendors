# Bolo बोलो

**Speak. It writes it down.**

Bolo is a voice-first tool for street vendors and small shopkeepers in India. It combines two things on one voice engine:

1. **Khata (ledger):** say "5 kilo aloo becha 200 mein, 120 ka maal laya" and Bolo records a sale and an expense, shows daily profit, and produces an income statement a lender can use.
2. **Yojana (scheme finder):** say "main kisan hoon, umar 45 saal, gaon mein, meri zameen hai" and Bolo lists the central government schemes you are likely eligible for, with the documents needed and where to apply.

It is a single static web page. No server, no account, no build tooling needed to run it.

## The problem

Millions of vendors track money in their heads or on scraps of paper. They do not know their real profit, cannot prove income to a bank, and are not reached by apps designed around typing and English. Many also miss schemes they qualify for because the information is hard to find and written in forms they do not speak.

## Features

| Area | What it does |
|------|--------------|
| Voice input | Browser speech recognition in 10 Indian languages (Hindi, English, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi) |
| Ledger parser | Reads sales and expenses from Hinglish, Devanagari and English sentences, including number words ("paanch sau pachas" = 550), Devanagari digits, quantities, units and per-unit pricing |
| Daily summary | Today's sales, expenses and profit, spoken aloud in Hindi or English |
| 7-day chart | Sales versus expenses, plus best sellers |
| Income statement | Self-declared statement with period, totals, average daily profit and an estimated monthly profit, copyable as text or CSV |
| Languages | The whole interface switches language with the voice language: Hindi in full, and the main screens in Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam and Punjabi (English fallback for the rest) |
| Sign in | Instagram-style: user ID and password, with *Forgot password?*, *New user? Create account* and *Admin sign in*. New users give a vendor or kisan card number, phone, email, a user ID and a password. Forgot password sends a 6-digit OTP to the phone or email; until an SMS/email service is connected it runs in demo mode and shows the code on screen. Accounts are kept on the device only. Admins sign in with an admin ID and password checked by the server (`ADMIN_PASSWORD` env var, optional `ADMIN_ID`, 8-hour signed token) and get an Admin tab with live server status |
| Scheme finder | 59 central schemes in 8 categories (business, farming, health, home, education, skills, insurance and pension, food and support), matched to age, occupation, area, gender, caste/minority/disability and household details. State schemes vary and are not listed |
| Accuracy tracking | Mark each entry correct or wrong. The Impact tab turns this into a parsing accuracy figure for pilots |
| Earnings model | Adjustable calculator for subscription and loan-referral revenue |
| Cloud backup | Optional. Back up the khata with a private Bolo code and restore it on another phone |
| Lender link | Share a read-only income statement page with a bank or lender (sample data is never shared) |
| Developer API | Parser and scheme rules exposed as serverless endpoints for bots and partner apps |
| Design | Apple-style interface with an animated opening, light and dark mode, and a bottom tab bar |

By default everything is stored in the browser's `localStorage`. Nothing leaves the device unless the user turns on cloud backup or creates a lender link.

## Run it

Open `index.html` in Chrome or Edge. That is all.

Voice input uses the Web Speech API, which works in Chrome and Edge over `https://` or `localhost`, and asks for microphone permission. Typing always works as a fallback.

```bash
git clone <your-repo-url>
cd bolo-voice-for-vendors
npm start        # serves the folder locally (needs Node.js)
```

## Develop

```
src/parser.js        Ledger sentence parser (pure functions, no DOM)
src/schemes.js       Scheme eligibility rules, shared by the app and the API
src/template.html    UI and rendering. Placeholders /*PARSER*/ and /*SCHEMES*/
api/index.js         Serverless backend (one function behind /api/*)
build.js             Inlines parser and schemes into the template, writes index.html
test/                Parser, scheme and API tests
vercel.json          Rewrites /api/:route and sets the microphone Permissions-Policy
```

```bash
npm run build    # regenerate index.html after editing src/
npm test         # parser, scheme and API tests
```

Edit files in `src/` and `api/`, never `index.html` directly.

## Backend API

One Vercel serverless function (`api/index.js`) serves these routes. CORS is open for the read and compute routes.

| Route | Purpose |
|-------|---------|
| `GET /api/health` | Status, version and whether backup storage is on |
| `POST /api/parse` | `{"text":"5 kilo aloo becha 200 mein"}` returns ledger entries |
| `POST /api/schemes` | `{"profile":{"job":"farmer","age":45,"land":true,"area":"rural"}}` returns matching schemes |
| `PUT /api/sync` | `{"code","entries","profile"}` saves a backup |
| `GET /api/sync?code=...` | Restores a backup |
| `GET /api/statement?id=...` | Read-only lender statement page (`&format=json` for data) |

Backup storage uses Upstash Redis through the Vercel Marketplace. Add it under Storage in the Vercel dashboard and connect it to the project; the function reads `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Without it, `parse` and `schemes` still work and the backup routes answer 503.

Privacy: a backup is stored under a random 24-character code that lives only on the user's device. The lender link uses a one-way hash of that code, so the link cannot be used to read or change the backup. The statement holds totals only, never individual entries.

## Deploy

Any static host works. For Vercel:

```bash
npm i -g vercel
vercel --prod
```

`vercel.json` sets a `Permissions-Policy` header that allows microphone use on your own origin. Or import the repository in the Vercel dashboard with Framework Preset "Other", Build Command `node build.js && mkdir -p public && cp index.html public/index.html` and Output Directory `public`.

## How the parser works

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). In short: normalise text, merge number words into digits, split into one segment per transaction, then pick the transaction type, quantity, unit, amount and item name from each segment using small keyword lists.

## Pilot it with real vendors

The strongest evidence for this project is real use, not a demo. [docs/FIELD_TEST_GUIDE.md](docs/FIELD_TEST_GUIDE.md) describes a four-week pilot with 15 to 20 vendors and which numbers to collect.

## Schemes and accuracy of information

The scheme list is indicative. Benefit amounts, age limits and conditions change, and each scheme has further requirements. Eligibility messages say "Likely" or "Check", never "Approved". Always confirm at a Common Service Centre, a bank or the official portal. See [docs/SCHEMES.md](docs/SCHEMES.md) for the list and how to update it.

## Honest limitations

- Item and keyword vocabulary is strongest in Hindi and English. Other languages get their amounts read from digits, but need their own word lists in `src/parser.js` for good item and verb detection.
- The spoken summary exists only in Hindi and English.
- Parsing is rule-based, so unusual phrasings can be misread. The review buttons exist so you can measure how often.
- Income statements are self-declared and unaudited. A lender decides how much weight to give them.
- Data lives in one browser on one device. There is no sync or backup yet.
- Speech recognition quality depends on the browser and on background noise in a market.

## Roadmap

- WhatsApp or Telegram bot so vendors install nothing
- Dialect-specific word lists and a fallback to a language model for unclear sentences
- Spoken summaries in more languages
- Cloud sync and vendor-controlled sharing of statements with lenders
- Application help for schemes, with CSC and NGO partners
- Regular verification of scheme data against official sources

## License

MIT. See [LICENSE](LICENSE).

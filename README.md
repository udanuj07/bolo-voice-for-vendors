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
| Scheme finder | 16 central schemes matched to age, occupation, area, gender and household details |
| Accuracy tracking | Mark each entry correct or wrong. The Impact tab turns this into a parsing accuracy figure for pilots |
| Earnings model | Adjustable calculator for subscription and loan-referral revenue |

Everything is stored in the browser's `localStorage`. Nothing is sent to a server.

## Run it

Open `index.html` in Chrome or Edge. That is all.

Voice input uses the Web Speech API, which works in Chrome and Edge over `https://` or `localhost`, and asks for microphone permission. Typing always works as a fallback.

```bash
git clone <your-repo-url>
cd bolo
npm start        # serves the folder locally (needs Node.js)
```

## Develop

The page is built from two source files so the parser can be tested on its own.

```
src/parser.js        Ledger sentence parser (pure functions, no DOM)
src/template.html    UI, scheme rules, rendering. Contains a /*PARSER*/ placeholder
build.js             Inlines the parser into the template and writes index.html
test/parser.test.js  Parser test cases
index.html           Built output, ready to host
```

```bash
npm run build    # regenerate index.html after editing src/
npm test         # run the parser tests
```

Edit files in `src/`, never `index.html` directly.

## Deploy

Any static host works. For Vercel:

```bash
npm i -g vercel
vercel --prod
```

`vercel.json` sets a `Permissions-Policy` header that allows microphone use on your own origin. Or import the repository in the Vercel dashboard with Framework Preset "Other" and no build command.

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

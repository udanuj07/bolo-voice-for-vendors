# Architecture

Bolo is a single-page static app. The browser does everything.

```
 voice (Web Speech API) ─┐
                         ├─> text ─> parser ─> entries ─> localStorage ─> views
 typed text ─────────────┘                                   │
                                                             ├─ Khata (tiles, chart, list)
 profile form / voice ─> profile ─> scheme rules ────────────┼─ Yojana (matched schemes)
                                                             └─ Impact (accuracy, earnings)
```

## Files

| File | Role |
|------|------|
| `src/parser.js` | `BoloParser.parse(text)` returns `{ entries, skipped }`. Pure functions, runs in Node for tests |
| `src/template.html` | Styles, icon sprite, markup, state, rendering and scheme rules |
| `build.js` | Inlines the parser into the template, writing `index.html` |

## Parser pipeline

1. **Normalise.** Lowercase. Convert Devanagari digits to ASCII. Remove thousands commas (`1,200` becomes `1200`). Split digits from letters (`5kg` becomes `5 kg`). Tokenise on whitespace.
2. **Merge number words.** Runs of tokens like `do sau pachas` or `ek hazaar paanch sau` become one number using a small additive and multiplicative rule (100 and 1000 multiply what came before).
3. **Segment.** Split on commas, semicolons, full stops, and joiners such as `aur`, `and`, `phir`. Segments without a number are merged into a neighbour, so `aloo aur pyaz 100 mein` is not cut in the wrong place.
4. **Parse each segment.**
   - Type: sale words win over expense words. If neither appears, assume a sale.
   - Quantity: the number directly followed by a known unit (kg, dozen, piece, litre, packet and so on).
   - Amount: a number next to a rupee word, else next to `mein`, `ka`, `for` and similar, else the last remaining number.
   - Per-unit pricing: if the segment says `hisab`, `per`, `each` and a quantity exists, the amount is multiplied by the quantity.
   - Item: leftover words after removing numbers, units, rupee words, type words and stop words.
5. **Report.** Segments with no readable amount are returned in `skipped`, and the UI shows them instead of silently dropping them.

## Adding a language

Open `src/parser.js` and extend:

- `NUMW` with number words in that language
- `UNITS` with unit words mapped to a canonical unit
- `SALE` and `EXP` with words for selling and buying or spending
- `RS`, `PREP`, `STOP` with rupee words, linking words and filler

Then add sentences to `test/parser.test.js` first and make them pass.

## Scheme rules

Each scheme in `src/template.html` has a rule function `r(profile)` returning:

- `[2, reason]` likely eligible
- `[1, reason]` worth checking
- `[0]` not shown

The profile has `age`, `gender`, `job`, `area`, and flags `land`, `bank`, `bpl`, `nohouse`, `nolpg`, `girl`, `preg`.

## Data and privacy

State is one JSON object under the `localStorage` key `bolo.v1`. It holds entries, language, profile and calculator inputs. There are no network calls other than loading fonts. Clearing site data deletes everything.

## Known constraints

- Web Speech API availability varies by browser and may send audio to the browser vendor's speech service. State this to vendors before a pilot.
- `localStorage` can be unavailable (private mode). The app wraps access in try/catch and still works for the session.

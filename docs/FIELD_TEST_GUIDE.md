# Field test guide

A pilot with real vendors turns this from a demo into evidence. Plan four weeks with 15 to 20 vendors in one market or street.

## Before you start

- Ask each vendor for consent. Explain what is recorded, that it stays on their phone, and that they can stop at any time.
- Tell them that speech recognition in the browser may use the browser vendor's cloud service.
- Do not collect names or phone numbers unless you need them. Use vendor numbers (V01, V02).

## Week 1: listen

Sit with 10 vendors. Write down, word for word, how they say their sales and purchases. Add the words and phrases you did not expect to `test/parser.test.js` as failing tests, then extend `src/parser.js` until they pass.

## Weeks 2 to 3: pilot

- Install the page on each vendor's phone (open it in Chrome, then Add to Home screen).
- Each evening, sit with the vendor for the first week and review the day's entries together.
- On the Khata tab, mark each entry with the tick if Bolo understood it or the cross if not. This feeds the accuracy figure on the Impact tab.

## Week 4: measure

Collect these numbers:

| Measure | How |
|---------|-----|
| Parsing accuracy | Ticks divided by ticks plus crosses (Impact tab) |
| Retention | Vendors still recording in week 4 divided by vendors who started |
| Days recorded per vendor | Impact tab shows days with records |
| Time to record a day | Time a few vendors speaking versus writing |
| Income visibility | Ask each vendor if they knew their daily profit before and after |
| Scheme follow-through | How many applied for a scheme the finder suggested |

## What to present

- Accuracy and retention with the number of vendors behind them
- One vendor's story, with their permission, ideally on video
- The most common misreads and what you changed to fix them
- What you would not claim yet (small sample, one market, one language)

## Ethics

Keep the data on the vendor's device. Do not show one vendor's numbers to another. Do not present income statements to a lender without the vendor deciding to share them. Say clearly that statements are self-declared.

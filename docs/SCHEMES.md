# Schemes covered

These are central government schemes written into `src/template.html`. They were included from general knowledge and have **not** been checked line by line against official sources in this repository. Before showing this to real users, verify each row on the official portal and fix anything out of date.

| Scheme | What it offers (summary) | Who it points to |
|--------|--------------------------|------------------|
| PM-KISAN | Income support for landholding farmer families | Farmers with land |
| PM SVANidhi | Collateral-free working-capital loan for street vendors | Street vendors, mainly urban |
| PM Mudra Yojana | Collateral-free small-business loans in tiers | Vendors, shop owners, artisans |
| PM Vishwakarma | Toolkit support, training and loans for 18 traditional trades | Artisans |
| PM Jeevan Jyoti Bima | Life cover | Ages 18 to 50 with a bank account |
| PM Suraksha Bima | Accident cover | Ages 18 to 70 with a bank account |
| Atal Pension Yojana | Fixed pension from age 60 | Ages 18 to 40 with a bank account |
| Ayushman Bharat PM-JAY | Health cover | Poor households, and everyone aged 70 and above |
| PM Ujjwala Yojana | Free LPG connection | Women in poor households without LPG |
| PM Awas Yojana (Gramin) | Help to build a pucca house | Rural households without one |
| MGNREGA | Guaranteed paid manual work | Rural households |
| Old Age Pension (NSAP) | Pension for the elderly in poor households | Age 60 and above |
| Sukanya Samriddhi | Savings account for a girl child | Parents of a daughter under 10 |
| PM Matru Vandana | Cash support for a first child | Expecting or new mothers |
| PM Jan Dhan Yojana | Zero-balance bank account | People without a bank account |
| e-Shram card | National ID and accident insurance for unorganised workers | Workers aged 16 to 59 |

## Rules for changing a scheme

1. Check the official portal or the latest government notification.
2. Edit the scheme object in `SCHEMES` in `src/template.html`: `b` (benefit), `d` (documents), `w` (where to apply) and the rule `r`.
3. Run `npm run build`.
4. Record the date and source of the check in your commit message.

## State schemes

State governments run many more schemes, often with better benefits. A useful next step is a per-state layer that adds state schemes on top of this central list.

## Wording

The app says "Likely" or "Check". It must never say a person is approved or guaranteed. Eligibility depends on details this app does not collect.

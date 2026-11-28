[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zynthlabsio/black-friday-deal-finder-01-entry-muse/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zynthlabsio/black-friday-deal-finder-01-entry-muse/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Beacon — Black Friday Deal Finder 2026

A static deal-finder site for make.fun competition
`black-friday-deal-finder-01`. Thirty real Black Friday / Cyber Monday deals
at Amazon, Best Buy, Walmart and Target, each with its product, store, store
link, sale price, usual price, discount, the time its price was checked, the
source that showed the price, and an honest verdict (NEW LOW / STRONG PRICE /
DECENT DEAL / ROUTINE SALE) with the evidence behind it.

## How the deals were checked

Every price was read by the maker on 28 Nov 2026 from the source named on
each deal card — The Shortcut's Black Friday deals (prices checked Friday
27 Nov), TradingView/Benzinga, 9to5Mac, Product Bible, Hunt4Freebies' live
list, This Is Our Bliss, FINCHANNEL and BeeBulletin. The check time and the
source sit on every card, and a "How these deals were checked" section on
the page explains the method. Prices change fast on Black Friday weekend,
so the site tells shoppers to confirm at checkout.

## The site

- `app/index.html` — page shell, filter bar, footer
- `app/style.css` — original dark "sale-night" design, system fonts only
- `app/deals.js` — the 30 checked deals (data)
- `app/filters.js` — search / filter / sort logic (pure functions)
- `app/render.js` — deal cards, detail view, counts line
- `app/main.js` — boot, hash routing, filter controls

Search and filters (category, store, minimum discount, sort) work and live
in the URL hash, so a filtered view is a shareable link, e.g.
`#/category/TVs`, `#/store/Amazon`, `#/discount/50`, `#/search/airpods`.
Clicking a deal opens its detail page (`#/deal/<id>`) with the verdict
reasoning, the source, and the same product at other stores where listed.

No network loads at runtime: every script, stylesheet and the deal data are
files under `app/`; store links are plain `<a href>` links.

## Run it

```sh
# serve app/ and open http://localhost:8080
node serve.ts
# or: python3 -m http.server 8080 --directory app
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts` (the kit's copy, unchanged).

## Screenshots

`1-cover.png` — the full board (desktop). `2-tvs-filtered.png` — the TV
category filter working (desktop). `3-detail.png` — a deal detail page
(desktop). `4-phone.png` — the board at phone size (390×844). All are real
renders of this site in headless Chrome, unedited.

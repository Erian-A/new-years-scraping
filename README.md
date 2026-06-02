# new-years-scraping

Scrapes [Sympla](https://www.sympla.com.br/) for New Year's Eve party listings in Belo Horizonte and writes the results to a CSV spreadsheet — title, date, venue, ticket prices, and (for 2025+) whether the event advertises open bar / open food.

Born from the very practical problem of comparing dozens of réveillon events without clicking through every Sympla page by hand.

## Run

```bash
npm install
npm run build

npm start             # latest configured year (currently 2025)
npm start -- 2024     # specific year
```

Output is written to `./data<year>.csv`.

Puppeteer launches a visible Chrome window — Sympla is sensitive to headless mode, so leave it visible while it runs.

## Adding a new year

Add an entry to `SITES` in [src/config/sites.ts](src/config/sites.ts) with that year's listing URLs and CSS selectors. No other code changes needed.

## Layout

```
src/
  index.ts            CLI entry — picks year, runs scraper, writes CSV
  config/sites.ts     per-year listing URLs + CSS selectors
  scraper/sympla.ts   generic scraper driven by SiteConfig
  io/csv.ts           CSV serialization
  models/event.ts     Event / OpenFlags types
```

# Ecommorce-Review

A simple **Review Analytics Dashboard** — a single-page web app that shows customer reviews for products across different e-commerce platforms, with sentiment stats and a distribution chart.

## What it does

- **Sentiment summary cards** — shows the percentage of Positive (5 stars), Average (3–4 stars), and Negative (1–2 stars) reviews at a glance.
- **Review distribution chart** — a doughnut chart (Chart.js) breaking down Positive / Average / Negative reviews.
- **Search reviews** — live text search across review content.
- **Filter by star rating** — filter the review list by 1–5 stars.
- **Review cards** — each review shows the product badge, platform (Amazon / Flipkart / Meesho), star rating, and review text.
- **Add Product Platform** — a modal form lets you add a product and its platform to the in-memory product list (logged to the console).
- **AI Summary section** — displays a static summary line (the data here is hardcoded sample data, not real AI output).

> Note: all products and reviews are sample data hardcoded in `script.js` — there's no backend or database. The "AI Summary" text is a fixed string, not a real AI call.

## Tech stack

- Plain HTML, CSS, and JavaScript (no build step, no bundler)
- [Chart.js](https://www.chartjs.org/) and `chartjs-plugin-datalabels` via jsDelivr CDN for the doughnut chart
- Dark gradient theme with a responsive grid layout (stacks on mobile)

## Project structure

```
Ecommorce-Review/
├── index.html   # Dashboard page: summary cards, chart, search, filter, reviews, modal
├── script.js    # Sample review data, stats calculation, Chart.js chart,
                 # search/filter logic, review rendering, add-product modal
└── style.css    # Dark-theme styling, cards, modal, responsive layout
```

## Run it locally

No dependencies to install and no build step — just open the page in a browser:

```bash
# Option 1: open directly
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux

# Option 2: serve it (recommended, keeps CDN loading happy)
npx serve .
# or
python3 -m http.server 8000
# then visit http://localhost:8000
```

> The chart loads Chart.js from a CDN, so you need an internet connection for the chart to render.

## Notes

This is a front-end-only learning project. If you want to take it further: connect a real reviews API or backend, persist added products (localStorage or a database), and replace the hardcoded summary with an actual sentiment-analysis API.

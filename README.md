<<<<<<< HEAD
# Growth Commerce — Sales Overview Dashboard

Responsive React + Vite admin dashboard for Growth Ecommerce Store Global, an organic cosmetics and wellness store.

## Features
- Responsive admin shell with desktop sidebar and mobile navigation.
- Four supplied November 2026 summary metrics.
- Weekly paid-sales chart calculated from the local mock transaction data.
- Search by product name or transaction ID.
- Filter transactions by Paid, Pending, or Refunded status, with a reset action.
- Download the currently displayed (filtered) transaction rows as an Excel-compatible UTF-8 CSV file.
- Accessible six-column transaction table with all 48 mock records, a CSV export action, and an internal horizontal scroll region on narrow screens.
- INR currency formatting, semantic table headings, visible keyboard focus and reduced-motion support.

## Requirements
- Node.js 22 or newer (Node.js 22 LTS recommended).
- npm (bundled with Node.js).

## Install and run
Open a terminal in the folder containing `package.json` and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build and preview

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    DashboardLayout.jsx   # Main layout, navigation, filters and metrics
    MetricCard.jsx        # Reusable metric card
    SalesChart.jsx        # Weekly paid-sales chart
    TransactionTable.jsx  # Responsive transaction table
  App.jsx
  main.jsx
  styles.css
  metrics.json
  transactions.json
public/
  growth-mark.svg
```

## Data notes
- The dashboard uses local mock JSON data only; it does not connect to the client's private backend endpoints.
- The supplied November 2026 transaction IDs, dates, quantities, amounts and statuses are preserved. Product names use organic cosmetics and wellness examples to match the client business context.
- The four summary KPI values remain the supplied static values and do not change when the transaction table is filtered.
- The weekly chart aggregates Paid transaction amounts from the local sample data; it is a sample-data visualization, not a live analytics feed.

## Responsive implementation
- The content grid uses 12 columns.
- Desktop: four metric cards each span three columns.
- Tablet: metric cards wrap across six-column spans.
- Mobile: compact top navigation, two-column metric cards, stacked filters and a horizontally scrollable transaction table. The CSV export button remains available above the table.
- The table scrolls within its own region to avoid horizontal page overflow.

## Verification
Run `npm install` and `npm run build` locally before submission. The CSV export uses the rows currently visible after search and payment-status filtering. Then run `npm run dev` and inspect the browser console at desktop (1440px), tablet (768px), and mobile (390px and 320px) widths. Capture screenshots from the actual running app in `evidence/`. Do not submit client reference images as test evidence.
=======
# GrowthCommerceDashboard
Responsive React + Vite Sales Overview Dashboard for Growth Ecommerce Store Global, featuring sales metrics, transaction logs, search, filters and CSV export.
>>>>>>> 8505d33d8b9a15f988d3cc9fb9f93e6ec2248cc0

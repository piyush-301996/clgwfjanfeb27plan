# C L Gupta Exports — Wood Furniture Production Plan

A responsive Google Apps Script web app for the Jan–Feb 2027 production plan. It reads the **Window wise** and **PO Wise plan** tabs from the linked Google Sheet.

## Deploy as a Google Apps Script web app

1. Create a project at [script.google.com](https://script.google.com).
2. Replace the default server file with the contents of `Code.gs`.
3. Add an HTML file named `index` and paste in the contents of `index.html`.
4. In `Code.gs`, verify `SPREADSHEET_ID` points to the production spreadsheet.
5. Run a server function once and approve the spreadsheet permissions.
6. Select **Deploy → New deployment → Web app**. Choose the appropriate execution identity and restrict access to the intended company users.

The Apps Script server reads the sheet using the executing account's permissions. Do not deploy the app to a public audience unless the production plan is intended to be public. The dashboard fetches fresh data when opened and whenever **Refresh plan** is selected.

## Run locally

Open `index.html` with VS Code Live Server, or serve this folder from a local web server (for example, `python -m http.server 8000`) and open `http://localhost:8000`. Outside Apps Script, the dashboard uses the public Google Sheets CSV endpoint, so the workbook must be shared with **Anyone with the link — Viewer** for local preview.

Use the theme button in the top bar to switch between light and dark mode. Your choice is saved in this browser.

## Included

- Window-wise plan with all source columns and delivery-window quantities.
- PO-wise plan with purchase-order, buyer, quantity and delivery-date fields.
- Live plan totals, unique SKU and delivery-window summaries.
- Search across all columns, buyer filtering, searchable multi-select filters on every column, sortable columns and paginated results.
- User-selectable light and dark themes, with the preference remembered between visits.
- Responsive layout for desktop, tablet and mobile.
- Apps Script server-side sheet access, with a CSV fallback for local preview.

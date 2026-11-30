---
name: Sales Report Automation
description: "A simple sales reporting system for small shops in Google Sheets: enter sales in one sheet and get a live KPI dashboard, weekly trend, top products, low-stock alerts and monthly target tracking — $9 once."
version: 2.3
---

# Sales Report Automation

Sales Report Automation is a simple sales reporting system for small shops and online sellers, built on Google Sheets and Apps Script.

Enter your sales in one sheet and get live reports out. No complex setup, no monthly fee.

## What you get

- Live KPI dashboard: sales today, this week and this month, profit and margin, number of sales, average sale value, and growth vs last month.
- Weekly sales trend with profit, top products by units, sales and profit, and low-stock warnings.
- Monthly target tracking with an achievement percentage.
- A phone-friendly web dashboard you can open in the sheet or as a web app.
- Products, customers, inventory log, targets and settings tabs in the same sheet.

## How it works

All sales data lives in one tab, Raw_Data. Every number on the Dashboard is a live formula reading Raw_Data: change a sale and the dashboard updates. Nothing is typed into the Dashboard by hand.

Raw_Data columns: Date, Product, Quantity, Unit Price, Amount, Customer, Payment Method, Notes, Invoice No, Type, Category, Cost Amount. Profit is calculated from Cost Amount, so enter the cost for each sale to get real profit and margin.

## The 9 tabs

- Dashboard: live KPIs, weekly sales trend, top products, low-stock warnings, monthly target progress.
- Raw_Data: every sale, one row each. This is the only tab you type sales into.
- Products: product name, SKU, unit price, cost price, category, stock on hand, reorder level, active flag.
- Customers: customer name, phone, total purchased, amount paid, amount due.
- Inventory_Log: stock changes with date, product, change, reason (Sale, Return, Stock In, Adjustment), invoice number and stock after.
- Config_Mapping: business name, currency, date format, timezone, week start, tax, payment defaults.
- Targets: monthly sales target with actual sales, achievement and remaining.
- Reports: daily, weekly and monthly report sections.
- Configuration: reporting settings including working days, target month and timezone.

## Web dashboard

The sheet includes a web dashboard (Code.gs and dashboard.html in web-dashboard/). It reads the live numbers from the Dashboard tab and shows KPI cards, the target bar, the weekly trend, top products and low-stock warnings. Open it from the Sales Dashboard menu inside the sheet, or deploy it as a web app; see web-dashboard/DEPLOY.md for the steps.

## Setup (about 15 minutes)

1. Make a copy of the provided Sales Report Automation sheet.
2. Replace the demo rows in Raw_Data with your own sales.
3. Set your business name, currency and timezone in Config_Mapping, and add your products in Products with prices, cost prices, stock levels and reorder levels.
4. Optional: install the web dashboard. In your copy, open Extensions > Apps Script, paste Code.gs from web-dashboard/, add dashboard.html, then open it from the Sales Dashboard menu. Deploy as a web app if you want a shareable link.

## Who is it for?

Small shop owners and online sellers who want to know their sales, profit and stock without learning hard software. You need only a Google account.

## Limits (honest)

- One shop per sheet.
- It does not read PDF or photos.
- It is not a full accounting system — no tax filing, no payroll.
- Profit needs cost prices; without them, profit shows as incomplete.
- Stock on hand and target actuals are numbers you maintain; the Dashboard reads them live but does not change them for you.
- Reports and low-stock alerts are shown in the sheet; nothing is emailed automatically.

## Price

$9 once. No monthly fee. Free updates.

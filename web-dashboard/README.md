# Sales Report Automation — Web Dashboard

A proper web dashboard for the product, built with Google Apps Script +
HTML + CSS. It reads the LIVE numbers from the Main sheet's Dashboard tab
at runtime (by row label — nothing is hardcoded) and renders the colorful
KPI design (teal header, KPI cards, target bar, weekly trend, top products,
low-stock strip), phone-friendly.

## Files

- `Code.gs` — bound-script server code. Paste as `Code.gs` in the Apps
  Script project BOUND to the Main sheet. Provides `doGet()` (web app),
  `onOpen()` + `openDashboard()` (in-sheet menu/dialog), and
  `getDashboardData()` (label-based reader — no hardcoded numbers, never
  writes to the sheet).
- `dashboard.html` — the dashboard page (inline CSS/JS). Create as an HTML
  file named `dashboard` in the same bound project. Gets its data only via
  `google.script.run.getDashboardData()`.
- `DEPLOY.md` — exact browser steps: create the bound project, paste the
  files, test via the menu, deploy the web app, and what buyers get.
- `build-preview.js` — preview-only helper. Builds `preview.html` from
  `dashboard.html` + a `google.script.run` shim fed with the sheet's real
  current values, so the design can be screenshotted without deploying.
  Do not ship `preview.html`.
- `preview.html` — generated preview (real numbers, preview only).

## Status (29 Nov 2026)

- Code written, syntax-checked (`node --check` on Code.gs and on the
  inline JS), HTML structure validated, and the label-based data parsing
  verified against the sheet's real values (8,450 / 2,110 / 342.5 / 1,984 /
  84.5%, 4 trend weeks, 5 top products).
- NOT yet pasted into the Apps Script editor and NOT deployed — that needs
  a browser step (see `DEPLOY.md`). A bound script cannot be created by any
  API/CLI; the Main sheet currently has no bound script project.
- Access: the web app now requires a Google account — `Code.gs` blocks
  anonymous visitors in `doGet()` and `getDashboardData()`, and `DEPLOY.md`
  step 6 says to deploy with "Anyone with Google account", not "Anyone".
- The Dashboard TAB itself was also reformatted in the sheet (teal title
  bar, tinted KPI rows, section headers, native weekly-trend chart,
  SPARKLINE target bar, color scale on units, red low-stock rows) — see
  `../dashboard-tab-redesigned.png` for the verified render. All values
  verified unchanged.

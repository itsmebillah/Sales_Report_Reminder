# Deploying the web dashboard (browser steps)

The code lives in `~/workspace/agensi-sales-report-visuals/web-dashboard/`:
- `Code.gs` — bound-script server code (doGet, menu, data reader)
- `dashboard.html` — the dashboard page (inline CSS/JS, phone-friendly)
- `README.md` — what it is and how it works (this file's companion)

## Why a browser step is needed

A bound Apps Script project can only be created from the Sheets UI
(Extensions > Apps Script). No API or CLI can create or attach one, and the
CLI `script` command is blocked in this environment. So the files below are
complete and ready to paste — the remaining work is clicks in the editor.

## Steps (in the cloud or laptop browser, signed in as itsmbillah@gmail.com)

1. Open the Main sheet:
   https://docs.google.com/spreadsheets/d/11iXU25SiAFR_3-6h4g_1tcBD4x_ntPMy7S_K1RilIWQ/edit
2. Extensions > Apps Script. This creates the BOUND project (a new project
   appears; it has no standalone script file in Drive, it lives with the sheet).
3. In the editor, open `Code.gs`, select all, paste the contents of
   `web-dashboard/Code.gs`, save.
4. File > New > HTML, name it `dashboard` (no extension). Paste the contents
   of `web-dashboard/dashboard.html`, save.
5. Test inside the sheet first (no deploy needed): reload the sheet, open the
   new **Sales Dashboard** menu > **Open dashboard**. The colorful KPI
   dashboard should appear in a dialog with the live numbers.
6. Deploy the standalone web app (optional but recommended for the Agensi
   listing link): Deploy > New deployment > type **Web app** >
   "Execute as" **Me** > "Who has access" **Anyone with Google account**
   (NOT **Anyone** — the dashboard shows live sales numbers, and the code
   in `Code.gs` also blocks anonymous visitors, so a deployment left on
   "Anyone" fails closed instead of leaking the numbers) > Deploy. Copy the
   `https://script.google.com/macros/s/.../exec` URL.
7. Put the web app URL in the Agensi listing (description or a screenshot
   caption) so buyers can open the live dashboard.

## What buyers get

- A copy of the sheet carries the BOUND script with it, so the
  **Sales Dashboard** menu and the in-sheet dialog work immediately in any
  copy. No setup needed.
- The web app deployment does NOT travel with copies: each copy owner who
  wants their own public web-app link must repeat step 6 once. The in-sheet
  dialog always works without it.

## Safety notes

- The web app requires a Google account: deploy with "Who has access"
  **Anyone with Google account**, and `Code.gs` enforces the same rule in
  code (`doGet()` shows a sign-in page and `getDashboardData()` throws for
  anonymous visitors). The main `Code.js` diagnostic endpoint enforces it
  the same way, returning a JSON error instead of sales data.
- `getDashboardData()` only READS the Dashboard tab (by row label). It never
  writes anything, never touches other tabs, and contains no hardcoded
  numbers — replace the demo data with real sales and the dashboard updates.
- The Apps Script editor cannot save files containing a static class field;
  this code has none, so it saves normally.

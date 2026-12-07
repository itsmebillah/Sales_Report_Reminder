/**
 * Sales Report Automation — Web Dashboard (bound script)
 *
 * Paste this file as Code.gs into the Apps Script project BOUND to the
 * "Sales Report Automation — Main" spreadsheet (Extensions > Apps Script).
 * It must be a BOUND script (not standalone) so that:
 *   - SpreadsheetApp.getActiveSpreadsheet() finds this sheet, and
 *   - buyers who copy the sheet get the dashboard with it.
 *
 * Companion file: dashboard.html (same project, same name, no .html suffix
 * needed in the editor — create it via File > New > HTML and name it
 * "dashboard").
 *
 * What it does:
 *   - doGet() serves the colorful KPI dashboard as a standalone web app.
 *     Access requires a Google account: anonymous visitors get a
 *     sign-in page instead of the dashboard (see requireGoogleAccount_).
 *   - onOpen() adds a "Sales Dashboard" menu so the dashboard can be
 *     opened inside the sheet (modal dialog, no deploy needed).
 *   - getDashboardData() reads the LIVE numbers from the Dashboard tab at
 *     runtime by looking up row labels — no numbers are hardcoded here, and
 *     no cell is ever written to. If the demo data is replaced with real
 *     sales, the dashboard shows the real numbers automatically.
 */

// Serve the dashboard as a web app: Deploy > New deployment > Web app.
// "Execute as" Me, "Who has access" Anyone with Google account (NOT Anyone).
// doGet() also enforces this in code (see requireGoogleAccount_ below), so
// a deployment left on "Anyone" fails closed instead of leaking the numbers.
function doGet() {
  if (!requireGoogleAccount_()) return accessDeniedPage_();
  return HtmlService.createTemplateFromFile('dashboard')
    .evaluate()
    .setTitle('Sales Dashboard')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Access control: the dashboard shows live sales numbers, so it must NOT
// be open to anonymous visitors. Session.getActiveUser().getEmail()
// returns an empty string for anonymous visitors, so they get the sign-in
// page (doGet) or an error (getDashboardData) instead of the numbers.
// The in-sheet dialog (openDashboard) is unaffected: the sheet owner is
// always signed in when opening it from the sheet.
function requireGoogleAccount_() {
  try {
    return Session.getActiveUser().getEmail() || '';
  } catch (e) {
    return '';
  }
}

function accessDeniedPage_() {
  return HtmlService.createHtmlOutput(
    '<h1>Sign in required</h1>' +
    '<p>This dashboard is only available to signed-in Google users. ' +
    'Please sign in with your Google account and open the link again.</p>'
  ).setTitle('Sign in required');
}

// In-sheet menu so buyers can open the dashboard without deploying.
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Sales Dashboard')
    .addItem('Open dashboard', 'openDashboard')
    .addToUi();
}

function openDashboard() {
  var html = HtmlService.createTemplateFromFile('dashboard')
    .evaluate()
    .setWidth(1200)
    .setHeight(850);
  SpreadsheetApp.getUi().showModalDialog(html, 'Sales Dashboard');
}

/**
 * Reads the Dashboard tab by row label and returns everything the
 * dashboard needs. Called from dashboard.html via google.script.run.
 * Nothing here writes to the sheet.
 */
function getDashboardData() {
  // Defence in depth: google.script.run calls bypass doGet(), so the data
  // reader enforces the same sign-in rule itself.
  if (!requireGoogleAccount_()) {
    throw new Error('Sign in with a Google account to view this dashboard.');
  }
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Dashboard');
  if (!sh) throw new Error('Dashboard tab not found.');
  var vals = sh.getRange(1, 1, sh.getLastRow(), 6).getValues();

  function rowOf(label) {
    var want = String(label).toLowerCase();
    for (var i = 0; i < vals.length; i++) {
      if (String(vals[i][0]).trim().toLowerCase() === want) return i;
    }
    return -1;
  }
  function headerRowOf(prefix) {
    var want = String(prefix).toLowerCase();
    for (var i = 0; i < vals.length; i++) {
      if (String(vals[i][0]).trim().toLowerCase().indexOf(want) === 0) return i;
    }
    return -1;
  }
  function kpi(label) {
    var r = rowOf(label);
    return r === -1 ? null : vals[r][1];
  }
  // Table rows under a section header: header row, then a column-header
  // row, then data rows until a blank first cell.
  function tableAfter(prefix, cols) {
    var h = headerRowOf(prefix);
    if (h === -1) return [];
    var out = [];
    for (var i = h + 2; i < vals.length; i++) {
      if (vals[i][0] === '' || vals[i][0] === null) break;
      var row = {};
      for (var c = 0; c < cols.length; c++) row[cols[c]] = vals[i][c];
      out.push(row);
    }
    return out;
  }

  var trendHeader = headerRowOf('Sales Trend');
  var monthLabel = trendHeader === -1
    ? ''
    : String(vals[trendHeader][0]).replace(/^Sales Trend\s*[—–-]\s*/i, '').trim();

  var targetRow = rowOf('Monthly Target');
  var footer = '';
  var year = '';
  for (var i = 0; i < vals.length; i++) {
    var a = String(vals[i][0] || '');
    if (a.indexOf('Demo data:') === 0) {
      footer = a;
      var m = a.match(/\b(20\d\d)\b/);
      if (m) year = m[1];
      break;
    }
  }

  var trend = tableAfter('Sales Trend', ['week', 'dates', 'sales', 'profit']);
  var lastWeek = trend.length ? trend[trend.length - 1] : null;
  var todaySub = '';
  if (lastWeek && lastWeek.dates) {
    var end = String(lastWeek.dates).split('-').pop().trim(); // e.g. "27"
    var monthWord = String(lastWeek.dates).replace(/[0-9\- ]/g, '').trim(); // "Nov"
    todaySub = monthWord + ' ' + end + (year ? ', ' + year : '');
  }

  return {
    title: vals[0] ? String(vals[0][0]) : 'Sales Dashboard',
    monthLabel: monthLabel,
    kpis: {
      salesToday: kpi('Sales Today'),
      salesTodaySub: todaySub,
      salesWeek: kpi('Sales This Week'),
      salesWeekSub: lastWeek ? String(lastWeek.week) + ' running' : '',
      salesMonth: kpi('Sales This Month'),
      salesMonthSub: (function () {
        var n = kpi('Number of Sales (This Month)');
        return n === null || n === '' ? '' : n + ' sales';
      })(),
      growth: kpi('Growth vs Last Month (%)'),
      growthSub: 'first month of demo data',
      profitMonth: kpi('Profit This Month'),
      profitMonthSub: (function () {
        var p = kpi('Profit Margin This Month (%)');
        return p === null || p === '' ? '' : p + '% margin';
      })(),
      profitMargin: kpi('Profit Margin This Month (%)'),
      numSales: kpi('Number of Sales (This Month)'),
      avgSale: kpi('Average Sale Value (This Month)'),
      avgSaleSub: 'per sale'
    },
    trend: trend,
    topProducts: tableAfter('Top Products', ['product', 'units', 'sales', 'profit']),
    lowStock: tableAfter('Low Stock Warning', ['product', 'stock', 'reorder']),
    target: targetRow === -1 ? null : {
      target: vals[targetRow][1],
      actual: vals[targetRow][3],
      achievement: vals[targetRow][5]
    },
    footer: footer
  };
}

# Deployment & Setup Guide

⚡ **Architect:** Md. Masum Billah • [Website](https://itsmebillah.github.io/)

This guide provides end-to-end instructions for deploying, configuring, and maintaining the **Sales Report Reminder & Broadcast Automation System**.

---

## 1. Prerequisites

- **Google Account**: Access to the target Google Spreadsheet and Google Cloud Console.
- **Clasp**: Install with `npm install -g @google/clasp` (needs Node.js only for this install).

---

## 2. Google Apps Script Deployment

### 2.1 Clone & Authenticate Clasp
```bash
npm install -g @google/clasp
clasp login
```

### 2.2 Configure `.clasp.json`
Verify `.clasp.json` in the root directory contains the active Script ID:
```json
{
  "scriptId": "YOUR_APPS_SCRIPT_ID",
  "rootDir": "."
}
```

### 2.3 Push Code to Apps Script
```bash
clasp push
```

---

## 3. Web dashboard (Sales Report Automation)

The phone-friendly web dashboard ships in `web-dashboard/`. See `web-dashboard/DEPLOY.md` for the browser steps to install it in the sheet's bound script and deploy it as a web app.

# Troubleshooting & Maintenance Guide

⚡ **Architect:** Md. Masum Billah • [Website](https://itsmebillah.github.io/)

This reference documents common operational issues, diagnostics, and steps to resolve them.

---

## 1. Common Issues & Resolutions

### Issue A: `Exception: You must select all cells in a merged range to merge or unmerge them`
- **Root Cause:** Attempting to `merge()` or `breakApart()` a single cell or improper sub-range inside an already merged multi-cell block.
- **Solution:** All cell updates in `SheetService.js`, `DashboardService.js`, and `BroadcastService.js` use `safeMerge()` with pre-unmerge boundary checks.

### Issue B: `Media file not found on disk or invalid URL`
- **Root Cause:** File path enclosed in Windows quotation marks (e.g. `"C:\path\to\file.xlsx"`).
- **Solution:** Input sanitation strips leading/trailing standard and curly quotes (`"`, `'`, `“`, `”`) automatically in `BroadcastService.js`.

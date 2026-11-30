# Configuration Guide

⚡ **Architect:** Md. Masum Billah • [Website](https://itsmebillah.github.io/)

All runtime settings are managed centrally in Google Sheets on the **`Dashboard`** tab (Columns `C:E`), eliminating hardcoded values.

---

## 1. Dashboard Configuration Parameters (Columns C:E)

| Setting Key | Default | Description |
|---|---|---|
| **`Scheduler_Time`** | `09:00` | Daily scheduled time (HH:mm in `Asia/Dhaka`) for daily workflow execution. |
| **`TEST_MODE`** | `FALSE` | When `TRUE`, all outgoing messages are redirected to `OVERRIDE_PHONE`. |
| **`OVERRIDE_PHONE`** | `8801...` | Recipient phone number used when `TEST_MODE=TRUE`. |
| **`REMINDER_RETENTION_DAYS`** | `30` | Number of days before completed `Message_Queue` rows are archived/purged. |
| **`Timezone`** | `Asia/Dhaka` | Canonical timezone used for all dates and deadlines. |

---

# Project Roadmap & Delivery Status

⚡ **Architect:** Md. Masum Billah • [Website](https://itsmebillah.github.io/)

---

## ✅ Completed & Delivered Milestones

- [x] **Phase 1: Core Foundation & Modular Architecture**
  - IIFE-based Google Apps Script service encapsulation.
  - Dynamic Sales Data copy and dynamic range calculation.
  - Attendance synchronization and regional hierarchy mapping (`RSM_Map`).

- [x] **Phase 2: Message Queue & Atomic Dispatch**
  - 26-column unified schema for `Message_Queue`.
  - Atomic row locking (`PENDING` -> `PROCESSING` -> `SENT` / `RETRY` / `FAILED`).
  - Idempotency key protection preventing duplicate reminder creation.

- **Phase 3: Decoupled Node.js Notification Sender** — removed in v2.3. The Node.js sender (WhatsApp Web under PM2, multi-provider placeholders) was taken out of the package.

- [x] **Phase 4: Operational Dashboard & UI Modals**
  - Dynamic Dashboard layout with C:E runtime configuration.
  - Interactive HTML dialogs: `SchedulerTimePicker.html` and `AutoShutdownSettings.html`.
  - 12-minute post-queue automatic computer shutdown safety timer.

- [x] **Phase 5: Broadcast Module & Media Attachments**
  - `Broadcast_Dashboard` with recipient filtering and dynamic templating (`{{name}}`, `{{designation}}`, `{{id}}`).
  - Local file attachment support (Excel `.xlsx`, PDF, Images, Videos) via cell **`H19:P19`**.
  - Google Drive sharing link streaming and direct web URL download.

- [x] **Phase 6: Quality Assurance & Test Automation**
  - Google Sheets merged range error prevention (`safeMerge`).

---

## 🔮 Future Enhancements

- [ ] Complete live Meta WhatsApp Cloud API provider integration for message dispatch.
- [ ] Add real-time WebSocket dashboard for live queue monitoring on mobile devices.
- [ ] Implement AI-assisted sales trend insights in daily RSM reminder summaries.

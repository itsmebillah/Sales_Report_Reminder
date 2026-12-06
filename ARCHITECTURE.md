# System Architecture & Technical Specifications

⚡ **Architect:** Md. Masum Billah • [Website](https://itsmebillah.github.io/)

## 1. High-Level Architecture Overview

The system operates as a cloud platform:
- **Cloud Layer:** Google Apps Script manages spreadsheet business logic, employee schedules, reminder drafting, attendance calculation, and idempotent queue insertion.

```mermaid
flowchart TD
    subgraph Google Cloud / Sheets
        A[Sales Sheet] --> D[Reminder Engine]
        B[Attendance Sheet] --> D
        C[RSM_Map] --> D
        D -->|Write Idempotent Records| E[(Message_Queue Tab)]
        F[Broadcast_Dashboard] -->|Queue Announcements & Files| E
        G[Dashboard C:E Config] -->|Controls Engine & Polling| E
    end
```

---

## 2. Queue Lifecycle & State Machine

Every message in `Message_Queue` progresses through an auditable, atomic state lifecycle:

| Status | Description | Actionable By |
|---|---|---|
| **`PENDING`** | Message inserted by Reminder or Broadcast service, awaiting dispatch. | Sender |
| **`PROCESSING`** | Atomically claimed with unique worker lock (`Worker_ID` + timestamp). | Sender |
| **`SENT`** | Dispatch confirmed (`Message_ID` & timestamp recorded). | Terminal State |
| **`RETRY`** | Failed once; scheduled for automatic single retry. | Sender |
| **`FAILED`** | Exceeded maximum retry attempts or invalid recipient phone. | Terminal State |

> Note: the Node.js sender was removed in v2.3, so queued messages are recorded but not dispatched until a sender is connected.
>
> Dedup: `ReminderService` records each issued reminder in the `Reminder_System` sheet with Status `SENT` once its `Message_Queue` row is stored. `SheetService.readReminderSystemCache` treats `SENT` / `DRY_RUN` / `SKIPPED` as "already reminded for this sales date", so a later run for the same date does not queue (and re-send) the same reminder. `SENT` here means "issued into the queue"; actual WhatsApp delivery is tracked by the sender in the `Message_Queue` Status column.

---

## 3. Spreadsheet Schema Architecture

1. **`Dashboard`**: Operational KPI summary, execution cards, and runtime configuration in columns `C:E`.
2. **`Sales`**: Raw sales entries by date, TSO, distributor, and reporting metrics.
3. **`Attendance`**: Daily clock-in/clock-out records and leave tracking.
4. **`RSM_Map`**: Regional hierarchy mapping TSOs to RSMs.
5. **`Message_Queue`**: 26-column unified queue supporting reminders, summaries, and broadcasts.
6. **`Broadcast_Dashboard`**: UI for composing announcements, attaching files in `H19:P19`, and filtering recipients.

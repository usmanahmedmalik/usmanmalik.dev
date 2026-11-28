# Vättern Logistics demo

A responsive, buildless JavaScript demo for a fictional logistics company in Jönköping, Sweden. All application files live in `demo-app/`.

## Open locally

From this folder:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/>. You can also serve the folder through Herd at `/demo-app/` on the parent site's domain. Use a consistent URL: browser data belongs to its origin.

No package installation is required. The app uses HTML, CSS and vanilla JavaScript. Fonts load from Google Fonts when available, with local system fallbacks.

## Demo accounts

Set the **Premises check** to **Inside premises**, then click an employee account or enter its email and password. Select **Outside premises** to demonstrate a blocked employee sign-in. Managers can sign in in either mode.

| Account        | Role               | Email              | Password  |
| -------------- | ------------------ | ------------------ | --------- |
| Sofia Lindberg | Manager            | sofia@vattern.demo | Demo2026! |
| Erik Andersson | Driver             | erik@vattern.demo  | Demo2026! |
| Lina Karlsson  | Warehouse operator | lina@vattern.demo  | Demo2026! |
| Amir Nilsson   | Driver             | amir@vattern.demo  | Demo2026! |

New employees get their own demo login, using the password entered by the manager. The sign-in screen also adds a quick-access card for them.

## Features

- English and Swedish interface, dates, statuses and bilingual sample tasks.
- Manager dashboard with clickable status totals, a task-status donut, per-employee stacked progress bars, overdue/unassigned shortcuts, workload and activity.
- Click chart segments or legend rows to open matching tasks. Employee chart filters use that employee’s own status; overall charts count each shared task once.
- Create and edit a common task list. Assign one shared task to several employees without duplicating it.
- Employee overview uses **Assign task** to select from existing tasks.
- Track open, in progress and done independently for each assigned employee. Overall status is done only when everyone finishes.
- Manage a task’s employee assignments from its details, preserving existing progress for employees who remain assigned.
- Search tasks and filter by employee, priority or status; list and board views.
- Add employees with name, email, demo password and optional phone. Select a basic role.
- Individual employee overview with assigned tasks and completion totals.
- Employee views for assigned, available and completed work.
- Employees can pick up unassigned open tasks, start their assignments and change statuses between open, in progress and done.
- Handover notes and task activity history.
- Twelve fictional tasks around Torsvik, Jönköping, Huskvarna, Bankeryd, Vaggeryd, Nässjö and Habo.
- Simulated premises restriction applied to both quick employee access and email/password sign-in. No GPS permission or actual location is used.
- Employee sign-in/sign-out records, blocked access attempts and persistent task-event snapshots.
- Manager Attendance & history page with employee/date filters, attendance, task activity and blocked-sign-in tabs.
- History tab on every employee overview, including session details and the task events during that session.
- Twenty-one labelled sample shifts and 84 historical task events from the previous seven working days, separate from current tasks.
- One-click demo account switching and manager-only demo reset.
- Responsive layouts and keyboard-accessible native dialogs/forms.

## A useful three-minute walkthrough

1. Sign in as Sofia. Click the status donut to explore waiting, in-progress and finished tasks. Click an employee’s bar segment to see that person’s matching assignments. Try the overdue and unassigned shortcuts.
2. Create a shared task in All tasks, with a pickup, destination and deadline.
3. Open Team, then Erik’s individual overview. Click Assign task and select that existing task. Repeat from Amir’s overview to assign the same task to him.
4. Switch to Erik. Start the task, add a handover note and mark it done. Amir’s assignment remains open.
5. Open Available to pick up and claim a task. It becomes assigned to Erik and in progress.
6. Switch back to Sofia to show the shared task’s employee statuses, completion count and activity history.
7. Toggle SV to demonstrate the Swedish interface and translated sample content.
8. Before the next presentation, use Demo settings → Reset demo.

To demonstrate premises access and attendance:

1. On the sign-in screen, select Outside premises and try Erik. Access is blocked and the attempt is logged.
2. Select Inside premises, sign in as Erik, and note the recorded time above his workday.
3. Start or complete a task and add a handover note.
4. Click Sign out to record the departure time. Switch account also closes the employee’s current session, with its own reason.
5. Sign in as Sofia. Open Attendance & history, filter to Erik, and open his newest session to see the sign-in, sign-out and task events.
6. Try the Task activity and Blocked sign-ins tabs, or open Team → Erik → History. Choose All history to see all seven sample working days.

For a two-window walkthrough, open two tabs at the **same origin**. Sign in as Sofia in one and Erik in the other. Login sessions are per tab; tasks and employees sync through browser storage. The same record edited at almost the same time uses the most recent saved state.

## Storage and demo limitations

This is a demonstration, not a secure production system. Accounts, passwords, tasks and notes are stored as readable JSON in `localStorage`. Role checks demonstrate the interface flow and do not provide real access control. Use fictional data only.

Data stays in the current browser and origin; there is no server, cross-device sync, email, GPS tracking or real route planning. The map is a schematic illustration. Reloading preserves the current attendance record and does not create another sign-in. A tab close is not treated as an observed sign-out: its record stays explicitly marked “No sign-out recorded.” A new tab requires a fresh sign-in. Use Sign out or Switch account to close a session. Clearing browser storage removes demo changes. If storage is blocked or full, the app displays a warning and keeps changes only in memory.

Existing single-employee and shared-task demo records migrate automatically, preserving task edits and adding sample history once. Employees with an old, unrecorded login are returned to the sign-in screen to perform the premises check.

Sample due dates are relative to the day the demo is first loaded or reset. All task deadlines use Stockholm time. User-written task content appears as entered and is not automatically translated. History times also use Stockholm time. Recorded session duration includes breaks and should not be treated as hours worked or a payroll record. The premises gate is a visible simulation, not a real location or access-control system.

## Build and verification

```sh
node --check app.js
node --test tests/app.test.mjs
node build.mjs
```

`build.mjs` copies the three application files into `dist/`. That output is also used for private Sites hosting. `.openai/hosting.json` preserves the linked Site ID. Source files remain directly runnable without a build.

Browser validation covered manager task creation, selection of existing shared tasks, assigning one task to multiple employees, independent employee progress, adding an employee and signing in with its credentials, employee status changes and notes, claiming unassigned work, individual employee views, task search and board view, English/Swedish switching, reload persistence, and narrow-screen rendering.

## Good next additions

- Proof of delivery with a photo and recipient signature.
- A simple exception flow for delays, damaged cargo and failed deliveries.
- Drag-and-drop dispatch planning and route grouping.
- For a real pilot: secure authentication, server storage and shared live updates across devices.

# Station · Jönköping regional shipping demo

A small, responsive concept app for a shipping subdepartment in Jönköping. Managers plan a weekly route rota and assign shipping regions; employees sign in at the station, view their own weekly plan, start scanning their assigned regions and mark them done.

All files live in `demo-app/`. The app uses vanilla JavaScript, HTML, CSS and browser storage, with no package installation required.

## Weekly route planning

The **Weekly planner** follows the manager’s paper layout: Monday–Friday columns, with two staff rows each for **Falköping 1**, **Falköping 2**, **Jönköping 1** and **Göteborg 1**. All names and assignments are fictional sample data; the photo’s handwritten names are not copied.

- Select a staff row to assign one or several employees, leave it empty, or add a planning note. Employees already planned elsewhere on that date cannot be selected twice.
- Move between weeks or pick any date to open its week. New weeks start empty. Print week produces a landscape rota.
- Employees get a read-only **My weekly plan** showing their own planned routes and notes.
- Select a work date and **Use for daily work** to apply that day’s four routes to the scanning workflow. The confirmation explains the change. Planner edits require applying the day again; they do not silently change current scanning work.
- Applying creates distinct Falköping 1 and Falköping 2 scanning assignments. Progress and timestamps are saved by work date; switching dates and returning restores that date’s retained employees’ progress. The selected work date is shown to managers and employees. It is a demo work date and may differ from today.
- Höglandet and Värnamo remain available, with their existing assignments.
- Existing browser data gains the planner and seven additional fictional staff without replacing region progress, attendance or history.

## The original five shipping areas

1. Göteborg — GBG
2. Falköping — FKP
3. Jönköping — JKG
4. Höglandet — HGL
5. Värnamo — VMO

These original shipping areas remain available. Applying a weekly plan numbers the three corresponding routes and adds Falköping 2 as a separate scanning route. There is no generic task creation, deadline or priority workflow.

## Run locally

From this folder:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/>. The folder can also be served through Herd at `/demo-app/` on the parent site's domain. Use a consistent origin for browser data.

## Fictional demo accounts

| Person         | Role             | Email              | Password  |
| -------------- | ---------------- | ------------------ | --------- |
| Sofia Lindberg | Manager          | sofia@station.demo | Demo2026! |
| Erik Andersson | Station operator | erik@station.demo  | Demo2026! |
| Lina Karlsson  | Station operator | lina@station.demo  | Demo2026! |
| Amir Nilsson   | Station operator | amir@station.demo  | Demo2026! |

Click an account card or enter its credentials. New employees can be added with a name, email and demo password; phone is optional.

## Pitch walkthrough

1. Sign in as Sofia. The overview shows daily shipping assignments and station attendance, with a direct link to the weekly planner. Scanning status remains visible on each assignment.
2. Open **Weekly planner** to edit staff by route and weekday. Apply a selected day with **Use for daily work**, or open **Regions → Assign regions** for direct assignment. Select **Assign regions**. Choose an employee and check the regions they should handle. The same region can be assigned to more than one employee, with separate progress for each.
3. Open **Team → employee** to inspect their assigned regions. The primary action is **Assign regions**.
4. Switch accounts. On the sign-in screen, choose **Outside premises** and try an employee account. Access is blocked and the attempt is logged.
5. Choose **Inside premises** and sign in. The employee sees only their assigned regions and the recorded sign-in time.
6. Select **Start scanning**, then **Mark as done** when finished. The app records both timestamps and shows the updates to the manager. Scanning is a start/finish workflow; it does not scan barcodes or use a camera.
7. Add a station handover note if useful, then sign out. Switching accounts also records sign-out, with its own reason.
8. As Sofia, open **Attendance & history** or **Team → employee → History**. Filter by employee/date and open a session to see region scanning starts, finishes and handover activity.
9. Toggle **SV / EN** to demonstrate Swedish and English. Use **Demo settings → Reset demo** before the next presentation.

## Manager features

- Weekly route rota with two editable staff rows, extra staff, notes, empty slots and double-booking prevention.
- Apply a day to scanning, preserving progress separately for each work date.
- Original five shipping areas, plus a separate Falköping 2 route after applying a day.
- Region assignment from the dashboard, region list and individual employee overview.
- Assign a region to several employees; uncheck a region to remove an employee assignment.
- Existing assignments retain their progress and timestamps when other assignments change.
- A simplified manager overview with the weekly planner link, daily region assignments and station attendance. Summary cards, aggregate progress charts and the station information/map panel are omitted.
- Region search, status/employee filters and list/board views.
- Overall region status is finished only when every assigned employee is done. Partial completion counts as scanning/in progress.
- View each employee’s scanning start and finish time; reopen a finished assignment when required.
- Add employees and review attendance, region activity, blocked sign-ins and session details.

## Employee features

The employee work view goes straight to assigned regions and finished work, without the four summary cards.

- Simulated inside-premises check applied to account cards and email/password sign-in.
- Only manager-assigned regions are visible; no self-pickup of unassigned regions.
- Not started → Start scanning → Mark as done, with timestamps.
- Separate progress for each employee, even when they share a region.
- Finished tab and station handover notes.
- Sign-in time and explicit sign-out recording.

## Sample data and storage

The current demo starts with five regions, four employee assignments, one manager and ten fictional station operators, plus a sample rota for the current week. Sample attendance includes 21 shifts and 84 region scanning events from the previous seven working days. Historical region activity is separate from current region progress and clearly labelled **Sample**.

The station demo uses neutral browser-storage keys. Existing region assignments, attendance and history migrate from the previous presentation on the same browser origin. Fictional account email addresses use `@station.demo`.

Data is shared between tabs at the same origin in this browser. Sign-in sessions are per tab, so a manager and employee can be demonstrated side by side. The last saved state wins for nearly simultaneous edits. There is no cross-device synchronisation.

Region assignments and statuses persist between sign-ins. Starting a new login does not reset completed work. A manager can reopen an assignment or reset the entire demo for another walkthrough.

Reloading retains the original attendance session without creating another sign-in. Sign out or Switch account records departure. Closing a tab does not invent a sign-out time; that record remains explicitly marked as unrecorded/open. All times use Stockholm time.

The additional planning accounts use `emma.plan@station.demo`, `oscar.plan@station.demo`, `maja.plan@station.demo`, `noah.plan@station.demo`, `elsa.plan@station.demo`, `hugo.plan@station.demo` and `alice.plan@station.demo`, all with the same demo password.

Accounts and passwords are readable demo data in localStorage. Authentication and the premises gate are simulated. No GPS, actual scanner, barcode service, company system, payroll integration or server is connected. Use fictional data only. Session duration includes breaks and is not a payroll record.

## Presentation

The app uses a generic Station wordmark, an inline box symbol and a neutral blue/slate palette. It has no company logo or external brand assets. Employees and operational activity are fictional. The sign-in illustration is schematic and not a geographic route planner.

Google Fonts are optional, with system-font fallbacks. There are no external JavaScript dependencies.

## Build and verification

```sh
node --check app.js
node --test tests/app.test.mjs
node build.mjs
```

The build creates a fresh `dist/` containing only the application files for private Sites hosting. `.openai/hosting.json` retains the existing private Site ID. Source files also run directly without a build.

Automated checks cover weekly rota structure, extra staff and empty rows, double-booking prevention, employee-only views, data migration, per-date scanning progress, the original shipping-area catalogue, assignment permissions, shared-region progress, start/finish timestamps, region-specific screens in both languages, premises login, attendance persistence and historical scanning activity.

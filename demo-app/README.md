# Bonway · Jönköping regional shipping demo

A small, responsive concept app for a shipping subdepartment in Jönköping. Managers assign shipping regions; employees sign in at the station, start scanning their assigned regions and mark them done.

All files live in `demo-app/`. The app uses vanilla JavaScript, HTML, CSS and browser storage, with no package installation required.

## The five shipping regions

1. Göteborg — GBG
2. Falköping — FKP
3. Jönköping — JKG
4. Höglandet — HGL
5. Värnamo — VMO

These are the five department areas supplied for this pitch, rather than a claim about Bonway’s national organisational regions. There is no generic task creation, delivery-route, deadline or priority workflow.

## Run locally

From this folder:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/>. The folder can also be served through Herd at `/demo-app/` on the parent site's domain. Use a consistent origin for browser data.

## Fictional demo accounts

| Person         | Role             | Email             | Password  |
| -------------- | ---------------- | ----------------- | --------- |
| Sofia Lindberg | Manager          | sofia@bonway.demo | Demo2026! |
| Erik Andersson | Station operator | erik@bonway.demo  | Demo2026! |
| Lina Karlsson  | Station operator | lina@bonway.demo  | Demo2026! |
| Amir Nilsson   | Station operator | amir@bonway.demo  | Demo2026! |

Click an account card or enter its credentials. New employees can be added with a name, email and demo password; phone is optional.

## Pitch walkthrough

1. Sign in as Sofia. The dashboard shows the five shipping regions, not-started/scanning/finished totals, employee progress and station attendance.
2. Select **Assign regions**. Choose an employee and check the regions they should handle. The same region can be assigned to more than one employee, with separate progress for each.
3. Open **Team → employee** to inspect their assigned regions. The primary action is **Assign regions**.
4. Switch accounts. On the sign-in screen, choose **Outside premises** and try an employee account. Access is blocked and the attempt is logged.
5. Choose **Inside premises** and sign in. The employee sees only their assigned regions and the recorded sign-in time.
6. Select **Start scanning**, then **Mark as done** when finished. The app records both timestamps and shows the updates to the manager. Scanning is a start/finish workflow; it does not scan barcodes or use a camera.
7. Add a station handover note if useful, then sign out. Switching accounts also records sign-out, with its own reason.
8. As Sofia, open **Attendance & history** or **Team → employee → History**. Filter by employee/date and open a session to see region scanning starts, finishes and handover activity.
9. Toggle **SV / EN** to demonstrate Swedish and English. Use **Demo settings → Reset demo** before the next presentation.

## Manager features

- Fixed catalogue of the five named regions.
- Region assignment from the dashboard, region list and individual employee overview.
- Assign a region to several employees; uncheck a region to remove an employee assignment.
- Existing assignments retain their progress and timestamps when other assignments change.
- Clickable status donut, employee progress bars and summary cards, with filtered region drill-through.
- Region search, status/employee filters and list/board views.
- Overall region status is finished only when every assigned employee is done. Partial completion counts as scanning/in progress.
- View each employee’s scanning start and finish time; reopen a finished assignment when required.
- Add employees and review attendance, region activity, blocked sign-ins and session details.

## Employee features

- Simulated inside-premises check applied to account cards and email/password sign-in.
- Only manager-assigned regions are visible; no self-pickup of unassigned regions.
- Not started → Start scanning → Mark as done, with timestamps.
- Separate progress for each employee, even when they share a region.
- Finished tab and station handover notes.
- Sign-in time and explicit sign-out recording.

## Sample data and storage

The current demo starts with five regions, four employee assignments, one manager and three fictional station operators. Sample attendance includes 21 shifts and 84 region scanning events from the previous seven working days. Historical region activity is separate from current region progress and clearly labelled **Sample**.

This Bonway concept uses its own browser-storage keys. Previous generic logistics-demo data is not mixed into the pitch or relabelled as Bonway activity.

Data is shared between tabs at the same origin in this browser. Sign-in sessions are per tab, so a manager and employee can be demonstrated side by side. The last saved state wins for nearly simultaneous edits. There is no cross-device synchronisation.

Region assignments and statuses persist between sign-ins. Starting a new login does not reset completed work. A manager can reopen an assignment or reset the entire demo for another walkthrough.

Reloading retains the original attendance session without creating another sign-in. Sign out or Switch account records departure. Closing a tab does not invent a sign-out time; that record remains explicitly marked as unrecorded/open. All times use Stockholm time.

Accounts and passwords are readable demo data in localStorage. Authentication and the premises gate are simulated. No GPS, actual scanner, barcode service, Bonway system, payroll integration or server is connected. Use fictional data only. Session duration includes breaks and is not a payroll record.

## Branding and assets

The public [Bonway website](https://bonway.se/) is the branding reference. The unmodified public [Bonway logo](https://www.bonway.se/wp-content/uploads/2023/05/bonway.png) is bundled in `assets/bonway-logo.png` for the pitch. The app identifies itself as a department concept demo; employees and operational activity are fictional. The region diagram is schematic and not a geographic route planner.

Google Fonts are optional, with system-font fallbacks. There are no external JavaScript dependencies.

## Build and verification

```sh
node --check app.js
node --test tests/app.test.mjs
node build.mjs
```

The build copies the application and bundled logo into `dist/` for private Sites hosting. `.openai/hosting.json` retains the existing private Site ID. Source files also run directly without a build.

Automated checks cover the five-region catalogue, assignment permissions, shared-region progress, start/finish timestamps, region-specific screens in both languages, chart drill-through, premises login, attendance persistence and historical scanning activity.

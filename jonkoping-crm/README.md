# Jönköping prospect notebook

Open `index.html` through the website or a local static server. No build, dependencies, account or backend is needed. Upload this whole directory to `/jonkoping-crm/` on the existing static host.

The 25 public prospect records and industry recommendations are in `data.js`. Outreach status, contact person, notes and dates are stored in the browser's localStorage under `jonkoping-prospect-notebook:v1`. The same browser and exact website origin must be used to see prior notes. HTTP/HTTPS, different domains, different browsers and different devices have separate storage. Use Export backup and Import to transfer tracking. Clearing browser data removes local tracking. There is no automatic synchronization or notification service.

The page has no third-party scripts, fonts or analytics. Research/source links, Maps, calling and email open only when selected. The prospect list is public to anyone able to access the static files. The noindex tag discourages indexing but is not access control. Notes are kept locally and are not uploaded by the app. Other scripts on the same website origin can access localStorage; this is not a place for sensitive data.

Import accepts only the app's version 1 JSON backups for the existing prospect IDs. It validates the complete file before asking to replace the imported businesses' tracking, and preserves other saved records. Export a backup before importing if you need a recovery copy. No reset or deletion controls are provided.

Public research was checked 26 November 2026. Existing private systems and buying intent are unknown. The UI exposes the original source links, evidence and limitations for each record. Verify contact details and current tools before visiting or pitching.

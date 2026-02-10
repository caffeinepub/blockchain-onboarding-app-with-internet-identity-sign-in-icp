# Specification

## Summary
**Goal:** Show each guestbook message author’s latest quiz score in the live Guestbook, and add a “My Profile” page for users to view/update their display name.

**Planned changes:**
- Extend `getGuestbookEntries` backend response to optionally include each entry author’s latest quiz score and total questions (when available), without changing existing authorization behavior.
- Add safe upgrade/migration handling so previously stored guestbook entries remain readable after adding optional score-related fields.
- Update the Guestbook UI to display an author score label (e.g., “Score: 3/5”) next to the author name/header, with a neutral fallback when no score is available, while keeping periodic polling live updates.
- Create a new “My Profile” page/route with English UI that:
  - Prompts unauthenticated users to sign in (and avoids authenticated calls).
  - Lets authenticated users load and update their profile display name via existing backend profile APIs.
- Add “My Profile” to the main header navigation (desktop and mobile) with existing active-route styling and mobile menu close behavior on navigation.

**User-visible outcome:** Signed-in users see quiz scores (when available) alongside authors in the live-updating Guestbook, and can open a new “My Profile” page from the header to view and update their display name; signed-out users are prompted to sign in on that page.

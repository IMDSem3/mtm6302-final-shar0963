# Testing record

**How to use this file:** run each test yourself in a real browser, then fill in **Actual result**, **Outcome** (Pass / Fail) and **Retest** (what you changed and the new outcome, if it failed). Test the published site at the end and record the date. Do not copy "expected" into "actual" without actually trying it.

Tested in: [browser + version], [desktop / phone], date: [date]

| # | Starting conditions | Action | Expected result | Actual result | Outcome |
|---|---|---|---|---|---|
| 1 | First load, storage empty | Open the site | "No classes yet" message, banner says "No upcoming classes", no class blocks | | |
| 2 | Empty schedule | Choose Clear all classes | Error "No available classes to remove" | | |
| 3 | Empty schedule | Add MATH 1001, room 204, Mon + Wed, 10:00 to 11:00 | "Class Added", class shows on Mon and Wed in Weekly view, banner updates | | |
| 4 | Add form open | Leave class name empty and save | Error message appears, cursor goes to class name, nothing added | | |
| 5 | Add form open | Leave room empty and save | Error message, nothing added | | |
| 6 | Add form open | Choose no days and save | Error message, nothing added | | |
| 7 | Add form open | Leave start or end time empty and save | Error message, nothing added | | |
| 8 | Add form open | Start 11:00, end 10:00 | "End time must be after the start time." | | |
| 9 | MATH 1001 exists Mon 10:00 to 11:00 | Add a class Mon 10:30 to 11:30 | Overlap error naming MATH 1001, nothing added | | |
| 10 | MATH 1001 exists Mon 10:00 to 11:00 | Add a class Mon 11:00 to 12:00 | Added (back-to-back is allowed) | | |
| 11 | MATH 1001 exists Mon 10:00 to 11:00 | Add a class Tue 10:00 to 11:00 | Added (different day) | | |
| 12 | 10 classes saved | Add an 11th class | Limit message, nothing added | | |
| 13 | Add form open | Type `<b>Test</b>` as the class name | Shown as plain text, not bold | | |
| 14 | Several classes saved | Choose Remove on one class | "Class successfully removed", gone from all views | | |
| 15 | Class on Mon and Wed | Choose Remove | Gone from both Mon and Wed | | |
| 16 | Several classes saved | Switch Daily, Weekly, Monthly | Correct view shows, pressed button changes, classes match in each view | | |
| 17 | Daily view | Change the Day menu to a day with no classes | "No classes on [day]." | | |
| 18 | Class on Sat or Sun | Weekly view | Sat or Sun column appears | | |
| 19 | Alerts dialog open | Save 0, 1.5, 1441, empty, -3 | Error each time, nothing saved | | |
| 20 | Alerts dialog open | Save 1, 45 and 1440 | "Notification Settings officially changed" each time | | |
| 21 | Reminders on, 30 minutes, a class starts in under 30 minutes | Save settings (or wait up to 30 seconds) | Reminder banner appears once with the right minutes and room; Dismiss hides it | | |
| 22 | Settings dialog open | Choose each theme | Colours change, "Theme successfully changed", chosen theme shows as pressed | | |
| 23 | Classes, theme blue, view Monthly, reminders 45 | Refresh the page | Everything restored exactly (classes, theme, view, reminder settings) | | |
| 24 | Classes saved | Choose Clear all classes, then Cancel | Nothing changes | | |
| 25 | Classes saved, another site's data in storage | Clear all classes, then Yes | Schedule empty, theme white, reminders reset; only `classcompass-state` removed (check in DevTools > Application > Local Storage) | | |
| 26 | Classes saved | In DevTools, change the saved value to `{bad` and refresh | Page loads with the empty state, no crash | | |
| 27 | Any state | Use only the keyboard (Tab, Shift+Tab, Enter, Space, Esc) | Every button, field and dialog reachable, visible focus, Esc closes dialogs | | |
| 28 | Window about 375 px wide (or phone) | Open each view and each dialog | No sideways scrolling, buttons usable, weekly view shows stacked days | | |
| 29 | Published site | Repeat tests 3, 14, 23 and 25 on the GitHub Pages URL | Same results as local | | |

## Retests after fixes
| # | What failed | What I changed | Retest result |
|---|---|---|---|
| | | | |
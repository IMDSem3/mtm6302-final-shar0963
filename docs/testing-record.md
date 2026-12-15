
# ClassCompass – Testing Record

## Testing Overview

I tested my ClassCompass application to make sure all the main features were working properly. I checked adding and removing classes, different schedule views, themes, reminders, form validation and mobile layout.

I also tested the published website on GitHub Pages to make sure it was working properly online.

**Tested in:** Google Chrome, Version 158  
**Device:** Desktop / Laptop  
**Date:** December 14, 2026  
**Website:** https://imdsem3.github.io/mtm6302-final-shar0963

## Testing Results

| # | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|---|---|---|---|---|---|
| 1 | First time opening the app | Open ClassCompass | Homepage loads with an empty schedule. | Website loaded properly and showed an empty schedule. | Pass |
| 2 | Homepage is open | Click Add Class button | Add Class form should open. | Add Class form opened correctly. | Pass |
| 3 | Add Class form is open | Save without entering a class name | Error message should appear. | Error message appeared asking for the class name. | Pass |
| 4 | Add Class form is open | Leave room number empty and save | Error message should appear. | The app did not save the class and showed an error. | Pass |
| 5 | Add Class form is open | Do not select any days | App should ask to select a day. | Validation message appeared and no class was added. | Pass |
| 6 | Add Class form is open | Leave end time empty | App should show an error. | The app showed an error and did not save the class. | Pass |
| 7 | Add Class form is open | Select an end time earlier than start time | App should show a time validation error. | The app displayed the correct error message. | Pass |
| 8 | Add Class form is open | Enter valid class details and save | Class should be added successfully. | Class was added and appeared in the schedule. | Pass |
| 9 | One class already exists | Add another class at the same time and day | App should show an overlap warning. | Overlap warning appeared and the second class was not added. | Pass |
| 10 | One class is saved | Add another class on a different day | Both classes should appear correctly. | Both classes appeared on their selected days. | Pass |
| 11 | A class is already saved | Click Remove button | Selected class should disappear. | Class was removed successfully from the schedule. | Pass |
| 12 | Several classes are saved | Switch between Daily, Weekly and Monthly views | Correct schedule should appear in each view. | All three views displayed the schedule correctly. | Pass |
| 13 | Daily view is open | Select a day with no classes | App should show an empty-day message. | Correct message appeared for the selected day. | Pass |
| 14 | Weekly view is open | Check Saturday and Sunday | Weekend classes should appear correctly. | Weekend columns displayed correctly. | Pass |
| 15 | Settings are open | Change the application theme | Application colours should change. | Theme changed successfully and colours updated. | Pass |
| 16 | Reminder settings are open | Enter an invalid reminder value | App should show an error. | Error message appeared for invalid reminder values. | Pass |
| 17 | Reminder settings are open | Enter a valid reminder time and save | Settings should save successfully. | Reminder settings were saved successfully. | Pass |
| 18 | Some classes are saved | Refresh the browser page | Previously saved classes should remain. | Saved classes were still visible after refreshing. | Pass |
| 19 | A class is already saved | Close and reopen the website | Saved schedule should remain available. | Previously saved class information was restored. | Pass |
| 20 | Schedule contains multiple classes | Click Clear All Classes | App should ask for confirmation. | Confirmation message appeared before deleting classes. | Pass |
| 21 | Confirmation message is open | Click Cancel | Existing classes should remain unchanged. | All classes remained in the schedule. | Pass |
| 22 | Confirmation message is open | Confirm Clear All Classes | All classes should be removed. | All classes were removed successfully. | Pass |
| 23 | Application is open | Navigate using keyboard | Buttons and fields should be accessible. | Keyboard navigation worked properly. | Pass |
| 24 | Application is open on desktop | Open the website at mobile screen width | Layout should adjust without horizontal scrolling. | Layout adjusted properly and content remained usable. | Pass |
| 25 | Published website is available | Test adding and removing classes online | Published version should work like the local version. | GitHub Pages version worked correctly during testing. | Pass |

## Issues Found During Testing

During testing, I checked different situations including empty form fields, incorrect time entries, changing views and refreshing the website.

I did not find any major issues that stopped the main features from working. The application behaved as expected during my testing.

## Retesting After Fixes

No major issues required additional fixes during the final testing session.

| # | What Failed | What I Changed | Retest Result |
|---|---|---|---|
| - | No major issues found | No additional changes required. | Not required |

## Final Testing Notes

Overall, I am happy with how ClassCompass is working. I tested the main features and checked the published website as well.

Adding and removing classes, switching between views, changing themes, setting reminders and saving information all worked as expected.

I also checked the application on a smaller screen to make sure the layout was responsive.

The testing helped me understand how important it is to check different situations, not just whether the application works when everything is entered correctly.

**Final Status: Testing Completed – All Tested Cases Passed**


# ClassCompass – Technical Summary

This document explains how I used the required JavaScript concepts while developing ClassCompass. The main JavaScript file is `main.js`.

## 1. Variables and Constants

I used `const` for values that do not need to change, such as the storage key, maximum number of classes, available days and themes.

I used `let` for values that can change while the application is running, such as the application state and selected day.

Examples:
- `STORAGE_KEY`
- `MAX_CLASSES`
- `DEFAULT_REMINDER_MINUTES`
- `state`
- `selectedDay`

**Location:** `main.js`, Section 1.

## 2. Objects

I used JavaScript objects to organize related application information.

The `defaultState` object stores the classes and application settings. Each class is also stored as an object containing its name, room, subject, teacher, selected days and class times.

Examples:
- `defaultState`
- `state`
- Individual class objects

**Location:** `main.js`, Section 1.

## 3. Functions

I created named functions to organize the application's behaviour and avoid repeating the same code.

Some important functions include:

- `addClass()` – Adds a new class after validation.
- `removeClass()` – Removes a selected class.
- `clearAll()` – Clears saved classes and resets settings.
- `renderSchedule()` – Updates the schedule.
- `validateClass()` – Checks whether class information is valid.
- `saveState()` – Saves application data.
- `loadState()` – Restores saved information.

**Location:** `main.js`, Sections 3–13.

## 4. Logic and Conditions

I used conditional statements, comparisons and logical operators to control application behaviour.

For example, `validateClass()` checks required fields, class times, the maximum number of classes and overlapping schedules.

The `hasOverlap()` function checks whether two classes are scheduled at overlapping times on the same day.

I also used conditions to validate reminder settings and saved application data.

**Location:** `main.js`, Sections 4 and 8.

## 5. Updating the DOM

I used JavaScript DOM methods to update what users see on the page.

The application creates class elements dynamically and displays them in the selected schedule view.

Some methods I used include:

- `document.createElement()`
- `textContent`
- `append()`
- `replaceChildren()`
- `setAttribute()`

For example, `renderWeekly()`, `renderDaily()` and `renderMonthly()` update the schedule based on the saved application data.

**Location:** `main.js`, Section 6.

## 6. DOM Events

I used `addEventListener()` to respond to user interactions.

For example:
- Clicking Add Class opens the form.
- Submitting the form runs `addClass()`.
- Clicking a view button changes the schedule.
- Selecting a theme changes the application appearance.
- Clicking Remove deletes a class.
- Changing the selected day updates Daily view.

I used event listeners instead of inline HTML event attributes.

**Location:** `main.js`, Section 12.

## 7. Local Storage

I used browser Local Storage to save the user's classes and settings so that information remains available after refreshing the page.

The application uses the project-specific key `classcompass-state`.

I used:
- `localStorage.getItem()` to retrieve saved data.
- `JSON.parse()` to convert saved JSON into JavaScript data.
- `JSON.stringify()` to convert application data into JSON.
- `localStorage.setItem()` to save changes.
- `localStorage.removeItem()` to clear the application's saved data.

The `loadState()` function also uses error handling to prevent damaged saved information from crashing the application.

**Location:** `main.js`, Section 4.

## Conclusion

While developing ClassCompass, I used the required JavaScript concepts to build an interactive application. These concepts work together to manage class information, validate user input, update the schedule and save user settings in the browser.

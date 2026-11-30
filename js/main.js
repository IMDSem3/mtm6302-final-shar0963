// Classcompass - script.js (Milestone 3)
// Implemented = working code. Planned = steps written as comments, to be built for the final submission.

// 1. Variables and objects (implemented)
const STORAGE_KEY = "classcompass-state";
const MAX_CLASSES = 10;
const defaultState = {
  classes: [],
  settings: { notificationsEnabled: false, reminderMinutes: 30, theme: "white", view: "weekly" }
};
let state = structuredClone(defaultState);
// A class object looks like: { id, name, room, subject, teacher, days: ["Mon"], startTime: "10:00", endTime: "11:00" }
// Planned: id = Date.now() so every class has a unique, stable id.

// 2. DOM elements (implemented)
const els = {
  addForm: document.querySelector("#add-form"),
  formError: document.querySelector("#form-error"),
  notifForm: document.querySelector("#notif-form"),
  notifEnabled: document.querySelector("#n-enabled"),
  notifMinutes: document.querySelector("#n-minutes"),
  notifError: document.querySelector("#notif-error"),
  notifSuccess: document.querySelector("#notif-success"),
  themeSuccess: document.querySelector("#theme-success"),
  message: document.querySelector("#message"),
  nextClass: document.querySelector("#next-class"),
  clearBtn: document.querySelector("#clear-btn"),
  schedule: document.querySelector("#schedule"),
  viewButtons: document.querySelectorAll("[data-view]"),
  themeButtons: document.querySelectorAll("[data-theme]"),
  emptyTemplate: document.querySelector("#empty-state-template")
};

// 3. Interface behaviour that works now (display only, nothing is saved)
document.querySelectorAll("[data-open]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.getElementById(btn.dataset.open).showModal();
  });
});

document.querySelectorAll("[data-close]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.closest("dialog").close();
  });
});

function showView(view) {
  document.querySelectorAll(".view").forEach(function (panel) {
    panel.hidden = panel.id !== "view-" + view;
  });
  els.viewButtons.forEach(function (btn) {
    btn.setAttribute("aria-pressed", String(btn.dataset.view === view));
  });
}
els.viewButtons.forEach(function (btn) {
  btn.addEventListener("click", function () { showView(btn.dataset.view); });
});

// Theme preview only. Planned: applyTheme(theme) will also save the choice and show a message.
els.themeButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.documentElement.dataset.theme = btn.dataset.theme;
  });
});

// 4. Startup (planned)
// 1. Start from a copy of defaultState.
// 2. loadState(): read localStorage.getItem(STORAGE_KEY).
// 3. If a value exists, JSON.parse it (use try/catch and keep the default state if parsing fails) and replace state.
// 4. applyTheme(state.settings.theme) without showing a message.
// 5. Set the reminder checkbox and minutes input from state.settings.
// 6. showView(state.settings.view), then renderSchedule() and renderNextClass().
// 7. If reminders are on, start checkReminders() with setInterval every 30 seconds.

// 5. Event listeners
els.addForm.addEventListener("submit", addClass);                    // F1
els.notifForm.addEventListener("submit", saveNotificationSettings);  // F3
// Planned: click on a Remove button (event delegation on #schedule) calls removeClass(id).
// Planned: click on a theme button calls applyTheme(theme).
// Planned: click on a view button calls setView(view).
// Planned: click on els.clearBtn calls clearAll().
// Planned: run the startup steps when the script loads.

// 6. F1 Add a class (stub; steps planned)
function addClass(event) {
  event.preventDefault();
  // 1. Read and trim name, room, subject and teacher; read start and end times; collect the checked days.
  // 2. validateClass(data): name, room, start, end and at least one day are required; end must be after start;
  //    state.classes.length must be below MAX_CLASSES. On failure show #form-error and stop.
  // 3. hasOverlap(data): for each saved class on a shared day, it overlaps if newStart < oldEnd and newEnd > oldStart.
  //    Back-to-back classes are allowed. On overlap show an error and stop.
  // 4. Build { id, name, room, subject, teacher, days, startTime, endTime } and push it to state.classes.
  // 5. renderSchedule() and renderNextClass().
  // 6. saveState().
  // 7. Reset the form, close the dialog and showMessage("Class Added", "success").
}

// 7. F2 Remove a class and Clear all (planned)
function removeClass(id) {
  // 1. If state.classes is empty, showMessage("No available classes to remove", "error") and stop.
  // 2. state.classes = state.classes.filter(c => c.id !== id).
  // 3. renderSchedule(), renderNextClass(), saveState().
  // 4. showMessage("Class successfully removed", "success").
}

function clearAll() {
  // 1. If there are no classes, showMessage("No available classes to remove", "error") and stop.
  // 2. localStorage.removeItem(STORAGE_KEY).
  // 3. state = structuredClone(defaultState). Do not call saveState() here.
  // 4. applyTheme("white"), renderSchedule() (shows the "No classes yet" template) and renderNextClass().
}

// 8. F3 Notifications (stub; steps planned)
function saveNotificationSettings(event) {
  event.preventDefault();
  // 1. Read the checkbox and the minutes input with Number().
  // 2. validateReminder(minutes): must be a whole number from 1 to 1440. On failure show #notif-error and stop.
  // 3. Update state.settings.notificationsEnabled and reminderMinutes, then saveState().
  // 4. If enabled and Notification.permission is "default", call Notification.requestPermission().
  // 5. Hide #notif-error and show #notif-success ("Notification Settings officially changed").
}
// checkReminders() (planned): every 30 seconds call getNextClass(). If it starts within reminderMinutes
// and has not been reminded yet, show the in-app banner and, if permission is "granted", new Notification(...).
// This only works while the page is open.

// 9. F4 Customization (planned)
// setView(view): update state.settings.view, call showView(view), saveState().
// applyTheme(theme): set document.documentElement.dataset.theme, update state.settings.theme, saveState(), show #theme-success.

// 10. Helper functions (planned)
// loadState() and saveState(): read and write JSON under STORAGE_KEY. saveState() runs after every change except clearAll().
// getNextClass(): find the saved class whose next start time is closest to now (wrapping to next week); return it or null.
// renderSchedule(): clear the active view. If there are no classes, clone els.emptyTemplate into the schedule.
//   Otherwise build a block (time, name, room, subject, teacher, Remove button) for each class in the current layout.
// renderNextClass(): update #next-class with getNextClass(), or "No upcoming classes".
// showMessage(text, type): set the text and class (message--success or message--error) on #message, unhide it, hide it after 5 seconds.
// editClass(id) (optional): load the class into the form, validate, ignore itself in hasOverlap, update, render, save.

// 11. API
// No API is used, so no loading or request-failure handling is needed.
// Classcompass - main.js (Final submission)
// Sections are numbered to match docs/technical-summary.md.

// 1. Variables, constants and application state
const STORAGE_KEY = "classcompass-state";
const MAX_CLASSES = 10;
const DEFAULT_REMINDER_MINUTES = 30;
const REMINDER_CHECK_MS = 30000;
const MESSAGE_MS = 5000;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_NAMES = {
  Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday",
  Fri: "Friday", Sat: "Saturday", Sun: "Sunday"
};
const THEMES = ["white", "red", "orange", "yellow", "green", "blue", "purple", "pink", "black"];
const VIEWS = ["daily", "weekly", "monthly"];
const REQUIRED_MESSAGE = "Unable to add Class, make sure you have all the required information";

// Application data lives in one object (objects requirement).
const defaultState = {
  classes: [],
  settings: { notificationsEnabled: false, reminderMinutes: DEFAULT_REMINDER_MINUTES, theme: "white", view: "weekly" }
};
// A class object looks like: { id, name, room, subject, teacher, days: ["Mon"], startTime: "10:00", endTime: "11:00" }
let state = structuredClone(defaultState);
let selectedDay = getDayName(new Date());
let messageTimer = null;
const remindedKeys = new Set();

// 2. DOM elements
const els = {
  addDialog: document.querySelector("#add-dialog"),
  addForm: document.querySelector("#add-form"),
  formError: document.querySelector("#form-error"),
  notifDialog: document.querySelector("#notif-dialog"),
  notifForm: document.querySelector("#notif-form"),
  notifEnabled: document.querySelector("#n-enabled"),
  notifMinutes: document.querySelector("#n-minutes"),
  notifError: document.querySelector("#notif-error"),
  notifSuccess: document.querySelector("#notif-success"),
  themeSuccess: document.querySelector("#theme-success"),
  confirmDialog: document.querySelector("#confirm-dialog"),
  confirmYes: document.querySelector("#confirm-yes"),
  message: document.querySelector("#message"),
  nextClass: document.querySelector("#next-class"),
  reminder: document.querySelector("#reminder"),
  reminderText: document.querySelector("#reminder-text"),
  reminderDismiss: document.querySelector("#reminder-dismiss"),
  clearBtn: document.querySelector("#clear-btn"),
  schedule: document.querySelector("#schedule"),
  emptySlot: document.querySelector("#empty-slot"),
  emptyTemplate: document.querySelector("#empty-state-template"),
  viewWeekly: document.querySelector("#view-weekly"),
  viewDaily: document.querySelector("#view-daily"),
  viewMonthly: document.querySelector("#view-monthly"),
  daySelect: document.querySelector("#day-select"),
  dailyHeading: document.querySelector("#daily-heading"),
  dailyList: document.querySelector("#daily-list"),
  viewButtons: document.querySelectorAll("[data-view]"),
  themeButtons: document.querySelectorAll("button[data-theme]")
};

// 3. Small helper functions (time, dates, building elements)
function pad(number) {
  return String(number).padStart(2, "0");
}

function toMinutes(time) {
  const parts = time.split(":");
  return Number(parts[0]) * 60 + Number(parts[1]);
}

function getTimeParts(time) {
  const parts = time.split(":");
  const hour = Number(parts[0]);
  return { clock: (hour % 12 || 12) + ":" + parts[1], period: hour >= 12 ? "PM" : "AM" };
}

function formatTime(time) {
  const parts = getTimeParts(time);
  return parts.clock + " " + parts.period;
}

function formatRange(item) {
  const start = getTimeParts(item.startTime);
  const end = getTimeParts(item.endTime);
  if (start.period === end.period) {
    return start.clock + " – " + end.clock + " " + end.period;
  }
  return start.clock + " " + start.period + " – " + end.clock + " " + end.period;
}

function getDayName(date) {
  return DAYS[(date.getDay() + 6) % 7];
}

function roomLabel(room) {
  return /^room\b/i.test(room) ? room : "Room " + room;
}

function makeEl(tag, className, text) {
  const element = document.createElement(tag);
  if (className) { element.className = className; }
  if (text !== undefined) { element.textContent = text; }
  return element;
}

function makeHeaderCell(text, scope) {
  const cell = makeEl("th", "", text);
  cell.setAttribute("scope", scope);
  return cell;
}

function classesOnDay(day) {
  return state.classes
    .filter(function (item) { return item.days.includes(day); })
    .sort(function (a, b) { return toMinutes(a.startTime) - toMinutes(b.startTime); });
}

// 4. Local Storage: load, save and validate saved data
function isValidClass(item) {
  const timePattern = /^\d{2}:\d{2}$/;
  return typeof item === "object" && item !== null
    && Number.isFinite(item.id)
    && typeof item.name === "string" && item.name.trim() !== ""
    && typeof item.room === "string" && item.room.trim() !== ""
    && Array.isArray(item.days) && item.days.length > 0
    && item.days.every(function (day) { return DAYS.includes(day); })
    && typeof item.startTime === "string" && timePattern.test(item.startTime)
    && typeof item.endTime === "string" && timePattern.test(item.endTime)
    && toMinutes(item.endTime) > toMinutes(item.startTime);
}

function isValidMinutes(minutes) {
  return Number.isInteger(minutes) && minutes >= 1 && minutes <= 1440;
}

function sanitizeState(raw) {
  const clean = structuredClone(defaultState);
  if (typeof raw !== "object" || raw === null) { return clean; }
  if (Array.isArray(raw.classes)) {
    clean.classes = raw.classes.filter(isValidClass).slice(0, MAX_CLASSES).map(function (item) {
      return {
        id: item.id,
        name: item.name,
        room: item.room,
        subject: typeof item.subject === "string" ? item.subject : "",
        teacher: typeof item.teacher === "string" ? item.teacher : "",
        days: item.days,
        startTime: item.startTime,
        endTime: item.endTime
      };
    });
  }
  const settings = raw.settings;
  if (typeof settings === "object" && settings !== null) {
    clean.settings.notificationsEnabled = settings.notificationsEnabled === true;
    if (isValidMinutes(settings.reminderMinutes)) { clean.settings.reminderMinutes = settings.reminderMinutes; }
    if (THEMES.includes(settings.theme)) { clean.settings.theme = settings.theme; }
    if (VIEWS.includes(settings.view)) { clean.settings.view = settings.view; }
  }
  return clean;
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) { return structuredClone(defaultState); }
    return sanitizeState(JSON.parse(saved));
  } catch (error) {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    showMessage("Your changes could not be saved in this browser.", "error");
    return false;
  }
}

// 5. Messages and dialogs
function showMessage(text, type) {
  els.message.textContent = text;
  els.message.className = "message message--" + type;
  els.message.hidden = false;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(function () { els.message.hidden = true; }, MESSAGE_MS);
}

function openDialog(id) {
  if (id === "add-dialog") {
    hideFormError();
  } else if (id === "notif-dialog") {
    syncNotificationForm();
    els.notifError.hidden = true;
    els.notifSuccess.hidden = true;
  } else if (id === "theme-dialog") {
    els.themeSuccess.hidden = true;
  }
  document.getElementById(id).showModal();
}

function hideFormError() {
  els.formError.hidden = true;
  els.addForm.querySelectorAll("[aria-invalid]").forEach(function (field) {
    field.removeAttribute("aria-invalid");
  });
}

// 6. Rendering: build the schedule views from state
function buildClassBlock(item) {
  const block = makeEl("article", "class-block");
  block.append(makeEl("p", "time", formatRange(item)));
  block.append(makeEl("h3", "", item.name));
  block.append(makeEl("p", "", roomLabel(item.room)));
  const extra = [item.subject, item.teacher].filter(Boolean).join(" / ");
  if (extra) { block.append(makeEl("p", "", extra)); }
  const button = makeEl("button", "small", "Remove");
  button.type = "button";
  button.dataset.action = "remove";
  button.dataset.id = String(item.id);
  button.setAttribute("aria-label", "Remove " + item.name + " from all days");
  block.append(button);
  return block;
}

function renderWeekly() {
  const days = DAYS.slice(0, 5);
  ["Sat", "Sun"].forEach(function (day) {
    if (state.classes.some(function (item) { return item.days.includes(day); })) { days.push(day); }
  });
  let firstHour = 8;
  let lastHour = 16;
  state.classes.forEach(function (item) {
    const hour = Math.floor(toMinutes(item.startTime) / 60);
    firstHour = Math.min(firstHour, hour);
    lastHour = Math.max(lastHour, hour);
  });

  const table = makeEl("table", "week");
  table.append(makeEl("caption", "sr-only", "Weekly schedule"));
  const headRow = makeEl("tr");
  headRow.append(makeHeaderCell("Time", "col"));
  days.forEach(function (day) { headRow.append(makeHeaderCell(day, "col")); });
  const thead = makeEl("thead");
  thead.append(headRow);
  table.append(thead);

  const tbody = makeEl("tbody");
  for (let hour = firstHour; hour <= lastHour; hour++) {
    const row = makeEl("tr");
    row.append(makeHeaderCell(formatTime(pad(hour) + ":00"), "row"));
    days.forEach(function (day) {
      const cell = makeEl("td");
      const startingNow = classesOnDay(day).filter(function (item) {
        return Math.floor(toMinutes(item.startTime) / 60) === hour;
      });
      if (startingNow.length > 0) {
        cell.dataset.label = day;
        startingNow.forEach(function (item) { cell.append(buildClassBlock(item)); });
      }
      row.append(cell);
    });
    tbody.append(row);
  }
  table.append(tbody);
  els.viewWeekly.replaceChildren(table);
}

function renderDaily() {
  els.daySelect.value = selectedDay;
  els.dailyHeading.textContent = DAY_NAMES[selectedDay];
  const list = classesOnDay(selectedDay);
  els.dailyList.replaceChildren();
  if (list.length === 0) {
    els.dailyList.append(makeEl("p", "empty", "No classes on " + DAY_NAMES[selectedDay] + "."));
    return;
  }
  list.forEach(function (item) { els.dailyList.append(buildClassBlock(item)); });
}

function renderMonthly() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const heading = makeEl("h2", "", now.toLocaleString("en-CA", { month: "long", year: "numeric" }));

  const table = makeEl("table", "month");
  table.append(makeEl("caption", "sr-only", "Monthly schedule"));
  const headRow = makeEl("tr");
  DAYS.forEach(function (day) { headRow.append(makeHeaderCell(day, "col")); });
  const thead = makeEl("thead");
  thead.append(headRow);
  table.append(thead);

  const tbody = makeEl("tbody");
  let row = makeEl("tr");
  for (let blank = 0; blank < offset; blank++) { row.append(makeEl("td", "out")); }
  for (let date = 1; date <= daysInMonth; date++) {
    const weekdayIndex = (offset + date - 1) % 7;
    const todays = classesOnDay(DAYS[weekdayIndex]);
    const classNames = [];
    if (todays.length > 0) { classNames.push("has"); }
    if (date === now.getDate()) { classNames.push("today"); }
    const cell = makeEl("td", classNames.join(" "));
    cell.append(makeEl("span", "date", String(date)));
    todays.forEach(function (item) {
      cell.append(makeEl("small", "", getTimeParts(item.startTime).clock + " " + item.name));
    });
    row.append(cell);
    if (weekdayIndex === 6 || date === daysInMonth) {
      while (row.children.length < 7) { row.append(makeEl("td", "out")); }
      tbody.append(row);
      row = makeEl("tr");
    }
  }
  table.append(tbody);
  els.viewMonthly.replaceChildren(heading, table);
}

function showView(view) {
  const hasClasses = state.classes.length > 0;
  document.querySelectorAll(".view").forEach(function (panel) {
    panel.hidden = !hasClasses || panel.id !== "view-" + view;
  });
  els.viewButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  });
}

function renderSchedule() {
  els.emptySlot.replaceChildren();
  if (state.classes.length === 0) {
    els.emptySlot.append(els.emptyTemplate.content.cloneNode(true));
  }
  renderWeekly();
  renderDaily();
  renderMonthly();
  showView(state.settings.view);
}

// 7. Next class and reminders
function nextOccurrence(item, day, now) {
  const todayIndex = (now.getDay() + 6) % 7;
  const ahead = (DAYS.indexOf(day) - todayIndex + 7) % 7;
  const parts = item.startTime.split(":");
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ahead, Number(parts[0]), Number(parts[1]));
  if (start < now) { start.setDate(start.getDate() + 7); }
  return start;
}

function getNextClass(now) {
  const current = now || new Date();
  let best = null;
  state.classes.forEach(function (item) {
    item.days.forEach(function (day) {
      const start = nextOccurrence(item, day, current);
      if (best === null || start < best.start) { best = { item: item, start: start }; }
    });
  });
  return best;
}

function describeWhen(start, now) {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfClassDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const ahead = Math.round((startOfClassDay - startOfToday) / 86400000);
  const time = formatTime(pad(start.getHours()) + ":" + pad(start.getMinutes()));
  if (ahead === 0) { return "Today " + time; }
  if (ahead === 1) { return "Tomorrow " + time; }
  const dayName = getDayName(start);
  return (ahead >= 7 ? "Next " + dayName : dayName) + " " + time;
}

function renderNextClass() {
  const now = new Date();
  const next = getNextClass(now);
  if (next === null) {
    els.nextClass.textContent = "No upcoming classes";
    return;
  }
  const name = makeEl("strong", "", next.item.name);
  els.nextClass.replaceChildren("Next class: ", name, " · " + roomLabel(next.item.room) + " · " + describeWhen(next.start, now));
}

function showReminder(next, minutesLeft) {
  const unit = minutesLeft === 1 ? "minute" : "minutes";
  const text = "Reminder: " + next.item.name + " starts in " + minutesLeft + " " + unit + " · " + roomLabel(next.item.room);
  els.reminderText.textContent = text;
  els.reminder.hidden = false;
  if ("Notification" in window && Notification.permission === "granted") {
    try { new Notification("Classcompass", { body: text }); } catch (error) { /* in-app reminder already shown */ }
  }
}

function checkReminders() {
  renderNextClass();
  if (!state.settings.notificationsEnabled) { return; }
  const next = getNextClass();
  if (next === null) { return; }
  const minutesUntil = (next.start - new Date()) / 60000;
  if (minutesUntil > state.settings.reminderMinutes) { return; }
  const key = next.item.id + "-" + next.start.toISOString();
  if (remindedKeys.has(key)) { return; }
  remindedKeys.add(key);
  showReminder(next, Math.max(1, Math.ceil(minutesUntil)));
}

// 8. F1 Add a class
function readClassForm() {
  const data = new FormData(els.addForm);
  return {
    name: String(data.get("name")).trim(),
    room: String(data.get("room")).trim(),
    subject: String(data.get("subject")).trim(),
    teacher: String(data.get("teacher")).trim(),
    days: DAYS.filter(function (day) { return data.getAll("days").includes(day); }),
    startTime: String(data.get("start")),
    endTime: String(data.get("end"))
  };
}

function hasOverlap(data, ignoreId) {
  const newStart = toMinutes(data.startTime);
  const newEnd = toMinutes(data.endTime);
  for (const saved of state.classes) {
    const sharedDay = data.days.find(function (day) { return saved.days.includes(day); });
    if (saved.id !== ignoreId && sharedDay
      && newStart < toMinutes(saved.endTime) && newEnd > toMinutes(saved.startTime)) {
      return { item: saved, day: sharedDay };
    }
  }
  return null;
}

function validateClass(data) {
  if (data.name === "") { return { message: REQUIRED_MESSAGE, field: "#f-name" }; }
  if (data.room === "") { return { message: REQUIRED_MESSAGE, field: "#f-room" }; }
  if (data.days.length === 0) { return { message: REQUIRED_MESSAGE, field: "input[name='days']" }; }
  if (data.startTime === "") { return { message: REQUIRED_MESSAGE, field: "#f-start" }; }
  if (data.endTime === "") { return { message: REQUIRED_MESSAGE, field: "#f-end" }; }
  if (toMinutes(data.endTime) <= toMinutes(data.startTime)) {
    return { message: "End time must be after the start time.", field: "#f-end" };
  }
  if (state.classes.length >= MAX_CLASSES) {
    return { message: "You can have up to " + MAX_CLASSES + " classes. Remove a class before adding another.", field: "#f-name" };
  }
  const clash = hasOverlap(data, null);
  if (clash !== null) {
    return {
      message: "This time overlaps with " + clash.item.name + " on " + DAY_NAMES[clash.day] + " (" + formatRange(clash.item) + "). Choose a different time or day.",
      field: "#f-start"
    };
  }
  return null;
}

function showFormError(problem) {
  hideFormError();
  els.formError.textContent = problem.message;
  els.formError.hidden = false;
  const field = els.addForm.querySelector(problem.field);
  field.setAttribute("aria-invalid", "true");
  field.focus();
}

function newClassId() {
  let id = Date.now();
  while (state.classes.some(function (item) { return item.id === id; })) { id += 1; }
  return id;
}

function addClass(event) {
  event.preventDefault();
  const data = readClassForm();
  const problem = validateClass(data);
  if (problem !== null) {
    showFormError(problem);
    return;
  }
  data.id = newClassId();
  state.classes.push(data);
  renderSchedule();
  renderNextClass();
  saveState();
  els.addDialog.close();
  showMessage("Class Added", "success");
}

// 9. F2 Remove a class and clear all
function removeClass(id) {
  if (state.classes.length === 0) {
    showMessage("No available classes to remove", "error");
    return;
  }
  state.classes = state.classes.filter(function (item) { return item.id !== id; });
  renderSchedule();
  renderNextClass();
  saveState();
  els.schedule.focus();
  showMessage("Class successfully removed", "success");
}

function requestClearAll() {
  if (state.classes.length === 0) {
    showMessage("No available classes to remove", "error");
    return;
  }
  els.confirmDialog.showModal();
}

function clearAll() {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(defaultState);
  remindedKeys.clear();
  els.reminder.hidden = true;
  els.confirmDialog.close();
  applyTheme(state.settings.theme, false);
  syncNotificationForm();
  renderSchedule();
  renderNextClass();
  showMessage("All classes cleared and saved settings reset", "success");
}

// 10. F3 Notifications
function syncNotificationForm() {
  els.notifEnabled.checked = state.settings.notificationsEnabled;
  els.notifMinutes.value = String(state.settings.reminderMinutes);
  els.notifMinutes.removeAttribute("aria-invalid");
}

function saveNotificationSettings(event) {
  event.preventDefault();
  els.notifSuccess.hidden = true;
  const minutes = Number(els.notifMinutes.value.trim());
  if (!isValidMinutes(minutes)) {
    els.notifError.hidden = false;
    els.notifMinutes.setAttribute("aria-invalid", "true");
    els.notifMinutes.focus();
    return;
  }
  els.notifError.hidden = true;
  els.notifMinutes.removeAttribute("aria-invalid");
  state.settings.notificationsEnabled = els.notifEnabled.checked;
  state.settings.reminderMinutes = minutes;
  remindedKeys.clear();
  saveState();
  if (state.settings.notificationsEnabled && "Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
  els.notifSuccess.hidden = false;
  checkReminders();
}

// 11. F4 Customization
function applyTheme(theme, announce) {
  const chosen = THEMES.includes(theme) ? theme : "white";
  document.documentElement.dataset.theme = chosen;
  els.themeButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.theme === chosen));
  });
  if (announce) {
    state.settings.theme = chosen;
    saveState();
    els.themeSuccess.hidden = false;
  }
}

function setView(view) {
  state.settings.view = view;
  saveState();
  showView(view);
}

// 12. Event listeners (no inline handlers)
document.querySelectorAll("[data-open]").forEach(function (button) {
  button.addEventListener("click", function () { openDialog(button.dataset.open); });
});

document.querySelectorAll("[data-close]").forEach(function (button) {
  button.addEventListener("click", function () { button.closest("dialog").close(); });
});

els.addDialog.addEventListener("close", function () {
  els.addForm.reset();
  hideFormError();
});

els.addForm.addEventListener("submit", addClass);
els.notifForm.addEventListener("submit", saveNotificationSettings);

els.viewButtons.forEach(function (button) {
  button.addEventListener("click", function () { setView(button.dataset.view); });
});

els.themeButtons.forEach(function (button) {
  button.addEventListener("click", function () { applyTheme(button.dataset.theme, true); });
});

els.daySelect.addEventListener("change", function () {
  selectedDay = els.daySelect.value;
  renderDaily();
});

els.schedule.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action='remove']");
  if (button !== null) { removeClass(Number(button.dataset.id)); }
});

els.clearBtn.addEventListener("click", requestClearAll);
els.confirmYes.addEventListener("click", clearAll);
els.reminderDismiss.addEventListener("click", function () { els.reminder.hidden = true; });

// 13. Startup
function init() {
  state = loadState();
  applyTheme(state.settings.theme, false);
  syncNotificationForm();
  renderSchedule();
  renderNextClass();
  checkReminders();
  setInterval(checkReminders, REMINDER_CHECK_MS);
}

init();
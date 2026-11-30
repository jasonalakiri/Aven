// Aven storage module (S08) — js/storage.js
// Data shape (one shape, used everywhere):
// { version: 1,
//   challenge: { name, goalDays, startDate, minMinutes },
//   entries: [ { date, type, minutes, note } ],
//   recoveryDismissedOn: "" }
// Dates are local YYYY-MM-DD strings (never toISOString for the day).

const STORAGE_KEY = "aven-state";

function defaultState() {
  return {
    version: 1,
    challenge: null,
    entries: [],
    recoveryDismissedOn: ""
  };
}

function loadState() {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    if (!text) {
      return defaultState();
    }
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object") {
      return defaultState();
    }
    // Filling missing fields with safe defaults
    return {
      version: 1,
      challenge: parsed.challenge || null,
      entries: Array.isArray(parsed.entries) ? parsed.entries : [],
      recoveryDismissedOn: parsed.recoveryDismissedOn || ""
    };
  } catch (error) {
    return defaultState();
  }
}

function saveState(state) {
  try {
    const text = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, text);
    return true;
  } catch (error) {
    return false;
  }
}

function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // Storage blocked — nothing to clear, app keeps running
  }
}
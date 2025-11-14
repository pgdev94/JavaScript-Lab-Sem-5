// helper.js — reusable utilities

// Format time as MM:SS
export function formatTime(minutes, seconds) {
  return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
}

// Log events to console (and can be expanded)
export function logEvent(message) {
  console.log(`[Event Log]: ${message}`);
}

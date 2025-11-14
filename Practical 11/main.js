// main.js — imports modules and coordinates actions
import { startCountdown, highlightActiveSession } from './timer.js';
import { handleViewportChange, addDynamicSessions, addNewSession } from './ui.js';
import { logEvent } from './helper.js';

const countdownDisplay = document.getElementById('countdown');
const addSessionBtn = document.getElementById('addSessionBtn');

// Start 5-minute countdown
startCountdown(300, countdownDisplay);

// Highlight sessions every minute
highlightActiveSession();
setInterval(highlightActiveSession, 60000);

// Handle window resize
window.addEventListener('resize', handleViewportChange);
handleViewportChange();

// Enable event delegation
addDynamicSessions();

// Add session button event
addSessionBtn.addEventListener('click', () => {
  addNewSession();
  logEvent("A new session was added dynamically.");
});

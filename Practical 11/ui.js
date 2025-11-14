// ui.js — dynamic UI and viewport responsiveness

// Change background color based on viewport width
export function handleViewportChange() {
  if (window.innerWidth < 600) {
    document.body.style.background = '#f0f8ff';
  } else {
    document.body.style.background = 'white';
  }
}

// Event delegation: click any session
export function addDynamicSessions() {
  const sessionsDiv = document.getElementById('sessions');
  sessionsDiv.addEventListener('click', (e) => {
    if (e.target.classList.contains('session')) {
      alert("You selected: " + e.target.textContent);
    }
  });
}

// Add new session dynamically
export function addNewSession() {
  const sessionsDiv = document.getElementById('sessions');
  const newSession = document.createElement('div');
  const nextHour = 12 + Math.floor(Math.random() * 4); // random time for demo
  newSession.classList.add('session');
  newSession.dataset.time = `${nextHour}:00`;
  newSession.textContent = `New Session - ${nextHour}:00 PM`;
  sessionsDiv.appendChild(newSession);
}

// Turns an ISO date string into something readable, e.g. "29 Nov 2026, 11:05 am"
export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

// Returns true if the date is today
export function isToday(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  return date.toDateString() === now.toDateString();
}

// Creates a unique id for a new note
export function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

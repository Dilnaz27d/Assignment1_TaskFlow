// Formats an ISO date string for display, e.g. "13 Dec 2026, 14:05".
export function formatDate(isoString) {
  return new Date(isoString).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

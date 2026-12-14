import { Link } from 'react-router-dom';

// PRESENTER: bell icon in the header with the number of unread notifications.
export function NotificationBell({ unreadCount }) {
  return (
    <Link to="/notifications" className="bell" aria-label={`Notifications, ${unreadCount} unread`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.84V3a1.5 1.5 0 0 0-3 0v1.16A7 7 0 0 0 5 11v5l-2 2v1h18v-1Z"
          fill="currentColor"
        />
      </svg>
      {unreadCount > 0 && <span className="bell__badge">{unreadCount}</span>}
    </Link>
  );
}

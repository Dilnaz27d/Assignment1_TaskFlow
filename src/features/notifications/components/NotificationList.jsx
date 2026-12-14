import { formatDate } from '../../../shared/lib/formatDate';

// PRESENTER: list of notifications. Unread ones are highlighted.
export function NotificationList({ items }) {
  if (items.length === 0) {
    return <p className="empty">No notifications yet. Create, complete or delete a task to see one.</p>;
  }

  return (
    <ul className="notification-list">
      {items.map((item) => (
        <li
          key={item.id}
          className={`notification notification--${item.type} ${item.read ? '' : 'notification--unread'}`}
        >
          <p>{item.message}</p>
          <p className="muted">{formatDate(item.createdAt)}</p>
        </li>
      ))}
    </ul>
  );
}

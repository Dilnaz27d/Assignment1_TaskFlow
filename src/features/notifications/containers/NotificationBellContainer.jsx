import { useSelector } from 'react-redux';
import { selectUnreadCount } from '../model/selectors';
import { NotificationBell } from '../components/NotificationBell';

// CONTAINER: reads the unread count from the store.
export function NotificationBellContainer() {
  const unreadCount = useSelector(selectUnreadCount);
  return <NotificationBell unreadCount={unreadCount} />;
}

import { useDispatch, useSelector } from 'react-redux';
import { Button, Card } from '../../../shared/ui';
import { allMarkedAsRead, notificationsCleared } from '../model/notificationsSlice';
import { selectNotifications, selectUnreadCount } from '../model/selectors';
import { NotificationList } from '../components/NotificationList';

// CONTAINER: the Notifications page.
export function NotificationsPageContainer() {
  const dispatch = useDispatch();
  const items = useSelector(selectNotifications);
  const unreadCount = useSelector(selectUnreadCount);

  const actions = (
    <div className="card__actions">
      <Button variant="secondary" onClick={() => dispatch(allMarkedAsRead())} disabled={unreadCount === 0}>
        Mark all as read
      </Button>
      <Button variant="ghost" onClick={() => dispatch(notificationsCleared())} disabled={items.length === 0}>
        Clear
      </Button>
    </div>
  );

  return (
    <div className="page">
      <h1 className="page__title">Notifications</h1>
      <Card title={`${unreadCount} unread`} actions={actions}>
        <NotificationList items={items} />
      </Card>
    </div>
  );
}

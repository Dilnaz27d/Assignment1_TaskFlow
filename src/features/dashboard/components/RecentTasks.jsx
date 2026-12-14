import { Link } from 'react-router-dom';
import { Card } from '../../../shared/ui';

// PRESENTER: the five newest tasks with a link to the Tasks page.
export function RecentTasks({ tasks, getLabel }) {
  return (
    <Card title="Recent tasks" actions={<Link to="/tasks">Open all tasks</Link>}>
      {tasks.length === 0 ? (
        <p className="empty">No tasks yet.</p>
      ) : (
        <ul className="recent">
          {tasks.map((task) => (
            <li key={task.id} className="recent__item">
              <span>{task.title}</span>
              <span className={`status status--${task.status}`}>{getLabel(task.status)}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

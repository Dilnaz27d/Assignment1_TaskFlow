import { Button } from '../../../shared/ui';
import { formatDate } from '../../../shared/lib/formatDate';
import { TASK_STATUSES, getPriorityLabel } from '../model/constants';

// PRESENTER: one row of the task list.
export function TaskItem({ task, onStatusChange, onDelete, disabled }) {
  return (
    <li className={`task task--${task.status}`}>
      <div className="task__main">
        <p className="task__title">{task.title}</p>
        {task.description && <p className="task__description">{task.description}</p>}
        <p className="task__meta">
          <span className={`badge badge--${task.priority}`}>{getPriorityLabel(task.priority)}</span>
          <span className="muted">Created {formatDate(task.createdAt)}</span>
        </p>
      </div>

      <div className="task__actions">
        <select
          aria-label={`Status of "${task.title}"`}
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value)}
          disabled={disabled}
        >
          {TASK_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <Button variant="danger" onClick={() => onDelete(task)} disabled={disabled}>
          Delete
        </Button>
      </div>
    </li>
  );
}

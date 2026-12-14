import { TaskItem } from './TaskItem';

// PRESENTER: list of tasks (or a message when the list is empty).
export function TaskList({ tasks, onStatusChange, onDelete, disabled }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks here yet.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
          disabled={disabled}
        />
      ))}
    </ul>
  );
}

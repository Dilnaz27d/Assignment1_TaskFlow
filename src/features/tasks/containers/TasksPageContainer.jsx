import { useDispatch, useSelector } from 'react-redux';
import { AsyncContent, Card } from '../../../shared/ui';
import { useTasks } from '../model/useTasks';
import { createTask, deleteTask, filterChanged, updateTask } from '../model/tasksSlice';
import { selectTaskCounts, selectTaskFilter, selectTasksSaving, selectVisibleTasks } from '../model/selectors';
import { TaskForm } from '../components/TaskForm';
import { TaskFilters } from '../components/TaskFilters';
import { TaskList } from '../components/TaskList';

// CONTAINER: the Tasks page.
// Reads state with selectors, sends actions with dispatch,
// and passes plain data + callbacks down to the presenters.
export function TasksPageContainer() {
  const dispatch = useDispatch();
  const { status, error, reload } = useTasks();
  const visibleTasks = useSelector(selectVisibleTasks);
  const counts = useSelector(selectTaskCounts);
  const filter = useSelector(selectTaskFilter);
  const isSaving = useSelector(selectTasksSaving);

  // Returns true when the task was created, so the form can clear itself.
  const handleCreate = async (task) => {
    const result = await dispatch(createTask(task));
    return createTask.fulfilled.match(result);
  };

  const handleStatusChange = (task, newStatus) => {
    dispatch(updateTask({ id: task.id, changes: { status: newStatus } }));
  };

  const handleDelete = (task) => {
    dispatch(deleteTask(task));
  };

  return (
    <div className="page">
      <h1 className="page__title">Tasks</h1>

      <TaskForm onCreate={handleCreate} isSaving={isSaving} />

      <Card
        title="All tasks"
        actions={<TaskFilters current={filter} counts={counts} onChange={(value) => dispatch(filterChanged(value))} />}
      >
        <AsyncContent status={status} error={error} onRetry={reload}>
          <TaskList
            tasks={visibleTasks}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            disabled={isSaving}
          />
        </AsyncContent>
      </Card>
    </div>
  );
}

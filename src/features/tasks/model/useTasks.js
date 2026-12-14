import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks } from './tasksSlice';
import { selectTasks, selectTasksError, selectTasksStatus } from './selectors';

// Reusable custom hook: "give me the tasks".
// Loads them from the API the first time it is used, then reuses the store.
// Used by the Tasks page AND by the Dashboard feature.
export function useTasks() {
  const dispatch = useDispatch();
  const tasks = useSelector(selectTasks);
  const status = useSelector(selectTasksStatus);
  const error = useSelector(selectTasksError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTasks());
    }
  }, [status, dispatch]);

  const reload = useCallback(() => dispatch(fetchTasks()), [dispatch]);

  return { tasks, status, error, reload };
}

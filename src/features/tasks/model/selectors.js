import { createSelector } from '@reduxjs/toolkit';

export const selectTasks = (state) => state.tasks.items;
export const selectTasksStatus = (state) => state.tasks.status;
export const selectTasksError = (state) => state.tasks.error;
export const selectTasksSaving = (state) => state.tasks.isSaving;
export const selectTaskFilter = (state) => state.tasks.filter;

// Memoized selector: recalculated only when the tasks or the filter change.
export const selectVisibleTasks = createSelector([selectTasks, selectTaskFilter], (tasks, filter) =>
  filter === 'all' ? tasks : tasks.filter((task) => task.status === filter),
);

// Number of tasks per status, used for the filter buttons.
export const selectTaskCounts = createSelector([selectTasks], (tasks) =>
  tasks.reduce(
    (counts, task) => {
      counts.all += 1;
      counts[task.status] = (counts[task.status] ?? 0) + 1;
      return counts;
    },
    { all: 0, todo: 0, in_progress: 0, done: 0 },
  ),
);

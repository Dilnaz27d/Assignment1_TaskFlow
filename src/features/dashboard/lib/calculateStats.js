// BUSINESS LOGIC of the dashboard: a pure function.
// Same input -> same output, no React, no Redux, no API. Easy to test.
//
// Input:  array of tasks
// Output: numbers for the stat cards and rows for the two charts

const STATUS_ORDER = ['todo', 'in_progress', 'done'];
const PRIORITY_ORDER = ['high', 'medium', 'low'];

export function calculateStats(tasks) {
  const byStatus = { todo: 0, in_progress: 0, done: 0 };
  const byPriority = { high: 0, medium: 0, low: 0 };

  for (const task of tasks) {
    if (task.status in byStatus) byStatus[task.status] += 1;
    if (task.priority in byPriority) byPriority[task.priority] += 1;
  }

  const total = tasks.length;
  const completionRate = total === 0 ? 0 : Math.round((byStatus.done / total) * 100);
  const openHighPriority = tasks.filter((t) => t.priority === 'high' && t.status !== 'done').length;

  return {
    total,
    done: byStatus.done,
    inProgress: byStatus.in_progress,
    completionRate,
    openHighPriority,
    statusRows: STATUS_ORDER.map((status) => ({ status, count: byStatus[status] })),
    priorityRows: PRIORITY_ORDER.map((priority) => ({ priority, count: byPriority[priority] })),
  };
}

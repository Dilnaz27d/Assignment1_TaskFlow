// Business vocabulary of the tasks feature.

export const TASK_STATUSES = [
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
];

export const TASK_PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const getStatusLabel = (value) => TASK_STATUSES.find((s) => s.value === value)?.label ?? value;
export const getPriorityLabel = (value) => TASK_PRIORITIES.find((p) => p.value === value)?.label ?? value;

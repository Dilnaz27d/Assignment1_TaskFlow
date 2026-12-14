import { httpClient } from '../../../shared/api/httpClient';

// Data access layer of the tasks feature: REST calls only, no state, no UI.
export const tasksApi = {
  getAll: () => httpClient.get('/tasks?_sort=createdAt&_order=desc'),
  create: (task) => httpClient.post('/tasks', task),
  update: (id, changes) => httpClient.patch(`/tasks/${id}`, changes),
  remove: (id) => httpClient.delete(`/tasks/${id}`),
};

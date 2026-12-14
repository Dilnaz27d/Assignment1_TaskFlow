import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import { createTask, deleteTask, updateTask, getStatusLabel } from '../features/tasks';
import { login, loggedOut } from '../features/auth';
import { addNotification, notificationsCleared } from '../features/notifications';

// COMMUNICATION BETWEEN INDEPENDENT FEATURES.
//
// The tasks feature does not know that notifications exist,
// and the notifications feature does not know that tasks exist.
// This file (in the app layer) listens to actions of one feature
// and dispatches actions of another one. Features stay independent.

export const listenerMiddleware = createListenerMiddleware();
const listen = listenerMiddleware.startListening;

// tasks -> notifications
listen({
  actionCreator: createTask.fulfilled,
  effect: (action, { dispatch }) => {
    dispatch(addNotification({ type: 'success', message: `Task "${action.payload.title}" was created.` }));
  },
});

listen({
  actionCreator: updateTask.fulfilled,
  effect: (action, { dispatch }) => {
    const task = action.payload;
    const message =
      task.status === 'done'
        ? `Task "${task.title}" was completed.`
        : `Task "${task.title}" moved to "${getStatusLabel(task.status)}".`;
    dispatch(addNotification({ type: task.status === 'done' ? 'success' : 'info', message }));
  },
});

listen({
  actionCreator: deleteTask.fulfilled,
  effect: (action, { dispatch }) => {
    dispatch(addNotification({ type: 'warning', message: `Task "${action.payload.title}" was deleted.` }));
  },
});

listen({
  matcher: isAnyOf(createTask.rejected, updateTask.rejected, deleteTask.rejected),
  effect: (action, { dispatch }) => {
    dispatch(addNotification({ type: 'error', message: `Could not save the change: ${action.error.message}` }));
  },
});

// auth -> notifications
listen({
  actionCreator: login.fulfilled,
  effect: (action, { dispatch }) => {
    dispatch(addNotification({ type: 'info', message: `Welcome, ${action.payload.name}!` }));
  },
});

listen({
  actionCreator: loggedOut,
  effect: (_action, { dispatch }) => {
    dispatch(notificationsCleared());
  },
});

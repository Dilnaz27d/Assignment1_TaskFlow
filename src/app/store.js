import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth';
import { tasksReducer } from '../features/tasks';
import { notificationsReducer } from '../features/notifications';
import { listenerMiddleware } from './listeners';

// ONE global store. Each feature owns its own "slice" of the state:
//   state.auth          -> features/auth
//   state.tasks         -> features/tasks
//   state.notifications -> features/notifications
// The dashboard has no slice: it calculates everything from state.tasks.
export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
    notifications: notificationsReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

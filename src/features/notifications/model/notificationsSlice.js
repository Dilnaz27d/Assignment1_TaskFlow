import { createSlice, nanoid } from '@reduxjs/toolkit';

// Notifications live only in the browser (no API).
// This feature does NOT know about tasks or auth: it just stores messages.
// WHO sends a notification is decided in app/listeners.js.

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: { items: [] },
  reducers: {
    addNotification: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      // "prepare" builds the payload. Random id and current time are created here,
      // so the reducer itself stays pure and predictable.
      prepare({ message, type = 'info' }) {
        return {
          payload: { id: nanoid(), message, type, createdAt: new Date().toISOString(), read: false },
        };
      },
    },
    allMarkedAsRead(state) {
      state.items.forEach((item) => {
        item.read = true;
      });
    },
    notificationsCleared(state) {
      state.items = [];
    },
  },
});

export const { addNotification, allMarkedAsRead, notificationsCleared } = notificationsSlice.actions;
export const notificationsReducer = notificationsSlice.reducer;

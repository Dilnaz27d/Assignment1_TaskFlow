import { createSelector } from '@reduxjs/toolkit';

export const selectNotifications = (state) => state.notifications.items;

export const selectUnreadCount = createSelector(
  [selectNotifications],
  (items) => items.filter((item) => !item.read).length,
);

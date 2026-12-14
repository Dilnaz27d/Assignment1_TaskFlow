import { storage } from '../../../shared/lib/storage';

// Keeps the logged-in user in localStorage so a page reload does not log the user out.
const SESSION_KEY = 'taskflow-session';

export const session = {
  load: () => storage.load(SESSION_KEY, null),
  save: (user) => storage.save(SESSION_KEY, user),
  clear: () => storage.remove(SESSION_KEY),
};

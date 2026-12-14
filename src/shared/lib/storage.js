// Small wrapper around localStorage.
// localStorage can be unavailable (private mode, blocked cookies),
// so every call is wrapped in try/catch and never breaks the app.

export const storage = {
  load(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },

  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore: the app still works, the value is just not remembered
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
};

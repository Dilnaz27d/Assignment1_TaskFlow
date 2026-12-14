// Selectors = the only way other code reads the auth state.
// If the state shape changes, only this file needs to change.
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => Boolean(state.auth.user);
export const selectLoginStatus = (state) => state.auth.status;
export const selectLoginError = (state) => state.auth.error;
export const selectProfileStatus = (state) => state.auth.profileStatus;
export const selectProfileError = (state) => state.auth.profileError;

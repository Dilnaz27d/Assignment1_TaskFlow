// PUBLIC API of the "auth" feature.
// Other parts of the app import ONLY from this file, never from inner folders.

export { authReducer, login, logout, loggedOut, updateProfile } from './model/authSlice';
export { selectCurrentUser, selectIsAuthenticated } from './model/selectors';

export { LoginPageContainer as LoginPage } from './containers/LoginPageContainer';
export { ProfilePageContainer as ProfilePage } from './containers/ProfilePageContainer';
export { UserMenuContainer as UserMenu } from './containers/UserMenuContainer';
export { RequireAuth } from './containers/RequireAuth';

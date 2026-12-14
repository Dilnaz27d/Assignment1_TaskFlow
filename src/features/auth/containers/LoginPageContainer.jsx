import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { login } from '../model/authSlice';
import { selectIsAuthenticated, selectLoginError, selectLoginStatus } from '../model/selectors';
import { LoginForm } from '../components/LoginForm';

// CONTAINER: connects the LoginForm presenter to the Redux store.
export function LoginPageContainer() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const status = useSelector(selectLoginStatus);
  const error = useSelector(selectLoginError);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="login-page">
      <div className="login-page__box">
        <h1 className="login-page__logo">TaskFlow</h1>
        <p className="muted">Sign in to manage your projects and tasks.</p>
        <LoginForm
          onSubmit={(credentials) => dispatch(login(credentials))}
          isLoading={status === 'loading'}
          error={error}
        />
        <p className="login-page__hint">
          Demo accounts: <code>admin@taskflow.kz / admin123</code> or <code>dev@taskflow.kz / dev123</code>
        </p>
      </div>
    </div>
  );
}

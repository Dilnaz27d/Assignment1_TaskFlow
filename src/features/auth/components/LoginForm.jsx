import { useForm } from '../../../shared/hooks/useForm';
import { Button } from '../../../shared/ui';

// PRESENTER: only shows the form and reports what the user typed.
// It does not know about Redux or the API.
export function LoginForm({ onSubmit, isLoading, error }) {
  const { values, handleChange } = useForm({ email: 'admin@taskflow.kz', password: 'admin123' });

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="form__field">
        <span>Email</span>
        <input name="email" type="email" value={values.email} onChange={handleChange} required />
      </label>

      <label className="form__field">
        <span>Password</span>
        <input name="password" type="password" value={values.password} onChange={handleChange} required />
      </label>

      {error && <p className="form__error">{error}</p>}

      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );
}

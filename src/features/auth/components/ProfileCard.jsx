import { useForm } from '../../../shared/hooks/useForm';
import { Button, Card } from '../../../shared/ui';

// PRESENTER: shows the profile and a form to edit the name and role.
export function ProfileCard({ user, onSave, isSaving, error, saved }) {
  const { values, handleChange } = useForm({ name: user.name, role: user.role });

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(values);
  };

  return (
    <Card title="Profile">
      <div className="profile">
        <div className="profile__avatar" aria-hidden="true">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="profile__name">{user.name}</p>
          <p className="muted">{user.email}</p>
        </div>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label className="form__field">
          <span>Name</span>
          <input name="name" value={values.name} onChange={handleChange} required />
        </label>

        <label className="form__field">
          <span>Role</span>
          <input name="role" value={values.role} onChange={handleChange} />
        </label>

        {error && <p className="form__error">{error}</p>}
        {saved && <p className="form__success">Profile saved.</p>}

        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save changes'}
        </Button>
      </form>
    </Card>
  );
}

import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../model/authSlice';
import { selectCurrentUser, selectProfileError, selectProfileStatus } from '../model/selectors';
import { ProfileCard } from '../components/ProfileCard';
import { SettingsCard } from '../components/SettingsCard';
import { useTheme } from '../../../shared/theme/useTheme';

// CONTAINER: profile + settings page.
// Profile data comes from Redux; the theme comes from the Context API.
export function ProfilePageContainer() {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const status = useSelector(selectProfileStatus);
  const error = useSelector(selectProfileError);
  const { theme, toggleTheme } = useTheme();

  const handleSave = (changes) => {
    dispatch(updateProfile({ userId: user.id, changes }));
  };

  return (
    <div className="page">
      <h1 className="page__title">Profile and settings</h1>
      <div className="grid grid--2">
        <ProfileCard
          user={user}
          onSave={handleSave}
          isSaving={status === 'loading'}
          error={error}
          saved={status === 'succeeded'}
        />
        <SettingsCard theme={theme} onToggleTheme={toggleTheme} />
      </div>
    </div>
  );
}

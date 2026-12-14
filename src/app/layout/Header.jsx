import { NotificationBell } from '../../features/notifications';
import { UserMenu } from '../../features/auth';
import { useTheme } from '../../shared/theme/useTheme';
import { Button } from '../../shared/ui';

// The header is built from pieces of different features.
// It only places them; each piece gets its own data from the store.
export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <Button variant="ghost" onClick={toggleTheme} aria-label="Switch colour theme">
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </Button>
      <NotificationBell />
      <UserMenu />
    </header>
  );
}

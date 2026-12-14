import { Button, Card } from '../../../shared/ui';

// PRESENTER: user settings (currently the colour theme).
export function SettingsCard({ theme, onToggleTheme }) {
  return (
    <Card title="Settings">
      <div className="setting-row">
        <div>
          <p className="setting-row__title">Colour theme</p>
          <p className="muted">Current: {theme === 'light' ? 'Light' : 'Dark'}. Saved in this browser.</p>
        </div>
        <Button variant="secondary" onClick={onToggleTheme}>
          Switch to {theme === 'light' ? 'dark' : 'light'}
        </Button>
      </div>
    </Card>
  );
}

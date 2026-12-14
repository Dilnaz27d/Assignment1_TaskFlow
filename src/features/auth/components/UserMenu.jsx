import { Link } from 'react-router-dom';
import { Button } from '../../../shared/ui';

// PRESENTER: user name in the header + logout button.
export function UserMenu({ user, onLogout }) {
  return (
    <div className="user-menu">
      <Link to="/profile" className="user-menu__name" title="Open profile">
        {user.name}
      </Link>
      <Button variant="ghost" onClick={onLogout}>
        Log out
      </Button>
    </div>
  );
}

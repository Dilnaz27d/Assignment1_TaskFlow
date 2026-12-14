import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../model/authSlice';
import { selectCurrentUser } from '../model/selectors';
import { UserMenu } from '../components/UserMenu';

// CONTAINER: gives the UserMenu presenter the current user and the logout action.
export function UserMenuContainer() {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);

  if (!user) return null;

  return <UserMenu user={user} onLogout={() => dispatch(logout())} />;
}

import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks.ts';

import styles from './Header.module.css';

import Logo from './components/Logo/Logo.tsx';

import Button from '../../common/Button/Button.tsx';

import { LOGIN_BUTTON_TEXT, LOGOUT_BUTTON_TEXT } from '../../constants.ts';
import { logout } from '@/store/user/userSlice.ts';

export default function Header() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.user);

  const handleLogin = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <Logo />
      <div>
        {user.isAuth && user.name && (
          <span style={{ marginRight: '10px' }}>{user.name}</span>
        )}
        <Button 
          className={styles.headerButton} 
          buttonText={user.isAuth  ? LOGOUT_BUTTON_TEXT : LOGIN_BUTTON_TEXT} 
          onClick={user.isAuth  ? handleLogout : handleLogin} 
        />
      </div>
    </header>
  );
}
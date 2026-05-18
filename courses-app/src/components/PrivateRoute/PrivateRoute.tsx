import { Navigate } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';

type PrivateRouteProps = {
  children: React.ReactNode;
};

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const user = useAppSelector(state => state.user);

  return user.isAuth ? <>{children}</> : <Navigate to="/login" replace />;
}
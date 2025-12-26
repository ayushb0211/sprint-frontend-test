import { useSession } from '@descope/react-sdk';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isSessionLoading } = useSession();

  if (isSessionLoading) return null; // or loader

  if (!isAuthenticated) {
    return <Navigate to="/pages/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

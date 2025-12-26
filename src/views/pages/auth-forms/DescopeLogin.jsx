import { Descope, useSession } from '@descope/react-sdk';
import { useNavigate } from 'react-router-dom';
// import { useSession } from '@descope/react-sdk';

const DescopeLogin = () => {
  const navigate = useNavigate();
  return (
    <Descope
      flowId="sign-up-or-in"
      onSuccess={(e) => {
        console.log('Logged in', e);
        // window.location.href = '/dashboard';
        navigate('/dashboard/default', { replace: true });
      }}
      onError={(err) => {
        console.error('Auth error', err);
      }}
    />
  );
};

export default DescopeLogin;

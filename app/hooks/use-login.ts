import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { InteractionStatus } from '@azure/msal-browser';
import { useIsAuthenticated, useMsal } from '@azure/msal-react';

import { loginRequest } from '~/config/auth';
import { useAuthSync } from '~/hooks/use-auth-sync';

//
//

export function useLogin() {
  const navigate = useNavigate();

  const { instance, inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const { syncAuth } = useAuthSync();

  const [isSigningIn, setIsSigningIn] = useState(false);
  const loginCompleted = useRef(false);

  //
  //

  const completeLogin = useCallback(async () => {
    if (loginCompleted.current) return;

    loginCompleted.current = true;
    setIsSigningIn(true);

    try {
      await syncAuth();
      navigate('/', { replace: true });
    } catch (error) {
      loginCompleted.current = false;
      console.error('[login] Auth sync failed:', error);
    } finally {
      setIsSigningIn(false);
    }
  }, [navigate, syncAuth]);

  //
  //

  const login = useCallback(() => {
    instance.loginRedirect(loginRequest);
  }, [instance]);

  //
  //

  useEffect(() => {
    if (inProgress !== InteractionStatus.None || !isAuthenticated) return;

    completeLogin();
  }, [completeLogin, inProgress, isAuthenticated]);

  //
  //

  return {
    login,
    isSigningIn,
    isProcessing: isSigningIn || inProgress !== InteractionStatus.None,
  };
}
import { useEffect, useRef } from 'react';
import { useNavigate, useRevalidator } from 'react-router';
import { InteractionStatus } from '@azure/msal-browser';
import { useIsAuthenticated, useMsal } from '@azure/msal-react';

import { PageTransition } from '~/components/layout/page-transition';
import { Loading } from '~/components/ui/loading';
import { useAuthSync } from '~/hooks';
import { useAppStore, useAuthStore } from '~/store';

//
//

interface AuthGuardProps {
  children: React.ReactNode;
}

//
//

export function AuthGuard({ children }: AuthGuardProps) {
  const navigate = useNavigate();
  const revalidator = useRevalidator();

  const { inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  const { syncAuth } = useAuthSync();

  const loading = useAppStore((state) => state.loading);
  const syncStatus = useAuthStore((state) => state.syncStatus);

  const syncAttempted = useRef(false);

  //
  //

  useEffect(() => {
    if (inProgress !== InteractionStatus.None) return;

    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    if (syncAttempted.current || syncStatus === 'synced') return;

    syncAttempted.current = true;

    async function syncAndRevalidate() {
      try {
        await syncAuth();
        revalidator.revalidate();
      } catch {
        syncAttempted.current = false;
        navigate('/login', { replace: true });
      }
    }

    syncAndRevalidate();
  }, [inProgress, isAuthenticated, navigate, revalidator, syncAuth, syncStatus]);

  //
  //

  const isPreparing =
    inProgress !== InteractionStatus.None ||
    loading ||
    syncStatus === 'syncing' ||
    revalidator.state !== 'idle';

  if (isPreparing) {
    return <Loading size="lg" fullScreen={true} />;
  }

  if (syncStatus === 'failed' || !isAuthenticated) return null;

  return <PageTransition>{children}</PageTransition>;
}
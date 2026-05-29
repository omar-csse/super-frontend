// app/hooks/use-auth-sync.ts

import { useCallback } from 'react';
import { useMsal } from '@azure/msal-react';

import { loginRequest } from '~/config/auth';
import { useAppStore, useAuthStore, useProfileStore, usePlatformsStore } from '~/store';

//
//

let authSyncPromise: Promise<unknown> | null = null;

//
//

export function useAuthSync() {
  const { instance, accounts } = useMsal();

  const setLoading = useAppStore((state) => state.setLoading);

  const setSyncStatus = useAuthStore((state) => state.setSyncStatus);
  const setSyncError = useAuthStore((state) => state.setSyncError);

  const setProfile = useProfileStore((state) => state.setProfile);
  const clearProfile = useProfileStore((state) => state.clearProfile);

  const clearPlatforms = usePlatformsStore((state) => state.clearPlatforms);

  //
  //

  const syncAuth = useCallback(async () => {
    if (authSyncPromise) return authSyncPromise;

    authSyncPromise = (async () => {
      const account = instance.getActiveAccount() || accounts[0];

      if (!account) {
        throw new Error('No active Microsoft account found');
      }

      try {
        setLoading(true);
        setSyncStatus('syncing');
        setSyncError(null);

        const result = await instance.acquireTokenSilent({
          ...loginRequest,
          account,
        });

        if (!result.idToken) {
          throw new Error('Microsoft did not return an ID token');
        }

        const response = await fetch('/auth/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: result.idToken }),
        });

        const payload = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(payload?.error || 'Auth sync failed');
        }

        setProfile({
          id: payload.user.id,
          name: payload.user.name,
          email: payload.user.email,
          username: payload.user.email,
        });

        setSyncStatus('synced');

        return payload.user;
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Auth sync failed';

        clearProfile();
        clearPlatforms();
        setSyncError(message);
        setSyncStatus('failed');

        throw error;
      } finally {
        setLoading(false);
        authSyncPromise = null;
      }
    })();

    return authSyncPromise;
  }, [
    accounts,
    clearPlatforms,
    clearProfile,
    instance,
    setLoading,
    setProfile,
    setSyncError,
    setSyncStatus,
  ]);

  //
  //

  return { syncAuth };
}
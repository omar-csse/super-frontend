import { useEffect, useRef } from 'react';
import { useMsal } from '@azure/msal-react';
import { useFetcher } from 'react-router';
import { data, type ActionFunctionArgs } from 'react-router';

import { Loading } from '~/components/ui/loading';
import { tokenCookie } from '~/server';
import { useAuthStore, useProfileStore, usePlatformsStore } from '~/store';

//
//

export async function action({}: ActionFunctionArgs) {
  return data(null, {
    headers: { 'Set-Cookie': await tokenCookie.serialize('', { maxAge: 0 }) },
  });
}

//
//

export default function LogoutPage() {
  const { instance } = useMsal();
  const fetcher = useFetcher();
  const logoutStarted = useRef(false);

  const resetAuth = useAuthStore((state) => state.resetAuth);
  const clearProfile = useProfileStore((state) => state.clearProfile);
  const clearPlatforms = usePlatformsStore((state) => state.clearPlatforms);

  //
  //

  useEffect(() => {
    if (logoutStarted.current) return;

    logoutStarted.current = true;

    resetAuth();
    clearProfile();
    clearPlatforms();

    fetcher.submit(null, { method: 'POST', action: '/logout' });

    instance.logoutRedirect({ postLogoutRedirectUri: '/login' });
  }, []);

  //
  //

  return <Loading size="lg" fullScreen={true} />;
}
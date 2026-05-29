import { useEffect, useState } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration, data, useLoaderData } from 'react-router';
import type { LinksFunction, LoaderFunctionArgs, ActionFunctionArgs } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import { MsalProvider } from '@azure/msal-react';

import { I18nProvider, type Locale } from '~/i18n';
import { localeCookie } from '~/server';
import { msalInstance, msalInitPromise } from '~/config/auth';
import { Loading } from '~/components/ui/loading';

import '~/app.css';

//
//

export async function loader({ request }: LoaderFunctionArgs) {
  const locale: Locale = (await localeCookie.parse(request.headers.get('Cookie'))) || 'en';
  return { locale };
}

//
//

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const locale = formData.get('locale') as Locale;

  return data(null, {
    headers: { 'Set-Cookie': await localeCookie.serialize(locale) },
  });
}

//
//

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap',
  },
];

//
//

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        {/* <script crossOrigin="anonymous" src="//unpkg.com/react-scan/dist/auto.global.js" /> */}
      </head>
      <body className="font-sans antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

//
//

export default function App() {
  const { locale } = useLoaderData<typeof loader>();
  const [msalReady, setMsalReady] = useState(false);

  //
  //

  useEffect(() => {
    let cancelled = false;

    msalInitPromise
      .then(() => {
        if (!cancelled) setMsalReady(true);
      })
      .catch((error) => {
        console.error('[root] MSAL initialization failed:', error);
        if (!cancelled) setMsalReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  //
  //

  if (!msalReady) {
    return (
      <I18nProvider defaultLocale={locale}>
        <Loading size="lg" fullScreen={true} />
      </I18nProvider>
    );
  }

  return (
    <MsalProvider instance={msalInstance}>
      <I18nProvider defaultLocale={locale}>
        <HelmetProvider>
          <Outlet />
        </HelmetProvider>
      </I18nProvider>
    </MsalProvider>
  );
}
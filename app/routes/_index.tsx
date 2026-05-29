import { useEffect } from 'react';
import { useLoaderData, type LoaderFunctionArgs } from 'react-router';

import { Navbar, ServiceSection, TodoList, WelcomeBanner } from '~/components/home';
import { AuthGuard } from '~/components/layout/auth-guard';
import Meta from '~/components/layout/meta';
import { Loading } from '~/components/ui/loading';
import { useTranslation } from '~/i18n';
import { getOptionalAuth, getPlatforms, getTodos } from '~/server';
import { useAppStore, usePlatformsStore, useProfileStore } from '~/store';

//
//

export async function loader({ request }: LoaderFunctionArgs) {
  const user = await getOptionalAuth(request);

  if (!user) {
    return { user: null, platforms: null, todos: null };
  }

  const [platforms, todos] = await Promise.all([getPlatforms(), getTodos()]);

  return { user, platforms, todos };
}

//
//

function HomeContent() {
  const { user, platforms, todos } = useLoaderData<typeof loader>();
  const { t } = useTranslation();

  const loading = useAppStore((state) => state.loading);
  const profile = useProfileStore((state) => state.profile);
  const setProfile = useProfileStore((state) => state.setProfile);
  const setPlatforms = usePlatformsStore((state) => state.setPlatforms);

  //
  //

  useEffect(() => {
    if (!user) return;

    setProfile({
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.email,
    });
  }, [setProfile, user]);

  //
  //

  useEffect(() => {
    if (!platforms) return;

    setPlatforms(platforms);
  }, [platforms, setPlatforms]);

  //
  //

  if (loading || !platforms || !todos) {
    return <Loading size="lg" fullScreen={true} />;
  }

  const name = profile?.name || user?.name || '';

  return (
    <>
      <Meta title={t('meta.homeTitle')} name="description" content={t('meta.homeDesc')} />

      <div className="min-h-screen bg-white flex flex-col overflow-hidden">
        <Navbar />

        <WelcomeBanner name={name} />

        <main className="max-w-7xl mx-auto px-6 py-8 w-full overflow-hidden">
          <ServiceSection title={t('home.coreSystems')} services={platforms.coreSystems} />
          <ServiceSection title={t('home.workplaceTools')} services={platforms.workplaceTools} />
          <ServiceSection title={t('home.internalPlatforms')} services={platforms.internalPlatforms} />
          <TodoList todos={todos} />
        </main>

        <img src="/bottom-banner.png" alt="" className="w-full h-[20px] object-cover block mt-auto" />
      </div>
    </>
  );
}

//
//

export default function HomePage() {
  return (
    <AuthGuard>
      <HomeContent />
    </AuthGuard>
  );
}
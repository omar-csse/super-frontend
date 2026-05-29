import { memo } from 'react';
import { Bell, Globe } from 'lucide-react';
import { useFetcher } from 'react-router';

import { Avatar, AvatarFallback, Button, Logo } from '~/components/ui';
import { useI18n } from '~/i18n';
import { getInitials } from '~/lib/name';
import { useAppStore, useProfileStore } from '~/store';

//
//

const Navbar: React.FC = memo(() => {
  const { setLocale, t } = useI18n();
  const fetcher = useFetcher();

  const isEn = useAppStore((state) => state.isEn);
  const profile = useProfileStore((state) => state.profile);

  const initials = getInitials(profile?.name);

  //
  //

  const toggleLocale = () => {
    const next = isEn ? 'ar' : 'en';

    setLocale(next);
    fetcher.submit({ locale: next }, { method: 'POST', action: '/' });
  };

  //
  //

  return (
    <nav className="w-full bg-white border-b border-gray-100 px-6 py-3">
      <div className="px-6 py-2 max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-start">
          <Logo size="sm" />
          <span className="text-base font-semibold text-gray-900 leading-tight">
            {t('common.appName')}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLocale}
            className="flex items-center gap-1.5 border border-gray-200 rounded-full"
          >
            <Globe className="w-4 h-4" />
            <span>{t('nav.switchLang')}</span>
          </Button>

          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="w-5 h-5" />
          </Button>

          <Avatar className="w-9 h-9 cursor-pointer hover:opacity-90 transition-opacity">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
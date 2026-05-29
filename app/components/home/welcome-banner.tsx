import { memo } from 'react';

import { WaveEmoji } from '~/components/ui';
import { useTranslation } from '~/i18n';
import { useAppStore } from '~/store';

//
//

interface WelcomeBannerProps {
  name: string;
}

//
//

const WelcomeBanner: React.FC<WelcomeBannerProps> = memo(({ name }) => {
  const { t } = useTranslation();
  const isRTL = useAppStore((state) => state.isRTL);

  return (
    <div className="w-full relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/top-banner.png')" }}>
      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10 overflow-hidden">
        <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight max-w-full overflow-hidden">
          <span className="typing-animation" dir={isRTL ? 'rtl' : 'ltr'}>
            {t('home.welcome')}, {name}! <WaveEmoji size={32} />
          </span>
        </h1>

        <p className="text-brand-100 mt-2 text-sm md:text-base leading-relaxed max-w-2xl">
          {t('home.welcomeSub')}
        </p>
      </div>
    </div>
  );
});

export default WelcomeBanner;
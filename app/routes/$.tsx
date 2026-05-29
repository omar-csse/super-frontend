import { Link } from 'react-router';

import { useTranslation } from '~/i18n';
import { Button, Logo } from '~/components/ui';
import Meta from '~/components/layout/meta';

//
//

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <>
      <Meta title={t('notFound.title')} />

      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
        <Logo size="lg" className="mb-8" />

        <h2 className="text-xl font-semibold text-gray-900 mb-2">{t('notFound.title')}</h2>
        <p className="text-sm text-gray-500 mb-8 text-center">{t('notFound.description')}</p>

        <Link to="/">
          <Button>{t('notFound.backHome')}</Button>
        </Link>
      </div>
    </>
  );
}

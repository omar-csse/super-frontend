import { Button, Logo, MicrosoftLogo, WaveEmoji } from '~/components/ui';
import { Loading } from '~/components/ui/loading';
import Meta from '~/components/layout/meta';
import { useLogin } from '~/hooks';
import { useTranslation } from '~/i18n';
import { useAppStore } from '~/store';

//
//

export default function LoginPage() {
  const { t } = useTranslation();
  const loading = useAppStore((state) => state.loading);
  const { login, isProcessing } = useLogin();

  //
  //

  if (loading || isProcessing) {
    return <Loading size="lg" fullScreen={true} />;
  }

  return (
    <>
      <Meta title={t('meta.loginTitle')} name="description" content={t('meta.loginDesc')} />

      <div className="min-h-screen flex">
        <div className="w-full lg:w-1/2 flex flex-col items-center px-8 py-8">
          <div className="w-full max-w-lg flex items-center justify-center mb-12">
            <Logo size="lg" full={true} />
          </div>

          <div className="flex-1 flex items-center justify-center w-full max-w-lg">
            <div className="w-full max-w-md border border-gray-200 rounded-xl p-8">
              <div className="w-full max-w-xs mx-auto">
                <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  {t('home.welcome')} <WaveEmoji size={28} />
                </h1>

                <Button
                  type="button"
                  variant="outline"
                  onClick={login}
                  disabled={isProcessing}
                  className="w-full rounded-sm gap-3"
                >
                  <MicrosoftLogo size={20} />
                  {t('auth.loginMicrosoft')}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
          <img
            src="/overlay.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />
        </div>
      </div>
    </>
  );
}
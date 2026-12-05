import { getTranslations } from 'next-intl/server';

import { navigationConfig } from '@/shared/config/navigation';
import { ButtonLink } from '@/shared/ui/button-link';

const NotFound = async () => {
  const t = await getTranslations('APP');

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-2xl font-semibold">{t('NOT_FOUND_TITLE')}</h1>
      <p className="text-muted-foreground">{t('NOT_FOUND_DESCRIPTION')}</p>
      <ButtonLink href={navigationConfig.home}>{t('LINK_HOME')}</ButtonLink>
    </main>
  );
};

export default NotFound;

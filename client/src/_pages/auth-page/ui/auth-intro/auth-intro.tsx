import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { navigationConfig } from '@/shared/config/navigation';
import { Brand } from '@/shared/ui/brand';

export const AuthIntro = () => {
  const t = useTranslations('AUTH');

  return (
    <section className="hidden rounded-3xl border border-border bg-surface p-10 shadow-sm md:block">
      <Brand href={navigationConfig.home} />
      <h2 className="mt-8 text-3xl leading-tight font-semibold tracking-tight">{t('INTRO_TITLE')}</h2>
      <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">{t('INTRO_DESCRIPTION')}</p>
      <div className="mt-8 grid grid-cols-3 gap-3" aria-hidden="true">
        {['blue-perfume', 'amber-perfume', 'red-sneaker'].map((image) => (
          <div key={image} className="overflow-hidden rounded-2xl border border-border bg-surface-secondary p-2">
            <Image
              src={`/images/auth/${image}.webp`}
              alt=""
              width={160}
              height={160}
              className="aspect-square w-full rounded-lg object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

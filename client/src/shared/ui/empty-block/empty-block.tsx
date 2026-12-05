import { useTranslations } from 'next-intl';
import { FC } from 'react';

import { TumbleweedIcon } from '@/shared/ui/icons/TumbleweedIcon';

import styles from './empty-block.module.css';

export const EmptyBlock: FC = () => {
  const t = useTranslations('COMMON');

  return (
    <div className="m-auto flex items-center flex-col text-[#858A9C]">
      <span className={styles.tumbleweedWrapper}>
        <span className={styles.tumbleweed}>
          <TumbleweedIcon />
        </span>
      </span>
      <span className="text-lg font-bold mt-3 mb-12">{t('EMPTY_DESCRIPTION')}</span>
    </div>
  );
};

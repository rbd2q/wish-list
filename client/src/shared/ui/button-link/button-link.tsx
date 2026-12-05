import clsx from 'clsx';
import { ComponentProps } from 'react';

import { Link } from '@/i18n/navigation';

import styles from '../button/button.module.scss';

export const ButtonLink = ({ className, ...props }: ComponentProps<typeof Link>) => {
  return <Link className={clsx(styles.button, styles.button_primary, styles.button_md, className)} {...props} />;
};

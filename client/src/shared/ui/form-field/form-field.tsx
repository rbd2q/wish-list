import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';

import { FCWithChildren } from '@/shared/lib/react';

interface FormFieldProps {
  label?: ReactNode;
  labelId?: string;
  htmlFor?: string;
  required?: boolean;
  notes?: ReactNode;
  className?: string;
}

export const FormField: FCWithChildren<FormFieldProps> = ({
  htmlFor,
  label,
  labelId,
  notes,
  required,
  className,
  children,
}) => {
  const t = useTranslations('COMMON');

  return (
    <div className={clsx('mb-4', className)}>
      {label ? (
        <label
          id={labelId ?? (htmlFor ? `${htmlFor}-label` : undefined)}
          className="font-semibold text-sm text-foreground mb-2 block"
          htmlFor={htmlFor}>
          {label}
          {required ? (
            <span
              aria-label={t('INPUT_REQUIRED_ARIA_LABEL')}
              className="inline-block align-bottom text-xl leading-4 ml-1 text-destructive">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      <div>{children}</div>
      {notes ? <div className="mt-2 text-xs text-muted-foreground">{notes}</div> : null}
    </div>
  );
};

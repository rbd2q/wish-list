import { useFormatter, useTranslations } from 'next-intl';
import { Fragment, type InputHTMLAttributes, useMemo } from 'react';
import { Controller, ControllerProps, FieldValues } from 'react-hook-form';
import ReactPhoneInput, { type Country, getCountries } from 'react-phone-number-input';

import { FormError } from '../form-error';
import styles from './form-phone-input.module.scss';

const countries = getCountries();

type FormPhoneInputProps<T extends FieldValues> = InputHTMLAttributes<HTMLInputElement> &
  Omit<ControllerProps<T>, 'render'> & { defaultCountry?: Country };

export const FormPhoneInput = <TFieldValues extends FieldValues>({
  name,
  defaultValue,
  rules,
  shouldUnregister,
  control,
  disabled,
  ...rest
}: FormPhoneInputProps<TFieldValues>): React.JSX.Element => {
  const t = useTranslations('COMMON');
  const { displayName } = useFormatter();
  const labels = useMemo(
    () => ({
      ...Object.fromEntries(countries.map((country) => [country, displayName(country, { type: 'region' })])),
      country: t('PHONE_COUNTRY_ARIA_LABEL'),
      ZZ: t('PHONE_INTERNATIONAL_OPTION'),
    }),
    [displayName, t],
  );

  const errorId = `${rest.id ?? name}-error`;

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      rules={rules}
      shouldUnregister={shouldUnregister}
      render={({ field, fieldState }) => (
        <Fragment>
          <ReactPhoneInput
            placeholder="+"
            disabled={disabled}
            international
            labels={labels}
            {...rest}
            {...field}
            aria-invalid={!!fieldState.error}
            aria-describedby={fieldState.error ? errorId : rest['aria-describedby']}
            flagUrl="/images/flags/cfi/3x2/{XX}.svg"
            className={styles.PhoneInput}
          />
          {fieldState.error && <FormError id={errorId}>{fieldState.error.message}</FormError>}
        </Fragment>
      )}
    />
  );
};

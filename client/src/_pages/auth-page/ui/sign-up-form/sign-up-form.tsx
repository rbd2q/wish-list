import { yupResolver } from '@hookform/resolvers/yup';
import { Mail, User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';

import { ProfilePhotoField } from '@/features/select-profile-photo';
import { CURRENCY_OPTIONS, CurrencyEnum } from '@/shared/lib/currency';
import { Button } from '@/shared/ui/button';
import { FormDatePicker } from '@/shared/ui/form-date-picker';
import { FormField } from '@/shared/ui/form-field';
import { FormInput } from '@/shared/ui/form-input';
import { FormPasswordInput } from '@/shared/ui/form-password-input';
import { FormPhoneInput } from '@/shared/ui/form-phone-input';
import { FormSelect } from '@/shared/ui/form-select';

import { useSignUp } from '../../api';
import { SIGN_UP_PASSWORD_MIN_LENGTH } from '../../config';
import { createSignUpSchema, type SignUpResource } from '../../model';

export const SignUpForm = () => {
  const t = useTranslations('AUTH.SIGN_UP');
  const tPhoto = useTranslations('PROFILE_PHOTO');
  const { mutate: signUp, isPending: isSigningUp } = useSignUp();
  const { control, handleSubmit } = useForm<SignUpResource>({
    disabled: isSigningUp,
    resolver: yupResolver(createSignUpSchema(t, tPhoto)),
    defaultValues: { preferredCurrency: CurrencyEnum.BYN, photo: null },
  });

  const handleFormSubmit = (formData: SignUpResource) => signUp(formData);

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate aria-busy={isSigningUp}>
      <div className="mb-7">
        <h1 className="text-2xl font-semibold tracking-tight">{t('TITLE')}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t('DESCRIPTION')}</p>
      </div>
      <fieldset disabled={isSigningUp} className="min-w-0">
        <ProfilePhotoField
          control={control}
          name="photo"
          isDisabled={isSigningUp}
          label={t('PHOTO_LABEL')}
          className="mb-5"
          avatarClassName="size-14 sm:size-16"
        />
        <FormField htmlFor="name" label={t('NAME_LABEL')} required>
          <FormInput
            id="name"
            name="name"
            autoComplete="name"
            placeholder={t('NAME_PLACEHOLDER')}
            control={control}
            startContent={<User className="size-4" aria-hidden="true" />}
          />
        </FormField>
        <FormField htmlFor="email" label={t('EMAIL_LABEL')} required>
          <FormInput
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            control={control}
            startContent={<Mail className="size-4" aria-hidden="true" />}
          />
        </FormField>
        <FormField htmlFor="password" label={t('PASSWORD_LABEL')} required>
          <FormPasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            placeholder={t('PASSWORD_PLACEHOLDER', { min: SIGN_UP_PASSWORD_MIN_LENGTH })}
            control={control}
          />
        </FormField>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <FormField htmlFor="preferredCurrency" label={t('CURRENCY_LABEL')} required>
            <FormSelect id="preferredCurrency" name="preferredCurrency" control={control} options={CURRENCY_OPTIONS} />
          </FormField>
          <FormField htmlFor="birthDate" label={t('BIRTH_DATE_LABEL')}>
            <FormDatePicker id="birthDate" name="birthDate" control={control} />
          </FormField>
        </div>
        <FormField htmlFor="phone" label={t('PHONE_LABEL')}>
          <FormPhoneInput
            id="phone"
            name="phone"
            control={control}
            defaultCountry="BY"
            autoComplete="tel"
            placeholder={t('PHONE_PLACEHOLDER')}
          />
        </FormField>
        <Button isDisabled={isSigningUp} isPending={isSigningUp} fullWidth type="submit">
          {isSigningUp ? t('BUTTON_SUBMITTING') : t('BUTTON_SUBMIT')}
        </Button>
      </fieldset>
    </form>
  );
};

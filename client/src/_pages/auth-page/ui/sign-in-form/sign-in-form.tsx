import { yupResolver } from '@hookform/resolvers/yup';
import { Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';

import { Button } from '@/shared/ui/button';
import { FormField } from '@/shared/ui/form-field';
import { FormInput } from '@/shared/ui/form-input';
import { FormPasswordInput } from '@/shared/ui/form-password-input';

import { useSignIn } from '../../api';
import { createSignInSchema, type SignInResource } from '../../model';

export const SignInForm = () => {
  const t = useTranslations('AUTH.SIGN_IN');
  const { mutate: signIn, isPending: isSigningIn } = useSignIn();
  const { control, handleSubmit } = useForm<SignInResource>({
    disabled: isSigningIn,
    resolver: yupResolver(createSignInSchema(t)),
  });
  const handleFormSubmit = (formData: SignInResource) => signIn(formData);

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <div className="mb-7">
        <h1 className="text-2xl font-semibold tracking-tight">{t('TITLE')}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t('DESCRIPTION')}</p>
      </div>
      <fieldset disabled={isSigningIn} className="min-w-0">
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
            autoComplete="current-password"
            placeholder={t('PASSWORD_PLACEHOLDER')}
            control={control}
          />
        </FormField>
        <Button isDisabled={isSigningIn} isPending={isSigningIn} fullWidth type="submit">
          {isSigningIn ? t('BUTTON_SUBMITTING') : t('BUTTON_SUBMIT')}
        </Button>
      </fieldset>
    </form>
  );
};

import { yupResolver } from '@hookform/resolvers/yup';
import { User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';

import type { UserResource } from '@/entities/session';
import { ProfilePhotoField } from '@/features/select-profile-photo';
import { useRouter } from '@/i18n/navigation';
import { navigationConfig } from '@/shared/config/navigation';
import { CURRENCY_OPTIONS } from '@/shared/lib/currency';
import { Button } from '@/shared/ui/button';
import { FormField } from '@/shared/ui/form-field';
import { FormInput } from '@/shared/ui/form-input';
import { FormSelect } from '@/shared/ui/form-select';

import { useSaveProfile } from '../api';
import { createProfileSchema, type EditProfileValues } from '../model';

interface EditProfileFormProps {
  user: UserResource;
}

export const EditProfileForm = ({ user }: EditProfileFormProps) => {
  const t = useTranslations('PROFILE.EDIT');
  const tPhoto = useTranslations('PROFILE_PHOTO');
  const { push } = useRouter();
  const { mutate: saveProfile, isPending: isSaving } = useSaveProfile();
  const {
    control,
    handleSubmit,
    formState: { dirtyFields },
  } = useForm<EditProfileValues>({
    resolver: yupResolver(createProfileSchema(t, tPhoto)),
    mode: 'onChange',
    defaultValues: {
      name: user.name ?? '',
      preferredCurrency: user.preferredCurrency,
      photo: user.avatarUrl ? undefined : null,
    },
  });

  const hasChanges = !!(dirtyFields.name || dirtyFields.preferredCurrency || dirtyFields.photo);

  const goToProfile = () => push(navigationConfig.profile);

  const handleSave = (values: EditProfileValues) => {
    if (!hasChanges || isSaving) return;

    const { name, preferredCurrency, photo } = values;

    const changes = {
      name: dirtyFields.name ? name : undefined,
      preferredCurrency: dirtyFields.preferredCurrency ? preferredCurrency : undefined,
      photo: dirtyFields.photo ? photo : undefined,
    };

    saveProfile(changes, { onSuccess: goToProfile });
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(handleSave)} noValidate aria-busy={isSaving}>
      <ProfilePhotoField
        control={control}
        name="photo"
        user={user}
        isDisabled={isSaving}
        label={t('PHOTO_LABEL')}
        className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
      />
      <fieldset
        className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6"
        disabled={isSaving}
        aria-labelledby="profile-information-heading">
        <h2 id="profile-information-heading" className="mb-5 text-sm font-semibold">
          {t('PERSONAL_INFORMATION_TITLE')}
        </h2>
        <FormField htmlFor="profile-name" label={t('NAME_LABEL')} required>
          <FormInput
            id="profile-name"
            name="name"
            control={control}
            autoComplete="nickname"
            startContent={<User aria-hidden="true" size={16} />}
          />
        </FormField>
        <FormField
          className="mb-0"
          htmlFor="profile-currency"
          label={t('CURRENCY_LABEL')}
          notes={t('CURRENCY_DESCRIPTION')}
          required>
          <FormSelect id="profile-currency" name="preferredCurrency" control={control} options={CURRENCY_OPTIONS} />
        </FormField>
      </fieldset>
      <div className="flex flex-wrap justify-end gap-3">
        <Button type="button" variant="secondary" onPress={goToProfile} isDisabled={isSaving}>
          {t('BUTTON_CANCEL')}
        </Button>
        <Button type="submit" isDisabled={!hasChanges || isSaving} isPending={isSaving}>
          {t('BUTTON_SAVE')}
        </Button>
      </div>
    </form>
  );
};

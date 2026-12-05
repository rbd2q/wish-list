import { Camera, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ChangeEvent, useEffect, useId, useState } from 'react';
import { type Control, type FieldPathByValue, type FieldValues, useController } from 'react-hook-form';

import { UserAvatar } from '@/entities/user';
import { Button } from '@/shared/ui/button';
import { FormError } from '@/shared/ui/form-error';

import { PROFILE_AVATAR_CONFIG } from '../config/profile-avatar';
import { getAvatarError } from '../model';

const AVATAR_ACCEPT = PROFILE_AVATAR_CONFIG.mimeTypes.join(',');

interface ProfilePhotoFieldProps<TValues extends FieldValues> {
  control: Control<TValues>;
  name: FieldPathByValue<TValues, File | null | undefined>;
  user?: { name?: string; email?: string; avatarUrl?: string };
  isDisabled: boolean;
  label: string;
  className: string;
  avatarClassName?: string;
}

export const ProfilePhotoField = <TValues extends FieldValues>({
  control,
  name,
  user,
  isDisabled,
  label,
  className,
  avatarClassName = 'size-20 sm:size-24',
}: ProfilePhotoFieldProps<TValues>) => {
  const t = useTranslations('PROFILE_PHOTO');
  const {
    field: { value, onChange, onBlur, ref },
  } = useController({ control, name });
  const [previewUrl, setPreviewUrl] = useState<string>();
  const descriptionId = useId();

  const photo: File | null | undefined = value;
  const error = photo && getAvatarError(photo, t);
  const avatarUrl = photo === null ? undefined : user?.avatarUrl;

  useEffect(() => {
    if (!previewUrl) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleFileChange = ({ currentTarget }: ChangeEvent<HTMLInputElement>) => {
    const file = currentTarget.files?.[0];

    if (!file) return;

    onChange(file);
    setPreviewUrl(getAvatarError(file, t) ? undefined : URL.createObjectURL(file));
    currentTarget.value = '';
  };

  const handleRemovePhoto = () => {
    onChange(null);
    setPreviewUrl(undefined);
  };

  return (
    <section className={className}>
      <h2 className="mb-3 text-sm font-semibold">{label}</h2>
      <div className="flex items-center gap-2 sm:gap-4">
        <label className="relative flex min-w-0 flex-1 items-center gap-3 rounded-xl focus-within:ring-2 focus-within:ring-primary has-disabled:opacity-50 sm:gap-5">
          <input
            ref={ref}
            name={name}
            type="file"
            accept={AVATAR_ACCEPT}
            onBlur={onBlur}
            onChange={handleFileChange}
            disabled={isDisabled}
            aria-label={t('INPUT_CHOOSE_PHOTO_ARIA_LABEL')}
            aria-describedby={descriptionId}
            aria-invalid={!!error}
            className="absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          />
          <div className="relative">
            <UserAvatar
              user={{ name: user?.name, email: user?.email, avatarUrl }}
              previewUrl={previewUrl}
              className={avatarClassName}
            />
            <span
              aria-hidden="true"
              className="absolute right-1 bottom-1 grid size-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm">
              <Camera size={16} />
            </span>
          </div>
          <div className="min-w-0">
            <p id={error ? undefined : descriptionId} className="text-sm text-muted-foreground">
              {t('FORMATS_AND_LIMIT', { max: PROFILE_AVATAR_CONFIG.maxMegabytes })}
            </p>
            <span className="mt-1 inline-block text-sm font-medium text-primary">
              {photo ? t('BUTTON_CHANGE_FILE') : t('BUTTON_CHOOSE_FILE')}
            </span>
            <p aria-live="polite" className="truncate text-sm text-muted-foreground">
              {photo?.name}
            </p>
          </div>
        </label>
        {!!(avatarUrl || photo) && (
          <Button
            type="button"
            variant="danger-soft"
            size="sm"
            className="shrink-0"
            aria-label={t('BUTTON_REMOVE_PHOTO_ARIA_LABEL')}
            isIconOnly
            isDisabled={isDisabled}
            onPress={handleRemovePhoto}>
            <Trash2 aria-hidden="true" />
          </Button>
        )}
      </div>
      {error && <FormError id={descriptionId}>{error}</FormError>}
    </section>
  );
};

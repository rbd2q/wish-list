import { Camera } from 'lucide-react';
import { type ChangeEvent, useEffect, useState } from 'react';
import { type Control, useController } from 'react-hook-form';

import type { UserResource } from '@/entities/session';
import { UserAvatar } from '@/entities/user';
import { FormError } from '@/shared/ui/form-error';

import { PROFILE_AVATAR_CONFIG } from '../config';
import { type EditProfileValues, getAvatarError } from '../model';

const AVATAR_ACCEPT = PROFILE_AVATAR_CONFIG.mimeTypes.join(',');

interface ProfilePhotoFieldProps {
  control: Control<EditProfileValues>;
  user: UserResource;
  isDisabled: boolean;
}

export const ProfilePhotoField = ({ control, user, isDisabled }: ProfilePhotoFieldProps) => {
  const {
    field: { onChange, onBlur, ref },
    fieldState: { error },
  } = useController({ control, name: 'photo' });
  const [previewUrl, setPreviewUrl] = useState<string>();
  const describedBy = error ? 'profile-photo-help profile-photo-error' : 'profile-photo-help';

  useEffect(() => {
    if (!previewUrl) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleFileChange = ({ currentTarget }: ChangeEvent<HTMLInputElement>) => {
    const photo = currentTarget.files?.[0];

    if (!photo) return;

    onChange(photo);
    setPreviewUrl(getAvatarError(photo) ? undefined : URL.createObjectURL(photo));
    currentTarget.value = '';
  };

  return (
    <section aria-labelledby="profile-photo-heading" className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <h2 id="profile-photo-heading" className="mb-5 text-sm font-semibold">
        Profile photo
      </h2>
      <label className="relative flex items-center gap-5 rounded-xl focus-within:ring-2 focus-within:ring-primary has-disabled:opacity-50">
        <input
          ref={ref}
          type="file"
          accept={AVATAR_ACCEPT}
          onBlur={onBlur}
          onChange={handleFileChange}
          disabled={isDisabled}
          aria-label="Choose profile photo"
          aria-describedby={describedBy}
          aria-invalid={!!error}
          className="absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
        <div className="relative">
          <UserAvatar user={user} previewUrl={previewUrl} className="size-20 sm:size-24" />
          <span
            aria-hidden="true"
            className="absolute right-1 bottom-1 grid size-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm">
            <Camera size={16} />
          </span>
        </div>
        <div className="min-w-0">
          <p id="profile-photo-help" className="text-sm text-muted-foreground">
            {PROFILE_AVATAR_CONFIG.formatsLabel} · Max {PROFILE_AVATAR_CONFIG.maxMegabytes} MB
          </p>
          <span className="mt-1 inline-block text-sm font-medium text-primary">Choose file</span>
        </div>
      </label>
      {error && <FormError id="profile-photo-error">{error.message}</FormError>}
    </section>
  );
};

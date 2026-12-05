import { Upload } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ChangeEvent } from 'react';

import { WISH_FORM_CONFIG } from '../../config';

interface PhotoUploadProps {
  isDisabled: boolean;
  onAdd: (files: File[]) => void;
}

export const PhotoUpload = ({ isDisabled, onAdd }: PhotoUploadProps) => {
  const t = useTranslations('WISH_FORM.PHOTOS');

  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    onAdd(files);
  };

  return (
    <label
      className={`relative flex min-w-0 flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-primary/30 bg-surface-secondary px-4 py-6 text-center focus-within:ring-2 focus-within:ring-primary ${isDisabled ? 'opacity-50' : 'cursor-pointer hover:border-primary'}`}>
      <input
        type="file"
        multiple
        disabled={isDisabled}
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={handleFiles}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        aria-label={t('BUTTON_CHOOSE')}
        aria-describedby="photos-hint"
      />
      <Upload size={24} className="text-primary" aria-hidden="true" />
      <span className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground">
        {t('BUTTON_CHOOSE')}
      </span>
      <span id="photos-hint" className="text-xs text-muted-foreground">
        {t('UPLOAD_HINT', { maxSize: WISH_FORM_CONFIG.photoMaxSizeMib })}
      </span>
    </label>
  );
};

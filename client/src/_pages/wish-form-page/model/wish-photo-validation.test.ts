import { describe, expect, it } from 'vitest';

import { getPhotoFilesError } from './wish-photo-validation';

describe('getPhotoFilesError', () => {
  it('accepts a photo selected for a wish', () => {
    const photo = new File(['photo'], 'camera.webp', { type: 'image/webp' });

    expect(getPhotoFilesError([photo], 0)).toBeUndefined();
  });

  it('rejects a document selected instead of a photo', () => {
    const document = new File(['document'], 'receipt.pdf', { type: 'application/pdf' });

    expect(getPhotoFilesError([document], 0)).toBe('PHOTO_FILE_INVALID');
  });
});

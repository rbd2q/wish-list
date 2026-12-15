import axios from 'axios';
import { expect, it, vi } from 'vitest';

import { resolvePhotoUrls } from './resolve-photo-urls';

it('rejects a local preview URL without a file', async () => {
  const photos = [{ id: 'preview', src: 'blob:preview' }];

  await expect(resolvePhotoUrls(photos, axios, new WeakMap())).rejects.toThrow('A local photo must be uploaded');
});

it('retries only the photo that failed to upload', async () => {
  const photos = ['front', 'side'].map((id) => ({
    id,
    src: `blob:${id}`,
    file: new File([id], `${id}.webp`, { type: 'image/webp' }),
  }));
  const uploaded = new WeakMap<File, string>();
  const upload = vi
    .spyOn(axios, 'post')
    .mockResolvedValueOnce({ data: { imageUrl: '/front.webp' } })
    .mockRejectedValueOnce(new Error('Upload failed'))
    .mockResolvedValueOnce({ data: { imageUrl: '/side.webp' } });

  await expect(resolvePhotoUrls(photos, axios, uploaded)).rejects.toThrow('Upload failed');
  await expect(resolvePhotoUrls(photos, axios, uploaded)).resolves.toEqual(['/front.webp', '/side.webp']);
  expect(upload).toHaveBeenCalledTimes(3);
  expect(upload.mock.lastCall?.[1]).toBe(photos[1].file);
});

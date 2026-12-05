import { Copy, Eye } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { type Collection, CollectionSharingStatus } from '@/entities/collection';
import { navigationConfig } from '@/shared/config/navigation';
import { showErrorToast, showSuccessToast } from '@/shared/lib/notifications';
import { Button } from '@/shared/ui/button';

import { useChangeSharing, useReadSharingLink } from '../api';
import { SharingAction } from '../model';

interface CollectionSharingProps {
  collection: Collection;
}

export const CollectionSharing = ({ collection }: CollectionSharingProps) => {
  const t = useTranslations('COLLECTION_DETAILS.SHARING');
  const { id, isShared } = collection;
  const { mutate: changeSharing, isPending: isChangingSharing } = useChangeSharing(id);
  const { mutateAsync: readSharingLink, isPending: isReadingLink } = useReadSharingLink(id);

  const getCurrentShareUrl = async () => {
    const shareToken = await readSharingLink();

    if (!shareToken) throw new Error('Sharing link unavailable');

    return new URL(navigationConfig.sharedWishlist(shareToken), window.location.origin).href;
  };

  const handleToggleSharing = () => {
    changeSharing(isShared ? SharingAction.DISABLE : SharingAction.ENABLE);
  };

  const handleCopyLink = async () => {
    const currentUrl = getCurrentShareUrl();

    try {
      // Safari requires starting the clipboard write within the click handler.
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': currentUrl })]);
      showSuccessToast(t('LINK_COPIED'));
    } catch {
      if (await currentUrl.catch(() => null)) {
        showErrorToast(t('ERROR_COPY'));
      }
    }
  };

  const handleGuestPreview = async () => {
    const preview = window.open('about:blank', '_blank');

    if (!preview) {
      showErrorToast(t('ERROR_PREVIEW'));

      return;
    }

    preview.opener = null;

    try {
      preview.location.replace(await getCurrentShareUrl());
    } catch {
      preview.close();
    }
  };

  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="collection-sharing-heading" className="font-semibold">
            {t('TITLE')}
          </h2>
          <CollectionSharingStatus isShared={isShared} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(isShared ? 'ENABLED_DESCRIPTION' : 'DISABLED_DESCRIPTION')}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={isShared ? 'secondary' : 'primary'}
          isDisabled={isReadingLink}
          isPending={isChangingSharing}
          onPress={handleToggleSharing}>
          {t(isShared ? 'BUTTON_DISABLE' : 'BUTTON_ENABLE')}
        </Button>
        {isShared && (
          <Fragment>
            <Button type="button" size="sm" isDisabled={isChangingSharing || isReadingLink} onPress={handleCopyLink}>
              <Copy aria-hidden="true" />
              {t('BUTTON_COPY_LINK')}
            </Button>
            <Button
              type="button"
              size="sm"
              isDisabled={isChangingSharing || isReadingLink}
              onPress={handleGuestPreview}>
              <Eye aria-hidden="true" />
              {t('BUTTON_GUEST_PREVIEW')}
            </Button>
          </Fragment>
        )}
      </div>
    </section>
  );
};

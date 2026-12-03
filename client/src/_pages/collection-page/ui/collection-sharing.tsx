import { Copy, Eye } from 'lucide-react';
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
      showSuccessToast('Link copied.');
    } catch {
      if (await currentUrl.catch(() => null)) {
        showErrorToast('Could not copy the link. Open Guest preview to copy the address.');
      }
    }
  };

  const handleGuestPreview = async () => {
    const preview = window.open('about:blank', '_blank');

    if (!preview) {
      showErrorToast('Could not open Guest preview. Allow pop-ups and try again.');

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
            Sharing
          </h2>
          <CollectionSharingStatus isShared={isShared} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {isShared
            ? 'Anyone with the link can see your active, visible wishes. Disabling sharing revokes this link.'
            : 'Enable sharing to let friends see your active, visible wishes.'}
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
          {isShared ? 'Disable sharing' : 'Enable sharing'}
        </Button>
        {isShared && (
          <Fragment>
            <Button type="button" size="sm" isDisabled={isChangingSharing || isReadingLink} onPress={handleCopyLink}>
              <Copy aria-hidden="true" />
              Copy link
            </Button>
            <Button
              type="button"
              size="sm"
              isDisabled={isChangingSharing || isReadingLink}
              onPress={handleGuestPreview}>
              <Eye aria-hidden="true" />
              Guest preview
            </Button>
          </Fragment>
        )}
      </div>
    </section>
  );
};

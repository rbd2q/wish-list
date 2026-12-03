import clsx from 'clsx';
import Image from 'next/image';

import { getUserInitials } from './get-user-initials';

interface UserAvatarProps {
  user: {
    name?: string;
    email?: string;
    avatarUrl?: string;
  };
  previewUrl?: string;
  className?: string;
}

export const UserAvatar = ({ user, previewUrl, className }: UserAvatarProps) => {
  const source = previewUrl ?? user.avatarUrl;

  return (
    <div
      className={clsx(
        'relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary/10 text-2xl font-semibold text-primary',
        className,
      )}
      aria-hidden="true">
      {source ? (
        <Image alt="" className="object-cover" fill sizes="96px" src={source} unoptimized={!!previewUrl} />
      ) : (
        getUserInitials(user.name, user.email)
      )}
    </div>
  );
};

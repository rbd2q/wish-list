'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { useCurrentUser } from '@/entities/session';
import { navigationConfig } from '@/shared/config/navigation';
import { RequestError } from '@/shared/ui/request-error';

import { EditProfileForm, EditProfileSkeleton } from './ui';

export const EditProfilePage = () => {
  const { data: user, isLoading, refetch } = useCurrentUser();

  return (
    <div className="w-full max-w-[608px] space-y-5">
      <Link
        href={navigationConfig.profile}
        className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" size={16} />
        Back to profile
      </Link>
      <h1 className="text-2xl font-semibold">Edit profile</h1>
      {isLoading ? (
        <EditProfileSkeleton />
      ) : user ? (
        <EditProfileForm key={user.id} user={user} />
      ) : (
        <RequestError message="Could not load your profile." onRetry={refetch} />
      )}
    </div>
  );
};

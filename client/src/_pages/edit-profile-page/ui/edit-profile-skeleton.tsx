import { Skeleton } from '@heroui/react';

export const EditProfileSkeleton = () => (
  <div className="space-y-4" role="status">
    <span className="sr-only">Loading profile</span>
    <Skeleton className="h-[166px] rounded-2xl sm:h-[186px] motion-reduce:animate-none" />
    <Skeleton className="h-[245px] rounded-2xl motion-reduce:animate-none" />
  </div>
);

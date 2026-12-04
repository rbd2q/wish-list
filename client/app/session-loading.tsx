import { LoaderCircle } from 'lucide-react';

export const SessionLoading = () => (
  <div role="status" className="flex min-h-dvh items-center justify-center bg-background">
    <LoaderCircle aria-hidden="true" className="size-10 animate-spin text-primary motion-reduce:animate-none" />
    <span className="sr-only">Loading session…</span>
  </div>
);

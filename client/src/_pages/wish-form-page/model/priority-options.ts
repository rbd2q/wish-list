import { WishPriority } from '@/entities/wish';

export const PRIORITY_OPTIONS = [
  { value: WishPriority.LOW, label: 'PRIORITY_LOW' },
  { value: WishPriority.MEDIUM, label: 'PRIORITY_MEDIUM' },
  { value: WishPriority.HIGH, label: 'PRIORITY_HIGH' },
] as const;

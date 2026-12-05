import { useTranslations } from 'next-intl';

import { Button } from '../button';

interface RequestErrorProps {
  message: string;
  onRetry: () => void;
}

export const RequestError = ({ message, onRetry }: RequestErrorProps) => {
  const t = useTranslations('COMMON');

  return (
    <div role="alert" className="rounded-xl border border-border bg-surface p-6">
      <p>{message}</p>
      <Button className="mt-4" onPress={onRetry}>
        {t('BUTTON_RETRY')}
      </Button>
    </div>
  );
};

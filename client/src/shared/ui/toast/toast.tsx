'use client';

import clsx from 'clsx';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { FC, MouseEvent, ReactNode } from 'react';
import { type CloseButtonProps, toast, ToastContainer as ToastifyToastContainer } from 'react-toastify';

import { ToastType } from './types';

interface ToastCloseButtonProps extends CloseButtonProps {
  label: string;
}

const ToastCloseButton = ({ closeToast, label, theme }: ToastCloseButtonProps) => {
  const handleClose = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    closeToast(true);
  };

  return (
    <button
      aria-label={label}
      className={clsx('Toastify__close-button', `Toastify__close-button--${theme}`)}
      type="button"
      onClick={handleClose}>
      <X aria-hidden="true" />
    </button>
  );
};

export const ToastContainer: FC = () => {
  const t = useTranslations('COMMON');

  const renderCloseButton = (props: CloseButtonProps) => (
    <ToastCloseButton {...props} label={t('BUTTON_CLOSE_NOTIFICATION_ARIA_LABEL')} />
  );

  return (
    <ToastifyToastContainer
      aria-label={t('NOTIFICATIONS_ARIA_LABEL')}
      closeButton={renderCloseButton}
      hideProgressBar
      position="top-center"
    />
  );
};

export type ToastOptions = {
  autoClose?: false | number;
  type?: ToastType;
};

export const showToast = (message: ReactNode, options: ToastOptions = {}) => {
  const { type } = options;

  toast(message, {
    type,
    position: 'top-center',
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: 'light',
  });
};

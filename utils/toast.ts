'use client';

import toast from 'react-hot-toast';

type ToastType = 'success' | 'error' | 'loading' | 'info' | 'warning';

interface ToastOptions {
  duration?: number;
  icon?: any;
  id?: string;
}

class ToastService {
  success(message: string, options?: ToastOptions) {
    return toast.success(message, {
      duration: options?.duration || 3000,
      icon: options?.icon,
      id: options?.id,
      style: {
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        border: '1px solid var(--success-color, #10b981)',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
      },
    });
  }

  error(message: string, options?: ToastOptions) {
    return toast.error(message, {
      duration: options?.duration || 4000,
      icon: options?.icon,
      id: options?.id,
      style: {
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        border: '1px solid var(--error-color, #ef4444)',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
      },
    });
  }

  loading(message: string, options?: ToastOptions) {
    return toast.loading(message, {
      id: options?.id,
      style: {
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        border: '1px solid var(--primary)',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
      },
    });
  }

  info(message: string, options?: ToastOptions) {
    return toast(message, {
      duration: options?.duration || 3000,
      icon: options?.icon || 'ℹ️',
      id: options?.id,
      style: {
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        border: '1px solid var(--info-color, #3b82f6)',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
      },
    });
  }

  warning(message: string, options?: ToastOptions) {
    return toast(message, {
      duration: options?.duration || 3000,
      icon: options?.icon || '⚠️',
      id: options?.id,
      style: {
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        border: '1px solid var(--warning-color, #f59e0b)',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
      },
    });
  }

  dismiss(toastId?: string) {
    if (toastId) {
      toast.dismiss(toastId);
    } else {
      toast.dismiss();
    }
  }

  promise<T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    }
  ) {
    return toast.promise(promise, messages, {
      style: {
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
      },
      success: {
        style: {
          background: 'var(--bg-surface)',
          color: 'var(--text-primary)',
          border: '1px solid var(--success-color, #10b981)',
          borderRadius: '8px',
        },
      },
      error: {
        style: {
          background: 'var(--bg-surface)',
          color: 'var(--text-primary)',
          border: '1px solid var(--error-color, #ef4444)',
          borderRadius: '8px',
        },
      },
    });
  }
}

export const toastService = new ToastService();
export default toastService;

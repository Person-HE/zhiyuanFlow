import { useState, useCallback } from 'react';

interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  content: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
  onConfirmCallback?: () => void;
}

export const useConfirmDialog = () => {
  const [dialogState, setDialogState] = useState<ConfirmDialogState>({
    isOpen: false,
    title: '',
    content: '',
  });

  const confirm = useCallback((options: {
    title: string;
    content: string;
    confirmText?: string;
    cancelText?: string;
    type?: 'danger' | 'warning' | 'info';
    onConfirm?: () => void;
  }): Promise<boolean> => {
    return new Promise((resolve) => {
      setDialogState({
        isOpen: true,
        title: options.title,
        content: options.content,
        confirmText: options.confirmText || '确认',
        cancelText: options.cancelText || '取消',
        type: options.type || 'danger',
        onConfirmCallback: () => {
          if (options.onConfirm) {
            options.onConfirm();
          }
          resolve(true);
        },
      });
    });
  }, []);

  const handleCancel = useCallback(() => {
    setDialogState(prev => ({ ...prev, isOpen: false }));
  }, []);

  const handleConfirm = useCallback(() => {
    if (dialogState.onConfirmCallback) {
      dialogState.onConfirmCallback();
    }
    setDialogState(prev => ({ ...prev, isOpen: false }));
  }, [dialogState.onConfirmCallback]);

  return {
    isOpen: dialogState.isOpen,
    title: dialogState.title,
    content: dialogState.content,
    confirmText: dialogState.confirmText,
    cancelText: dialogState.cancelText,
    type: dialogState.type,
    confirm,
    handleCancel,
    handleConfirm,
  };
};
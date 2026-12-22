import React, { createContext, useCallback, useContext, useState } from 'react';
import type { ErrorToastProps, ToastAction } from '../components/ui/ErrorToast';
import { ErrorToast } from '../components/ui/ErrorToast';

type ToastType = ErrorToastProps['type'];

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, action?: ToastAction) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<{
    id: number;
    message: string;
    type: ToastType;
    action?: ToastAction;
  } | null>(null);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info', action?: ToastAction) => {
      setToast(prev => ({ id: (prev?.id ?? 0) + 1, message, type, action }));
    },
    [],
  );

  const hideToast = useCallback(() => setToast(null), []);

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      {toast && (
        <ErrorToast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          action={toast.action}
          onDismiss={hideToast}
        />
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within a ToastProvider');
  return context;
};

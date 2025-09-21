import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Loader } from 'lucide-react';
import { Toast, ToastType } from '@/types/toast';
import { useToast } from './ToastContext';

interface ToastProps {
  toast: Toast;
  onRemove: (id: number) => void;
}

const ToastItem = ({ toast, onRemove }: ToastProps) => {
  const icons: Record<ToastType, React.ReactElement> = {
    success: <CheckCircle className="text-green-500" />,
    error: <XCircle className="text-red-500" />,
    warning: <AlertCircle className="text-yellow-500" />,
    loading: <Loader className="animate-spin text-blue-500" />,
  };

  useEffect(() => {
    if (toast.type !== "loading") {
      const timer = setTimeout(
        () => onRemove(toast.id),
        toast.duration || 4000
      );
      return () => clearTimeout(timer);
    }
  }, [toast, onRemove]);

  return (
    <div className="flex items-center gap-3 bg-white shadow-lg p-4 border rounded-lg transition-all duration-300 ease-in-out">
      {icons[toast.type]}
      <span className="text-sm text-gray-800 font-medium">{toast.message}</span>
      {toast.type !== "loading" && (
        <button
          onClick={() => onRemove(toast.id)}
          className="ml-auto text-gray-400 hover:text-gray-600 transition-colors"
        >
          ×
        </button>
      )}
    </div>
  );
};

interface ToastContainerProps {
  toasts: Toast[];
  removeToast: (id: number) => void;
}

function ToastContainerComponent({ toasts, removeToast }: ToastContainerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-3">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
}

// Wrapper component that uses the toast context
export default function ToastContainer() {
  const { toasts, removeToast } = useToast();
  return <ToastContainerComponent toasts={toasts} removeToast={removeToast} />;
}

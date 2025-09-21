// types/toast.ts

export type ToastType = "success" | "error" | "warning" | "loading";

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
  duration?: number;
}

export interface ToastContextType {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType, duration?: number) => number;
  removeToast: (id: number) => void;
  updateToast: (id: number, message: string, type?: ToastType) => void;
}

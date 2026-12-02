export type ToastMessage = {
  id: string
  message: string | (() => string)
  variant: 'error' | 'success'
}

type ToastListener = (notification: ToastMessage) => void

const listeners = new Set<ToastListener>()

const showToast = (message: ToastMessage['message'], variant: ToastMessage['variant']) => {
  const notification: ToastMessage = {
    id: `toast-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    message,
    variant
  }
  listeners.forEach(listener => listener(notification))
  return notification.id
}

export const subscribeToasts = (listener: ToastListener) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const toast = {
  error: (message: ToastMessage['message']) => showToast(message, 'error'),
  success: (message: ToastMessage['message']) => showToast(message, 'success')
}

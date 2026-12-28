import { createContext, useContext } from 'react';

export type NotificationSeverity = 'success' | 'info' | 'error';

export type Notify = (message: string, severity?: NotificationSeverity) => void;

export const NotifyContext = createContext<Notify | null>(null);

/** Returns a function that shows a message in the app-wide snackbar. */
export function useNotify(): Notify {
  const notify = useContext(NotifyContext);
  if (!notify) throw new Error('useNotify must be used within NotificationProvider');
  return notify;
}

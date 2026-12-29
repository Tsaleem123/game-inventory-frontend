import { useCallback, useState, type ReactNode } from 'react';
import { Alert, Snackbar } from '@mui/material';
import type { SnackbarCloseReason } from '@mui/material';
import { NotifyContext, type NotificationSeverity, type Notify } from './useNotify';

interface Notification {
  id: number;
  message: string;
  severity: NotificationSeverity;
}

/** Renders the single app-wide snackbar and exposes it through useNotify(). */
const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notification, setNotification] = useState<Notification | null>(null);
  const [open, setOpen] = useState(false);

  const notify = useCallback<Notify>((message, severity = 'info') => {
    // A new id remounts the snackbar, restarting its timer for each message.
    setNotification((prev) => ({ id: (prev?.id ?? 0) + 1, message, severity }));
    setOpen(true);
  }, []);

  const handleClose = (_: unknown, reason?: SnackbarCloseReason) => {
    if (reason !== 'clickaway') setOpen(false);
  };

  return (
    <NotifyContext.Provider value={notify}>
      {children}
      {notification && (
        <Snackbar
          key={notification.id}
          open={open}
          autoHideDuration={4000}
          onClose={handleClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity={notification.severity}
            onClose={handleClose}
            elevation={8}
            sx={{ maxWidth: 480, alignItems: 'center', '& .MuiAlert-action': { pt: 0 } }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      )}
    </NotifyContext.Provider>
  );
};

export default NotificationProvider;

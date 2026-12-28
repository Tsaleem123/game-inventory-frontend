import { useCallback, useState, type ReactNode } from 'react';
import { Alert, Snackbar } from '@mui/material';
import type { SnackbarCloseReason } from '@mui/material';
import { NotifyContext, type NotificationSeverity, type Notify } from './useNotify';

interface Notification {
  id: number;
  message: string;
  severity: NotificationSeverity;
}

/** Accent (left edge + icon) per severity, matching the app's purple palette. */
const accents: Record<NotificationSeverity, { edge: string; icon: string }> = {
  success: { edge: '#645394', icon: '#a99fd0' },
  info: { edge: '#645394', icon: '#a99fd0' },
  error: { edge: '#ef5350', icon: '#ef5350' },
};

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
            sx={{
              width: '100%',
              maxWidth: 480,
              alignItems: 'center',
              color: 'white',
              bgcolor: '#1e1e1e',
              backgroundImage: 'none',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderLeft: `4px solid ${accents[notification.severity].edge}`,
              borderRadius: 2,
              '& .MuiAlert-icon': { color: accents[notification.severity].icon },
              '& .MuiAlert-message': { overflowWrap: 'anywhere' },
              '& .MuiAlert-action': { pt: 0 },
              // index.css forces a background on every <button>.
              '& .MuiIconButton-root': { backgroundColor: 'transparent !important' },
              '& .MuiIconButton-root:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1) !important',
              },
            }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      )}
    </NotifyContext.Provider>
  );
};

export default NotificationProvider;

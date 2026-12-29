import type { FormEvent, ReactNode } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import Logo from './Logo';

interface Props {
  title: string;
  subtitle?: ReactNode;
  /** Runs when the form is submitted. Leave out on pages without a form. */
  onSubmit?: (e: FormEvent) => void;
  children: ReactNode;
}

/** Centered card shared by the login, signup and password pages. */
const AuthCard = ({ title, subtitle, onSubmit, children }: Props) => (
  <Box
    component="main"
    sx={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 3,
      p: 2,
    }}
  >
    <Logo />

    <Paper
      component={onSubmit ? 'form' : 'div'}
      onSubmit={onSubmit}
      variant="outlined"
      sx={{
        width: '100%',
        maxWidth: 420,
        p: { xs: 3, sm: 4 },
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Box sx={{ mb: 1 }}>
        <Typography variant="h5" component="h1">{title}</Typography>
        {subtitle && (
          <Typography color="text.secondary" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {children}
    </Paper>
  </Box>
);

export default AuthCard;

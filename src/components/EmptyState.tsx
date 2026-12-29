import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

interface Props {
  title: string;
  message: string;
  /** Optional button or link shown below the message. */
  children?: ReactNode;
}

/** Friendly message for when there is nothing to show. */
const EmptyState = ({ title, message, children }: Props) => (
  <Box sx={{ textAlign: 'center', py: 8, px: 2 }}>
    <Typography variant="h6" component="p">{title}</Typography>
    <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>{message}</Typography>
    {children}
  </Box>
);

export default EmptyState;

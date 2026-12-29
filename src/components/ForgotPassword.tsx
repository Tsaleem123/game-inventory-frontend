import React, { useState } from 'react';
import { Alert, Button, TextField } from '@mui/material';
import AuthCard from './AuthCard';
import { forgotPassword } from '../api/auth';
import { getErrorMessage } from '../utils/errors';

interface Props {
  /** Goes back to the login page. */
  onback: () => void;
}

/** Lets users request a password reset email. */
const ForgotPassword = ({ onback }: Props) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      setSuccess(await forgotPassword({ email }));
    } catch (err) {
      setError(getErrorMessage(err, 'Request failed. Try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link."
      onSubmit={handleSubmit}
    >
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}

      <TextField
        type="email"
        label="Email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button type="submit" variant="contained" size="large" loading={submitting}>
        Send reset link
      </Button>
      <Button onClick={onback}>Back to login</Button>
    </AuthCard>
  );
};

export default ForgotPassword;

import React, { useState } from 'react';
import { Alert, Button } from '@mui/material';
import AuthCard from './AuthCard';
import PasswordField from './PasswordField';
import { resetPassword } from '../api/auth';
import { getErrorMessage } from '../utils/errors';

interface Props {
  /** Email address for the password reset */
  email: string;
  /** Reset token from the password reset email */
  token: string;
  /** Goes back to the login page. */
  onDone: () => void;
}

/** Lets users choose a new password after opening the link in their email. */
const ResetPassword = ({ email, token, onDone }: Props) => {
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPass.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (newPass !== confirmPass) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      setSuccess(await resetPassword({ email, token, newPassword: newPass }));
      // Go to login after 2 seconds so the message can be read.
      setTimeout(onDone, 2000);
    } catch (err) {
      setError(getErrorMessage(err, 'Reset failed. Try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard title="Choose a new password" subtitle={email} onSubmit={handleSubmit}>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}

      <PasswordField
        label="New password"
        autoComplete="new-password"
        required
        value={newPass}
        onChange={(e) => setNewPass(e.target.value)}
      />
      <PasswordField
        label="Confirm password"
        autoComplete="new-password"
        required
        value={confirmPass}
        onChange={(e) => setConfirmPass(e.target.value)}
      />

      <Button type="submit" variant="contained" size="large" loading={submitting}>
        Reset password
      </Button>
      <Button onClick={onDone}>Back to login</Button>
    </AuthCard>
  );
};

export default ResetPassword;

/**
 * Shown instead of the reset form when the link is missing parts, has expired,
 * or was already used. Offers a one-click way to request a fresh link.
 */
export const ResetLinkInvalid = ({ expired }: { expired?: boolean }) => (
  <AuthCard
    title={expired ? 'This reset link has expired' : 'Invalid reset link'}
    subtitle={
      expired
        ? 'Password reset links only work for a limited time and can only be used once. Request a new one below.'
        : 'This link is incomplete. Request a new password reset link below.'
    }
  >
    <Button variant="contained" size="large" href="/forgot-password">
      Send me a new link
    </Button>
    <Button href="/">Back to login</Button>
  </AuthCard>
);

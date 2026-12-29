import React, { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress } from '@mui/material';
import AuthCard from './AuthCard';
import PasswordChecklist from './PasswordChecklist';
import PasswordField from './PasswordField';
import { resetPassword, verifyResetToken } from '../api/auth';
import { getErrorCode, getErrorMessage } from '../utils/errors';
import { isPasswordValid } from '../utils/password';

interface Props {
  /** Email address for the password reset */
  email: string;
  /** Reset token from the password reset email */
  token: string;
  /** Goes to the login page. */
  onDone: () => void;
}

type Step = 'checking' | 'form' | 'expired' | 'done';

/** Lets users choose a new password after opening the link in their email. */
const ResetPassword = ({ email, token, onDone }: Props) => {
  const [step, setStep] = useState<Step>('checking');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  // The mismatch error stays hidden until the user leaves the confirm field.
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const showMismatch = confirmTouched && confirmPass !== '' && confirmPass !== newPass;

  // Check the link first, so nobody types a password into a form that can't work.
  useEffect(() => {
    let ignore = false;
    verifyResetToken({ email, token })
      .then((valid) => !ignore && setStep(valid ? 'form' : 'expired'))
      // Couldn't check. Show the form, since the API checks again on submit.
      .catch(() => !ignore && setStep('form'));
    return () => {
      ignore = true;
    };
  }, [email, token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setConfirmTouched(true);

    if (!isPasswordValid(newPass)) {
      setError('Your password is missing one or more of the rules below.');
      return;
    }
    if (newPass !== confirmPass) return;

    setSubmitting(true);
    try {
      await resetPassword({ email, token, newPassword: newPass });
      setStep('done');
    } catch (err) {
      if (getErrorCode(err) === 'invalid_reset_link') setStep('expired');
      else setError(getErrorMessage(err, "We couldn't reset your password. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 'checking') {
    return (
      <AuthCard title="Checking your link">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
          <CircularProgress aria-label="Checking your link" />
        </Box>
      </AuthCard>
    );
  }

  if (step === 'expired') return <ResetLinkInvalid expired />;

  if (step === 'done') {
    return (
      <AuthCard
        title="Password changed"
        subtitle="You can now log in with your new password."
      >
        <Button variant="contained" size="large" onClick={onDone}>
          Log in
        </Button>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Choose a new password"
      subtitle={<>For your account <strong>{email}</strong></>}
      onSubmit={handleSubmit}
    >
      {error && <Alert severity="error">{error}</Alert>}

      {/* Hidden field so password managers save the new password to the right account. */}
      <input type="email" name="email" autoComplete="username" value={email} readOnly hidden />

      <PasswordField
        label="New password"
        autoComplete="new-password"
        autoFocus
        required
        value={newPass}
        onChange={(e) => setNewPass(e.target.value)}
      />
      <PasswordChecklist password={newPass} />
      <PasswordField
        label="Confirm new password"
        autoComplete="new-password"
        required
        value={confirmPass}
        onChange={(e) => setConfirmPass(e.target.value)}
        onBlur={() => setConfirmTouched(true)}
        error={showMismatch}
        helperText={showMismatch ? "Passwords don't match" : ''}
      />

      <Button type="submit" variant="contained" size="large" loading={submitting}>
        Change password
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
    title={expired ? "This link doesn't work anymore" : 'This link is incomplete'}
    subtitle={
      expired
        ? 'Reset links expire after a short time and only work once. Request a new one to continue.'
        : 'Part of the link is missing. Try opening it from the email again, or request a new one.'
    }
  >
    <Button variant="contained" size="large" href="/forgot-password">
      Request a new link
    </Button>
    <Button href="/">Back to login</Button>
  </AuthCard>
);

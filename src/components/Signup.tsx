import React, { useState } from 'react';
import { Alert, Button, TextField } from '@mui/material';
import AuthCard from './AuthCard';
import PasswordChecklist from './PasswordChecklist';
import PasswordField from './PasswordField';
import { registerUser } from '../api/auth';
import { getErrorMessage } from '../utils/errors';
import { isPasswordValid } from '../utils/password';

interface Props {
  /** Runs shortly after a successful signup. */
  onSignupSuccess: () => void;
  /** Goes back to the login page. */
  onback: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Signup = ({ onSignupSuccess, onback }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Errors stay hidden until the user leaves the email field or submits.
  const [emailTouched, setEmailTouched] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailValid = EMAIL_PATTERN.test(email);
  const passwordValid = isPasswordValid(password);
  const showEmailError = emailTouched && !emailValid;

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setEmailTouched(true);

    if (!emailValid) return;
    if (!passwordValid) {
      setError('Your password is missing one or more of the rules below.');
      return;
    }

    setSubmitting(true);
    try {
      const message = (await registerUser({ email, password })) || 'Signup successful.';
      const needsVerification = /verify|confirmation/i.test(message);
      setSuccess(
        needsVerification
          ? 'Signup successful! Please check your inbox to verify your email.'
          : message
      );
      // Leave time to read the message before going to login.
      setTimeout(onSignupSuccess, 3000);
    } catch (err) {
      setError(getErrorMessage(err, 'Signup failed. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Save games, set a status and rate what you play."
      onSubmit={handleSignup}
    >
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}

      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setEmailTouched(true)}
        error={showEmailError}
        helperText={showEmailError ? 'Please enter a valid email address' : ''}
      />

      <PasswordField
        label="Password"
        autoComplete="new-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <PasswordChecklist password={password} />

      <Button type="submit" variant="contained" size="large" loading={submitting}>
        Sign up
      </Button>
      <Button onClick={onback}>Already have an account? Log in</Button>
    </AuthCard>
  );
};

export default Signup;

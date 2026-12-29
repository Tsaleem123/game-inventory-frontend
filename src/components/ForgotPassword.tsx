import React, { useEffect, useState } from 'react';
import { Alert, Button, TextField, Typography } from '@mui/material';
import AuthCard from './AuthCard';
import { forgotPassword } from '../api/auth';
import { getErrorMessage } from '../utils/errors';

interface Props {
  /** Goes back to the login page. */
  onback: () => void;
}

/** The API sends at most one reset email per minute to the same account. */
const RESEND_SECONDS = 60;

/** Lets users request a password reset email, then tells them to check their inbox. */
const ForgotPassword = ({ onback }: Props) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [resent, setResent] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const sendLink = async () => {
    setError('');
    setResent(false);
    setSubmitting(true);

    try {
      await forgotPassword({ email });
      setResent(sent);
      setSent(true);
      setSecondsLeft(RESEND_SECONDS);
    } catch (err) {
      setError(getErrorMessage(err, "We couldn't send the link. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendLink();
  };

  const handleChangeEmail = () => {
    setSent(false);
    setResent(false);
    setSecondsLeft(0);
    setError('');
  };

  if (sent) {
    return (
      <AuthCard
        title="Check your email"
        subtitle={
          <>
            If there's an account for <strong>{email}</strong>, we've sent a link to reset your
            password.
          </>
        }
      >
        {error && <Alert severity="error">{error}</Alert>}
        {resent && <Alert severity="success">Request sent again. Use the link in the newest email.</Alert>}

        <Typography variant="body2" color="text.secondary">
          The link expires soon and works once. If you don't see the email within a few minutes,
          check your spam folder.
        </Typography>

        <Button variant="contained" size="large" onClick={onback}>
          Back to login
        </Button>
        <Button onClick={sendLink} loading={submitting} disabled={secondsLeft > 0}>
          {secondsLeft > 0 ? `Resend email in ${secondsLeft}s` : 'Resend email'}
        </Button>
        <Button onClick={handleChangeEmail}>Use a different email</Button>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Enter the email you signed up with and we'll send you a link to reset it."
      onSubmit={handleSubmit}
    >
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        type="email"
        label="Email"
        autoComplete="email"
        autoFocus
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

import React, { useState } from 'react';
import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import AuthCard from './AuthCard';
import PasswordField from './PasswordField';
import { registerUser } from '../api/auth';
import { getErrorMessage } from '../utils/errors';

interface Props {
  /** Runs shortly after a successful signup. */
  onSignupSuccess: () => void;
  /** Goes back to the login page. */
  onback: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Each rule is shown in the checklist and ticks off as the user types. */
const PASSWORD_RULES = [
  { label: 'At least 6 characters', test: (p: string) => p.length >= 6 },
  { label: '1 uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
  { label: '1 lowercase letter', test: (p: string) => /[a-z]/.test(p) },
  { label: '1 number', test: (p: string) => /\d/.test(p) },
  { label: '1 special character', test: (p: string) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(p) },
];

const Signup = ({ onSignupSuccess, onback }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Errors stay hidden until the user leaves the email field or submits.
  const [emailTouched, setEmailTouched] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailValid = EMAIL_PATTERN.test(email);
  const passwordValid = PASSWORD_RULES.every((rule) => rule.test(password));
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

      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {PASSWORD_RULES.map((rule) => {
          const passed = rule.test(password);
          const Icon = passed ? CheckCircleIcon : RadioButtonUncheckedIcon;
          return (
            <Box
              component="li"
              key={rule.label}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: passed ? 'success.main' : 'text.secondary',
              }}
            >
              <Icon sx={{ fontSize: 16 }} titleAccess={passed ? 'Done' : 'Needed'} />
              <Typography variant="body2">{rule.label}</Typography>
            </Box>
          );
        })}
      </Box>

      <Button type="submit" variant="contained" size="large" loading={submitting}>
        Sign up
      </Button>
      <Button onClick={onback}>Already have an account? Log in</Button>
    </AuthCard>
  );
};

export default Signup;

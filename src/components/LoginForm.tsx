import React, { useState } from 'react';
import { Alert, Button, Divider, TextField } from '@mui/material';
import { useNavigate } from '@tanstack/react-router';
import AuthCard from './AuthCard';
import PasswordField from './PasswordField';
import { consumeSessionExpiredFlag } from '../auth/session';

const LoginForm = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Shown when the user was sent here because their login session expired.
  const [sessionExpired] = useState(() => consumeSessionExpiredFlag());

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_ENDPOINT}api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        setError('Login failed. Please check your credentials.');
        return;
      }

      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.removeItem('isGuest');
      navigate({ to: '/app' });
    } catch (err) {
      console.error('Network error:', err);
      setError('An error occurred. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  /** Lets people browse without an account. */
  const handleGuest = () => {
    localStorage.setItem('isGuest', 'true');
    localStorage.removeItem('token');
    navigate({ to: '/app' });
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to track, rate and find games."
      onSubmit={handleSubmit}
    >
      {sessionExpired && (
        <Alert severity="info">Your session expired. Please log in again.</Alert>
      )}
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={form.email}
        onChange={handleChange}
      />

      <PasswordField
        label="Password"
        name="password"
        autoComplete="current-password"
        required
        value={form.password}
        onChange={handleChange}
      />

      <Button
        size="small"
        sx={{ alignSelf: 'flex-end', mt: -1 }}
        onClick={() => navigate({ to: '/forgot-password' })}
      >
        Forgot password?
      </Button>

      <Button type="submit" variant="contained" size="large" loading={submitting}>
        Log in
      </Button>
      <Button onClick={() => navigate({ to: '/signup' })}>
        Don't have an account? Sign up
      </Button>

      <Divider>or</Divider>

      <Button variant="outlined" onClick={handleGuest}>
        Continue as guest
      </Button>
    </AuthCard>
  );
};

export default LoginForm;

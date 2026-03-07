'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);

    try {
      // TODO: Implement forgot password API call
      // await Auth.forgotPassword(email);
      setSuccess(`Reset link sent to ${email}`);
      setEmail('');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send reset link';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Password Recovery"
      subtitle="Don't worry! It happens. Enter your email address and we'll send you instructions to reset your password."
      features={['Secure Recovery', 'Email Verification', 'Quick Reset']}
    >
      {/* Header */}
      <div className="auth-header">
        <h1 className="auth-title">Forgot Password?</h1>
        <p className="auth-subtitle">Enter your email and we'll send you a reset link</p>
      </div>

      {error && (
        <div className="alert-message alert-error">
          <i className="fa-solid fa-circle-exclamation"></i>
          <span>{error}</span>
          <button
            type="button"
            className="btn-close"
            onClick={() => setError('')}
            aria-label="Close"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      )}

      {success && (
        <div className="alert-message alert-success">
          <i className="fa-solid fa-circle-check"></i>
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form">
        {/* Email */}
        <div className="form-group">
          <label className="form-label" htmlFor="email">
            <i className="fa-solid fa-envelope"></i>
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="form-control"
          />
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={loading} className="btn-auth">
          <span>{loading ? 'Sending...' : 'Send Reset Link'}</span>
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </form>

      {/* Footer */}
      <div className="auth-footer">
        Remember your password? <Link href="/sign-in">Sign in instead</Link>
      </div>
    </AuthLayout>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // TODO: Implement reset password API call
      // await Auth.resetPassword({ token, password });
      setSuccess('Password updated successfully! Redirecting...');
      setTimeout(() => router.push('/sign-in'), 2000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to reset password';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create New Password"
      subtitle="Your new password must be different from previously used passwords and meet our security requirements."
    >
      {/* Header */}
      <div className="auth-header">
        <h1 className="auth-title">Reset Password</h1>
        <p className="auth-subtitle">Create a strong password for your account</p>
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
        {/* New Password */}
        <div className="form-group">
          <label className="form-label" htmlFor="newPassword">
            <i className="fa-solid fa-lock"></i>
            New Password
          </label>
          <div className="password-input-wrapper">
            <input
              id="newPassword"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              className="form-control"
            />
            <button
              type="button"
              className="password-toggle"
              aria-label="Toggle password visibility"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label className="form-label" htmlFor="confirmPassword">
            <i className="fa-solid fa-lock"></i>
            Confirm Password
          </label>
          <div className="password-input-wrapper">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className="form-control"
            />
            <button
              type="button"
              className="password-toggle"
              aria-label="Toggle password visibility"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <i className={`fa-solid ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </button>
          </div>
        </div>

        {/* Password Requirements */}
        <div className="password-requirements">
          <p className="requirements-title">Password requirements:</p>
          <ul className="requirements-list">
            <li className="requirement-item">
              <i className="fa-solid fa-circle-check"></i>
              Minimum 8 characters
            </li>
            <li className="requirement-item">
              <i className="fa-solid fa-circle-check"></i>
              Include uppercase & number
            </li>
            <li className="requirement-item">
              <i className="fa-solid fa-circle-check"></i>
              Add special character
            </li>
          </ul>
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={loading} className="btn-auth">
          <span>{loading ? 'Updating...' : 'Update Password'}</span>
          <i className="fa-solid fa-circle-check"></i>
        </button>
      </form>

      {/* Footer */}
      <div className="auth-footer">
        <Link href="/sign-in">
          <i className="fa-solid fa-arrow-left"></i>
          Back to Sign In
        </Link>
      </div>
    </AuthLayout>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!terms) {
      setError('Please accept the terms and conditions');
      return;
    }

    setLoading(true);

    try {
      // TODO: Implement signup API call
      // await Auth.signup({ fullName, email, password });
      setSuccess('Account created successfully! Redirecting to sign in...');
      setTimeout(() => router.push('/sign-in'), 2000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Start Your Journey"
      subtitle="Join thousands of businesses using Bay to manage their operations efficiently and grow faster."
    >
      {/* Header */}
      <div className="auth-header">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Get started with your free account today</p>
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
        {/* Full Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="fullName">
            <i className="fa-solid fa-user"></i>
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="John Doe"
            className="form-control"
          />
        </div>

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

        {/* Password */}
        <div className="form-group">
          <label className="form-label" htmlFor="password">
            <i className="fa-solid fa-lock"></i>
            Password
          </label>
          <div className="password-input-wrapper">
            <input
              id="password"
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

        {/* Terms */}
        <div className="form-group">
          <label className="form-check">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="form-check-input"
            />
            <span className="form-check-label">
              I agree to the{' '}
              <Link href="/terms" target="_blank">
                Terms
              </Link>
              {' '}and{' '}
              <Link href="/privacy" target="_blank">
                Privacy Policy
              </Link>
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={loading} className="btn-auth">
          <span>{loading ? 'Creating account...' : 'Create Account'}</span>
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </form>

      {/* Footer */}
      <div className="auth-footer">
        Already have an account? <Link href="/sign-in">Sign in instead</Link>
      </div>
    </AuthLayout>
  );
}

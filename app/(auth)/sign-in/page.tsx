'use client';

import Link from 'next/link';
import { useLoginForm } from '@/lib/hooks/useAuth';
import '@/app/(auth)/css-auth.css';
import { FormInput } from '@/components/forms/FormField';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { FormButton } from '@/components/forms/FormButton';
import { Sign } from 'crypto';
import SignInForm from './SignInForm';

export default function SignInPage() {
  const { register, handleSubmit, onSubmit, errors, isSubmitting, error, loading, submitCount } = useLoginForm();

  return (
    <div className="auth-page">
      {/* Back Link */}
      <Link href="/" className="back-link">
        <i className="fa-solid fa-arrow-left"></i>
        Back to dashboard
      </Link>

      <div className="auth-container">
        {/* Left Side - Branding */}
        <div className="auth-branding">
          <div className="branding-decoration">
            <div className="decoration-circle circle-1"></div>
            <div className="decoration-circle circle-2"></div>
            <div className="decoration-circle circle-3"></div>
          </div>

          <div className="branding-content">
            <div className="brand-logo">
              <div className="logo-icon-large">B</div>
              <h2 className="brand-name">Bay</h2>
            </div>

            <h1 className="branding-title">Welcome Back!</h1>
            <p className="branding-text">
              Sign in to access your dashboard and manage your business with powerful analytics and insights.
            </p>

            <div className="features-list">
              <div className="feature-item">
                <i className="fa-solid fa-circle-check"></i>
                <span>Real-time Analytics</span>
              </div>
              <div className="feature-item">
                <i className="fa-solid fa-circle-check"></i>
                <span>Advanced Reporting</span>
              </div>
              <div className="feature-item">
                <i className="fa-solid fa-circle-check"></i>
                <span>Secure & Reliable</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-section">
          <div className="auth-form-container">
            {/* Header */}
            <div className="auth-header">
              <h1 className="auth-title">Sign In</h1>
              <p className="auth-subtitle">Enter your credentials to access your account</p>
            </div>

            {/* Social Login */}
            <div className="social-login">
              <button type="button" className="btn-social btn-google">
                <i className="fa-brands fa-google"></i>
                Google
              </button>
              <button type="button" className="btn-social btn-github">
                <i className="fa-brands fa-github"></i>
                GitHub
              </button>
            </div>

            {/* Divider */}
            <div className="divider">
              <span>Or continue with email</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
              <SignInForm
                register={register}
                errors={errors}
                isSubmitting={isSubmitting}
                loading={loading}
              />
            </form>

            {/* Footer */}
            <div className="auth-footer">
              Don't have an account? <Link href="/sign-up">Create one now</Link>
            </div>
          </div>

          {/* Page Footer */}
          <div className="auth-page-footer">
            <p>&copy; 2024 Bay Admin Panel. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

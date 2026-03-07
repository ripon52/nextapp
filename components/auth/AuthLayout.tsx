'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import '@/app/(auth)/css-auth.css';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  backHref?: string;
  features?: string[];
}

export function AuthLayout({
  children,
  title,
  subtitle,
  backHref = '/',
  features = ['Real-time Analytics', 'Advanced Reporting', 'Secure & Reliable']
}: AuthLayoutProps) {
  return (
    <div className="auth-page">
      {/* Back Link */}
      <Link href={backHref} className="back-link">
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

            <h1 className="branding-title">{title}</h1>
            <p className="branding-text">{subtitle}</p>

            <div className="features-list">
              {features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <i className="fa-solid fa-circle-check"></i>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-section">
          <div className="auth-form-container">
            {children}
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

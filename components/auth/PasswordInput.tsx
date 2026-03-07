'use client';

import { useState } from 'react';

interface PasswordInputProps {
  id?: string;
  label?: string;
  placeholder?: string;
  register?: any;
  error?: string | null;
  wrapper?: string | null;
  className?: string;
}

export function PasswordInput({
  id = 'password',
  label = 'Password',
  placeholder = 'Enter your password',
  register,
  error = null,
  wrapper = null,
  className = '',
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={wrapper || 'form-group'}>
      <label className="form-label" htmlFor={id}>
        <i className="fa-solid fa-lock"></i>
        {label}
      </label>

      <div className="password-input-wrapper">
        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          {...register}
          className={`form-control ${error ? 'is-invalid' : ''} ${className}`.trim()}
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

      {error && (
        <p className="text-danger small mt-2">{error}</p>
      )}
    </div>
  );
}

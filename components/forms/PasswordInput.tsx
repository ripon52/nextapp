'use client';

import { useState } from 'react';
import { FormError } from './FormError';
import { FormInput } from './FormField';

interface PasswordInputProps {
  id?: string;
  label?: string;
  icon?: React.ReactNode;
  placeholder?: string;
  register?: any;
  error?: string | null;
  wrapper?: string | null;
}

export function PasswordInput({
  id = 'password',
  label = 'Password',
  icon,
  placeholder = 'Enter your password',
  register,
  error = null,
  wrapper = null,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={wrapper || 'form-group'}>
      <label className="form-label" htmlFor={id}>
        {icon || <i className="fa-solid fa-lock"></i>}
        {label}
      </label>

      <div className="password-input-wrapper">
        <FormInput
            id={id}
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder}
            register={register}
            error={error}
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
  );
}

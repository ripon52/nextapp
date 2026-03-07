'use client';

import { ReactNode } from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';
import { FormError } from './FormError';

type FormFieldProps = {
  id: string;
  label?: string | null;
  icon?: ReactNode;
  type?: string;
  placeholder?: string;
  register?: UseFormRegisterReturn;
  error?: string | null;
  wrapper?: string | null;
  [key: string]: unknown;
};

export function FormInput({
  id,
  label = null,
  icon = null,
  type = 'text',
  placeholder = '',
  register,
  error = null,
  wrapper = null,
  ...rest
}: FormFieldProps) {
  const content = (
    <>
      {label && (
        <label className="form-label" htmlFor={id}>
          {icon && icon}
          {label}
        </label>
      )}

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        {...(register ?? {})}
        {...rest}
        className={`form-control ${error ? 'is-invalid' : ''}`}
      />

      <FormError error={error} />
    </>
  );

  return wrapper ? <div className={wrapper}>{content}</div> : content;
}
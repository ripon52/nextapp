'use client';

import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

interface AlertMessageProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose?: () => void;
}

const icons = {
  success: <CheckCircle style={{ width: '20px', height: '20px' }} />,
  error: <AlertCircle style={{ width: '20px', height: '20px' }} />,
  info: <Info style={{ width: '20px', height: '20px' }} />,
  warning: <AlertTriangle style={{ width: '20px', height: '20px' }} />,
};

const alertClasses = {
  success: 'alert-success',
  error: 'alert-danger',
  info: 'alert-info',
  warning: 'alert-warning',
};

export function AlertMessage({ type, message, onClose }: AlertMessageProps) {
  return (
    <div className={`alert d-flex align-items-center gap-3 ${alertClasses[type]}`} role="alert" style={{
      borderRadius: '0.75rem',
      padding: '1rem',
    }}>
      {icons[type]}
      <p className="flex-grow-1 mb-0 small fw-medium">{message}</p>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="btn btn-close p-1 ms-auto"
          style={{ opacity: '0.7' }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
          aria-label="Close alert"
        >
          <X style={{ width: '16px', height: '16px' }} />
        </button>
      )}
    </div>
  );
}

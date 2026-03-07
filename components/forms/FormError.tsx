
import { AlertCircle } from 'lucide-react';

type FormErrorProps = {
  error: string | null;
};

export function FormError({ error }: FormErrorProps) {
  if (!error) return null;

  return (
    <p className="text-danger small mt-2 d-flex align-items-center gap-1">
        <AlertCircle size={14} />
        {error}
    </p>
  );
}
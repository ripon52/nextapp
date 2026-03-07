import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Auth } from '@/lib/auth';
import { dismissToast, getRedirectUrlByUserType, removeItem, setItem, showToast } from '@/utils/helper';
import { toastService } from '@/utils/toast';
import { LoginFormData, loginSchema } from '@/lib/validation/auth.schema';

// Login Hook
export function useLoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });


  
  const onSubmit = async (data: LoginFormData) => {
    setError('');
    setLoading(true);

    const loadingToast = toastService.loading('Signing in...');

    try {
      const { user, message: apiMessage } = await Auth.login({
        email: data.email,
        password: data.password,
      });

      if (data.remember) {
        // Set email in localStorage for "Remember Me" functionality
        setItem('auth_email', data.email);
      } else {
        removeItem('auth_email');
      }

      // Dismiss loading toast
      dismissToast(loadingToast);

      // Show success toast with API message or default message
      const successMessage = apiMessage || `Welcome back, ${user.name || 'User'}!`;
      
      // Show success toast
      showToast(successMessage);

      // Redirect to the user portal based on user-type
      router.push(getRedirectUrlByUserType(user.user_type));
    } catch (err) {

      // Dismiss toast 
      dismissToast(loadingToast);

      // Extract error message
      const message = err instanceof Error ? err.message : 'Invalid credentials';

      // Set error state and show error toast
      setError(message);

      showToast(message, 'error');
    } finally {

      // Ensure loading state is reset
      setLoading(false);
    }
  };

  return { register, handleSubmit, onSubmit, errors, isSubmitting, error, loading, submitCount };
}
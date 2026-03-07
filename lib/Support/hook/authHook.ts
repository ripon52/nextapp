import { useRouter } from 'next/navigation';
import { Auth } from '@/lib/auth';
import { toastService } from '@/utils/toast';

export function useAuth() {
  const router = useRouter();

  const logout = async () => {
    const loadingToast = toastService.loading('Signing out...');

    try {
      await Auth.logout();
      toastService.dismiss(loadingToast);
      toastService.success('You have been logged out successfully');
      router.push('/sign-in');
    } catch (error) {
      toastService.dismiss(loadingToast);
      const message = error instanceof Error ? error.message : 'Logout failed';
      toastService.error(message);
      console.error('Logout failed:', error);
    }
  };

  return { logout };
}

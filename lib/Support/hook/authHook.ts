import { useRouter } from 'next/navigation';
import { Auth } from '@/lib/auth';

export function useAuth() {
    const router = useRouter();

    const logout = async () => {

       let isLoggedOut = await Auth.logout();

        // Only redirect to login if user was logged in
        if (isLoggedOut) {
            router.push('/login');
        }
    };

    return { logout };
}

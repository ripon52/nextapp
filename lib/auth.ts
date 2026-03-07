import { removeItem, setItem } from "@/utils/helper";
import { AuthUser, LoginCredentials, AuthResponse } from "./Support/Interface/Login/LoginInterface";
import { api } from "./apiClient";

const TOKEN_KEY = 'erp_auth_token';
const USER_KEY  = 'erp_auth_user';
const COOKIE_MAX_AGE = 60 * 60 * 24; // 24 hours

class AuthFacade {

    async login(credentials: LoginCredentials): Promise<{ user: AuthUser; message?: string }> {
        const data: AuthResponse = await api.post('/login', credentials, { skipAuth: true });
        this._setAuthData(data);
        return {
            user: data.data,
            message: data.message,
        };
    }

    async logout(): Promise<void> {
        try {
            await api.post('/auth/logout');
        } finally {
            this.clearAuth();
        }
    }

    async getUser(): Promise<AuthUser | null> {
        if (!this.isAuthenticated()) return null;
        const data = await api.get('/auth/me');
        return data.user ?? null;
    }

    getStoredUser(): AuthUser | null {
        if (typeof window === 'undefined') return null;
        try {
            const raw = localStorage.getItem(USER_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }

    getToken(): string | null {
        if (typeof window === 'undefined') return null;
        return localStorage.getItem(TOKEN_KEY);
    }

    isAuthenticated(): boolean {
        return !!this.getToken() && !!this.getStoredUser();
    }

    clearAuth(): void {
        if (typeof window === 'undefined') return;
        
        // Remove Token Key from localStorage      
        removeItem(TOKEN_KEY);

        // Remove User Key from localStorage
        removeItem(USER_KEY);
        document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`;
        document.cookie = `${USER_KEY}=; path=/; max-age=0`;
    }

    private _setAuthData(response: AuthResponse): void {
        if (typeof window === 'undefined') return;

        // Store Token 
        setItem(TOKEN_KEY, response.additional.token);
        
        // Store User Data
        setItem(USER_KEY, JSON.stringify(response.data));
        
        // Set cookies for server-side access (if needed)
        document.cookie = `${TOKEN_KEY}=${response.additional.token}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
        document.cookie = `${USER_KEY}=${encodeURIComponent(JSON.stringify(response.data))}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
    }
}

export const Auth = new AuthFacade();
export type { AuthFacade };
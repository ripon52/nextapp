import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import {AuthUser, LoginCredentials, AuthResponse} from "./Support/Interface/Login/LoginInterface";

const TOKEN_KEY = 'erp_auth_token';
const USER_KEY = 'erp_auth_user';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Types

// Auth Facade Class
class AuthFacade {
  /**
   * Login with email and password
   * Handles the entire login flow: API call, token storage, cookie setting
   */
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    console.log('Login response:', data);

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    // Store auth data
    this._setAuthData(data);

    return data.data;
  }

  /**
   * Logout current user
   * Handles the entire logout flow: API call, token cleanup, cookie clearing
   * @returns true if user was logged out, false if not logged in
   */
  async logout(): Promise<boolean> {
    try {
      // Notify backend about logout
      const token = this.getToken();
      if (token) {
        const res = await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        const resData = await res.json();

        // clear auth once res.status == true
        if(resData.status === true){
          this.clearAuth();

          return true;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Logout error:', error);
      return false;
    }
  }

  async logoutAndRedirect(router: AppRouterInstance): Promise<void> {
    await this.logout();
    router.push('/login');
  }


  /**
   * Get current authenticated user
   * Fetches fresh user data from backend
   */
  async getUser(): Promise<AuthUser | null> {
    try {
      const token = this.getToken();
      if (!token) return null;

      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        this.clearAuth();
        return null;
      }

      const data = await response.json();
      return data.user;
    } catch {
      return null;
    }
  }

  /**
   * Get stored user data from localStorage (synchronous)
   */
  getStoredUser(): AuthUser | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  /**
   * Get authentication token
   */
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getToken() && !!this.getStoredUser();
  }

  /**
   * Clear all authentication data
   */
  clearAuth(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    if (typeof document !== 'undefined') {
      document.cookie = 'erp_auth_token=; path=/; max-age=0';
      document.cookie = 'erp_auth_user=; path=/; max-age=0';
    }
  }

  /**
   * Make an authenticated API request
   * Automatically includes the Authorization header
   */
  async fetch(url: string, options: RequestInit = {}): Promise<Response> {
    const token = this.getToken();

    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return fetch(url, {
      ...options,
      headers,
    });
  }

  /**
   * Set auth data (internal method)
   */
  private _setAuthData(response: AuthResponse): void {
    if (typeof window === 'undefined') return;

    // Store in localStorage
    localStorage.setItem(TOKEN_KEY, response.additional.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response.data));

    // Set cookies for middleware
    if (typeof document !== 'undefined') {
      const maxAge = 60 * 60 * 24; // 24 hours
      const userEncoded = encodeURIComponent(JSON.stringify(response.data));
      document.cookie = `erp_auth_token=${response.additional.token}; path=/; max-age=${maxAge}; SameSite=Lax`;
      document.cookie = `erp_auth_user=${userEncoded}; path=/; max-age=${maxAge}; SameSite=Lax`;
    }
  }
}

// Export singleton instance
export const Auth = new AuthFacade();

// Export types for convenience
export type { AuthFacade };

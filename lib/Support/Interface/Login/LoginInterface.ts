export interface AuthUser {
  id: string;
  name: string;
  email: string;
  user_type: number;
}

// Login credentials interface as Payload for login function
export interface LoginCredentials {
  email: string;
  password: string;
}

// Auth Response from backend
export interface AuthResponse {
  message?: string;
  additional: {
    token: string;
  };
  data: AuthUser;
  expires_in?: number;
}
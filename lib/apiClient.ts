import { Auth } from './auth';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

interface RequestOptions extends RequestInit {
    skipAuth?: boolean;
}

class ApiClient {

    private async request(endpoint: string, options: RequestOptions = {}): Promise<any> {
        const token = Auth.getToken();

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            ...(options.headers as Record<string, string>),
        };

        if (token && !options.skipAuth) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });

        console.log("Actual Api Response:", response,
            "Ok : ", response.ok,
            "Status", response.status, 
            "Endpoint:",  endpoint,
            "Options:", options
        );

        // API Response status == false
        if (!response.ok) {
            // Only redirect on 401 if it's not a login request (skipAuth is false)
            // Login requests should handle 401 errors in their catch blocks

            const responseCode = Number(response.status);
            if (responseCode === 401 && !options.skipAuth) {
                Auth.clearAuth();
                window.location.href = '/sign-in';
            }

            // Try to parse error response from API
            let errorMessage = `HTTP ${response.status}`;

            try {
                const errorData = await response.json();

                console.error("API Error Response Data:", errorData);

                // Extract message from various possible formats
                errorMessage = errorData.message;

                // If it's an object with multiple errors (like validation errors)
                if (errorData.data && errorData.data.length > 0  && Array.isArray(errorData.data)) {
                    errorMessage = errorData.data.map((e: any) => e.message || e).join(', ');
                }
            } catch (parseError) {
                // If JSON parsing fails, try to get text response
                try {
                    const textError = await response.text();
                    if (textError) {
                        errorMessage = textError;
                    }
                } catch (textError) {
                    // Use default HTTP status message
                    errorMessage = response.statusText || `HTTP ${response.status}`;
                }
            }

            const error = new Error(errorMessage);
            (error as any).status = response.status;
            throw error;
        }

        return response.json();
    }

    get(endpoint: string, options?: RequestOptions) {
        return this.request(endpoint, { ...options, method: 'GET' });
    }

    post(endpoint: string, data?: unknown, options?: RequestOptions) {
        return this.request(endpoint, { ...options, method: 'POST', body: JSON.stringify(data) });
    }

    put(endpoint: string, data?: unknown, options?: RequestOptions) {
        return this.request(endpoint, { ...options, method: 'PUT', body: JSON.stringify(data) });
    }

    patch(endpoint: string, data?: unknown, options?: RequestOptions) {
        return this.request(endpoint, { ...options, method: 'PATCH', body: JSON.stringify(data) });
    }

    delete(endpoint: string, options?: RequestOptions) {
        return this.request(endpoint, { ...options, method: 'DELETE' });
    }

    upload(endpoint: string, formData: FormData, options?: RequestOptions) {
        const token = Auth.getToken();
        const headers: Record<string, string> = {};
        if (token && !options?.skipAuth) headers['Authorization'] = `Bearer ${token}`;
        // No Content-Type — browser sets it with boundary for FormData
        return fetch(`${BASE_URL}${endpoint}`, { ...options, method: 'POST', headers, body: formData })
            .then(res => res.json());
    }
}

export const api = new ApiClient();
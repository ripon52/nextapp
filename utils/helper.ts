import toastService from "./toast";

const TYPE_SUPER_ADMIN      = 1;
const TYPE_ADMIN            = 2;
const TYPE_ADMIN_TEAM       = 11;
const TYPE_SHAREHOLDER      = 3;
const TYPE_SHAREHOLDER_TEAM = 31;
const TYPE_RENT_HOLDER      = 4;

// Check if user is admin
export function isAdminUser(userType: number ): boolean {
  return userType === TYPE_ADMIN;
}

// Check if user is admin team
export function isAdminTeamUser(userType: number): boolean {
  return userType === TYPE_ADMIN_TEAM;
}
// Is Super Admin
export default function isSuperAdmin(userType : number): boolean {
  return userType === TYPE_SUPER_ADMIN;
}

// Is Admin
export function isAdmin(userType : number): boolean {
  return userType === TYPE_ADMIN;
}

// Is Admin Team
export function isAdminTeam(userType : number): boolean {
  return userType === TYPE_ADMIN_TEAM;
}

// Is Shareholder
export function isShareholder(userType : number): boolean {
  return userType === TYPE_SHAREHOLDER;
}

// Is Rent_holder
export function isRentHolder(userType : number): boolean {
  return userType === TYPE_RENT_HOLDER;
}

export function getRedirectUrlByUserType(userType: number): string {
    const redirectMap: Record<number, string> = {
        [TYPE_SUPER_ADMIN]: '/console/admin/dashboard',
        [TYPE_ADMIN]: '/console/admin/dashboard',
        [TYPE_ADMIN_TEAM]: '/console/admin-team',
        [TYPE_SHAREHOLDER]: '/console/shareholder',
        [TYPE_RENT_HOLDER]: '/console/rent-holder',
    };

    return redirectMap[userType] ?? '/private';

}

export function getUser(){
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('erp_auth_user');
  if (!user) return null;

  return JSON.parse(user) ?? null;
}

// Get user full name
export function getUserFullName(): string {
  const user = getUser();
  if (!user) return 'Guest';

  return user.name || 'User';
}

// get user email
export function getUserEmail(): string {
  const user = getUser();

  return user?.email || '';
}

// Get user phone
export function getUserPhone(): string {
  const user = getUser();

  return user?.phone || '';
}

// get user type text
export function getUserTypeText(userType: number): string {
  const typeMap: Record<number, string> = {
    [TYPE_SUPER_ADMIN]: 'Super Admin',
    [TYPE_ADMIN]: 'Admin',
    [TYPE_ADMIN_TEAM]: 'Admin Team',
    [TYPE_SHAREHOLDER]: 'Shareholder',
    [TYPE_RENT_HOLDER]: 'Rent Holder',
  };

  return typeMap[userType] || 'Unknown';
}

type ToastType = 'success' | 'error' | 'info' | 'warning' | 'loading';

export function showToast(message: string, type: ToastType = 'success', options?: { duration?: number }): void {
  // Dynamically call the appropriate toast service method
  if (type === 'loading') {
    toastService.loading(message);
  } else {
    toastService[type](message, { duration: options?.duration });
  }
}

export function dismissToast(toastId: string): void {
  toastService.dismiss(toastId);
}


export function setItem(key: string, value: any): void {
  localStorage.setItem(key, value);
}

export function getItem(key: string): any {
  return localStorage.getItem(key);
}

export function removeItem(key: string): void {
  localStorage.removeItem(key);
}

export function clearStorage(): void {
  localStorage.clear();
}

export function isAuthenticated(): boolean {
  return !!getItem('erp_auth_token');
}

export function getAuthToken(): string | null {
  return getItem('erp_auth_token');
}

export function getUserInfo(): any {
  const user = getItem('erp_auth_user');
  return user ? JSON.parse(user) : null;
}
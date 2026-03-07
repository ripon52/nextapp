/**
 * User Management System
 * Features: CRUD Operations, Search, Filter, Pagination, Export, Activity Logging
 */

// ==================== STATE MANAGEMENT ====================
const UserManagementState = {
    allUsers: [],
    filteredUsers: [],
    currentPage: 1,
    itemsPerPage: 10,
    searchQuery: '',
    statusFilter: '',
    roleFilter: '',
    sortBy: 'firstName',
    sortOrder: 'asc'
};

// ==================== STORAGE KEYS ====================
const STORAGE_KEYS = {
    USERS: 'nexus_users',
    ROLES: 'nexus_roles',
    PERMISSIONS: 'nexus_permissions',
    ACTIVITY_LOGS: 'nexus_activity_logs'
};

// ==================== SAMPLE DATA GENERATION ====================
function initializeSampleData() {
    // Check if data already exists
    const existingUsers = localStorage.getItem(STORAGE_KEYS.USERS);
    if (existingUsers) {
        return; // Data already initialized
    }

    // Initialize Permissions
    const permissions = [
        // User Management
        { id: 'PERM-USER-CREATE', name: 'Create Users', category: 'Users', description: 'Can create new users' },
        { id: 'PERM-USER-READ', name: 'View Users', category: 'Users', description: 'Can view user list and details' },
        { id: 'PERM-USER-UPDATE', name: 'Edit Users', category: 'Users', description: 'Can edit user information' },
        { id: 'PERM-USER-DELETE', name: 'Delete Users', category: 'Users', description: 'Can delete users' },

        // Role Management
        { id: 'PERM-ROLE-CREATE', name: 'Create Roles', category: 'Roles', description: 'Can create new roles' },
        { id: 'PERM-ROLE-READ', name: 'View Roles', category: 'Roles', description: 'Can view roles' },
        { id: 'PERM-ROLE-UPDATE', name: 'Edit Roles', category: 'Roles', description: 'Can edit roles' },
        { id: 'PERM-ROLE-DELETE', name: 'Delete Roles', category: 'Roles', description: 'Can delete roles' },

        // Orders
        { id: 'PERM-ORDER-CREATE', name: 'Create Orders', category: 'Orders', description: 'Can create orders' },
        { id: 'PERM-ORDER-READ', name: 'View Orders', category: 'Orders', description: 'Can view orders' },
        { id: 'PERM-ORDER-UPDATE', name: 'Edit Orders', category: 'Orders', description: 'Can edit orders' },
        { id: 'PERM-ORDER-DELETE', name: 'Delete Orders', category: 'Orders', description: 'Can delete orders' },

        // Reports
        { id: 'PERM-REPORT-VIEW', name: 'View Reports', category: 'Reports', description: 'Can view reports' },
        { id: 'PERM-REPORT-EXPORT', name: 'Export Reports', category: 'Reports', description: 'Can export reports' },

        // System
        { id: 'PERM-SYSTEM-CONFIG', name: 'Configure System', category: 'System', description: 'Can configure system settings' },
        { id: 'PERM-SYSTEM-BACKUP', name: 'Manage Backups', category: 'System', description: 'Can backup and restore' }
    ];

    localStorage.setItem(STORAGE_KEYS.PERMISSIONS, JSON.stringify({ permissions }));

    // Initialize Roles
    const allPermissionIds = permissions.map(p => p.id);
    const roles = [
        {
            id: 'ROLE-ADMIN',
            name: 'Administrator',
            description: 'Full system access with all permissions',
            isBuiltIn: true,
            isCustom: false,
            permissionIds: allPermissionIds,
            userCount: 0,
            createdAt: new Date().toISOString(),
            createdBy: 'system',
            updatedAt: new Date().toISOString(),
            updatedBy: 'system'
        },
        {
            id: 'ROLE-EDITOR',
            name: 'Editor',
            description: 'Can manage users and content, view reports',
            isBuiltIn: true,
            isCustom: false,
            permissionIds: [
                'PERM-USER-CREATE', 'PERM-USER-READ', 'PERM-USER-UPDATE',
                'PERM-ORDER-CREATE', 'PERM-ORDER-READ', 'PERM-ORDER-UPDATE',
                'PERM-REPORT-VIEW', 'PERM-REPORT-EXPORT'
            ],
            userCount: 0,
            createdAt: new Date().toISOString(),
            createdBy: 'system',
            updatedAt: new Date().toISOString(),
            updatedBy: 'system'
        },
        {
            id: 'ROLE-USER',
            name: 'User',
            description: 'Can create and view orders',
            isBuiltIn: true,
            isCustom: false,
            permissionIds: [
                'PERM-ORDER-CREATE', 'PERM-ORDER-READ',
                'PERM-REPORT-VIEW'
            ],
            userCount: 0,
            createdAt: new Date().toISOString(),
            createdBy: 'system',
            updatedAt: new Date().toISOString(),
            updatedBy: 'system'
        },
        {
            id: 'ROLE-VIEWER',
            name: 'Viewer',
            description: 'Read-only access to most features',
            isBuiltIn: true,
            isCustom: false,
            permissionIds: [
                'PERM-USER-READ', 'PERM-ROLE-READ',
                'PERM-ORDER-READ', 'PERM-REPORT-VIEW'
            ],
            userCount: 0,
            createdAt: new Date().toISOString(),
            createdBy: 'system',
            updatedAt: new Date().toISOString(),
            updatedBy: 'system'
        }
    ];

    localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify({ roles, nextId: 1 }));

    // Initialize Sample Users
    const avatars = [
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    ];

    const users = [
        {
            id: 'USR-001',
            firstName: 'Alex',
            lastName: 'Johnson',
            email: 'alex.johnson@example.com',
            phone: '+1 (555) 123-4567',
            department: 'Administration',
            roleId: 'ROLE-ADMIN',
            roleName: 'Administrator',
            status: 'active',
            avatar: avatars[0],
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            createdBy: 'system',
            updatedAt: new Date().toISOString(),
            updatedBy: 'system',
            lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            passwordHash: 'hashed_password_admin'
        },
        {
            id: 'USR-002',
            firstName: 'Sarah',
            lastName: 'Williams',
            email: 'sarah.williams@example.com',
            phone: '+1 (555) 234-5678',
            department: 'Sales',
            roleId: 'ROLE-EDITOR',
            roleName: 'Editor',
            status: 'active',
            avatar: avatars[1],
            createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
            createdBy: 'USR-001',
            updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            updatedBy: 'USR-001',
            lastLogin: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
            passwordHash: 'hashed_password_editor'
        },
        {
            id: 'USR-003',
            firstName: 'Michael',
            lastName: 'Chen',
            email: 'michael.chen@example.com',
            phone: '+1 (555) 345-6789',
            department: 'IT',
            roleId: 'ROLE-USER',
            roleName: 'User',
            status: 'active',
            avatar: avatars[2],
            createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
            createdBy: 'USR-001',
            updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
            updatedBy: 'USR-001',
            lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            passwordHash: 'hashed_password_user'
        },
        {
            id: 'USR-004',
            firstName: 'Emily',
            lastName: 'Rodriguez',
            email: 'emily.rodriguez@example.com',
            phone: '+1 (555) 456-7890',
            department: 'Marketing',
            roleId: 'ROLE-VIEWER',
            roleName: 'Viewer',
            status: 'active',
            avatar: avatars[3],
            createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
            createdBy: 'USR-001',
            updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            updatedBy: 'USR-001',
            lastLogin: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
            passwordHash: 'hashed_password_viewer'
        },
        {
            id: 'USR-005',
            firstName: 'David',
            lastName: 'Thompson',
            email: 'david.thompson@example.com',
            phone: '+1 (555) 567-8901',
            department: 'Finance',
            roleId: 'ROLE-EDITOR',
            roleName: 'Editor',
            status: 'inactive',
            avatar: avatars[4],
            createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
            createdBy: 'USR-001',
            updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            updatedBy: 'USR-001',
            lastLogin: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
            passwordHash: 'hashed_password_inactive'
        }
    ];

    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify({ users, nextId: 6 }));

    // Update role user counts
    roles.forEach(role => {
        role.userCount = users.filter(u => u.roleId === role.id).length;
    });
    localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify({ roles, nextId: 1 }));

    // Initialize Activity Logs
    const activityLogs = {
        logs: [],
        maxLogs: 500,
        autoCleanup: true
    };
    localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(activityLogs));
}

// ==================== STORAGE FUNCTIONS ====================
const UserStorage = {
    save() {
        const data = {
            users: UserManagementState.allUsers,
            nextId: this.getNextId()
        };
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(data));
    },

    load() {
        const data = localStorage.getItem(STORAGE_KEYS.USERS);
        if (data) {
            const parsed = JSON.parse(data);
            UserManagementState.allUsers = parsed.users || [];
        } else {
            UserManagementState.allUsers = [];
        }
        return UserManagementState.allUsers;
    },

    getNextId() {
        const data = localStorage.getItem(STORAGE_KEYS.USERS);
        if (data) {
            const parsed = JSON.parse(data);
            return parsed.nextId || 1;
        }
        return 1;
    },

    incrementNextId() {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || { users: [], nextId: 1 };
        data.nextId = (data.nextId || 1) + 1;
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(data));
    }
};

// ==================== ACTIVITY LOGGING ====================
const ActivityLogger = {
    log(action, targetId, targetType, userId, changes = {}) {
        const logsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS)) || { logs: [], maxLogs: 500 };

        const logEntry = {
            id: 'LOG-' + Date.now(),
            timestamp: new Date().toISOString(),
            userId: userId || 'SYSTEM',
            action: action,
            targetId: targetId,
            targetType: targetType,
            changes: changes,
            status: 'success'
        };

        logsData.logs.unshift(logEntry);

        // Auto-cleanup if exceeds max
        if (logsData.logs.length > logsData.maxLogs) {
            logsData.logs = logsData.logs.slice(0, logsData.maxLogs);
        }

        localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(logsData));
    },

    getLogsByUser(userId, limit = 10) {
        const logsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS)) || { logs: [] };
        return logsData.logs.filter(log => log.userId === userId || log.targetId === userId).slice(0, limit);
    },

    getAllLogs(limit = 50) {
        const logsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS)) || { logs: [] };
        return logsData.logs.slice(0, limit);
    }
};

// ==================== ROLE HELPERS ====================
const RoleHelpers = {
    getAllRoles() {
        const data = localStorage.getItem(STORAGE_KEYS.ROLES);
        if (data) {
            const parsed = JSON.parse(data);
            return parsed.roles || [];
        }
        return [];
    },

    getRoleById(roleId) {
        const roles = this.getAllRoles();
        return roles.find(r => r.id === roleId);
    },

    updateRoleUserCount(roleId) {
        const rolesData = JSON.parse(localStorage.getItem(STORAGE_KEYS.ROLES));
        const users = UserManagementState.allUsers;

        const role = rolesData.roles.find(r => r.id === roleId);
        if (role) {
            role.userCount = users.filter(u => u.roleId === roleId).length;
            localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(rolesData));
        }
    },

    updateAllRoleUserCounts() {
        const rolesData = JSON.parse(localStorage.getItem(STORAGE_KEYS.ROLES));
        const users = UserManagementState.allUsers;

        rolesData.roles.forEach(role => {
            role.userCount = users.filter(u => u.roleId === role.id).length;
        });

        localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(rolesData));
    }
};

// ==================== USER CRUD OPERATIONS ====================
const UserManager = {
    create(userData) {
        const nextId = UserStorage.getNextId();
        const newUser = {
            id: `USR-${String(nextId).padStart(3, '0')}`,
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            phone: userData.phone || '',
            department: userData.department || 'General',
            roleId: userData.roleId,
            roleName: RoleHelpers.getRoleById(userData.roleId)?.name || 'Unknown',
            status: userData.status || 'active',
            avatar: userData.avatar || `https://ui-avatars.com/api/?name=${userData.firstName}+${userData.lastName}&size=100&background=random`,
            createdAt: new Date().toISOString(),
            createdBy: 'admin',
            updatedAt: new Date().toISOString(),
            updatedBy: 'admin',
            lastLogin: null,
            passwordHash: userData.password || 'default_hashed_password'
        };

        UserManagementState.allUsers.push(newUser);
        UserStorage.save();
        UserStorage.incrementNextId();
        RoleHelpers.updateRoleUserCount(newUser.roleId);
        ActivityLogger.log('USER_CREATED', newUser.id, 'user', 'admin', { email: newUser.email });

        return newUser;
    },

    read(userId) {
        return UserManagementState.allUsers.find(user => user.id === userId);
    },

    update(userId, updates) {
        const userIndex = UserManagementState.allUsers.findIndex(user => user.id === userId);
        if (userIndex === -1) return null;

        const oldUser = { ...UserManagementState.allUsers[userIndex] };
        const oldRoleId = oldUser.roleId;

        UserManagementState.allUsers[userIndex] = {
            ...UserManagementState.allUsers[userIndex],
            ...updates,
            roleName: updates.roleId ? RoleHelpers.getRoleById(updates.roleId)?.name : UserManagementState.allUsers[userIndex].roleName,
            updatedAt: new Date().toISOString(),
            updatedBy: 'admin'
        };

        UserStorage.save();

        // Update role counts if role changed
        if (updates.roleId && oldRoleId !== updates.roleId) {
            RoleHelpers.updateRoleUserCount(oldRoleId);
            RoleHelpers.updateRoleUserCount(updates.roleId);
        }

        ActivityLogger.log('USER_UPDATED', userId, 'user', 'admin', {
            oldValues: oldUser,
            newValues: updates
        });

        return UserManagementState.allUsers[userIndex];
    },

    delete(userId) {
        const userIndex = UserManagementState.allUsers.findIndex(user => user.id === userId);
        if (userIndex === -1) return false;

        const deletedUser = UserManagementState.allUsers[userIndex];
        UserManagementState.allUsers.splice(userIndex, 1);
        UserStorage.save();
        RoleHelpers.updateRoleUserCount(deletedUser.roleId);
        ActivityLogger.log('USER_DELETED', userId, 'user', 'admin', { email: deletedUser.email });

        return true;
    },

    list() {
        return UserManagementState.allUsers;
    },

    changeStatus(userId, newStatus) {
        return this.update(userId, { status: newStatus });
    },

    changeRole(userId, newRoleId) {
        return this.update(userId, { roleId: newRoleId });
    }
};

// ==================== FORM VALIDATION ====================
const UserFormValidator = {
    validate(formData, excludeUserId = null) {
        const errors = {};

        // First Name
        if (!formData.firstName || formData.firstName.trim() === '') {
            errors.firstName = 'First name is required';
        }

        // Last Name
        if (!formData.lastName || formData.lastName.trim() === '') {
            errors.lastName = 'Last name is required';
        }

        // Email
        if (!formData.email || formData.email.trim() === '') {
            errors.email = 'Email is required';
        } else if (!this.isValidEmail(formData.email)) {
            errors.email = 'Invalid email format';
        } else if (!this.checkEmailUnique(formData.email, excludeUserId)) {
            errors.email = 'Email already exists';
        }

        // Role
        if (!formData.roleId) {
            errors.roleId = 'Role is required';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors: errors
        };
    },

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    checkEmailUnique(email, excludeUserId) {
        const users = UserManagementState.allUsers;
        return !users.some(user =>
            user.email.toLowerCase() === email.toLowerCase() &&
            user.id !== excludeUserId
        );
    },

    generatePassword(length = 12) {
        const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
        let password = '';
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        return password;
    }
};

// ==================== SEARCH & FILTER ====================
const SearchAndFilter = {
    applyFilters() {
        let filtered = [...UserManagementState.allUsers];

        // Search
        if (UserManagementState.searchQuery) {
            const query = UserManagementState.searchQuery.toLowerCase();
            filtered = filtered.filter(user =>
                user.firstName.toLowerCase().includes(query) ||
                user.lastName.toLowerCase().includes(query) ||
                user.email.toLowerCase().includes(query) ||
                user.department.toLowerCase().includes(query)
            );
        }

        // Status filter
        if (UserManagementState.statusFilter) {
            filtered = filtered.filter(user => user.status === UserManagementState.statusFilter);
        }

        // Role filter
        if (UserManagementState.roleFilter) {
            filtered = filtered.filter(user => user.roleId === UserManagementState.roleFilter);
        }

        // Sort
        filtered.sort((a, b) => {
            const aVal = a[UserManagementState.sortBy] || '';
            const bVal = b[UserManagementState.sortBy] || '';

            if (UserManagementState.sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        UserManagementState.filteredUsers = filtered;
        UserManagementState.currentPage = 1;
    }
};

// ==================== PAGINATION ====================
const Pagination = {
    getTotalPages() {
        return Math.ceil(UserManagementState.filteredUsers.length / UserManagementState.itemsPerPage);
    },

    getCurrentPageUsers() {
        const start = (UserManagementState.currentPage - 1) * UserManagementState.itemsPerPage;
        const end = start + UserManagementState.itemsPerPage;
        return UserManagementState.filteredUsers.slice(start, end);
    },

    goToPage(page) {
        const totalPages = this.getTotalPages();
        if (page >= 1 && page <= totalPages) {
            UserManagementState.currentPage = page;
        }
    }
};

// ==================== EXPORT FUNCTIONALITY ====================
const ExportManager = {
    exportToCSV() {
        const users = UserManagementState.filteredUsers;

        const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Phone', 'Department', 'Role', 'Status', 'Last Login'];
        const rows = users.map(user => [
            user.id,
            user.firstName,
            user.lastName,
            user.email,
            user.phone,
            user.department,
            user.roleName,
            user.status,
            user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'
        ]);

        let csvContent = headers.join(',') + '\n';
        rows.forEach(row => {
            csvContent += row.map(field => `"${field}"`).join(',') + '\n';
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `users_export_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    }
};

// ==================== UTILITY FUNCTIONS ====================
function formatDate(dateString) {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'active': return 'bg-success';
        case 'inactive': return 'bg-secondary';
        case 'suspended': return 'bg-danger';
        default: return 'bg-secondary';
    }
}

function showToast(message, type = 'success') {
    // Create toast notification (using Bootstrap toast or custom)
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();

    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;

    toastContainer.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();

    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
    return container;
}

// ==================== INITIALIZATION ====================
function initializeUserManagement() {
    // Initialize sample data if needed
    initializeSampleData();

    // Load users from localStorage
    UserStorage.load();

    // Apply initial filters
    SearchAndFilter.applyFilters();
}

// Auto-initialize on DOM ready
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        initializeUserManagement();
    });
}

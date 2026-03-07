/**
 * Role Management System
 * Features: Role CRUD, Permission Management, Permission Matrix, Clone Roles
 */

// ==================== STATE MANAGEMENT ====================
const RoleManagementState = {
    allRoles: [],
    allPermissions: [],
    currentRole: null,
    permissionsByCategory: {},
    searchQuery: '',
    typeFilter: '' // 'builtin' or 'custom'
};

// ==================== STORAGE KEYS ====================
const ROLE_STORAGE_KEYS = {
    USERS: 'nexus_users',
    ROLES: 'nexus_roles',
    PERMISSIONS: 'nexus_permissions',
    ACTIVITY_LOGS: 'nexus_activity_logs'
};

// ==================== STORAGE FUNCTIONS ====================
const RoleStorage = {
    save() {
        const data = {
            roles: RoleManagementState.allRoles,
            nextId: this.getNextId()
        };
        localStorage.setItem(ROLE_STORAGE_KEYS.ROLES, JSON.stringify(data));
    },

    load() {
        const data = localStorage.getItem(ROLE_STORAGE_KEYS.ROLES);
        if (data) {
            const parsed = JSON.parse(data);
            RoleManagementState.allRoles = parsed.roles || [];
        } else {
            RoleManagementState.allRoles = [];
        }
        return RoleManagementState.allRoles;
    },

    getNextId() {
        const data = localStorage.getItem(ROLE_STORAGE_KEYS.ROLES);
        if (data) {
            const parsed = JSON.parse(data);
            return parsed.nextId || 1;
        }
        return 1;
    },

    incrementNextId() {
        const data = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEYS.ROLES)) || { roles: [], nextId: 1 };
        data.nextId = (data.nextId || 1) + 1;
        localStorage.setItem(ROLE_STORAGE_KEYS.ROLES, JSON.stringify(data));
    },

    loadPermissions() {
        const data = localStorage.getItem(ROLE_STORAGE_KEYS.PERMISSIONS);
        if (data) {
            const parsed = JSON.parse(data);
            RoleManagementState.allPermissions = parsed.permissions || [];
        } else {
            RoleManagementState.allPermissions = [];
        }
        return RoleManagementState.allPermissions;
    }
};

// ==================== ROLE CRUD OPERATIONS ====================
const RoleManager = {
    create(roleData) {
        const nextId = RoleStorage.getNextId();
        const newRole = {
            id: `ROLE-CUSTOM-${String(nextId).padStart(3, '0')}`,
            name: roleData.name,
            description: roleData.description || '',
            isBuiltIn: false,
            isCustom: true,
            permissionIds: roleData.permissionIds || [],
            userCount: 0,
            createdAt: new Date().toISOString(),
            createdBy: 'admin',
            updatedAt: new Date().toISOString(),
            updatedBy: 'admin'
        };

        RoleManagementState.allRoles.push(newRole);
        RoleStorage.save();
        RoleStorage.incrementNextId();
        RoleActivityLogger.log('ROLE_CREATED', newRole.id, 'role', 'admin', { name: newRole.name });

        return newRole;
    },

    read(roleId) {
        return RoleManagementState.allRoles.find(role => role.id === roleId);
    },

    update(roleId, updates) {
        const roleIndex = RoleManagementState.allRoles.findIndex(role => role.id === roleId);
        if (roleIndex === -1) return null;

        const oldRole = { ...RoleManagementState.allRoles[roleIndex] };

        // Don't allow updating built-in role name/description, only permissions
        if (oldRole.isBuiltIn) {
            RoleManagementState.allRoles[roleIndex] = {
                ...RoleManagementState.allRoles[roleIndex],
                permissionIds: updates.permissionIds || RoleManagementState.allRoles[roleIndex].permissionIds,
                updatedAt: new Date().toISOString(),
                updatedBy: 'admin'
            };
        } else {
            RoleManagementState.allRoles[roleIndex] = {
                ...RoleManagementState.allRoles[roleIndex],
                ...updates,
                updatedAt: new Date().toISOString(),
                updatedBy: 'admin'
            };
        }

        RoleStorage.save();
        RoleActivityLogger.log('ROLE_UPDATED', roleId, 'role', 'admin', {
            oldValues: oldRole,
            newValues: updates
        });

        // Update user role names if role name changed
        if (updates.name && updates.name !== oldRole.name) {
            this.updateUserRoleNames(roleId, updates.name);
        }

        return RoleManagementState.allRoles[roleIndex];
    },

    delete(roleId) {
        const roleIndex = RoleManagementState.allRoles.findIndex(role => role.id === roleId);
        if (roleIndex === -1) return false;

        const role = RoleManagementState.allRoles[roleIndex];

        // Don't allow deleting built-in roles
        if (role.isBuiltIn) {
            return false;
        }

        // Check if role has users
        if (role.userCount > 0) {
            return { error: 'Cannot delete role with assigned users. Please reassign users first.' };
        }

        RoleManagementState.allRoles.splice(roleIndex, 1);
        RoleStorage.save();
        RoleActivityLogger.log('ROLE_DELETED', roleId, 'role', 'admin', { name: role.name });

        return true;
    },

    list() {
        return RoleManagementState.allRoles;
    },

    clone(roleId, newName) {
        const originalRole = this.read(roleId);
        if (!originalRole) return null;

        const clonedRole = {
            name: newName || `${originalRole.name} (Copy)`,
            description: originalRole.description,
            permissionIds: [...originalRole.permissionIds]
        };

        return this.create(clonedRole);
    },

    updateUserRoleNames(roleId, newRoleName) {
        // Update all users with this role to have the new role name
        const usersData = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEYS.USERS));
        if (!usersData) return;

        let updated = false;
        usersData.users.forEach(user => {
            if (user.roleId === roleId) {
                user.roleName = newRoleName;
                updated = true;
            }
        });

        if (updated) {
            localStorage.setItem(ROLE_STORAGE_KEYS.USERS, JSON.stringify(usersData));
        }
    },

    updateRoleUserCount(roleId) {
        const usersData = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEYS.USERS));
        if (!usersData) return;

        const roleIndex = RoleManagementState.allRoles.findIndex(r => r.id === roleId);
        if (roleIndex !== -1) {
            RoleManagementState.allRoles[roleIndex].userCount =
                usersData.users.filter(u => u.roleId === roleId).length;
            RoleStorage.save();
        }
    },

    updateAllRoleUserCounts() {
        const usersData = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEYS.USERS));
        if (!usersData) return;

        RoleManagementState.allRoles.forEach(role => {
            role.userCount = usersData.users.filter(u => u.roleId === role.id).length;
        });

        RoleStorage.save();
    }
};

// ==================== PERMISSION MANAGEMENT ====================
const PermissionManager = {
    assignPermission(roleId, permissionId) {
        const role = RoleManager.read(roleId);
        if (!role) return false;

        if (!role.permissionIds.includes(permissionId)) {
            role.permissionIds.push(permissionId);
            RoleManager.update(roleId, { permissionIds: role.permissionIds });
            return true;
        }
        return false;
    },

    removePermission(roleId, permissionId) {
        const role = RoleManager.read(roleId);
        if (!role) return false;

        const index = role.permissionIds.indexOf(permissionId);
        if (index > -1) {
            role.permissionIds.splice(index, 1);
            RoleManager.update(roleId, { permissionIds: role.permissionIds });
            return true;
        }
        return false;
    },

    togglePermission(roleId, permissionId) {
        const role = RoleManager.read(roleId);
        if (!role) return false;

        if (role.permissionIds.includes(permissionId)) {
            return this.removePermission(roleId, permissionId);
        } else {
            return this.assignPermission(roleId, permissionId);
        }
    },

    hasPermission(roleId, permissionId) {
        const role = RoleManager.read(roleId);
        if (!role) return false;
        return role.permissionIds.includes(permissionId);
    },

    getPermissionsByRole(roleId) {
        const role = RoleManager.read(roleId);
        if (!role) return [];

        return RoleManagementState.allPermissions.filter(p =>
            role.permissionIds.includes(p.id)
        );
    },

    getPermissionsByCategory() {
        const categories = {};

        RoleManagementState.allPermissions.forEach(permission => {
            if (!categories[permission.category]) {
                categories[permission.category] = [];
            }
            categories[permission.category].push(permission);
        });

        return categories;
    },

    assignAllPermissionsToRole(roleId) {
        const allPermissionIds = RoleManagementState.allPermissions.map(p => p.id);
        return RoleManager.update(roleId, { permissionIds: allPermissionIds });
    },

    removeAllPermissionsFromRole(roleId) {
        return RoleManager.update(roleId, { permissionIds: [] });
    },

    assignCategoryToRole(roleId, category) {
        const role = RoleManager.read(roleId);
        if (!role) return false;

        const categoryPermissions = RoleManagementState.allPermissions
            .filter(p => p.category === category)
            .map(p => p.id);

        const newPermissionIds = [...new Set([...role.permissionIds, ...categoryPermissions])];
        return RoleManager.update(roleId, { permissionIds: newPermissionIds });
    },

    removeCategoryFromRole(roleId, category) {
        const role = RoleManager.read(roleId);
        if (!role) return false;

        const categoryPermissionIds = RoleManagementState.allPermissions
            .filter(p => p.category === category)
            .map(p => p.id);

        const newPermissionIds = role.permissionIds.filter(id => !categoryPermissionIds.includes(id));
        return RoleManager.update(roleId, { permissionIds: newPermissionIds });
    }
};

// ==================== ROLE FORM VALIDATION ====================
const RoleFormValidator = {
    validate(formData, excludeRoleId = null) {
        const errors = {};

        // Name
        if (!formData.name || formData.name.trim() === '') {
            errors.name = 'Role name is required';
        } else if (!this.checkNameUnique(formData.name, excludeRoleId)) {
            errors.name = 'Role name already exists';
        }

        // Description (optional but recommended)
        if (!formData.description || formData.description.trim() === '') {
            errors.description = 'Description is recommended';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors: errors
        };
    },

    checkNameUnique(name, excludeRoleId) {
        const roles = RoleManagementState.allRoles;
        return !roles.some(role =>
            role.name.toLowerCase() === name.toLowerCase() &&
            role.id !== excludeRoleId
        );
    }
};

// ==================== ACTIVITY LOGGING ====================
const RoleActivityLogger = {
    log(action, targetId, targetType, userId, changes = {}) {
        const logsData = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEYS.ACTIVITY_LOGS)) || { logs: [], maxLogs: 500 };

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

        localStorage.setItem(ROLE_STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(logsData));
    },

    getLogsByRole(roleId, limit = 10) {
        const logsData = JSON.parse(localStorage.getItem(ROLE_STORAGE_KEYS.ACTIVITY_LOGS)) || { logs: [] };
        return logsData.logs.filter(log => log.targetId === roleId).slice(0, limit);
    }
};

// ==================== SEARCH & FILTER ====================
const RoleSearchAndFilter = {
    applyFilters() {
        let filtered = [...RoleManagementState.allRoles];

        // Search by name or description
        if (RoleManagementState.searchQuery) {
            const query = RoleManagementState.searchQuery.toLowerCase();
            filtered = filtered.filter(role =>
                role.name.toLowerCase().includes(query) ||
                role.description.toLowerCase().includes(query)
            );
        }

        // Filter by type (built-in or custom)
        if (RoleManagementState.typeFilter === 'builtin') {
            filtered = filtered.filter(role => role.isBuiltIn);
        } else if (RoleManagementState.typeFilter === 'custom') {
            filtered = filtered.filter(role => role.isCustom);
        }

        return filtered;
    }
};

// ==================== EXPORT FUNCTIONALITY ====================
const RoleExportManager = {
    exportPermissionMatrixToCSV() {
        const roles = RoleManagementState.allRoles;
        const permissions = RoleManagementState.allPermissions;

        // Headers: Permission Name, Category, then each role name
        const headers = ['Permission', 'Category', ...roles.map(r => r.name)];

        // Rows: Each permission with checkmarks for each role
        const rows = permissions.map(permission => {
            const row = [permission.name, permission.category];

            roles.forEach(role => {
                const hasPermission = role.permissionIds.includes(permission.id);
                row.push(hasPermission ? 'Yes' : 'No');
            });

            return row;
        });

        let csvContent = headers.join(',') + '\n';
        rows.forEach(row => {
            csvContent += row.map(field => `"${field}"`).join(',') + '\n';
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `permission_matrix_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    },

    exportRolesToCSV() {
        const roles = RoleManagementState.allRoles;

        const headers = ['ID', 'Name', 'Description', 'Type', 'User Count', 'Permission Count', 'Created At'];
        const rows = roles.map(role => [
            role.id,
            role.name,
            role.description,
            role.isBuiltIn ? 'Built-in' : 'Custom',
            role.userCount,
            role.permissionIds.length,
            new Date(role.createdAt).toLocaleDateString()
        ]);

        let csvContent = headers.join(',') + '\n';
        rows.forEach(row => {
            csvContent += row.map(field => `"${field}"`).join(',') + '\n';
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `roles_export_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    }
};

// ==================== UTILITY FUNCTIONS ====================
function getRoleBadgeClass(isBuiltIn) {
    return isBuiltIn ? 'bg-primary' : 'bg-info';
}

function getRoleTypeName(isBuiltIn) {
    return isBuiltIn ? 'System' : 'Custom';
}

function showRoleToast(message, type = 'success') {
    // Create toast notification (using Bootstrap toast or custom)
    const toastContainer = document.querySelector('.toast-container') || createRoleToastContainer();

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

function createRoleToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
    return container;
}

// ==================== STATISTICS ====================
const RoleStatistics = {
    getTotalRoles() {
        return RoleManagementState.allRoles.length;
    },

    getBuiltInRolesCount() {
        return RoleManagementState.allRoles.filter(r => r.isBuiltIn).length;
    },

    getCustomRolesCount() {
        return RoleManagementState.allRoles.filter(r => r.isCustom).length;
    },

    getAveragePermissionsPerRole() {
        if (RoleManagementState.allRoles.length === 0) return 0;

        const totalPermissions = RoleManagementState.allRoles.reduce(
            (sum, role) => sum + role.permissionIds.length, 0
        );

        return Math.round(totalPermissions / RoleManagementState.allRoles.length);
    },

    getTotalUsersAcrossRoles() {
        return RoleManagementState.allRoles.reduce((sum, role) => sum + role.userCount, 0);
    }
};

// ==================== INITIALIZATION ====================
function initializeRoleManagement() {
    // Load roles from localStorage
    RoleStorage.load();

    // Load permissions
    RoleStorage.loadPermissions();

    // Group permissions by category for UI
    RoleManagementState.permissionsByCategory = PermissionManager.getPermissionsByCategory();

    // Update user counts for all roles
    RoleManager.updateAllRoleUserCounts();
}

// Auto-initialize on DOM ready
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        initializeRoleManagement();
    });
}

import { create } from 'zustand';

// Mock initial data for roles
const defaultRoles = [
  { id: '1', name: 'Owner', color: '#f59e0b', permissions: ['all'] },
  { id: '2', name: 'Admin', color: '#ef4444', permissions: ['view_dashboard', 'manage_clients', 'manage_leads', 'manage_work', 'manage_payments', 'manage_reviews', 'manage_roles', 'manage_channels'] },
  { id: '3', name: 'Manager', color: '#3b82f6', permissions: ['view_dashboard', 'manage_clients', 'manage_leads', 'manage_work', 'manage_reviews'] },
  { id: '4', name: 'Editor', color: '#10b981', permissions: ['view_dashboard', 'manage_work', 'manage_reviews'] },
  { id: '5', name: 'Marketer', color: '#a855f7', permissions: ['view_dashboard', 'manage_leads', 'manage_clients'] }
];

const mockUser = {
  id: 'u1',
  name: 'System Owner',
  email: 'admin@pixel.io',
  roleId: '1',
};

export const useAuthStore = create((set, get) => ({
  user: mockUser,
  roles: defaultRoles,
  
  // Auth actions
  login: (userData) => set({ user: userData }),
  logout: () => set({ user: null }),
  
  // Role actions
  addRole: (role) => set((state) => ({ roles: [...state.roles, { ...role, id: Date.now().toString() }] })),
  updateRole: (id, updatedRole) => set((state) => ({
    roles: state.roles.map(r => r.id === id ? { ...r, ...updatedRole } : r)
  })),
  deleteRole: (id) => set((state) => ({
    roles: state.roles.filter(r => r.id !== id)
  })),
  
  // Permission Check
  hasPermission: (permission) => {
    const { user, roles } = get();
    if (!user) return false;
    
    const userRole = roles.find(r => r.id === user.roleId);
    if (!userRole) return false;
    
    // Owner or 'all' permission overrides everything
    if (userRole.permissions.includes('all')) return true;
    
    return userRole.permissions.includes(permission);
  }
}));

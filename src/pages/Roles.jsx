import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { ShieldUser, Plus, Edit2, Trash2, CheckSquare, Square } from 'lucide-react';
import './Roles.css';

const ALL_PERMISSIONS = [
  { id: 'view_dashboard', label: 'View Dashboard' },
  { id: 'manage_clients', label: 'Manage Clients' },
  { id: 'manage_leads', label: 'Manage Leads' },
  { id: 'manage_work', label: 'Manage Work & Projects' },
  { id: 'manage_payments', label: 'Manage Payments' },
  { id: 'manage_reviews', label: 'Manage Video Reviews' },
  { id: 'manage_channels', label: 'Manage Channels' },
  { id: 'manage_roles', label: 'Manage Roles' },
];

const Roles = () => {
  const { roles, addRole, deleteRole } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRole, setNewRole] = useState({ name: '', color: '#3b82f6', permissions: [] });

  const togglePermission = (permId) => {
    setNewRole(prev => {
      if (prev.permissions.includes(permId)) {
        return { ...prev, permissions: prev.permissions.filter(p => p !== permId) };
      } else {
        return { ...prev, permissions: [...prev.permissions, permId] };
      }
    });
  };

  const handleSaveRole = () => {
    if (!newRole.name) return;
    addRole(newRole);
    setIsModalOpen(false);
    setNewRole({ name: '', color: '#3b82f6', permissions: [] });
  };

  return (
    <div className="roles-container">
      <div className="page-header flex-between mb-6">
        <div>
          <h1>Roles & Permissions</h1>
          <p>Define custom roles and manage access control for your team.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={Plus}>New Role</Button>
      </div>

      <div className="roles-grid">
        {roles.map(role => (
          <div key={role.id} className="role-card glass-panel">
            <div className="role-card-header flex-between">
              <div className="flex-center" style={{ gap: '12px' }}>
                <div className="role-color-dot" style={{ backgroundColor: role.color }}></div>
                <h3 className="role-name">{role.name}</h3>
              </div>
              {role.id !== '1' && (
                <div className="role-actions">
                  <button className="icon-btn"><Edit2 size={16} /></button>
                  <button className="icon-btn text-danger" onClick={() => deleteRole(role.id)}><Trash2 size={16} /></button>
                </div>
              )}
            </div>
            
            <div className="role-permissions">
              {role.permissions.includes('all') ? (
                <span className="perm-badge all-access">Full Access</span>
              ) : (
                role.permissions.map(perm => {
                  const label = ALL_PERMISSIONS.find(p => p.id === perm)?.label || perm;
                  return <span key={perm} className="perm-badge">{label}</span>;
                })
              )}
              {(!role.permissions.includes('all') && role.permissions.length === 0) && (
                <span className="text-muted text-sm">No permissions assigned</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* New Role Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Create New Role"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveRole}>Save Role</Button>
          </>
        }
      >
        <div className="new-role-form">
          <Input 
            label="Role Name" 
            placeholder="e.g. Senior Editor"
            value={newRole.name}
            onChange={(e) => setNewRole({...newRole, name: e.target.value})}
          />
          
          <div className="mt-4">
            <label className="input-label mb-2 block">Role Color</label>
            <div className="color-picker-row">
              {['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#94a3b8'].map(color => (
                <button 
                  key={color} 
                  className={`color-btn ${newRole.color === color ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setNewRole({...newRole, color})}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label className="input-label mb-3 block">Access Permissions</label>
            <div className="permissions-list">
              {ALL_PERMISSIONS.map(perm => {
                const isSelected = newRole.permissions.includes(perm.id);
                return (
                  <div 
                    key={perm.id} 
                    className={`permission-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => togglePermission(perm.id)}
                  >
                    {isSelected ? <CheckSquare size={18} className="text-blue" /> : <Square size={18} className="text-muted" />}
                    <span>{perm.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Roles;

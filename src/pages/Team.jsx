import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Mail, CheckCircle, MoreVertical } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import './Team.css';

const Team = () => {
  const { roles } = useAuthStore();
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState(roles[3]?.id || '');
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock team members
  const [team, setTeam] = useState([
    { id: 1, name: 'System Owner', email: 'admin@pixel.io', roleId: '1', status: 'Active' },
    { id: 2, name: 'Jane Doe', email: 'jane@pixel.io', roleId: '3', status: 'Active' },
    { id: 3, name: 'John Smith', email: 'john@gmail.com', roleId: '4', status: 'Invited' }
  ]);

  const handleSendInvite = () => {
    if (!inviteEmail) return;
    
    // Mock sending email flow
    setTeam([...team, { 
      id: Date.now(), 
      name: 'Pending invite...', 
      email: inviteEmail, 
      roleId: selectedRole,
      status: 'Invited'
    }]);
    
    setShowSuccess(true);
    // Remove the auto-close timeout so user can copy the link
  };

  const inviteLink = `http://localhost:5173/auth?invite=true&email=${encodeURIComponent(inviteEmail)}`;

  return (
    <div className="team-container">
      <div className="page-header flex-between mb-8">
        <div>
          <h1>Team Members</h1>
          <p>Manage your organization members and email invitations.</p>
        </div>
        <Button onClick={() => setIsInviteOpen(true)} icon={Mail}>Invite Member</Button>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="pixel-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {team.map(member => {
              const roleObj = roles.find(r => r.id === member.roleId);
              return (
                <tr key={member.id}>
                  <td>
                    <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
                      <div className="member-avatar">
                        {member.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-white">{member.name}</div>
                        <div className="text-sm text-muted">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {roleObj && (
                      <div className="role-chip" style={{ color: roleObj.color, borderColor: `${roleObj.color}40`, backgroundColor: `${roleObj.color}15` }}>
                        {roleObj.name}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${member.status.toLowerCase()}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>
                    <button className="icon-btn"><MoreVertical size={16} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isInviteOpen}
        onClose={() => !showSuccess && setIsInviteOpen(false)}
        title="Invite to Team"
        footer={!showSuccess && (
          <>
            <Button variant="ghost" onClick={() => setIsInviteOpen(false)}>Cancel</Button>
            <Button onClick={handleSendInvite}>Send Email Invite</Button>
          </>
        )}
      >
        {showSuccess ? (
          <div className="success-state flex-center flex-col text-center" style={{ padding: '40px 0' }}>
            <div className="success-icon mb-4"><CheckCircle size={40} className="text-green" /></div>
            <h3>Invitation Sent!</h3>
            <p className="text-muted mt-2">An email has been sent to <strong>{inviteEmail}</strong>.</p>
            <div className="mt-6 w-full text-left">
              <label className="input-label mb-2 block">Or share this invite link directly:</label>
              <div className="flex gap-2">
                <input type="text" className="input-field" readOnly value={inviteLink} />
                <Button variant="secondary" onClick={() => navigator.clipboard.writeText(inviteLink)}>Copy</Button>
              </div>
            </div>
            <Button className="mt-6" onClick={() => { setShowSuccess(false); setIsInviteOpen(false); setInviteEmail(''); }}>Close</Button>
          </div>
        ) : (
          <div className="invite-form">
            <p className="text-muted mb-6">Send an email invitation. They will be prompted to create an account and will be automatically assigned to the role you select below.</p>
            
            <Input 
              label="Email Address"
              type="email"
              placeholder="colleague@example.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              icon={Mail}
              className="mb-4"
            />

            <div className="mt-4">
              <label className="input-label block mb-2">Assign Role</label>
              <div className="role-select-grid">
                {roles.filter(r => r.id !== '1').map(role => (
                  <div 
                    key={role.id}
                    className={`role-select-card ${selectedRole === role.id ? 'selected' : ''}`}
                    onClick={() => setSelectedRole(role.id)}
                    style={{ '--role-color': role.color }}
                  >
                    <div className="flex-center justify-between mb-2">
                      <span className="font-medium text-white">{role.name}</span>
                      <div className="select-ring"></div>
                    </div>
                    <div className="text-xs text-muted line-clamp-2">
                      {role.permissions.length} permissions
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Team;

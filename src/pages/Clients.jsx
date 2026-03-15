import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Plus, Search, ExternalLink, MoreVertical, Youtube } from 'lucide-react';
import '../pages/Team.css'; // Reusing table styles

const Clients = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [clients, setClients] = useState([
    { id: 1, name: 'Acme Corp', contact: 'John Doe', email: 'john@acme.com', ytLink: 'https://youtube.com/@acmecorp', status: 'Active' },
    { id: 2, name: 'TechFlow', contact: 'Sarah Smith', email: 'sarah@techflow.io', ytLink: 'https://youtube.com/@techflow', status: 'Inactive' }
  ]);

  return (
    <div className="team-container">
      <div className="page-header flex-between mb-8">
        <div>
          <h1>Clients Directory</h1>
          <p>Manage your clients and their associated YouTube channels.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={Plus}>Add Client</Button>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-color">
          <Input 
            placeholder="Search clients..." 
            icon={Search} 
            className="max-w-md"
          />
        </div>
        <table className="pixel-table">
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Contact Info</th>
              <th>YouTube Channel</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map(client => (
              <tr key={client.id}>
                <td>
                  <div className="font-medium text-white">{client.name}</div>
                </td>
                <td>
                  <div className="text-sm text-white">{client.contact}</div>
                  <div className="text-xs text-muted">{client.email}</div>
                </td>
                <td>
                  {client.ytLink ? (
                    <a href={client.ytLink} target="_blank" rel="noreferrer" className="flex-center" style={{ gap: '8px', color: '#ef4444', textDecoration: 'none', justifyContent: 'flex-start' }}>
                      <Youtube size={16} />
                      <span className="text-sm hover-text-primary uppercase" style={{ color: 'var(--text-secondary)' }}>Channel Link <ExternalLink size={12}/></span>
                    </a>
                  ) : (
                    <span className="text-muted text-sm">No link added</span>
                  )}
                </td>
                <td>
                  <span className={`status-badge ${client.status === 'Active' ? 'active' : 'invited'}`}>
                    {client.status}
                  </span>
                </td>
                <td>
                  <button className="icon-btn"><MoreVertical size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Client"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>Save Client</Button>
          </>
        }
      >
        <div className="flex-col gap-4">
          <Input label="Company/Client Name" placeholder="e.g. Acme Corp" />
          <Input label="Contact Person" placeholder="e.g. John Doe" />
          <Input label="Email Address" type="email" placeholder="john@acme.com" />
          <Input label="YouTube Channel URL" placeholder="https://youtube.com/@channel" icon={Youtube} />
        </div>
      </Modal>
    </div>
  );
};

export default Clients;

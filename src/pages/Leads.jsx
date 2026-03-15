import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Plus, Target, ExternalLink, MoreVertical, Youtube } from 'lucide-react';

const Leads = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [leads, setLeads] = useState([
    { id: 1, name: 'Gaming Channel Lead', source: 'Cold Outreach', ytLink: 'https://youtube.com/@gamer', status: 'Contacted', probability: 'High' },
    { id: 2, name: 'Tech Reviewer', source: 'Inbound', ytLink: 'https://youtube.com/@techy', status: 'New', probability: 'Medium' }
  ]);

  return (
    <div className="team-container">
      <div className="page-header flex-between mb-8">
        <div>
          <h1>Leads Tracking</h1>
          <p>Track potential clients and convert leads into active projects.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={Plus}>Add Lead</Button>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="pixel-table">
          <thead>
            <tr>
              <th>Lead Target</th>
              <th>YouTube Channel</th>
              <th>Source</th>
              <th>Probability</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id}>
                <td>
                  <div className="font-medium text-white">{lead.name}</div>
                </td>
                <td>
                  {lead.ytLink ? (
                    <a href={lead.ytLink} target="_blank" rel="noreferrer" className="flex-center" style={{ gap: '8px', color: '#ef4444', textDecoration: 'none', justifyContent: 'flex-start' }}>
                      <Youtube size={16} />
                      <span className="text-sm hover-text-primary uppercase" style={{ color: 'var(--text-secondary)' }}>Channel Link</span>
                    </a>
                  ) : (
                    <span className="text-muted text-sm">No link added</span>
                  )}
                </td>
                <td><span className="text-sm text-secondary">{lead.source}</span></td>
                <td>
                  <span className={`status-badge ${lead.probability === 'High' ? 'active' : 'invited'}`}>
                    {lead.probability}
                  </span>
                </td>
                <td>
                  <div className="role-chip" style={{ color: '#3b82f6', borderColor: 'rgba(59, 130, 246, 0.3)', backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
                    {lead.status}
                  </div>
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
        title="Add New Lead"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>Save Lead</Button>
          </>
        }
      >
        <div className="flex-col gap-4">
          <Input label="Lead Name/Target" placeholder="e.g. Creator XYZ" />
          <Input label="YouTube Channel URL" placeholder="https://youtube.com/@channel" icon={Youtube} />
          <div className="input-wrapper">
            <label className="input-label">Lead Status</label>
            <select className="input-field">
              <option>New</option>
              <option>Contacted</option>
              <option>In Discussion</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Leads;

import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Plus, Link as LinkIcon, UploadCloud, Copy, Eye, MoreVertical, PlayCircle } from 'lucide-react';
import './VideoReview.css';

const VideoReviews = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadType, setUploadType] = useState('drive'); // 'drive' or 'direct'
  
  const [reviews] = useState([
    { id: 'VR-101', title: 'Q3 Product Promo', client: 'TechFlow', status: 'Pending Review', invoiceStatus: 'Unpaid', date: 'Oct 21, 2026' },
    { id: 'VR-102', title: 'Podcast Highlights', client: 'Gaming Channel', status: 'Approved', invoiceStatus: 'Paid', date: 'Oct 19, 2026' }
  ]);

  return (
    <div className="video-review-container animate-fade-in">
      <div className="page-header flex-between mb-8">
        <div>
          <h1>Video Deliverables</h1>
          <p>Manage review links, track feedback, and gate downloads with payments.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={Plus}>New Deliverable (Link)</Button>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="pixel-table">
          <thead>
            <tr>
              <th>Deliverable</th>
              <th>Client</th>
              <th>Link Status</th>
              <th>Invoice Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map(rev => (
              <tr key={rev.id}>
                <td>
                  <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
                    <div className="video-thumb-icon"><PlayCircle size={20} /></div>
                    <div>
                      <div className="font-medium text-white">{rev.title}</div>
                      <div className="text-xs text-muted">{rev.date}</div>
                    </div>
                  </div>
                </td>
                <td>{rev.client}</td>
                <td>
                  <span className={`status-badge ${rev.status === 'Approved' ? 'active' : 'invited'}`}>
                    {rev.status}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${rev.invoiceStatus === 'Paid' ? 'active' : 'danger'}`}>
                    Invoice: {rev.invoiceStatus}
                  </span>
                </td>
                <td>
                  <div className="flex-center" style={{ gap: '8px', justifyContent: 'flex-start' }}>
                    <button className="icon-btn text-blue" title="Copy Client Link"><Copy size={16}/></button>
                    <button className="icon-btn text-muted" title="View Portal"><Eye size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Deliverable Link"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>Generate Client Link</Button>
          </>
        }
      >
        <div className="flex-col gap-4">
          <Input label="Deliverable Title" placeholder="e.g. Final Cut v1" />
          
          <div className="input-wrapper">
            <label className="input-label">Select Client</label>
            <select className="input-field">
              <option>TechFlow</option>
              <option>Acme Corp</option>
            </select>
          </div>

          <div className="input-wrapper">
            <label className="input-label">Link to Invoice (Unlocks Download upon Payment)</label>
            <select className="input-field">
              <option>INV-002 (₹ 25,000)</option>
              <option value="none">No Invoice Required</option>
            </select>
          </div>

          <div className="upload-type-toggles mb-2 mt-4">
            <button 
              className={`toggle-btn ${uploadType === 'drive' ? 'active' : ''}`}
              onClick={() => setUploadType('drive')}
            >
              <LinkIcon size={16} /> Google Drive Link
            </button>
            <button 
              className={`toggle-btn ${uploadType === 'direct' ? 'active' : ''}`}
              onClick={() => setUploadType('direct')}
            >
              <UploadCloud size={16} /> Direct Upload
            </button>
          </div>

          {uploadType === 'drive' ? (
            <Input label="Google Drive URL (Preview Mode)" placeholder="https://drive.google.com/file/d/.../preview" />
          ) : (
            <div className="qr-upload-area flex-col flex-center">
              <UploadCloud size={32} className="text-muted mb-4" />
              <p className="text-sm">Drag & drop video file here or <strong>browse</strong></p>
              <span className="text-xs text-muted mt-2">MP4, WEBM (Max 5GB)</span>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default VideoReviews;

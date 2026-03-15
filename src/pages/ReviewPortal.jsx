import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { PlayCircle, Download, CheckCircle, MessageSquare, Clock, Send } from 'lucide-react';
import './VideoReview.css';

const ReviewPortal = () => {
  const [comments, setComments] = useState([
    { id: 1, text: "Color grade looks a bit too cool here, warm it up.", time: "01:24", author: "Client" }
  ]);
  const [newComment, setNewComment] = useState("");
  const [projectStatus, setProjectStatus] = useState("Pending Review"); // Pending Review, Approved
  
  // Mock Invoice Status governing the download button
  const invoicePaid = false;

  const handleAddComment = () => {
    if (!newComment) return;
    setComments([...comments, { id: Date.now(), text: newComment, time: "02:15", author: "Client" }]);
    setNewComment("");
  };

  const handleApprove = () => {
    setProjectStatus("Approved");
  };

  return (
    <div className="review-portal-layout">
      {/* Top Banner indicating status */}
      {projectStatus === "Approved" && (
        <div className="approval-banner flex-center">
          <CheckCircle size={18} />
          <span>Project Approved! No further changes requested.</span>
        </div>
      )}

      <div className="portal-header flex-between p-6">
        <div className="flex-center gap-4">
          <div className="logo-icon">PX</div>
          <div>
            <h1 className="text-xl m-0 text-white font-medium">Q3 Product Promo (v1)</h1>
            <p className="text-sm text-muted m-0">Presented by Pixel Studios</p>
          </div>
        </div>
        
        <div className="flex-center gap-3">
          {projectStatus === "Pending Review" && (
            <Button variant="secondary" onClick={handleApprove} icon={CheckCircle}>Done (No Changes)</Button>
          )}
          
          <Button 
            disabled={!invoicePaid} 
            icon={Download}
            title={!invoicePaid ? "Payment is pending. Please clear the invoice to unlock download." : "Download MP4"}
          >
            Download Final File
          </Button>
        </div>
      </div>

      <div className="portal-content">
        <div className="video-player-container glass-panel">
          {/* Mock Video Player / Iframe */}
          <div className="mock-player flex-center flex-col">
            <PlayCircle size={64} className="text-blue opacity-80 mb-4 cursor-pointer hover:scale-110 transition-transform" />
            <p className="text-muted text-sm">Previewing Google Drive Link...</p>
          </div>
          <div className="player-controls">
            <div className="timeline-bar">
              <div className="timeline-progress" style={{ width: '45%' }}></div>
              <div className="timeline-marker" style={{ left: '20%' }} title="01:24 - Comment"></div>
            </div>
            <div className="flex-between mt-2">
              <span className="text-xs text-muted font-mono">01:45 / 03:20</span>
              <Button variant="secondary" size="sm" icon={MessageSquare}>Add Comment at 01:45</Button>
            </div>
          </div>
        </div>

        <div className="comments-sidebar glass-panel">
          <div className="comments-header border-b">
            <h3 className="m-0 text-base font-medium">Timestamp Feedback</h3>
          </div>
          
          <div className="comments-list">
            {comments.length === 0 ? (
              <div className="empty-state text-center p-6 text-muted">
                <MessageSquare size={32} className="opacity-50 mx-auto mb-3" />
                <p className="text-sm">Click on the video or timeline to add timestamped changes.</p>
              </div>
            ) : (
              comments.map(c => (
                <div key={c.id} className="comment-item">
                  <div className="flex-between mb-2">
                    <span className="text-xs font-semibold text-white">{c.author}</span>
                    <span className="comment-time-badge"><Clock size={10} /> {c.time}</span>
                  </div>
                  <p className="text-sm text-secondary m-0">{c.text}</p>
                </div>
              ))
            )}
          </div>
          
          <div className="comments-input-area border-t p-4">
            {projectStatus === "Approved" ? (
              <div className="text-center text-sm text-success p-2">
                Project is approved and locked.
              </div>
            ) : (
              <div className="flex gap-2">
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Type a change request..." 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                />
                <Button variant="primary" onClick={handleAddComment} className="px-3">
                  <Send size={16} />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewPortal;

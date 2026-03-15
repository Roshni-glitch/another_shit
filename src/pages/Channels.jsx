import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Plus, Hash, UserPlus, Settings, Send, Lock } from 'lucide-react';
import './Channels.css';

const Channels = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeChannel, setActiveChannel] = useState('1');
  
  const [channels] = useState([
    { id: '1', name: 'general', type: 'public', members: 5 },
    { id: '2', name: 'video-editors', type: 'private', members: 2 },
    { id: '3', name: 'client-acme', type: 'external', members: 3 },
  ]);

  const [messages] = useState([
    { id: 1, author: 'System Owner', time: '10:45 AM', text: 'Hey team, the Q3 promo is ready for review.', channelId: '1' },
    { id: 2, author: 'Jane Doe', time: '10:47 AM', text: 'Awesome, I will take a look at the color grading now.', channelId: '1' },
    { id: 3, author: 'Jane Doe', time: '11:20 AM', text: 'Are we using the new graphics package for this one?', channelId: '2' },
  ]);

  return (
    <div className="channels-layout animate-fade-in">
      {/* Channels Sidebar */}
      <div className="channels-sidebar glass-panel">
        <div className="channels-header flex-between p-4 border-b">
          <h2 className="text-lg m-0 text-white font-medium">Channels</h2>
          <button className="icon-btn text-blue" onClick={() => setIsModalOpen(true)}><Plus size={18} /></button>
        </div>
        
        <div className="channels-list p-2">
          {channels.map(ch => (
            <button 
              key={ch.id} 
              className={`channel-item ${activeChannel === ch.id ? 'active' : ''}`}
              onClick={() => setActiveChannel(ch.id)}
            >
              {ch.type === 'private' ? <Lock size={16} className="text-warning"/> : <Hash size={16} className="text-secondary"/>}
              <span className="flex-1 text-left truncate">{ch.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-area glass-panel">
        <div className="chat-header flex-between p-4 border-b">
          <div className="flex-center gap-2">
            <Hash size={20} className="text-muted" />
            <h2 className="text-lg m-0 text-white font-medium">{channels.find(c => c.id === activeChannel)?.name}</h2>
          </div>
          <div className="flex-center gap-2">
            <Button variant="ghost" size="sm" icon={UserPlus}>Add Member</Button>
            <button className="icon-btn text-muted"><Settings size={18} /></button>
          </div>
        </div>

        <div className="chat-messages p-6">
          {messages.filter(m => m.channelId === activeChannel).map(msg => (
            <div key={msg.id} className="message-item mb-4">
              <div className="message-avatar">{msg.author.substring(0,2).toUpperCase()}</div>
              <div className="message-content">
                <div className="message-meta">
                  <span className="author-name font-medium">{msg.author}</span>
                  <span className="message-time text-xs text-muted">{msg.time}</span>
                </div>
                <div className="message-text text-sm">{msg.text}</div>
              </div>
            </div>
          ))}
          {messages.filter(m => m.channelId === activeChannel).length === 0 && (
            <div className="text-muted text-center mt-10 text-sm">No messages yet. Start the conversation!</div>
          )}
        </div>

        <div className="chat-input-area p-4 border-t">
          <div className="chat-input-wrapper">
            <input type="text" placeholder={`Message #${channels.find(c => c.id === activeChannel)?.name}`} />
            <Button size="sm" className="px-3 rounded-md mr-1"><Send size={16} /></Button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Channel"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>Create</Button>
          </>
        }
      >
        <div className="flex-col gap-4">
          <Input label="Channel Name" placeholder="e.g. project-alpha" icon={Hash} />
          
          <div className="input-wrapper">
            <label className="input-label">Privacy / Access Control</label>
            <select className="input-field">
              <option>Public (Entire Team)</option>
              <option>Private (Selected Roles/Members)</option>
              <option>External (Include Clients)</option>
            </select>
          </div>

          <p className="text-xs text-muted mt-2">Owner controls who can see and participate in this channel.</p>
        </div>
      </Modal>
    </div>
  );
};

export default Channels;

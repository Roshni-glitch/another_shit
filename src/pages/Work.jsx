import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Plus, Clock, PlayCircle, CheckCircle2, MoreVertical } from 'lucide-react';
import './Work.css';

const Work = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Edit VLOG #45', client: 'Acme Corp', status: 'Pending', dueDate: 'Oct 25, 2026' },
    { id: 2, title: 'Thumbnails + Teaser', client: 'TechFlow', status: 'In Progress', dueDate: 'Oct 22, 2026' },
    { id: 3, title: 'Podcast Ep 12 Coloring', client: 'Gaming Channel Lead', status: 'Done', dueDate: 'Oct 20, 2026' },
  ]);

  const StatusIcon = ({ status }) => {
    if(status === 'Pending') return <Clock size={16} className="text-orange" />;
    if(status === 'In Progress') return <PlayCircle size={16} className="text-blue" />;
    return <CheckCircle2 size={16} className="text-green" />;
  };

  return (
    <div className="work-container animate-fade-in">
      <div className="page-header flex-between mb-8">
        <div>
          <h1>Work & Projects</h1>
          <p>Track pending, in-progress, and completed deliverables.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={Plus}>Add Task</Button>
      </div>

      <div className="work-columns">
        {['Pending', 'In Progress', 'Done'].map(columnStatus => (
          <div key={columnStatus} className="work-col glass-panel">
            <div className="work-col-header flex-between">
              <h3 className="flex-center gap-2 m-0 text-white font-medium">
                <StatusIcon status={columnStatus} />
                {columnStatus}
              </h3>
              <span className="task-count">
                {tasks.filter(t => t.status === columnStatus).length}
              </span>
            </div>
            
            <div className="task-list">
              {tasks.filter(t => t.status === columnStatus).map(task => (
                <div key={task.id} className="task-card">
                  <div className="flex-between mb-2">
                    <span className="text-xs text-muted font-medium uppercase tracking-wide">{task.client}</span>
                    <button className="icon-btn text-muted" aria-label="options"><MoreVertical size={14}/></button>
                  </div>
                  <h4 className="text-white mb-3 text-sm font-medium">{task.title}</h4>
                  <div className="flex-between">
                    <span className="text-xs text-secondary flex-center gap-1 font-medium">
                      <Clock size={12}/> {task.dueDate}
                    </span>
                    <div className="avatar-micro" title="Assigned to Owner">PX</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Task"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>Save Task</Button>
          </>
        }
      >
        <div className="flex-col gap-4">
          <Input label="Task Title" placeholder="e.g. Edit Q3 Overview Video" />
          <div className="input-wrapper">
            <label className="input-label">Client</label>
            <select className="input-field">
              <option>Acme Corp</option>
              <option>TechFlow</option>
            </select>
          </div>
          <div className="input-wrapper">
            <label className="input-label">Status</label>
            <select className="input-field">
              <option>Pending</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>
          <Input label="Due Date" type="date" />
        </div>
      </Modal>
    </div>
  );
};

export default Work;

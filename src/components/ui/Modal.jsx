import React from 'react';
import { X } from 'lucide-react';

export const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer,
  maxWidth = '500px'
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay flex-center animate-fade-in">
      <div className="modal-content glass-panel" style={{ maxWidth, width: '100%' }}>
        <div className="modal-header flex-between">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <div className="modal-body">
          {children}
        </div>
        
        {footer && (
          <div className="modal-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

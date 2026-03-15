import React from 'react';
import { cn } from './Button';

export const Input = React.forwardRef(({ 
  label, 
  error, 
  className, 
  wrapperClassName,
  icon: Icon,
  ...props 
}, ref) => {
  return (
    <div className={cn('input-wrapper', wrapperClassName)}>
      {label && <label className="input-label">{label}</label>}
      <div className="input-container">
        {Icon && (
          <div className="input-icon">
            <Icon size={18} />
          </div>
        )}
        <input 
          ref={ref}
          className={cn(
            'input-field',
            Icon && 'has-icon',
            error && 'input-error',
            className
          )}
          {...props}
        />
      </div>
      {error && <span className="error-text">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';

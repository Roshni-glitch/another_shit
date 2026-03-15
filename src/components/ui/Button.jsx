import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import './ui.css';

// Utility for merging tailwind-like classes if we use them, otherwise just joins
export const cn = (...inputs) => {
  return twMerge(clsx(inputs));
};

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className, 
  icon: Icon,
  ...props 
}) => {
  return (
    <button 
      className={cn(
        'btn',
        `btn-${variant}`,
        `btn-${size}`,
        className
      )}
      {...props}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : 18} />}
      {children}
    </button>
  );
};

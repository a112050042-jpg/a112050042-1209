import React from 'react';

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  inset?: boolean;
}

export const NeumorphicBox: React.FC<Props> = ({ children, onClick, className = '', inset = false }) => {
  const shadowClass = inset ? 'shadow-neu-pressed' : 'shadow-neu-flat';
  
  return (
    <div 
      onClick={onClick}
      className={`bg-neu-base rounded-2xl ${shadowClass} transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

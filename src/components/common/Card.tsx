import React from 'react';

interface CardProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  elevated?: boolean;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  action,
  elevated = false,
  children,
  className = '',
  id,
}) => {
  return (
    <div className={`gv-card ${elevated ? 'elevated' : ''} ${className}`} id={id}>
      {(title || action) && (
        <div className="gv-card-header">
          <div>
            {title && <div className="gv-card-title">{title}</div>}
            {subtitle && <div className="gv-card-subtitle">{subtitle}</div>}
          </div>
          {action && <div className="gv-card-action">{action}</div>}
        </div>
      )}
      <div className="gv-card-body">{children}</div>
    </div>
  );
};

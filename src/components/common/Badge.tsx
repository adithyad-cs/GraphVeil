import React from 'react';
import { AnomalyPriority } from '../../types/ml';

interface BadgeProps {
  variant?: 'high' | 'elevated' | 'moderate' | 'low' | 'neutral' | 'cyan';
  priority?: AnomalyPriority;
  children: React.ReactNode;
  showDot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant,
  priority,
  children,
  showDot = true,
  className = '',
}) => {
  let effectiveVariant = variant;
  if (!effectiveVariant && priority) {
    switch (priority) {
      case 'HIGH': effectiveVariant = 'high'; break;
      case 'ELEVATED': effectiveVariant = 'elevated'; break;
      case 'MODERATE': effectiveVariant = 'moderate'; break;
      case 'LOW': effectiveVariant = 'low'; break;
    }
  }

  const badgeClass = `badge badge-${effectiveVariant || 'neutral'} ${className}`;

  return (
    <span className={badgeClass}>
      {showDot && <span className="badge-dot" />}
      {children}
    </span>
  );
};

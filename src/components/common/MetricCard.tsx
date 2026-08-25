import React from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  isSuspicious?: boolean;
  footer?: string;
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  unit,
  trend,
  trendDirection,
  isSuspicious,
  footer,
  icon,
}) => {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <span>{label}</span>
        {icon && <span className="text-secondary">{icon}</span>}
      </div>

      <div className="metric-value-container">
        <span className="metric-value">{value}</span>
        {unit && <span className="text-muted font-mono" style={{ fontSize: '13px' }}>{unit}</span>}
      </div>

      {(trend || footer) && (
        <div className="flex-row items-center justify-between" style={{ marginTop: '4px' }}>
          {trend && (
            <span
              className={`metric-trend ${
                isSuspicious
                  ? 'text-danger'
                  : trendDirection === 'up'
                  ? 'text-cyan'
                  : 'text-muted'
              }`}
            >
              {trend}
            </span>
          )}
          {footer && <span className="metric-footer">{footer}</span>}
        </div>
      )}
    </div>
  );
};

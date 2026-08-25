import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface DisclaimerBannerProps {
  customText?: string;
  className?: string;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({
  customText,
  className = '',
}) => {
  return (
    <div className={`disclaimer-banner ${className}`}>
      <ShieldAlert size={16} className="disclaimer-icon" />
      <span>
        {customText ||
          'GraphVeil identifies patterns that may warrant further investigation. An anomaly score is not a determination of fraud or wrongdoing.'}
      </span>
    </div>
  );
};

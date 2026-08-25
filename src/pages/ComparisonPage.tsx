import React from 'react';
import { GitCompare } from 'lucide-react';
import { CorporateCluster } from '../types/investigation';
import { ClusterComparisonView } from '../components/workspace/ClusterComparisonView';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

interface ComparisonPageProps {
  clusters: CorporateCluster[];
}

export const ComparisonPage: React.FC<ComparisonPageProps> = ({ clusters }) => {
  return (
    <div className="page-content-padding" style={{ gap: '12px' }}>
      <div>
        <h1 className="page-title">
          <GitCompare size={18} color="var(--accent-cyan)" />
          <span>Hard-Negative Corporate Benchmark Comparison</span>
        </h1>
        <p className="page-subtitle">
          Directly evaluate why GraphVeil prioritizes suspicious shell networks without false-flagging legitimate holding companies or franchise groups.
        </p>
      </div>

      <DisclaimerBanner />

      <ClusterComparisonView
        clusters={clusters}
        defaultLeftId="cluster-chimera"
        defaultRightId="cluster-apex"
      />
    </div>
  );
};

import React, { useState } from 'react';
import { Network as NetworkIcon } from 'lucide-react';
import { CorporateCluster } from '../types/investigation';
import { NetworkGraph } from '../components/network/NetworkGraph';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { buildCytoscapeElements, buildMultiClusterGraph } from '../services/graph/graphBuilder';

interface NetworkPageProps {
  clusters: CorporateCluster[];
  selectedCluster: CorporateCluster;
  onSelectCluster?: (clusterId: string) => void;
}

export const NetworkPage: React.FC<NetworkPageProps> = ({
  clusters,
  selectedCluster,
}) => {
  const [viewMode, setViewMode] = useState<'SINGLE_CLUSTER' | 'ALL_CLUSTERS'>('SINGLE_CLUSTER');

  const graphElements =
    viewMode === 'SINGLE_CLUSTER'
      ? buildCytoscapeElements(selectedCluster)
      : buildMultiClusterGraph(clusters);

  return (
    <div className="page-content-padding" style={{ height: 'calc(100vh - 52px)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">
            <NetworkIcon size={18} color="var(--accent-cyan)" />
            <span>Corporate Network & Bipartite Topology Explorer</span>
          </h1>
          <p className="page-subtitle">
            Interactive graph visualization of companies, shared directors, registered address hubs, and circular fund transfers.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="gv-tabs">
          <button
            className={`gv-tab-item ${viewMode === 'SINGLE_CLUSTER' ? 'active' : ''}`}
            onClick={() => setViewMode('SINGLE_CLUSTER')}
          >
            <span>Active Case: {selectedCluster.name}</span>
          </button>
          <button
            className={`gv-tab-item ${viewMode === 'ALL_CLUSTERS' ? 'active' : ''}`}
            onClick={() => setViewMode('ALL_CLUSTERS')}
          >
            <span>Multi-Cluster Graph ({clusters.length} Cases)</span>
          </button>
        </div>
      </div>

      <DisclaimerBanner />

      {/* Main Graph Canvas */}
      <div style={{ flex: 1, minHeight: '480px', display: 'flex', flexDirection: 'column' }}>
        <NetworkGraph
          elements={graphElements}
          height="100%"
          showInspectorDrawer={true}
        />
      </div>
    </div>
  );
};

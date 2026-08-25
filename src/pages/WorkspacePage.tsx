import React, { useState } from 'react';
import {
  SearchCode,
  Network as NetworkIcon,
  CalendarClock,
  Building2,
  ArrowRightLeft,
  FileText,
  ShieldAlert,
  GitCompare,
  CheckCircle2,
} from 'lucide-react';
import { CorporateCluster } from '../types/investigation';
import { NetworkGraph } from '../components/network/NetworkGraph';
import { LifecycleTimeline } from '../components/timeline/LifecycleTimeline';
import { AnomalyScorecard } from '../components/workspace/AnomalyScorecard';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { buildCytoscapeElements } from '../services/graph/graphBuilder';
import { NavTabId } from '../components/layout/Sidebar';

interface WorkspacePageProps {
  clusters: CorporateCluster[];
  selectedCluster: CorporateCluster;
  onSelectCluster: (clusterId: string) => void;
  onNavigate: (tab: NavTabId) => void;
}

export const WorkspacePage: React.FC<WorkspacePageProps> = ({
  clusters,
  selectedCluster,
  onSelectCluster,
  onNavigate,
}) => {
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'anomaly' | 'timeline' | 'entities' | 'transactions'>('anomaly');
  const [selectedNodeId, setSelectedNodeId] = useState<string | undefined>(undefined);

  const graphElements = buildCytoscapeElements(selectedCluster);

  return (
    <div className="page-content-padding" style={{ gap: '12px' }}>
      {/* Top Workspace Case Header Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--bg-surface)',
          padding: '10px 16px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <SearchCode size={18} color="var(--accent-cyan)" />
            <select
              value={selectedCluster.id}
              onChange={(e) => onSelectCluster(e.target.value)}
              className="gv-input"
              style={{ fontSize: '13px', fontWeight: 700, padding: '4px 8px' }}
            >
              {clusters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} [{c.priority}]
                </option>
              ))}
            </select>
          </div>

          <Badge priority={selectedCluster.priority}>
            {selectedCluster.priority} PRIORITY
          </Badge>

          {selectedCluster.isHardNegativeBenchmark && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 8px',
                borderRadius: 'var(--radius-xs)',
                fontSize: '10px',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                background: 'var(--risk-low-bg)',
                color: 'var(--risk-low)',
                border: '1px solid var(--risk-low-border)',
              }}
            >
              <CheckCircle2 size={12} />
              <span>Hard-Negative Benchmark (Legitimate)</span>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Button
            variant="secondary"
            size="sm"
            icon={<GitCompare size={13} />}
            onClick={() => onNavigate('comparison')}
          >
            Compare Benchmark
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={<FileText size={13} />}
            onClick={() => onNavigate('report')}
          >
            Generate Dossier Report
          </Button>
        </div>
      </div>

      <DisclaimerBanner />

      {/* Master Workspace Dual-Pane Terminal Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.25fr 1fr',
          gap: '12px',
          minHeight: '620px',
        }}
      >
        {/* Left Pane: Interactive Graph Canvas */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '12px',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <NetworkIcon size={14} color="var(--accent-cyan)" />
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Bipartite Relationship Topology
              </span>
            </div>
            <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
              {selectedCluster.companies.length} Companies • {selectedCluster.directors.length} Directors • {selectedCluster.addresses.length} Addresses
            </span>
          </div>

          <div style={{ flex: 1, minHeight: '520px', position: 'relative' }}>
            <NetworkGraph
              elements={graphElements}
              selectedNodeId={selectedNodeId}
              onSelectNode={(node) => setSelectedNodeId(node.id)}
            />
          </div>
        </div>

        {/* Right Pane: Multi-Tab Investigation Details */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
            gap: '12px',
            overflowY: 'auto',
            maxHeight: '740px',
          }}
        >
          {/* Tab Navigation Header */}
          <div className="gv-tabs">
            <button
              className={`gv-tab-item ${activeWorkspaceTab === 'anomaly' ? 'active' : ''}`}
              onClick={() => setActiveWorkspaceTab('anomaly')}
            >
              <ShieldAlert size={13} />
              <span>Anomaly Explanation</span>
            </button>
            <button
              className={`gv-tab-item ${activeWorkspaceTab === 'timeline' ? 'active' : ''}`}
              onClick={() => setActiveWorkspaceTab('timeline')}
            >
              <CalendarClock size={13} />
              <span>Lifecycle Timeline</span>
            </button>
            <button
              className={`gv-tab-item ${activeWorkspaceTab === 'entities' ? 'active' : ''}`}
              onClick={() => setActiveWorkspaceTab('entities')}
            >
              <Building2 size={13} />
              <span>Entities ({selectedCluster.companies.length})</span>
            </button>
            <button
              className={`gv-tab-item ${activeWorkspaceTab === 'transactions' ? 'active' : ''}`}
              onClick={() => setActiveWorkspaceTab('transactions')}
            >
              <ArrowRightLeft size={13} />
              <span>Transactions ({selectedCluster.transactions.length})</span>
            </button>
          </div>

          {/* Tab 1: Anomaly Scorecard & Attribution */}
          {activeWorkspaceTab === 'anomaly' && (
            <AnomalyScorecard
              explanation={selectedCluster.explanation}
              clusterName={selectedCluster.name}
            />
          )}

          {/* Tab 2: Synchronized Lifecycle Timeline */}
          {activeWorkspaceTab === 'timeline' && (
            <LifecycleTimeline cluster={selectedCluster} />
          )}

          {/* Tab 3: Entities & Directors Table */}
          {activeWorkspaceTab === 'entities' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="gv-table-container">
                <table className="gv-table">
                  <thead>
                    <tr>
                      <th>Company Name</th>
                      <th>Status</th>
                      <th>Inc. Date</th>
                      <th>Dormancy Period</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedCluster.companies.map((comp) => (
                      <tr
                        key={comp.id}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedNodeId(comp.id)}
                      >
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{comp.name}</div>
                          <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>{comp.registrationNumber}</div>
                        </td>
                        <td>
                          <Badge variant={comp.status === 'ACTIVE' ? 'low' : comp.status === 'DISSOLVED' ? 'high' : 'moderate'}>
                            {comp.status}
                          </Badge>
                        </td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{comp.incorporationDate}</td>
                        <td>
                          {comp.dormancyPeriods.length > 0 ? (
                            <span style={{ color: 'var(--risk-moderate)', fontWeight: 600, fontSize: '11px' }}>
                              {comp.dormancyPeriods[0].durationMonths} mo (Awakened {comp.reactivationDate})
                            </span>
                          ) : (
                            <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>Continuous Active</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Directors List */}
              <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Directorships & Officers
              </div>
              <div className="gv-table-container">
                <table className="gv-table">
                  <thead>
                    <tr>
                      <th>Director Name</th>
                      <th>Directorships</th>
                      <th>Nominee Evaluation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedCluster.directors.map((dir) => (
                      <tr
                        key={dir.id}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedNodeId(dir.id)}
                      >
                        <td style={{ fontWeight: 600 }}>{dir.name}</td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{dir.totalDirectorships}</td>
                        <td>
                          {dir.isNomineeSuspect ? (
                            <Badge variant="high">Nominee Suspect</Badge>
                          ) : (
                            <Badge variant="low">Standard Officer</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 4: Transactions Ledger */}
          {activeWorkspaceTab === 'transactions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="gv-table-container">
                <table className="gv-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Flow Type</th>
                      <th>Amount (USD)</th>
                      <th>Trajectory</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedCluster.transactions.map((tx) => (
                      <tr key={tx.id}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                          {tx.timestamp.split('T')[0]}
                        </td>
                        <td>
                          <Badge variant="neutral">{tx.type}</Badge>
                        </td>
                        <td style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
                          ${tx.amountUsd.toLocaleString()}
                        </td>
                        <td>
                          {tx.isRoundTripCandidate ? (
                            <Badge variant="high">Circular Loop (89%)</Badge>
                          ) : (
                            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Directional Flow</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

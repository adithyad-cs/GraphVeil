import React from 'react';
import { CalendarClock, AlertTriangle, Clock, Activity } from 'lucide-react';
import { CorporateCluster } from '../types/investigation';
import { LifecycleTimeline } from '../components/timeline/LifecycleTimeline';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

interface TimelinePageProps {
  selectedCluster: CorporateCluster;
  clusters: CorporateCluster[];
  onSelectCluster: (id: string) => void;
}

export const TimelinePage: React.FC<TimelinePageProps> = ({
  selectedCluster,
  clusters,
  onSelectCluster,
}) => {
  return (
    <div className="page-content-padding" style={{ gap: '12px' }}>
      {/* Page Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">
            <CalendarClock size={18} color="var(--accent-cyan)" />
            <span>Entity Lifecycle & Coordinated Timing Analysis</span>
          </h1>
          <p className="page-subtitle">
            Inspect historic dormancy intervals, synchronized awakening windows, and post-reactivation velocity.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.06em' }}>
            Inspect Case:
          </span>
          <select
            value={selectedCluster.id}
            onChange={(e) => onSelectCluster(e.target.value)}
            className="gv-input"
            style={{ fontSize: '11px', fontWeight: 600 }}
          >
            {clusters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} [{c.priority}]
              </option>
            ))}
          </select>
        </div>
      </div>

      <DisclaimerBanner />

      {/* Main Multi-Track Timeline Component */}
      <LifecycleTimeline cluster={selectedCluster} />

      {/* Temporal Dynamics Diagnostic Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {/* Card 1 */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={14} color="var(--accent-cyan)" />
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Dormancy Interval Metrics
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Mean Dormancy Duration:</span>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {selectedCluster.featureVector.meanDormancyDurationDays} days
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Dormant Company Ratio:</span>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {(selectedCluster.featureVector.dormancyRatio * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={14} color="var(--accent-indigo)" />
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Awakening Synchronicity
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Reactivation Window Span:</span>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {selectedCluster.featureVector.reactivationWindowSpanDays > 0
                  ? `${selectedCluster.featureVector.reactivationWindowSpanDays} days`
                  : 'N/A (Continuous)'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Synchronicity Index:</span>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
                {(selectedCluster.featureVector.lifecycleSynchronicityScore * 100).toFixed(0)}% (99th %ile)
              </span>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlertTriangle size={14} color={selectedCluster.priority === 'HIGH' ? 'var(--risk-high)' : 'var(--risk-low)'} />
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Post-Wake Burst Dynamics
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Delay from Wake to First TX:</span>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {selectedCluster.featureVector.postReactivationTxDelayDays < 900
                  ? `${selectedCluster.featureVector.postReactivationTxDelayDays} days`
                  : 'Normal'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Round-Trip Flow Concentration:</span>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: selectedCluster.featureVector.roundTripFlowRatio > 0.3 ? 'var(--risk-high)' : 'inherit' }}>
                {(selectedCluster.featureVector.roundTripFlowRatio * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

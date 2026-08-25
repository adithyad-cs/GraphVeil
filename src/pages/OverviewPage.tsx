import React from 'react';
import {
  ShieldAlert,
  ArrowRight,
  Sparkles,
  GitFork,
  CheckCircle2,
  CalendarClock,
  ArrowRightLeft,
  Building2,
  FileSearch,
} from 'lucide-react';
import { CorporateCluster } from '../types/investigation';
import { Badge } from '../components/common/Badge';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { NavTabId } from '../components/layout/Sidebar';

interface OverviewPageProps {
  clusters: CorporateCluster[];
  onSelectCluster: (clusterId: string) => void;
  onNavigate: (tab: NavTabId) => void;
  onStartJudgeDemo: () => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  clusters,
  onSelectCluster,
  onNavigate,
  onStartJudgeDemo,
}) => {
  const highRiskClusters = clusters.filter((c) => c.priority === 'HIGH');
  const hardNegativeClusters = clusters.filter((c) => c.isHardNegativeBenchmark);
  const totalTransactions = clusters.reduce((sum, c) => sum + c.transactions.length, 0);
  const totalVolumeUsd = clusters.reduce((sum, c) => sum + c.featureVector.totalTransactionVolumeUsd, 0);

  // Primary Hero Case
  const chimeraCluster = clusters.find((c) => c.id === 'cluster-chimera') || clusters[0];

  return (
    <div className="page-content-padding" style={{ gap: '14px' }}>
      {/* Top Telemetry & Screening Summary Strip */}
      <div className="telemetry-ribbon">
        <div className="telemetry-item">
          <FileSearch size={16} color="var(--accent-cyan)" />
          <div>
            <div className="telemetry-label">Active Cases Screened</div>
            <div className="telemetry-value">{clusters.length} Corporate Groups</div>
          </div>
        </div>

        <div className="telemetry-item">
          <ShieldAlert size={16} color="var(--risk-high)" />
          <div>
            <div className="telemetry-label">High Priority Anomalies</div>
            <div className="telemetry-value" style={{ color: 'var(--risk-high)' }}>
              {highRiskClusters.length} Require Review
            </div>
          </div>
        </div>

        <div className="telemetry-item">
          <CheckCircle2 size={16} color="var(--risk-low)" />
          <div>
            <div className="telemetry-label">Hard-Negative Benchmarks</div>
            <div className="telemetry-value" style={{ color: 'var(--risk-low)' }}>
              {hardNegativeClusters.length} Verified Legitimate
            </div>
          </div>
        </div>

        <div className="telemetry-item">
          <GitFork size={16} color="var(--accent-cyan)" />
          <div>
            <div className="telemetry-label">Engineered Signal Space</div>
            <div className="telemetry-value">14 Dimensions</div>
          </div>
        </div>

        <div className="telemetry-item" style={{ borderRight: 'none' }}>
          <div>
            <div className="telemetry-label">Total Capital Analyzed</div>
            <div className="telemetry-value">
              ${(totalVolumeUsd / 1000000).toFixed(1)}M USD ({totalTransactions} TXs)
            </div>
          </div>
        </div>
      </div>

      {/* Hero Investigation Command Deck: Project Chimera */}
      <div
        style={{
          background: 'linear-gradient(135deg, #101624 0%, #151D2E 100%)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: 'var(--shadow-md)',
          position: 'relative',
        }}
      >
        {/* Hero Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                style={{
                  background: 'var(--risk-high-bg)',
                  color: 'var(--risk-high)',
                  border: '1px solid var(--risk-high-border)',
                  borderRadius: 'var(--radius-xs)',
                  padding: '2px 6px',
                  fontSize: '10px',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                PRIMARY CASE TARGET • {chimeraCluster.codeName}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                REF: GV-2024-CHIMERA
              </span>
            </div>
            <h1
              style={{
                fontSize: '18px',
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              {chimeraCluster.name}
            </h1>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px', maxWidth: '720px', lineHeight: 1.5 }}>
              4 dormant shells reactivated in unison across an 18-day window, sharing a virtual mailbox and nominee director, followed by rapid circular fund routing ($5.44M in 8 days).
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 14px',
                textAlign: 'right',
              }}
            >
              <div style={{ fontSize: '9px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700 }}>
                Anomaly Score
              </div>
              <div style={{ fontSize: '18px', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--risk-high)' }}>
                {Math.round(chimeraCluster.anomalyScore * 100)} / 100
              </div>
            </div>

            <button
              className="btn btn-primary"
              onClick={onStartJudgeDemo}
              style={{ fontWeight: 600, gap: '6px' }}
            >
              <Sparkles size={14} />
              <span>Judge Walkthrough (9 Steps)</span>
            </button>
          </div>
        </div>

        {/* 4-Stage Coordinated Sequence Forensic Stepper */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '10px',
            background: 'var(--bg-primary)',
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {/* Step 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', fontWeight: 700, color: 'var(--entity-company)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              <Building2 size={12} />
              <span>1. Staggered Creation</span>
            </div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)' }}>
              4 Shell Companies
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
              Incorporated 2021-2022 (SG-Registry)
            </div>
          </div>

          {/* Step 2 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', borderLeft: '1px solid var(--border-subtle)', paddingLeft: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', fontWeight: 700, color: 'var(--risk-moderate)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              <CalendarClock size={12} />
              <span>2. Prolonged Dormancy</span>
            </div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)' }}>
              685 Days Inactive
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
              Shelf-company stockpiling signature
            </div>
          </div>

          {/* Step 3 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', borderLeft: '1px solid var(--border-subtle)', paddingLeft: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', fontWeight: 700, color: 'var(--accent-cyan)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              <Sparkles size={12} />
              <span>3. Synchronous Wake</span>
            </div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)' }}>
              18-Day Window
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
              94% Synchronicity score (99th %ile)
            </div>
          </div>

          {/* Step 4 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', borderLeft: '1px solid var(--border-subtle)', paddingLeft: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', fontWeight: 700, color: 'var(--risk-high)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              <ArrowRightLeft size={12} />
              <span>4. Cyclical Flow</span>
            </div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)' }}>
              $5.44M in 8 Days
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
              89% Round-trip layering loop
            </div>
          </div>
        </div>

        {/* Action Trigger Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                onSelectCluster('cluster-chimera');
                onNavigate('workspace');
              }}
            >
              <span>Inspect in Workspace</span>
              <ArrowRight size={13} />
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                onSelectCluster('cluster-chimera');
                onNavigate('timeline');
              }}
            >
              <span>View Synchronized Timeline</span>
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('comparison')}
            >
              <span>Compare with Legitimate Group</span>
            </button>
          </div>

          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
            Unsupervised Isolation Forest Engine: Outlier Depth = 2.1 (p &lt; 0.001)
          </div>
        </div>
      </div>

      <DisclaimerBanner />

      {/* Two-Column Section: Active Case Queue & Investigative Differentiation */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '14px' }}>
        {/* Prioritized Case Triage Queue */}
        <div className="gv-panel">
          <div className="gv-panel-header">
            <div>
              <div className="gv-panel-title">
                <ShieldAlert size={15} color="var(--risk-high)" />
                <span>Prioritized Corporate Case Queue</span>
              </div>
              <div className="gv-panel-subtitle">
                Ranked by multi-dimensional Isolation Forest anomaly scoring
              </div>
            </div>

            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('comparison')}
            >
              Compare Benchmark
            </button>
          </div>

          <div className="gv-table-container">
            <table className="gv-table">
              <thead>
                <tr>
                  <th>Corporate Network</th>
                  <th>Priority</th>
                  <th>Score</th>
                  <th>Primary Outlier Signal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {clusters.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</div>
                      <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                        {c.companies.length} Cos • {c.directors.length} Dirs • {c.addresses.length} Addrs
                      </div>
                    </td>
                    <td>
                      <Badge priority={c.priority}>{c.priority}</Badge>
                    </td>
                    <td>
                      <span
                        style={{
                          fontWeight: 700,
                          fontFamily: 'var(--font-mono)',
                          color:
                            c.priority === 'HIGH'
                              ? 'var(--risk-high)'
                              : c.priority === 'LOW'
                              ? 'var(--risk-low)'
                              : 'var(--risk-moderate)',
                        }}
                      >
                        {Math.round(c.anomalyScore * 100)}
                      </span>
                    </td>
                    <td style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                      {c.isHardNegativeBenchmark
                        ? 'Verified Conventional Structure'
                        : c.explanation.topFeatureContributions[0]?.featureLabel || 'Coordinated Timing'}
                    </td>
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '3px 7px' }}
                        onClick={() => {
                          onSelectCluster(c.id);
                          onNavigate('workspace');
                        }}
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Forensic Innovation & Hard-Negative Defense Panel */}
        <div className="gv-panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="gv-panel-header" style={{ marginBottom: '6px' }}>
            <div>
              <div className="gv-panel-title">
                <GitFork size={15} color="var(--accent-cyan)" />
                <span>Forensic Multi-Modal Intelligence</span>
              </div>
              <div className="gv-panel-subtitle">Why traditional single-company KYC fails</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '11px' }}>
            <div
              style={{
                background: 'var(--bg-primary)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '2px' }}>
                Single-Entity Static Audit (Blind Spot)
              </div>
              <div style={{ color: 'var(--text-tertiary)', lineHeight: 1.4 }}>
                Shell companies disperse activity across separate jurisdictions. In isolation, each company exhibits standard filings and normal transactions.
              </div>
            </div>

            <div
              style={{
                background: 'var(--accent-cyan-bg)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(14, 165, 233, 0.3)',
              }}
            >
              <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '2px' }}>
                GraphVeil Temporal Multi-Entity Fusion
              </div>
              <div style={{ color: 'var(--text-primary)', lineHeight: 1.4 }}>
                Simultaneously correlates <strong>Topology Hubs</strong> + <strong>Dormancy Lifecycles</strong> + <strong>Post-Wake Velocity</strong> to identify coordinated networks.
              </div>
            </div>

            <div
              style={{
                background: 'var(--risk-low-bg)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--risk-low-border)',
              }}
            >
              <div style={{ fontWeight: 700, color: 'var(--risk-low)', marginBottom: '2px' }}>
                Hard-Negative Discrimination
              </div>
              <div style={{ color: 'var(--text-primary)', lineHeight: 1.4 }}>
                GraphVeil does NOT false-flag legitimate corporate holding companies (e.g. Apex Retail) or franchise networks that legitimately share directors and commercial headquarters.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

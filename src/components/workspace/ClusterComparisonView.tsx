import React, { useState } from 'react';
import { GitCompare, CheckCircle2, ShieldAlert, ArrowRight, ShieldCheck } from 'lucide-react';
import { CorporateCluster } from '../../types/investigation';

interface ClusterComparisonViewProps {
  clusters: CorporateCluster[];
  defaultLeftId?: string;
  defaultRightId?: string;
}

export const ClusterComparisonView: React.FC<ClusterComparisonViewProps> = ({
  clusters,
  defaultLeftId = 'cluster-chimera',
  defaultRightId = 'cluster-apex',
}) => {
  const [leftId, setLeftId] = useState<string>(defaultLeftId);
  const [rightId, setRightId] = useState<string>(defaultRightId);

  const leftCluster = clusters.find((c) => c.id === leftId) || clusters[0];
  const rightCluster = clusters.find((c) => c.id === rightId) || clusters[1];

  const comparisonRows: {
    label: string;
    category: string;
    leftVal: string | number;
    rightVal: string | number;
    leftIsAnomalous: boolean;
    rightIsAnomalous: boolean;
  }[] = [
    {
      label: 'Investigation Priority',
      category: 'Overall Risk',
      leftVal: leftCluster.priority,
      rightVal: rightCluster.priority,
      leftIsAnomalous: leftCluster.priority === 'HIGH',
      rightIsAnomalous: rightCluster.priority === 'HIGH',
    },
    {
      label: 'Anomaly Score (Index)',
      category: 'Overall Risk',
      leftVal: `${Math.round(leftCluster.anomalyScore * 100)} / 100`,
      rightVal: `${Math.round(rightCluster.anomalyScore * 100)} / 100`,
      leftIsAnomalous: leftCluster.anomalyScore > 0.6,
      rightIsAnomalous: rightCluster.anomalyScore > 0.6,
    },
    {
      label: 'Mean Dormancy Duration',
      category: 'Lifecycle Timing',
      leftVal: `${leftCluster.featureVector.meanDormancyDurationDays} days`,
      rightVal: `${rightCluster.featureVector.meanDormancyDurationDays} days (None)`,
      leftIsAnomalous: leftCluster.featureVector.meanDormancyDurationDays > 180,
      rightIsAnomalous: rightCluster.featureVector.meanDormancyDurationDays > 180,
    },
    {
      label: 'Reactivation Window Span',
      category: 'Lifecycle Timing',
      leftVal: leftCluster.featureVector.reactivationWindowSpanDays > 0 ? `${leftCluster.featureVector.reactivationWindowSpanDays} days` : 'N/A',
      rightVal: rightCluster.featureVector.reactivationWindowSpanDays > 0 ? `${rightCluster.featureVector.reactivationWindowSpanDays} days` : 'N/A (Continuous Active)',
      leftIsAnomalous: leftCluster.featureVector.reactivationWindowSpanDays > 0 && leftCluster.featureVector.reactivationWindowSpanDays <= 20,
      rightIsAnomalous: false,
    },
    {
      label: 'Reactivation Synchronicity Index',
      category: 'Lifecycle Timing',
      leftVal: `${(leftCluster.featureVector.lifecycleSynchronicityScore * 100).toFixed(0)}% (Severe)`,
      rightVal: `${(rightCluster.featureVector.lifecycleSynchronicityScore * 100).toFixed(0)}% (Organic)`,
      leftIsAnomalous: leftCluster.featureVector.lifecycleSynchronicityScore > 0.7,
      rightIsAnomalous: rightCluster.featureVector.lifecycleSynchronicityScore > 0.7,
    },
    {
      label: 'Post-Reactivation Activity Delay',
      category: 'Lifecycle Timing',
      leftVal: leftCluster.featureVector.postReactivationTxDelayDays < 900 ? `${leftCluster.featureVector.postReactivationTxDelayDays} days` : 'Normal',
      rightVal: leftCluster.featureVector.postReactivationTxDelayDays < 900 ? `${rightCluster.featureVector.postReactivationTxDelayDays} days` : 'Standard Cadence',
      leftIsAnomalous: leftCluster.featureVector.postReactivationTxDelayDays <= 14,
      rightIsAnomalous: false,
    },
    {
      label: 'Virtual / PO Box Address Ratio',
      category: 'Graph Structure',
      leftVal: `${(leftCluster.featureVector.virtualAddressRatio * 100).toFixed(0)}% (Virtual Mailbox)`,
      rightVal: `${(rightCluster.featureVector.virtualAddressRatio * 100).toFixed(0)}% (Physical HQ)`,
      leftIsAnomalous: leftCluster.featureVector.virtualAddressRatio > 0.5,
      rightIsAnomalous: rightCluster.featureVector.virtualAddressRatio > 0.5,
    },
    {
      label: 'Nominee Director Presence',
      category: 'Graph Structure',
      leftVal: leftCluster.directors.some((d) => d.isNomineeSuspect) ? 'YES (14 Filings)' : 'No',
      rightVal: rightCluster.directors.some((d) => d.isNomineeSuspect) ? 'YES' : 'No (Group Executives)',
      leftIsAnomalous: leftCluster.directors.some((d) => d.isNomineeSuspect),
      rightIsAnomalous: rightCluster.directors.some((d) => d.isNomineeSuspect),
    },
    {
      label: 'Round-Trip Cyclical Flow Ratio',
      category: 'Transaction Dynamics',
      leftVal: `${(leftCluster.featureVector.roundTripFlowRatio * 100).toFixed(0)}% (Circular Loop)`,
      rightVal: `${(rightCluster.featureVector.roundTripFlowRatio * 100).toFixed(0)}% (Linear)`,
      leftIsAnomalous: leftCluster.featureVector.roundTripFlowRatio > 0.3,
      rightIsAnomalous: rightCluster.featureVector.roundTripFlowRatio > 0.3,
    },
    {
      label: 'Transaction Burst Intensity',
      category: 'Transaction Dynamics',
      leftVal: `${leftCluster.featureVector.txBurstIntensity}x baseline (Concentrated)`,
      rightVal: `${rightCluster.featureVector.txBurstIntensity}x baseline (Commercial Cycle)`,
      leftIsAnomalous: false,
      rightIsAnomalous: false,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Control Header & Selectors */}
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GitCompare size={16} color="var(--accent-cyan)" />
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Side-by-Side Corporate Benchmark Comparison
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                Contrasting suspicious coordinated lifecycle clusters with legitimate corporate structures (hard negatives)
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            gap: '16px',
            alignItems: 'center',
            background: 'var(--bg-primary)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {/* Left Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
              Target Case
            </label>
            <select
              value={leftId}
              onChange={(e) => setLeftId(e.target.value)}
              className="gv-input"
              style={{ width: '100%', fontWeight: 600, fontSize: '11px' }}
            >
              {clusters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} [{c.priority}]
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-default)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-cyan)',
            }}
          >
            <ArrowRight size={14} />
          </div>

          {/* Right Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
              Benchmark / Comparison Target
            </label>
            <select
              value={rightId}
              onChange={(e) => setRightId(e.target.value)}
              className="gv-input"
              style={{ width: '100%', fontWeight: 600, fontSize: '11px' }}
            >
              {clusters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} {c.isHardNegativeBenchmark ? '✓ [Hard-Negative]' : `[${c.priority}]`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Comparison Matrix Table */}
      <div className="gv-table-container">
        <table className="gv-table">
          <thead>
            <tr>
              <th style={{ width: '28%' }}>Analytical Dimension</th>
              <th style={{ width: '36%', color: 'var(--accent-cyan)' }}>
                {leftCluster.name}
              </th>
              <th style={{ width: '36%', color: 'var(--accent-indigo)' }}>
                {rightCluster.name}
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, idx) => (
              <tr key={idx}>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.label}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>{row.category}</div>
                </td>
                <td
                  style={{
                    background: row.leftIsAnomalous ? 'var(--risk-high-bg)' : 'transparent',
                    borderLeft: row.leftIsAnomalous ? '3px solid var(--risk-high)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {row.leftIsAnomalous ? (
                      <ShieldAlert size={13} color="var(--risk-high)" />
                    ) : (
                      <CheckCircle2 size={13} color="var(--risk-low)" />
                    )}
                    <span
                      style={{
                        fontWeight: 600,
                        fontFamily: typeof row.leftVal === 'number' || String(row.leftVal).includes('%') || String(row.leftVal).includes('days') ? 'var(--font-mono)' : 'inherit',
                        color: row.leftIsAnomalous ? 'var(--risk-high)' : 'var(--text-primary)',
                      }}
                    >
                      {row.leftVal}
                    </span>
                  </div>
                </td>
                <td
                  style={{
                    background: row.rightIsAnomalous ? 'var(--risk-high-bg)' : 'transparent',
                    borderLeft: row.rightIsAnomalous ? '3px solid var(--risk-high)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {row.rightIsAnomalous ? (
                      <ShieldAlert size={13} color="var(--risk-high)" />
                    ) : (
                      <CheckCircle2 size={13} color="var(--risk-low)" />
                    )}
                    <span
                      style={{
                        fontWeight: 600,
                        fontFamily: typeof row.rightVal === 'number' || String(row.rightVal).includes('%') || String(row.rightVal).includes('days') ? 'var(--font-mono)' : 'inherit',
                        color: row.rightIsAnomalous ? 'var(--risk-high)' : 'var(--text-primary)',
                      }}
                    >
                      {row.rightVal}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Key Takeaway Banner */}
      <div
        style={{
          background: 'var(--accent-cyan-bg)',
          border: '1px solid rgba(14, 165, 233, 0.3)',
          borderRadius: 'var(--radius-sm)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '11px',
          color: 'var(--text-primary)',
        }}
      >
        <ShieldCheck size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
        <div>
          <span style={{ fontWeight: 700, color: 'var(--accent-cyan)', textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.05em', marginRight: '6px' }}>
            Investigative Differentiation Principle:
          </span>
          <span>
            GraphVeil differentiates legitimate parent-subsidiary governance (e.g. {rightCluster.name}) from shell network coordination (e.g. {leftCluster.name}) by fusing <strong>Topology + Dormancy Lifecycle + Circular Capital Velocity</strong>.
          </span>
        </div>
      </div>
    </div>
  );
};

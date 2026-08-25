import React from 'react';
import { ShieldAlert, CheckCircle2, TrendingUp, Layers, Activity } from 'lucide-react';
import { AnomalyExplanation } from '../../types/ml';
import { Badge } from '../common/Badge';

interface AnomalyScorecardProps {
  explanation: AnomalyExplanation;
  clusterName: string;
}

export const AnomalyScorecard: React.FC<AnomalyScorecardProps> = ({
  explanation,
  clusterName,
}) => {
  const priority = explanation.priority;
  const score = explanation.calibratedPriorityScore;

  const scoreColor =
    priority === 'HIGH'
      ? 'var(--risk-high)'
      : priority === 'ELEVATED'
      ? 'var(--risk-elevated)'
      : priority === 'MODERATE'
      ? 'var(--risk-moderate)'
      : 'var(--risk-low)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Top Anomaly Summary Header */}
      <div
        style={{
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Circular Score Gauge */}
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--bg-primary)',
              border: `3px solid ${scoreColor}`,
              boxShadow: `0 0 12px ${scoreColor}30`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: '20px',
                fontWeight: 800,
                fontFamily: 'var(--font-mono)',
                color: scoreColor,
                lineHeight: 1,
              }}
            >
              {score}
            </span>
            <span style={{ fontSize: '8px', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
              Index / 100
            </span>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Badge priority={priority}>
                Priority: {priority}
              </Badge>
              <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                Model: Isolation Forest (T=100)
              </span>
            </div>
            <div
              style={{
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginTop: '4px',
              }}
            >
              {clusterName}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.4 }}>
              {explanation.summaryNarrative}
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Breakdown: Observed Facts vs Interpretations */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {/* Empirical Observations */}
        <div
          style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <Layers size={13} color="var(--accent-cyan)" />
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Empirical Facts (Observed)
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {explanation.empiricalObservations.map((obs, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  fontSize: '11px',
                  color: 'var(--text-primary)',
                  background: 'var(--bg-primary)',
                  padding: '7px 10px',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-subtle)',
                  lineHeight: 1.4,
                }}
              >
                <CheckCircle2 size={13} color="var(--accent-cyan)" style={{ marginTop: '1px', flexShrink: 0 }} />
                <span>{obs}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Analytical Interpretations */}
        <div
          style={{
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <Activity size={13} color="var(--accent-indigo)" />
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Analytical Risk Signals
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {explanation.analyticalInterpretations.map((interp, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  fontSize: '11px',
                  color: 'var(--text-primary)',
                  background: 'var(--bg-primary)',
                  padding: '7px 10px',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-subtle)',
                  lineHeight: 1.4,
                }}
              >
                <ShieldAlert
                  size={13}
                  color={priority === 'HIGH' ? 'var(--risk-high)' : 'var(--accent-indigo)'}
                  style={{ marginTop: '1px', flexShrink: 0 }}
                />
                <span>{interp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Attribution Weights Ledger */}
      <div
        style={{
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '12px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <TrendingUp size={14} color="var(--accent-cyan)" />
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Top Feature Contributions (Tree-Path Attribution)
            </span>
          </div>
          <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
            Additive Isolation Attribution
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {explanation.topFeatureContributions.map((fc) => (
            <div
              key={fc.featureKey}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                background: 'var(--bg-primary)',
                padding: '8px 12px',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {fc.featureLabel}
                  </span>
                  <Badge variant={fc.category === 'LIFECYCLE_TIMING' ? 'cyan' : fc.category === 'TRANSACTION_DYNAMICS' ? 'high' : 'neutral'}>
                    {fc.category}
                  </Badge>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  Contribution: <strong style={{ color: 'var(--accent-cyan)' }}>+{fc.contributionPercentage}%</strong>
                </span>
              </div>

              {/* Progress Weight Bar */}
              <div
                style={{
                  height: '4px',
                  width: '100%',
                  background: 'var(--bg-surface)',
                  borderRadius: 'var(--radius-full)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${Math.min(100, fc.contributionPercentage * 2.5)}%`,
                    background:
                      fc.isAnomalous
                        ? 'linear-gradient(90deg, #F59E0B 0%, #F43F5E 100%)'
                        : 'linear-gradient(90deg, #0EA5E9 0%, #6366F1 100%)',
                    borderRadius: 'var(--radius-full)',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-tertiary)' }}>
                <span>{fc.narrativeEvidence}</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>
                  Baseline: {fc.benchmarkAverage} {fc.benchmarkUnit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

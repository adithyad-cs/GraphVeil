import React from 'react';
import { Cpu, Layers, BarChart2, Binary } from 'lucide-react';
import { CorporateCluster } from '../types/investigation';
import { Badge } from '../components/common/Badge';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { FEATURE_KEYS, FEATURE_LABELS } from '../services/ml/featureExtractor';

interface ModelInsightsPageProps {
  clusters: CorporateCluster[];
}

export const ModelInsightsPage: React.FC<ModelInsightsPageProps> = ({ clusters }) => {
  return (
    <div className="page-content-padding" style={{ gap: '12px' }}>
      {/* Page Header */}
      <div>
        <h1 className="page-title">
          <Cpu size={18} color="var(--accent-cyan)" />
          <span>Machine Learning Architecture & Feature Transparency</span>
        </h1>
        <p className="page-subtitle">
          Mathematical formulation of GraphVeil's unsupervised Isolation Forest anomaly detection engine, 14 engineered temporal features, and tree-path attribution.
        </p>
      </div>

      <DisclaimerBanner />

      {/* Model Overview & Math Formulations */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '12px' }}>
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Binary size={15} color="var(--accent-cyan)" />
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Isolation Forest Ensemble Pipeline
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', lineHeight: 1.5 }}>
            <p style={{ color: 'var(--text-primary)' }}>
              GraphVeil isolates corporate network anomalies using an unsupervised <strong>Isolation Forest</strong> algorithm. Because coordinated shell networks exhibit unusual combinations of structural concentration and synchronicity, they are isolated at <strong>shallow depths</strong> in binary partition trees.
            </p>

            <div
              style={{
                background: 'var(--bg-primary)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'var(--accent-cyan)',
              }}
            >
              <div>c(n) = 2 · (ln(n - 1) + 0.5772156649) - 2(n - 1) / n</div>
              <div style={{ marginTop: '3px' }}>s(x, n) = 2^(- E(h(x)) / c(n))</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div style={{ background: 'var(--bg-primary)', padding: '8px 10px', borderRadius: 'var(--radius-xs)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>Tree Ensemble Size</div>
                <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>T = 100 Trees</div>
              </div>
              <div style={{ background: 'var(--bg-primary)', padding: '8px 10px', borderRadius: 'var(--radius-xs)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>Feature Dimensions</div>
                <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>14 Quantitative Signals</div>
              </div>
            </div>
          </div>
        </div>

        {/* Cluster Anomaly Score Distribution */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <BarChart2 size={15} color="var(--accent-indigo)" />
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Benchmark Case Score Distribution
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {clusters.map((c) => {
              const scorePct = Math.round(c.anomalyScore * 100);
              return (
                <div key={c.id} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: c.priority === 'HIGH' ? 'var(--risk-high)' : 'var(--risk-low)' }}>
                      {scorePct} / 100 [{c.priority}]
                    </span>
                  </div>
                  <div
                    style={{
                      height: '4px',
                      width: '100%',
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-full)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${scorePct}%`,
                        background:
                          c.priority === 'HIGH'
                            ? 'linear-gradient(90deg, #F59E0B 0%, #F43F5E 100%)'
                            : 'linear-gradient(90deg, #10B981 0%, #0EA5E9 100%)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 14 Engineered Features Taxonomy */}
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Layers size={15} color="var(--accent-cyan)" />
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Engineered Feature Taxonomy (14 Quantitative Indicators)
          </span>
        </div>

        <div className="gv-table-container">
          <table className="gv-table">
            <thead>
              <tr>
                <th>Feature Name</th>
                <th>Category</th>
                <th>Analytical Purpose</th>
                <th>Signal Interpretation</th>
              </tr>
            </thead>
            <tbody>
              {FEATURE_KEYS.map((key) => {
                const isTiming = key.toLowerCase().includes('dormancy') || key.toLowerCase().includes('synchronicity') || key.toLowerCase().includes('delay') || key.toLowerCase().includes('reactivation');
                const isTx = key.toLowerCase().includes('transaction') || key.toLowerCase().includes('burst') || key.toLowerCase().includes('flow') || key.toLowerCase().includes('spike');
                const category = isTiming ? 'LIFECYCLE_TIMING' : isTx ? 'TRANSACTION_DYNAMICS' : 'GRAPH_STRUCTURE';

                return (
                  <tr key={key}>
                    <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                      {FEATURE_LABELS[key] || key}
                    </td>
                    <td>
                      <Badge variant={isTiming ? 'cyan' : isTx ? 'high' : 'neutral'}>
                        {category}
                      </Badge>
                    </td>
                    <td style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                      {key === 'lifecycleSynchronicityScore' && 'Measures tight temporal alignment of reactivation dates among dormant shell entities.'}
                      {key === 'roundTripFlowRatio' && 'Calculates proportion of fund transfers forming circular directed cycles.'}
                      {key === 'virtualAddressRatio' && 'Quantifies entity density registered at virtual mail drops or PO boxes.'}
                      {key === 'postReactivationTxDelayDays' && 'Tracks rapid transition from years of inactivity to high-velocity capital routing.'}
                      {key === 'directorSharingRatio' && 'Measures nominee concentration across multiple registered companies.'}
                      {key === 'txBurstIntensity' && 'Detects sudden transaction volume spikes relative to entity baseline.'}
                      {key === 'meanDormancyDurationDays' && 'Averages duration of zero filing or transaction activity across entities.'}
                      {key === 'clusterSize' && 'Total connected component entity size in bipartite graph.'}
                      {key === 'addressConcentrationIndex' && 'Max entities sharing a single physical/registered address.'}
                      {key === 'dormancyRatio' && 'Proportion of cluster entities that underwent prolonged dormancy.'}
                      {key === 'totalTransactionVolumeUsd' && 'Aggregate dollar volume moved through the connected component.'}
                      {key === 'suddenVolumeSpikeRatio' && 'Ratio of peak single-day flow to median cluster daily flow.'}
                    </td>
                    <td style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
                      Higher values increase isolation priority in tree splits.
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

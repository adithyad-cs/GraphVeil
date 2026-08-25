import React from 'react';
import { Network, Search, ShieldCheck, PlayCircle, Cpu, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { CorporateCluster } from '../../types/investigation';

interface HeaderProps {
  clusters: CorporateCluster[];
  selectedClusterId: string;
  onSelectCluster: (clusterId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onStartJudgeDemo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  clusters,
  selectedClusterId,
  onSelectCluster,
  searchQuery,
  onSearchChange,
  onStartJudgeDemo,
}) => {
  const currentCluster = clusters.find((c) => c.id === selectedClusterId) || clusters[0];

  return (
    <header
      style={{
        height: '52px',
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        flexShrink: 0,
        zIndex: 100,
      }}
    >
      {/* Brand Identity */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-primary)',
              border: '1px solid var(--accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 8px rgba(14, 165, 233, 0.25)',
            }}
          >
            <Network size={16} color="var(--accent-cyan)" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span
                style={{
                  fontSize: '14px',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-primary)',
                }}
              >
                GRAPH<span style={{ color: 'var(--accent-cyan)' }}>VEIL</span>
              </span>
              <span
                style={{
                  background: 'rgba(14, 165, 233, 0.1)',
                  color: 'var(--accent-cyan)',
                  border: '1px solid rgba(14, 165, 233, 0.3)',
                  borderRadius: 'var(--radius-full)',
                  padding: '1px 6px',
                  fontSize: '9px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                }}
              >
                INTEL v1.0
              </span>
            </div>
          </div>
        </div>

        <div style={{ height: '18px', width: '1px', background: 'var(--border-subtle)' }} />

        {/* Case Quick-Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.06em' }}>
            Case Target:
          </span>
          <select
            value={selectedClusterId}
            onChange={(e) => onSelectCluster(e.target.value)}
            style={{
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-xs)',
              padding: '4px 8px',
              fontSize: '11px',
              fontWeight: 600,
              outline: 'none',
              cursor: 'pointer',
              maxWidth: '240px',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {clusters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} {c.isHardNegativeBenchmark ? '✓ [Benchmark]' : `[${c.priority}]`}
              </option>
            ))}
          </select>

          {currentCluster && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 6px',
                borderRadius: 'var(--radius-xs)',
                fontSize: '10px',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                background: currentCluster.priority === 'HIGH' ? 'var(--risk-high-bg)' : currentCluster.isHardNegativeBenchmark ? 'var(--risk-low-bg)' : 'var(--bg-surface-elevated)',
                color: currentCluster.priority === 'HIGH' ? 'var(--risk-high)' : currentCluster.isHardNegativeBenchmark ? 'var(--risk-low)' : 'var(--text-secondary)',
                border: currentCluster.priority === 'HIGH' ? '1px solid var(--risk-high-border)' : currentCluster.isHardNegativeBenchmark ? '1px solid var(--risk-low-border)' : '1px solid var(--border-default)',
              }}
            >
              {currentCluster.priority === 'HIGH' ? <ShieldAlert size={11} /> : <CheckCircle2 size={11} />}
              <span>{currentCluster.priority}</span>
            </span>
          )}
        </div>
      </div>

      {/* Global Search & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Search Input */}
        <div style={{ position: 'relative', width: '220px' }}>
          <Search
            size={13}
            style={{
              position: 'absolute',
              left: '9px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            type="text"
            placeholder="Search entity, director, case..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="gv-input"
            style={{
              paddingLeft: '28px',
              height: '28px',
              fontSize: '11px',
              width: '100%',
              borderRadius: 'var(--radius-xs)',
            }}
          />
        </div>

        {/* Isolation Forest Status Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: 'var(--radius-xs)',
            padding: '3px 8px',
            fontSize: '10px',
            color: '#10B981',
            fontWeight: 600,
            fontFamily: 'var(--font-mono)',
          }}
        >
          <Cpu size={12} />
          <span>IF-100 Ready</span>
        </div>

        {/* Judge Demo Walkthrough Launcher */}
        <button
          onClick={onStartJudgeDemo}
          className="btn btn-primary btn-sm"
          style={{ fontWeight: 600, gap: '5px' }}
          title="Start 9-step guided walkthrough for hackathon judges"
        >
          <PlayCircle size={13} />
          <span>Judge Demo Tour</span>
        </button>

        {/* Investigator Avatar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            paddingLeft: '10px',
            borderLeft: '1px solid var(--border-subtle)',
          }}
        >
          <div
            style={{
              width: '24px',
              height: '24px',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-default)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-cyan)',
              fontSize: '10px',
              fontWeight: 700,
            }}
          >
            <ShieldCheck size={13} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.1 }}>
              Adithya
            </span>
            <span style={{ fontSize: '9px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>Analyst</span>
          </div>
        </div>
      </div>
    </header>
  );
};

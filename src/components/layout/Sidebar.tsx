import React from 'react';
import {
  LayoutDashboard,
  SearchCode,
  Network,
  CalendarClock,
  Cpu,
  GitCompare,
  FileText,
  ShieldAlert,
} from 'lucide-react';

export type NavTabId =
  | 'overview'
  | 'workspace'
  | 'network'
  | 'timeline'
  | 'insights'
  | 'comparison'
  | 'report';

interface SidebarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  highPriorityCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  highPriorityCount,
}) => {
  const navItems: { id: NavTabId; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Executive Overview', icon: <LayoutDashboard size={15} /> },
    { id: 'workspace', label: 'Investigation Workspace', icon: <SearchCode size={15} />, badge: highPriorityCount },
    { id: 'network', label: 'Network Explorer', icon: <Network size={15} /> },
    { id: 'timeline', label: 'Lifecycle Timeline', icon: <CalendarClock size={15} /> },
    { id: 'insights', label: 'Model Insights', icon: <Cpu size={15} /> },
    { id: 'comparison', label: 'Cluster Comparison', icon: <GitCompare size={15} /> },
    { id: 'report', label: 'Case Dossier & Report', icon: <FileText size={15} /> },
  ];

  return (
    <aside
      style={{
        width: '210px',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
        height: '100%',
      }}
    >
      {/* Navigation Links */}
      <div style={{ padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <div
          style={{
            fontSize: '9px',
            fontWeight: 800,
            textTransform: 'uppercase',
            color: 'var(--text-tertiary)',
            padding: '4px 10px 8px',
            letterSpacing: '0.1em',
            fontFamily: 'var(--font-mono)',
          }}
        >
          Investigation Suite
        </div>

        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '7px 10px',
                borderRadius: 'var(--radius-xs)',
                background: isActive ? 'var(--bg-surface-elevated)' : 'transparent',
                borderLeft: isActive ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                borderTop: 'none',
                borderRight: 'none',
                borderBottom: 'none',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                textAlign: 'left',
                width: '100%',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'var(--bg-surface-hover)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: isActive ? 'var(--accent-cyan)' : 'var(--text-tertiary)' }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && item.badge > 0 && (
                <span
                  style={{
                    background: 'var(--risk-high-bg)',
                    color: 'var(--risk-high)',
                    border: '1px solid var(--risk-high-border)',
                    fontSize: '9px',
                    fontWeight: 700,
                    padding: '1px 5px',
                    borderRadius: 'var(--radius-xs)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Compliance & Safeguard Notice at Base */}
      <div
        style={{
          padding: '12px',
          borderTop: '1px solid var(--border-subtle)',
          background: 'rgba(8, 11, 17, 0.4)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
          <ShieldAlert size={13} color="var(--accent-cyan)" style={{ marginTop: '1px', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              AML Safeguard
            </div>
            <div style={{ fontSize: '9px', color: 'var(--text-tertiary)', marginTop: '2px', lineHeight: 1.3 }}>
              Anomaly scores prioritize human review. Scores do not constitute legal determinations.
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

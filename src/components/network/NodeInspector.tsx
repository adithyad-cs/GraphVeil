import React from 'react';
import { X, Building2, UserCheck, MapPin, ArrowRightLeft, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Badge } from '../common/Badge';
import { InspectorEntityData } from '../../types/graph';

interface NodeInspectorProps {
  entity: InspectorEntityData;
  onClose: () => void;
}

export const NodeInspector: React.FC<NodeInspectorProps> = ({ entity, onClose }) => {
  if (!entity) return null;

  const isNode = entity.entityType === 'NODE';
  const type = entity.type;

  return (
    <div className="node-inspector-drawer">
      {/* Drawer Header */}
      <div
        style={{
          padding: '14px 16px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--bg-surface-elevated)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {type === 'COMPANY' && <Building2 size={16} color="var(--entity-company)" />}
          {type === 'DIRECTOR' && <UserCheck size={16} color="var(--entity-director)" />}
          {type === 'ADDRESS' && <MapPin size={16} color="var(--entity-address)" />}
          {entity.entityType === 'EDGE' && <ArrowRightLeft size={16} color="var(--entity-transaction)" />}
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
            {isNode ? `${type} Details` : 'Transaction Flow'}
          </span>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '2px',
          }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Drawer Body */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Title / Name */}
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
            {entity.label || entity.id}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
            ID: {entity.id}
          </div>
        </div>

        {/* Company Node Attributes */}
        {type === 'COMPANY' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Operating Status:</span>
              <Badge variant={entity.status === 'ACTIVE' ? 'low' : entity.status === 'DISSOLVED' ? 'high' : 'moderate'}>
                {entity.status || 'ACTIVE'}
              </Badge>
            </div>

            {entity.incorporationDate && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Incorporated:</span>
                <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}>{entity.incorporationDate}</span>
              </div>
            )}

            {entity.metadata?.jurisdiction && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Jurisdiction:</span>
                <span style={{ fontSize: '12px' }}>{entity.metadata.jurisdiction}</span>
              </div>
            )}

            {entity.metadata?.industry && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Industry:</span>
                <span style={{ fontSize: '12px', textAlign: 'right', maxWidth: '180px' }}>{entity.metadata.industry}</span>
              </div>
            )}

            {typeof entity.metadata?.dormancyCount === 'number' && entity.metadata.dormancyCount > 0 && (
              <div
                style={{
                  background: 'var(--risk-moderate-bg)',
                  border: '1px solid var(--risk-moderate-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '8px 10px',
                  fontSize: '11px',
                  color: 'var(--risk-moderate)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldAlert size={14} />
                <span>Historic Dormancy Recorded (Awakened {entity.metadata?.reactivationDate || 'Recently'})</span>
              </div>
            )}
          </div>
        )}

        {/* Director Node Attributes */}
        {type === 'DIRECTOR' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Nationality:</span>
              <span style={{ fontSize: '12px' }}>{entity.metadata?.nationality || 'Undisclosed'}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Total Directorships:</span>
              <span style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {entity.metadata?.totalDirectorships ?? 1}
              </span>
            </div>

            {entity.metadata?.isNomineeSuspect ? (
              <div
                style={{
                  background: 'var(--risk-high-bg)',
                  border: '1px solid var(--risk-high-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '8px 10px',
                  fontSize: '11px',
                  color: 'var(--risk-high)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldAlert size={14} />
                <span>Nominee Director Risk Indicator ({entity.metadata.totalDirectorships} directorships)</span>
              </div>
            ) : (
              <div
                style={{
                  background: 'var(--risk-low-bg)',
                  border: '1px solid var(--risk-low-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '8px 10px',
                  fontSize: '11px',
                  color: 'var(--risk-low)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <CheckCircle2 size={14} />
                <span>Standard Executive Profile</span>
              </div>
            )}
          </div>
        )}

        {/* Address Node Attributes */}
        {type === 'ADDRESS' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {entity.metadata?.fullAddress || entity.label}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Registered Entities:</span>
              <span style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {entity.metadata?.registeredCount ?? 1}
              </span>
            </div>

            {entity.metadata?.isVirtualOfficeSuspect && (
              <div
                style={{
                  background: 'var(--risk-high-bg)',
                  border: '1px solid var(--risk-high-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '8px 10px',
                  fontSize: '11px',
                  color: 'var(--risk-high)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldAlert size={14} />
                <span>High-Density Virtual Mailbox / PO Box</span>
              </div>
            )}
          </div>
        )}

        {/* Transaction Edge Details */}
        {!isNode && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Amount:</span>
              <span style={{ fontSize: '14px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
                ${entity.amountUsd ? entity.amountUsd.toLocaleString() : 'N/A'} USD
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Flow Type:</span>
              <span style={{ fontSize: '12px' }}>{entity.type}</span>
            </div>

            {entity.isSuspiciousFlow && (
              <div
                style={{
                  background: 'var(--risk-high-bg)',
                  border: '1px solid var(--risk-high-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '8px 10px',
                  fontSize: '11px',
                  color: 'var(--risk-high)',
                }}
              >
                Part of prioritized circular / burst transaction trajectory.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

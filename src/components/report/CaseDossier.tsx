import React, { useState } from 'react';
import { Printer, FileText, Plus, UserCheck, Building2, MapPin } from 'lucide-react';
import { CorporateCluster, AnalystNote } from '../../types/investigation';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface CaseDossierProps {
  cluster: CorporateCluster;
}

export const CaseDossier: React.FC<CaseDossierProps> = ({ cluster }) => {
  const [notes, setNotes] = useState<AnalystNote[]>([
    {
      id: 'note-1',
      author: 'Adithya (Lead Analyst)',
      timestamp: '2024-02-14 09:30 UTC',
      content: 'Automated screening flagged severe temporal synchronicity across 4 entities. Virtual mailbox check confirms 42 registered shell entities at 120 Robinson Road.',
      category: 'OBSERVATION',
    },
    {
      id: 'note-2',
      author: 'Adithya (Lead Analyst)',
      timestamp: '2024-02-14 14:15 UTC',
      content: 'Nominee director Nikolai Borislav identified in 14 active filings. Cross-referencing transaction records with banking gateway shows $4.85M circular flow executed within 8 days of wake.',
      category: 'HYPOTHESIS',
    }
  ]);

  const [newNoteText, setNewNoteText] = useState<string>('');
  const [newNoteCategory, setNewNoteCategory] = useState<AnalystNote['category']>('OBSERVATION');

  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    const newNote: AnalystNote = {
      id: `note-${Date.now()}`,
      author: 'Adithya (Lead Analyst)',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
      content: newNoteText.trim(),
      category: newNoteCategory,
    };
    setNotes([...notes, newNote]);
    setNewNoteText('');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Dossier Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={16} color="var(--accent-cyan)" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Investigation Case Dossier
          </span>
          <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
            Ref: GV-CASE-2024-{cluster.id.toUpperCase().replace('CLUSTER-', '')}
          </span>
        </div>

        <Button variant="primary" size="sm" icon={<Printer size={13} />} onClick={handlePrint}>
          Print / Export Dossier (PDF)
        </Button>
      </div>

      {/* Printable Dossier Container */}
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
        id="printable-case-dossier"
      >
        {/* Header Metadata Strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            borderBottom: '1px solid var(--border-default)',
            paddingBottom: '14px',
          }}
        >
          <div>
            <div style={{ fontSize: '10px', color: 'var(--accent-cyan)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)' }}>
              GraphVeil Intelligence System • Case File
            </div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
              {cluster.name}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Category: {cluster.category.replace(/_/g, ' ')} | Status: ACTIVE CASE REVIEW
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
            <Badge priority={cluster.priority}>
              Priority: {cluster.priority}
            </Badge>
            <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
              Anomaly Score: {Math.round(cluster.anomalyScore * 100)} / 100
            </span>
          </div>
        </div>

        {/* Executive Summary */}
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            1. Executive Investigation Summary
          </div>
          <div
            style={{
              background: 'var(--bg-primary)',
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              fontSize: '12px',
              color: 'var(--text-primary)',
              lineHeight: 1.5,
            }}
          >
            {cluster.explanation.summaryNarrative}
          </div>
        </div>

        {/* Entities in Scope */}
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            2. Corporate Entities & Officers in Scope
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
            {/* Companies */}
            <div
              style={{
                background: 'var(--bg-primary)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700, color: 'var(--entity-company)', marginBottom: '6px' }}>
                <Building2 size={13} />
                <span>Companies ({cluster.companies.length})</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {cluster.companies.map((c) => (
                  <div key={c.id} style={{ fontSize: '11px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{c.name}</span>
                    <span style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>{c.registrationNumber}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Directors */}
            <div
              style={{
                background: 'var(--bg-primary)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700, color: 'var(--entity-director)', marginBottom: '6px' }}>
                <UserCheck size={13} />
                <span>Key Directors ({cluster.directors.length})</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {cluster.directors.map((d) => (
                  <div key={d.id} style={{ fontSize: '11px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{d.name}</span>
                    <span style={{ color: d.isNomineeSuspect ? 'var(--risk-high)' : 'var(--text-tertiary)' }}>
                      {d.totalDirectorships} directorships {d.isNomineeSuspect ? '(Nominee Flag)' : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Addresses */}
            <div
              style={{
                background: 'var(--bg-primary)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700, color: 'var(--entity-address)', marginBottom: '6px' }}>
                <MapPin size={13} />
                <span>Registered Addresses ({cluster.addresses.length})</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {cluster.addresses.map((a) => (
                  <div key={a.id} style={{ fontSize: '10px', color: 'var(--text-primary)' }}>
                    <div>{a.fullAddress}</div>
                    <div style={{ color: 'var(--text-tertiary)' }}>
                      Density: {a.registeredEntityCount} registered entities {a.isVirtualOfficeSuspect ? '(Virtual Mailbox)' : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Evidence Matrix */}
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            3. Quantitative Evidence Matrix
          </div>
          <div className="gv-table-container">
            <table className="gv-table">
              <thead>
                <tr>
                  <th>Indicator</th>
                  <th>Observed Metric</th>
                  <th>Registry Benchmark</th>
                  <th>Attribution Contribution</th>
                </tr>
              </thead>
              <tbody>
                {cluster.explanation.topFeatureContributions.map((fc, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600 }}>{fc.featureLabel}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: fc.isAnomalous ? 'var(--risk-high)' : 'var(--text-primary)' }}>
                      {typeof fc.rawValue === 'number' ? fc.rawValue.toLocaleString() : fc.rawValue} {fc.benchmarkUnit}
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>
                      {fc.benchmarkAverage} {fc.benchmarkUnit}
                    </td>
                    <td style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      +{fc.contributionPercentage}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analyst Investigation Log */}
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            4. Analyst Investigation Log & Notes
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {notes.map((n) => (
              <div
                key={n.id}
                style={{
                  background: 'var(--bg-primary)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '3px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-cyan)' }}>{n.author}</span>
                    <Badge variant={n.category === 'ESCALATION' ? 'high' : 'neutral'} showDot={false}>
                      {n.category}
                    </Badge>
                  </div>
                  <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                    {n.timestamp}
                  </span>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-primary)', marginTop: '2px', lineHeight: 1.4 }}>
                  {n.content}
                </div>
              </div>
            ))}
          </div>

          {/* Add Note Form */}
          <div
            style={{
              marginTop: '10px',
              display: 'flex',
              gap: '8px',
              background: 'var(--bg-surface-elevated)',
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-default)',
            }}
          >
            <select
              value={newNoteCategory}
              onChange={(e) => setNewNoteCategory(e.target.value as AnalystNote['category'])}
              className="gv-input"
              style={{ width: '130px', fontSize: '11px' }}
            >
              <option value="OBSERVATION">Observation</option>
              <option value="HYPOTHESIS">Hypothesis</option>
              <option value="REQUEST_FOR_INFO">RFI</option>
              <option value="ESCALATION">Escalation</option>
            </select>
            <input
              type="text"
              placeholder="Add investigator note or finding..."
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
              className="gv-input"
              style={{ flex: 1, fontSize: '11px' }}
            />
            <Button variant="secondary" size="sm" icon={<Plus size={13} />} onClick={handleAddNote}>
              Add Note
            </Button>
          </div>
        </div>

        {/* Compliance Notice */}
        <div
          style={{
            background: 'rgba(8, 11, 17, 0.5)',
            borderLeft: '3px solid var(--accent-cyan)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-xs)',
            fontSize: '10px',
            color: 'var(--text-secondary)',
            lineHeight: 1.4,
          }}
        >
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Regulatory & Ethical Notice:
          </div>
          GraphVeil identifies corporate topology patterns, dormancy synchronicity, and transaction velocity indicators that may warrant further review. An anomaly score is an analytical prioritization indicator and does not constitute a determination of fraud or legal wrongdoing.
        </div>
      </div>
    </div>
  );
};

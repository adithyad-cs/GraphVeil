import React from 'react';
import { FileText } from 'lucide-react';
import { CorporateCluster } from '../types/investigation';
import { CaseDossier } from '../components/report/CaseDossier';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

interface ReportPageProps {
  selectedCluster: CorporateCluster;
  clusters: CorporateCluster[];
  onSelectCluster: (clusterId: string) => void;
}

export const ReportPage: React.FC<ReportPageProps> = ({
  selectedCluster,
  clusters,
  onSelectCluster,
}) => {
  return (
    <div className="page-content-padding" style={{ gap: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">
            <FileText size={18} color="var(--accent-cyan)" />
            <span>Case Dossier & Exportable Investigation Summary</span>
          </h1>
          <p className="page-subtitle">
            Formal investigation dossier detailing factual observations, algorithmic interpretations, evidence ledger, and notes.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.06em' }}>
            Dossier Target:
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

      <CaseDossier cluster={selectedCluster} />
    </div>
  );
};

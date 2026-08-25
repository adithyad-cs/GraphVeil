import { Company, Director, Address, Transaction } from './entities';
import { ClusterFeatureVector } from './features';
import { AnomalyExplanation, AnomalyPriority } from './ml';

export interface CorporateCluster {
  id: string;
  codeName: string;
  name: string;
  category: 'SUSPICIOUS_SHELL_NETWORK' | 'LEGITIMATE_HOLDING_GROUP' | 'LEGITIMATE_FRANCHISE' | 'PHOENIX_ASSET_STRIP' | 'TRADING_CONDUIT' | 'INDEPENDENT_STANDALONE' | 'SMURFING_SYNDICATE';
  description: string;
  companies: Company[];
  directors: Director[];
  addresses: Address[];
  transactions: Transaction[];
  featureVector: ClusterFeatureVector;
  anomalyScore: number;
  priority: AnomalyPriority;
  explanation: AnomalyExplanation;
  isHardNegativeBenchmark?: boolean;
}

export interface AnalystNote {
  id: string;
  author: string;
  timestamp: string;
  content: string;
  category: 'OBSERVATION' | 'HYPOTHESIS' | 'REQUEST_FOR_INFO' | 'ESCALATION';
}

export interface CaseDossier {
  caseId: string;
  clusterId: string;
  title: string;
  leadInvestigator: string;
  openedDate: string;
  status: 'OPEN' | 'UNDER_REVIEW' | 'ESCALATED' | 'DISMISSED';
  priority: AnomalyPriority;
  cluster: CorporateCluster;
  notes: AnalystNote[];
  frozenTimestamp: string;
  legalDisclaimer: string;
}

export interface FilterState {
  searchQuery: string;
  priorityFilter: 'ALL' | AnomalyPriority;
  entityTypeFilter: 'ALL' | 'COMPANY' | 'DIRECTOR' | 'ADDRESS';
  minTransactionAmount: number;
  dateRange: [string, string];
  showHardNegativesOnly?: boolean;
}

import { ClusterFeatureVector } from './features';

export type AnomalyPriority = 'HIGH' | 'ELEVATED' | 'MODERATE' | 'LOW';

export interface FeatureContribution {
  featureKey: keyof ClusterFeatureVector;
  featureLabel: string;
  category: 'GRAPH_STRUCTURE' | 'LIFECYCLE_TIMING' | 'TRANSACTION_DYNAMICS';
  rawValue: number;
  normalizedValue: number;
  contributionPercentage: number; // e.g. 38.5%
  isAnomalous: boolean;
  benchmarkAverage: number;
  benchmarkUnit: string;
  narrativeEvidence: string;
}

export interface AnomalyExplanation {
  priority: AnomalyPriority;
  rawAnomalyScore: number; // 0.0 to 1.0 (Isolation Forest score)
  calibratedPriorityScore: number; // 0 to 100
  empiricalObservations: string[]; // Factual, verifiable data statements
  analyticalInterpretations: string[]; // Algorithmic risk interpretations
  topFeatureContributions: FeatureContribution[];
  summaryNarrative: string;
}

export interface IsolationTree {
  isLeaf: boolean;
  size: number;
  splitFeature?: number;
  splitValue?: number;
  left?: IsolationTree;
  right?: IsolationTree;
}

export interface ModelInferenceResult {
  clusterId: string;
  score: number;
  priority: AnomalyPriority;
  explanation: AnomalyExplanation;
}

/**
 * Cluster-Level Quantitative Feature Definitions for Temporal & Graph Anomaly Detection
 */

export interface ClusterFeatureVector {
  // Graph Topology & Concentration Features
  clusterSize: number;                     // Total entities in connected component
  companyCount: number;                    // Count of company nodes
  directorCount: number;                   // Count of director nodes
  addressCount: number;                    // Count of distinct address nodes
  directorSharingRatio: number;            // (total directorships - unique directors) / companyCount
  addressConcentrationIndex: number;       // Max companies at a single address in cluster
  virtualAddressRatio: number;             // Proportion of addresses that are virtual / PO boxes

  // Temporal & Lifecycle Features
  meanDormancyDurationDays: number;        // Average days of zero activity across dormant entities
  dormancyRatio: number;                   // Ratio of entities that had > 1 yr dormancy
  reactivationWindowSpanDays: number;      // Days between first and last reactivation in cluster
  lifecycleSynchronicityScore: number;     // 0.0 - 1.0 index of how synchronized reactivation was
  postReactivationTxDelayDays: number;     // Days between reactivation and first major transaction burst

  // Transaction Dynamics & Flow Features
  totalTransactionVolumeUsd: number;       // Total aggregate transaction value
  transactionCount: number;                // Total transactions within cluster
  txBurstIntensity: number;                // Peak 7-day volume / average weekly baseline
  roundTripFlowRatio: number;              // Proportion of money returning to originator within graph
  suddenVolumeSpikeRatio: number;          // Max single day volume / median daily volume
}

export interface FeatureMetadata {
  key: keyof ClusterFeatureVector;
  label: string;
  category: 'GRAPH_STRUCTURE' | 'LIFECYCLE_TIMING' | 'TRANSACTION_DYNAMICS';
  unit: string;
  description: string;
  higherIsMoreSuspicious: boolean;
}

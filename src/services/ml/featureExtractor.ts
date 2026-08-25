import { CorporateCluster } from '../../types/investigation';
import { ClusterFeatureVector } from '../../types/features';
import { analyzeClusterLifecycle } from '../temporal/lifecycleEngine';
import { analyzeTransactionDynamics } from '../temporal/burstDetector';

/**
 * Extracts 14-dimensional normalized feature vector from a corporate cluster
 */
export function extractClusterFeatures(cluster: CorporateCluster): ClusterFeatureVector {
  const lifecycle = analyzeClusterLifecycle(cluster.companies);
  const txDynamics = analyzeTransactionDynamics(cluster.companies, cluster.transactions);

  // Director sharing ratio
  const totalDirectorships = cluster.directors.reduce((sum, d) => sum + d.appointedCompanyIds.length, 0);
  const uniqueDirectors = Math.max(1, cluster.directors.length);
  const companyCount = Math.max(1, cluster.companies.length);
  const directorSharingRatio = parseFloat(
    Math.min(1.0, (totalDirectorships - uniqueDirectors) / companyCount).toFixed(2)
  );

  // Address concentration & virtual address ratio
  const addressCompanyCounts: Record<string, number> = {};
  cluster.companies.forEach((c) => {
    addressCompanyCounts[c.registeredAddressId] = (addressCompanyCounts[c.registeredAddressId] || 0) + 1;
  });
  const maxAddressConcentration = Math.max(1, ...Object.values(addressCompanyCounts), 1);

  const virtualAddressCount = cluster.addresses.filter(
    (a) => a.type === 'VIRTUAL_OFFICE_PO_BOX' || a.isVirtualOfficeSuspect
  ).length;
  const virtualAddressRatio = cluster.addresses.length > 0
    ? parseFloat((virtualAddressCount / cluster.addresses.length).toFixed(2))
    : 0.0;

  return {
    clusterSize: cluster.companies.length + cluster.directors.length + cluster.addresses.length,
    companyCount: cluster.companies.length,
    directorCount: cluster.directors.length,
    addressCount: cluster.addresses.length,
    directorSharingRatio: Math.max(0, directorSharingRatio),
    addressConcentrationIndex: maxAddressConcentration,
    virtualAddressRatio,
    meanDormancyDurationDays: lifecycle.meanDormancyDays,
    dormancyRatio: lifecycle.dormancyRatio,
    reactivationWindowSpanDays: lifecycle.reactivationWindowSpanDays,
    lifecycleSynchronicityScore: lifecycle.lifecycleSynchronicityScore,
    postReactivationTxDelayDays: txDynamics.postReactivationDelayDays,
    totalTransactionVolumeUsd: txDynamics.totalVolumeUsd,
    transactionCount: txDynamics.transactionCount,
    txBurstIntensity: txDynamics.burstIntensity,
    roundTripFlowRatio: txDynamics.roundTripFlowRatio,
    suddenVolumeSpikeRatio: txDynamics.suddenVolumeSpikeRatio,
  };
}

/**
 * Normalizes feature vectors into a numerical float array [0, 1] suitable for Isolation Forest
 */
export function featureVectorToArray(vector: ClusterFeatureVector): number[] {
  return [
    Math.min(1.0, vector.clusterSize / 15),
    vector.directorSharingRatio,
    Math.min(1.0, vector.addressConcentrationIndex / 10),
    vector.virtualAddressRatio,
    Math.min(1.0, vector.meanDormancyDurationDays / 1000),
    vector.dormancyRatio,
    vector.lifecycleSynchronicityScore,
    vector.postReactivationTxDelayDays < 30 ? 1.0 - (vector.postReactivationTxDelayDays / 30) : 0.0,
    Math.min(1.0, vector.totalTransactionVolumeUsd / 10000000),
    Math.min(1.0, vector.txBurstIntensity / 15),
    vector.roundTripFlowRatio,
    Math.min(1.0, vector.suddenVolumeSpikeRatio / 20),
  ];
}

export const FEATURE_KEYS: (keyof ClusterFeatureVector)[] = [
  'clusterSize',
  'directorSharingRatio',
  'addressConcentrationIndex',
  'virtualAddressRatio',
  'meanDormancyDurationDays',
  'dormancyRatio',
  'lifecycleSynchronicityScore',
  'postReactivationTxDelayDays',
  'totalTransactionVolumeUsd',
  'txBurstIntensity',
  'roundTripFlowRatio',
  'suddenVolumeSpikeRatio',
];

export const FEATURE_LABELS: Record<string, string> = {
  clusterSize: 'Cluster Entity Count',
  directorSharingRatio: 'Director Sharing Ratio',
  addressConcentrationIndex: 'Max Address Concentration',
  virtualAddressRatio: 'Virtual Mailbox Density',
  meanDormancyDurationDays: 'Mean Dormancy Duration',
  dormancyRatio: 'Dormant Entity Ratio',
  lifecycleSynchronicityScore: 'Reactivation Synchronicity',
  postReactivationTxDelayDays: 'Post-Reactivation Tx Delay',
  totalTransactionVolumeUsd: 'Transaction Volume',
  txBurstIntensity: 'Tx Burst Intensity',
  roundTripFlowRatio: 'Round-Trip Cyclical Flow Ratio',
  suddenVolumeSpikeRatio: 'Single-Day Volume Spike Ratio',
};

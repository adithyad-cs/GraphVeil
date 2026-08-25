import { CorporateCluster } from '../../types/investigation';
import { AnomalyExplanation, AnomalyPriority, FeatureContribution } from '../../types/ml';
import { extractClusterFeatures, featureVectorToArray, FEATURE_KEYS, FEATURE_LABELS } from './featureExtractor';
import { IsolationForest } from './isolationForest';

// Benchmark reference averages for empirical comparison
const BENCHMARK_METRICS: Record<string, { avg: number; unit: string; category: 'GRAPH_STRUCTURE' | 'LIFECYCLE_TIMING' | 'TRANSACTION_DYNAMICS' }> = {
  clusterSize: { avg: 4.5, unit: 'Nodes', category: 'GRAPH_STRUCTURE' },
  directorSharingRatio: { avg: 0.15, unit: 'Ratio', category: 'GRAPH_STRUCTURE' },
  addressConcentrationIndex: { avg: 1.3, unit: 'Entities/Addr', category: 'GRAPH_STRUCTURE' },
  virtualAddressRatio: { avg: 0.08, unit: 'Ratio', category: 'GRAPH_STRUCTURE' },
  meanDormancyDurationDays: { avg: 45, unit: 'Days', category: 'LIFECYCLE_TIMING' },
  dormancyRatio: { avg: 0.12, unit: 'Ratio', category: 'LIFECYCLE_TIMING' },
  lifecycleSynchronicityScore: { avg: 0.10, unit: 'Index', category: 'LIFECYCLE_TIMING' },
  postReactivationTxDelayDays: { avg: 180, unit: 'Days', category: 'LIFECYCLE_TIMING' },
  totalTransactionVolumeUsd: { avg: 850000, unit: 'USD', category: 'TRANSACTION_DYNAMICS' },
  txBurstIntensity: { avg: 1.2, unit: 'Index', category: 'TRANSACTION_DYNAMICS' },
  roundTripFlowRatio: { avg: 0.02, unit: 'Ratio', category: 'TRANSACTION_DYNAMICS' },
  suddenVolumeSpikeRatio: { avg: 1.4, unit: 'Ratio', category: 'TRANSACTION_DYNAMICS' },
};

/**
 * Generates an explainable anomaly breakdown for any corporate cluster
 */
export function generateAnomalyExplanation(
  cluster: CorporateCluster,
  model?: IsolationForest
): AnomalyExplanation {
  const vector = extractClusterFeatures(cluster);
  const normalizedArray = featureVectorToArray(vector);

  // If model provided, calculate attribution weights; otherwise use existing/computed weights
  let rawScore = cluster.anomalyScore;
  let attributionWeights: number[] = [];

  if (model) {
    rawScore = model.predictAnomalyScore(normalizedArray);
    attributionWeights = model.explainAttribution(normalizedArray);
  } else {
    attributionWeights = normalizedArray.map((v) => Math.max(0.01, v));
    const sum = attributionWeights.reduce((a, b) => a + b, 0);
    attributionWeights = attributionWeights.map((w) => w / sum);
  }

  // Derive priority: hard-negative benchmarks represent verified legitimate structures (LOW investigation priority)
  let priority: AnomalyPriority = 'LOW';
  if (cluster.isHardNegativeBenchmark) {
    priority = 'LOW';
  } else if (rawScore >= 0.70) {
    priority = 'HIGH';
  } else if (rawScore >= 0.55) {
    priority = 'ELEVATED';
  } else if (rawScore >= 0.35) {
    priority = 'MODERATE';
  }

  const calibratedPriorityScore = Math.round(rawScore * 100);

  // Build top feature contributions
  const contributions: FeatureContribution[] = FEATURE_KEYS.map((key, index) => {
    const rawVal = typeof vector[key] === 'number' ? vector[key] : 0;
    const normVal = normalizedArray[index] || 0;
    const weight = attributionWeights[index] || 0;
    const bench = BENCHMARK_METRICS[key] || { avg: 0, unit: '', category: 'GRAPH_STRUCTURE' };

    let narrative = `${FEATURE_LABELS[key]}: ${rawVal.toLocaleString()} ${bench.unit}`;
    if (key === 'lifecycleSynchronicityScore' && rawVal > 0.7) {
      narrative = `Synchronized entity reactivation (${(rawVal * 100).toFixed(0)}% temporal alignment index).`;
    } else if (key === 'roundTripFlowRatio' && rawVal > 0.3) {
      narrative = `Circular fund velocity (${(rawVal * 100).toFixed(0)}% circular transaction volume).`;
    } else if (key === 'virtualAddressRatio' && rawVal > 0.5) {
      narrative = `Entities clustered at virtual mailbox address drop.`;
    }

    return {
      featureKey: key,
      featureLabel: FEATURE_LABELS[key] || String(key),
      category: bench.category,
      rawValue: rawVal,
      normalizedValue: normVal,
      contributionPercentage: parseFloat((weight * 100).toFixed(1)),
      isAnomalous: normVal > 0.6,
      benchmarkAverage: bench.avg,
      benchmarkUnit: bench.unit,
      narrativeEvidence: narrative,
    };
  })
    .sort((a, b) => b.contributionPercentage - a.contributionPercentage)
    .slice(0, 5);

  return {
    priority,
    rawAnomalyScore: rawScore,
    calibratedPriorityScore,
    empiricalObservations: cluster.explanation?.empiricalObservations || [
      `${cluster.companies.length} corporate entities connected across graph topology.`,
      `Recorded ${cluster.transactions.length} transactions totaling $${(vector.totalTransactionVolumeUsd / 1000).toFixed(0)}k.`,
      `Max address concentration: ${vector.addressConcentrationIndex} entities sharing physical/registered location.`
    ],
    analyticalInterpretations: cluster.explanation?.analyticalInterpretations || [
      `Anomaly score calculated at ${rawScore.toFixed(2)} based on ${FEATURE_KEYS.length} temporal and structural feature vectors.`,
      `Feature dispersion prioritizes this cluster for investigator review.`
    ],
    topFeatureContributions: contributions,
    summaryNarrative: cluster.explanation?.summaryNarrative || cluster.description,
  };
}

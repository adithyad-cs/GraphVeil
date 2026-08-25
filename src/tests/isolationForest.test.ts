import { describe, it, expect } from 'vitest';
import { IsolationForest, calculateAveragePathLength, SeededRandom } from '../services/ml/isolationForest';
import { BENCHMARK_CLUSTERS } from '../data/benchmarkClusters';
import { extractClusterFeatures, featureVectorToArray } from '../services/ml/featureExtractor';

describe('Isolation Forest ML & Anomaly Scoring', () => {
  it('should compute mathematical c(n) correctly', () => {
    expect(calculateAveragePathLength(1)).toBe(1);
    expect(calculateAveragePathLength(2)).toBe(1);
    const c10 = calculateAveragePathLength(10);
    expect(c10).toBeGreaterThan(1);
    expect(c10).toBeLessThan(10);
  });

  it('should generate deterministic pseudo-random sequences with fixed seed', () => {
    const rng1 = new SeededRandom(12345);
    const rng2 = new SeededRandom(12345);

    const seq1 = [rng1.next(), rng1.next(), rng1.next()];
    const seq2 = [rng2.next(), rng2.next(), rng2.next()];

    expect(seq1).toEqual(seq2);
  });

  it('should train an Isolation Forest and score anomalous vs legitimate clusters correctly', () => {
    const X = BENCHMARK_CLUSTERS.map((c) => featureVectorToArray(extractClusterFeatures(c)));

    const model = new IsolationForest({ numTrees: 100, subSampleSize: 16, seed: 42 });
    model.fit(X);

    const chimeraVector = featureVectorToArray(extractClusterFeatures(BENCHMARK_CLUSTERS[0])); // Project Chimera (Anomaly)
    const apexVector = featureVectorToArray(extractClusterFeatures(BENCHMARK_CLUSTERS[1])); // Apex Retail (Legitimate)

    const chimeraScore = model.predictAnomalyScore(chimeraVector);
    const apexScore = model.predictAnomalyScore(apexVector);

    expect(chimeraScore).toBeGreaterThan(apexScore);

    // Test feature attribution
    const attribution = model.explainAttribution(chimeraVector);
    expect(attribution.length).toBe(chimeraVector.length);
    const sumAttribution = attribution.reduce((a, b) => a + b, 0);
    expect(sumAttribution).toBeCloseTo(1.0, 2);
  });
});

import { describe, it, expect } from 'vitest';
import { BENCHMARK_CLUSTERS } from '../data/benchmarkClusters';
import { analyzeClusterLifecycle } from '../services/temporal/lifecycleEngine';
import { analyzeTransactionDynamics } from '../services/temporal/burstDetector';

describe('Lifecycle & Burst Dynamics Engine', () => {
  it('should detect narrow reactivation synchronicity in Project Chimera', () => {
    const chimera = BENCHMARK_CLUSTERS.find((c) => c.id === 'cluster-chimera')!;
    const lifecycle = analyzeClusterLifecycle(chimera.companies);

    expect(lifecycle.dormancyRatio).toBe(1.0);
    expect(lifecycle.reactivationWindowSpanDays).toBeLessThanOrEqual(20);
    expect(lifecycle.lifecycleSynchronicityScore).toBeGreaterThan(0.85);
  });

  it('should detect round-trip circular transaction topology in Project Chimera', () => {
    const chimera = BENCHMARK_CLUSTERS.find((c) => c.id === 'cluster-chimera')!;
    const txAnalysis = analyzeTransactionDynamics(chimera.companies, chimera.transactions);

    expect(txAnalysis.isCircularFlowDetected).toBe(true);
    expect(txAnalysis.roundTripFlowRatio).toBeGreaterThan(0.5);
    expect(txAnalysis.postReactivationDelayDays).toBeLessThan(10);
  });

  it('should identify zero dormancy and linear transactions in legitimate Apex Holdings', () => {
    const apex = BENCHMARK_CLUSTERS.find((c) => c.id === 'cluster-apex')!;
    const lifecycle = analyzeClusterLifecycle(apex.companies);
    const txAnalysis = analyzeTransactionDynamics(apex.companies, apex.transactions);

    expect(lifecycle.dormancyRatio).toBe(0.0);
    expect(lifecycle.meanDormancyDays).toBe(0);
    expect(txAnalysis.isCircularFlowDetected).toBe(false);
    expect(txAnalysis.roundTripFlowRatio).toBe(0.0);
  });
});

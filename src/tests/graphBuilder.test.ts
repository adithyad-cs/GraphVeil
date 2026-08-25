import { describe, it, expect } from 'vitest';
import { BENCHMARK_CLUSTERS } from '../data/benchmarkClusters';
import { buildCytoscapeElements } from '../services/graph/graphBuilder';
import { calculateTopologyMetrics } from '../services/graph/clusterer';

describe('Graph Builder and Topology Services', () => {
  it('should build bipartite Cytoscape elements for Project Chimera', () => {
    const chimera = BENCHMARK_CLUSTERS.find((c) => c.id === 'cluster-chimera')!;
    expect(chimera).toBeDefined();

    const elements = buildCytoscapeElements(chimera);
    expect(elements.length).toBeGreaterThan(0);

    const nodes = elements.filter((e) => e.group === 'nodes');
    const edges = elements.filter((e) => e.group === 'edges');

    // 4 companies + 3 directors + 1 address = 8 nodes
    expect(nodes.length).toBe(8);

    // Verify company node properties
    const companyNodes = nodes.filter((n) => n.data.type === 'COMPANY');
    expect(companyNodes.length).toBe(4);

    // Verify transaction edges
    const txEdges = edges.filter((e) => e.data.type === 'TRANSACTED_WITH');
    expect(txEdges.length).toBe(4);
  });

  it('should calculate topology metrics accurately', () => {
    const apex = BENCHMARK_CLUSTERS.find((c) => c.id === 'cluster-apex')!;
    const metrics = calculateTopologyMetrics(apex);

    expect(metrics.totalNodes).toBe(7); // 4 companies + 2 directors + 1 address
    expect(metrics.density).toBeGreaterThan(0);
    expect(metrics.bipartiteRatio).toBeDefined();
  });
});

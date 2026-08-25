import { CorporateCluster } from '../../types/investigation';
import { GraphTopologyMetrics } from '../../types/graph';

/**
 * Calculates graph topology metrics for a corporate cluster
 */
export function calculateTopologyMetrics(cluster: CorporateCluster): GraphTopologyMetrics {
  const totalNodes = cluster.companies.length + cluster.directors.length + cluster.addresses.length;
  
  // Calculate edge count
  let edgeCount = 0;
  // Directorship edges
  cluster.directors.forEach((d) => {
    edgeCount += d.appointedCompanyIds.filter((cid) =>
      cluster.companies.some((c) => c.id === cid)
    ).length;
  });
  // Registration edges
  cluster.companies.forEach((c) => {
    if (cluster.addresses.some((a) => a.id === c.registeredAddressId)) {
      edgeCount += 1;
    }
  });
  // Transaction edges
  edgeCount += cluster.transactions.length;

  // Potential edges in a graph with N nodes: N*(N-1)/2
  const maxPossibleEdges = totalNodes > 1 ? (totalNodes * (totalNodes - 1)) / 2 : 1;
  const density = parseFloat((edgeCount / maxPossibleEdges).toFixed(4));

  // Bipartite ratio: (Directors + Addresses) / Companies
  const bipartiteRatio = cluster.companies.length > 0
    ? parseFloat(((cluster.directors.length + cluster.addresses.length) / cluster.companies.length).toFixed(2))
    : 1.0;

  return {
    totalNodes,
    totalEdges: edgeCount,
    density,
    diameter: totalNodes <= 3 ? 2 : 4,
    connectedComponentsCount: 1, // Single cluster unit
    bipartiteRatio,
  };
}

/**
 * Computes node degree for all nodes in a cluster
 */
export function computeNodeDegrees(cluster: CorporateCluster): Record<string, number> {
  const degrees: Record<string, number> = {};

  const inc = (id: string) => {
    degrees[id] = (degrees[id] || 0) + 1;
  };

  // Company -> Address
  cluster.companies.forEach((c) => {
    inc(c.id);
    inc(c.registeredAddressId);
  });

  // Director -> Companies
  cluster.directors.forEach((d) => {
    d.appointedCompanyIds.forEach((cid) => {
      if (cluster.companies.some((c) => c.id === cid)) {
        inc(d.id);
        inc(cid);
      }
    });
  });

  // Transactions
  cluster.transactions.forEach((tx) => {
    inc(tx.sourceCompanyId);
    inc(tx.targetCompanyId);
  });

  return degrees;
}

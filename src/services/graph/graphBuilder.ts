import { CorporateCluster } from '../../types/investigation';
import { CytoscapeElement, CytoscapeNodeElement, CytoscapeEdgeElement } from '../../types/graph';

/**
 * Builds Cytoscape-compatible graph elements from a corporate cluster or collection of clusters
 */
export function buildCytoscapeElements(
  cluster: CorporateCluster,
  options?: {
    highlightSuspicious?: boolean;
    activeTransactionId?: string;
  }
): CytoscapeElement[] {
  const elements: CytoscapeElement[] = [];
  const nodeMap = new Set<string>();

  // 1. Company Nodes
  cluster.companies.forEach((company) => {
    if (!nodeMap.has(company.id)) {
      nodeMap.add(company.id);
      const isDormantOrReactivated = company.dormancyPeriods.length > 0;
      const isDissolved = company.status === 'DISSOLVED';
      
      const node: CytoscapeNodeElement = {
        group: 'nodes',
        data: {
          id: company.id,
          label: company.name,
          type: 'COMPANY',
          status: company.status,
          clusterId: cluster.id,
          riskScore: cluster.anomalyScore,
          incorporationDate: company.incorporationDate,
          metadata: {
            jurisdiction: company.jurisdiction,
            industry: company.industry,
            statedCapital: company.statedCapitalUsd,
            dormancyCount: company.dormancyPeriods.length,
            reactivationDate: company.reactivationDate,
          }
        },
        classes: [
          'node-company',
          isDissolved ? 'status-dissolved' : '',
          isDormantOrReactivated ? 'has-dormancy' : '',
          cluster.priority === 'HIGH' ? 'cluster-high-risk' : ''
        ].filter(Boolean).join(' ')
      };
      elements.push(node);
    }
  });

  // 2. Director Nodes and DIRECTED_BY Edges
  cluster.directors.forEach((director) => {
    if (!nodeMap.has(director.id)) {
      nodeMap.add(director.id);
      const node: CytoscapeNodeElement = {
        group: 'nodes',
        data: {
          id: director.id,
          label: director.name,
          type: 'DIRECTOR',
          clusterId: cluster.id,
          metadata: {
            nationality: director.nationality,
            totalDirectorships: director.totalDirectorships,
            isNomineeSuspect: director.isNomineeSuspect,
          }
        },
        classes: [
          'node-director',
          director.isNomineeSuspect ? 'nominee-suspect' : ''
        ].filter(Boolean).join(' ')
      };
      elements.push(node);
    }

    // Edges between Director and Companies
    director.appointedCompanyIds.forEach((compId) => {
      // only connect if company is in this cluster
      if (cluster.companies.some(c => c.id === compId)) {
        const edgeId = `edge-dir-${director.id}-${compId}`;
        const edge: CytoscapeEdgeElement = {
          group: 'edges',
          data: {
            id: edgeId,
            source: director.id,
            target: compId,
            label: 'DIRECTED_BY',
            type: 'DIRECTED_BY',
          },
          classes: 'edge-directorship'
        };
        elements.push(edge);
      }
    });
  });

  // 3. Address Nodes and REGISTERED_AT Edges
  cluster.addresses.forEach((address) => {
    if (!nodeMap.has(address.id)) {
      nodeMap.add(address.id);
      const node: CytoscapeNodeElement = {
        group: 'nodes',
        data: {
          id: address.id,
          label: address.fullAddress.length > 28 ? address.fullAddress.substring(0, 26) + '...' : address.fullAddress,
          type: 'ADDRESS',
          clusterId: cluster.id,
          metadata: {
            fullAddress: address.fullAddress,
            city: address.city,
            country: address.country,
            type: address.type,
            registeredCount: address.registeredEntityCount,
            isVirtualOfficeSuspect: address.isVirtualOfficeSuspect,
          }
        },
        classes: [
          'node-address',
          address.isVirtualOfficeSuspect ? 'virtual-office-suspect' : 'physical-hq'
        ].filter(Boolean).join(' ')
      };
      elements.push(node);
    }

    // Connect companies registered at this address
    cluster.companies
      .filter((c) => c.registeredAddressId === address.id)
      .forEach((company) => {
        const edgeId = `edge-addr-${company.id}-${address.id}`;
        const edge: CytoscapeEdgeElement = {
          group: 'edges',
          data: {
            id: edgeId,
            source: company.id,
            target: address.id,
            label: 'REGISTERED_AT',
            type: 'REGISTERED_AT',
          },
          classes: 'edge-registration'
        };
        elements.push(edge);
      });
  });

  // 4. Transactions as Directed Weighted Edges
  cluster.transactions.forEach((tx) => {
    const isSourceInCluster = cluster.companies.some(c => c.id === tx.sourceCompanyId);
    const isTargetInCluster = cluster.companies.some(c => c.id === tx.targetCompanyId);

    if (isSourceInCluster && isTargetInCluster) {
      const edgeId = `edge-tx-${tx.id}`;
      const isSelected = options?.activeTransactionId === tx.id;
      const formattedAmount = `$${(tx.amountUsd / 1000).toFixed(0)}k`;

      const edge: CytoscapeEdgeElement = {
        group: 'edges',
        data: {
          id: edgeId,
          source: tx.sourceCompanyId,
          target: tx.targetCompanyId,
          label: formattedAmount,
          type: 'TRANSACTED_WITH',
          amountUsd: tx.amountUsd,
          isSuspiciousFlow: tx.isRoundTripCandidate || cluster.priority === 'HIGH',
        },
        classes: [
          'edge-transaction',
          tx.isRoundTripCandidate ? 'round-trip-edge' : '',
          isSelected ? 'tx-selected' : '',
        ].filter(Boolean).join(' ')
      };
      elements.push(edge);
    }
  });

  return elements;
}

/**
 * Builds a multi-cluster composite graph for global network exploration
 */
export function buildMultiClusterGraph(clusters: CorporateCluster[]): CytoscapeElement[] {
  const allElements: CytoscapeElement[] = [];
  const visitedIds = new Set<string>();

  clusters.forEach((cluster) => {
    const clusterElements = buildCytoscapeElements(cluster);
    clusterElements.forEach((el) => {
      if (!visitedIds.has(el.data.id)) {
        visitedIds.add(el.data.id);
        allElements.push(el);
      }
    });
  });

  return allElements;
}

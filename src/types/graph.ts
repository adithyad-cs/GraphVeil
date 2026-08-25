import { EntityStatus } from './entities';

export type NodeType = 'COMPANY' | 'DIRECTOR' | 'ADDRESS' | 'TRANSACTION_HUB';

export interface GraphNodeData {
  id: string;
  label: string;
  type: NodeType;
  subType?: string;
  status?: EntityStatus;
  isAnomalyHub?: boolean;
  clusterId?: string;
  riskScore?: number;
  incorporationDate?: string;
  transactionVolumeUsd?: number;
  metadata?: Record<string, unknown>;
}

export interface GraphEdgeData {
  id: string;
  source: string;
  target: string;
  label: string;
  type: string;
  amountUsd?: number;
  transactionCount?: number;
  isSuspiciousFlow?: boolean;
}

export interface CytoscapeNodeElement {
  group: 'nodes';
  data: GraphNodeData;
  classes?: string;
  position?: { x: number; y: number };
}

export interface CytoscapeEdgeElement {
  group: 'edges';
  data: GraphEdgeData;
  classes?: string;
}

export type CytoscapeElement = CytoscapeNodeElement | CytoscapeEdgeElement;

export interface InspectorEntityData {
  id: string;
  label?: string;
  type?: string;
  entityType?: 'NODE' | 'EDGE';
  status?: EntityStatus;
  incorporationDate?: string;
  amountUsd?: number;
  isSuspiciousFlow?: boolean;
  metadata?: {
    jurisdiction?: string;
    industry?: string;
    statedCapital?: number;
    dormancyCount?: number;
    reactivationDate?: string;
    nationality?: string;
    totalDirectorships?: number;
    isNomineeSuspect?: boolean;
    fullAddress?: string;
    city?: string;
    country?: string;
    type?: string;
    registeredCount?: number;
    isVirtualOfficeSuspect?: boolean;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface GraphTopologyMetrics {
  totalNodes: number;
  totalEdges: number;
  density: number;
  diameter: number;
  connectedComponentsCount: number;
  bipartiteRatio: number;
}


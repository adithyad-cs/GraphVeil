/**
 * GraphVeil Entity Domain Models
 * Represents companies, directors, addresses, and transactions
 */

export type EntityStatus = 'ACTIVE' | 'DORMANT' | 'DISSOLVED' | 'UNDER_REVIEW';

export type AddressType = 'COMMERCIAL_HQ' | 'RESIDENTIAL' | 'VIRTUAL_OFFICE_PO_BOX' | 'REGISTERED_AGENT';

export type TransactionType = 
  | 'INVOICE' 
  | 'CONSULTING_FEE' 
  | 'LOAN_FACILITY' 
  | 'CAPITAL_TRANSFER' 
  | 'SUPPLY_CHAIN_SETTLEMENT' 
  | 'DIVIDEND_PAYOUT';

export interface Address {
  id: string;
  fullAddress: string;
  city: string;
  country: string;
  type: AddressType;
  registeredEntityCount: number;
  isVirtualOfficeSuspect: boolean;
}

export interface Director {
  id: string;
  name: string;
  nationality: string;
  appointedCompanyIds: string[];
  totalDirectorships: number;
  isNomineeSuspect: boolean;
}

export interface Company {
  id: string;
  name: string;
  registrationNumber: string;
  jurisdiction: string;
  incorporationDate: string; // ISO format: YYYY-MM-DD
  dissolutionDate?: string;
  status: EntityStatus;
  industry: string;
  registeredAddressId: string;
  directorIds: string[];
  dormancyPeriods: {
    startDate: string;
    endDate: string;
    durationMonths: number;
  }[];
  reactivationDate?: string;
  statedCapitalUsd: number;
}

export interface Transaction {
  id: string;
  sourceCompanyId: string;
  targetCompanyId: string;
  timestamp: string; // ISO format: YYYY-MM-DDTHH:mm:ssZ
  amountUsd: number;
  currency: string;
  type: TransactionType;
  description: string;
  isRoundTripCandidate?: boolean;
  burstGroup?: string;
}

export type RelationshipType = 
  | 'DIRECTED_BY' 
  | 'REGISTERED_AT' 
  | 'TRANSACTED_WITH' 
  | 'BENEFICIAL_OWNERSHIP' 
  | 'SUBSIDIARY_OF'
  | 'SHARED_OFFICER';

export interface RelationshipEdge {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationshipType;
  weight?: number;
  details?: string;
}

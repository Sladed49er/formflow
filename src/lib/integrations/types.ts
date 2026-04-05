/**
 * Shared integration payload types for cross-app communication.
 */

/** Contact sync payload sent to AgencyMail */
export interface ContactSyncPayload {
  externalId: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  policyType?: string;
  carrier?: string;
  renewalDate?: string;
  agentName?: string;
  tags?: string[];
  source: string;
  metadata?: Record<string, unknown>;
}

/** Client + policy sync payload sent to BookScan */
export interface BookScanClientPayload {
  externalId: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  clientSince?: string;
  policies?: BookScanPolicyPayload[];
}

export interface BookScanPolicyPayload {
  externalId: string;
  policyNumber?: string;
  lineOfBusiness: string;
  carrier: string;
  premium: number;
  effectiveDate: string;
  expirationDate: string;
  status?: string;
}

/** Response from AgencyMail contact sync */
export interface AgencyMailSyncResponse {
  success: boolean;
  created: number;
  updated: number;
  errors: number;
  total: number;
}

/** Response from BookScan client sync */
export interface BookScanSyncResponse {
  success: boolean;
  clientsUpserted: number;
  policiesUpserted: number;
  syncedAt: string;
}

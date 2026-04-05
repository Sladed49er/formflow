export { syncProspectToAgencyMail, testAgencyMailConnection } from "./agencymail";
export { syncSubmissionToBookScan, testBookScanConnection } from "./bookscan";
export { getIntegrationConfig, isIntegrationEnabled } from "./config";
export type {
  ContactSyncPayload,
  BookScanClientPayload,
  BookScanPolicyPayload,
  AgencyMailSyncResponse,
  BookScanSyncResponse,
} from "./types";

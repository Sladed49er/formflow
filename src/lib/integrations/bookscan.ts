/**
 * FormFlow -> BookScan integration.
 * Syncs intake submission data (with policy info) to BookScan for book analysis.
 */

import { getIntegrationConfig } from "./config";
import type { BookScanClientPayload, BookScanSyncResponse } from "./types";

/**
 * Map intake template types to BookScan line-of-business values.
 */
function mapTemplateToLOB(templateType: string): string {
  const mapping: Record<string, string> = {
    PERSONAL_AUTO: "Personal Auto",
    HOMEOWNERS: "Homeowners",
    RENTERS: "Renters",
    COMMERCIAL_GL: "General Liability",
    BOP: "Business Owners",
    WORKERS_COMP: "Workers Compensation",
    PROFESSIONAL_LIABILITY: "Professional Liability",
    COMMERCIAL_AUTO: "Commercial Auto",
    UMBRELLA: "Umbrella",
    LIFE: "Life",
  };
  return mapping[templateType] || templateType;
}

/**
 * Sync intake submission data to BookScan as a client with optional policy data.
 * Only sends data when policy-related fields are present in the submission.
 * Fails silently so FormFlow submissions are never blocked.
 */
export async function syncSubmissionToBookScan(params: {
  submissionId: string;
  firstName: string;
  lastName: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  templateType?: string | null;
  submissionData: Record<string, unknown>;
}): Promise<BookScanSyncResponse | null> {
  const config = getIntegrationConfig();

  if (!config.bookscan?.enabled) {
    return null;
  }

  const { apiUrl, apiKey } = config.bookscan;
  const data = params.submissionData;

  // Build policy if we have enough policy info from the submission
  const carrier = (data.current_carrier ?? data.carrier ?? data.insurance_company) as string | undefined;
  const premium = parseFloat(String(data.current_premium ?? data.premium ?? data.annual_premium ?? "0"));
  const expirationDate = (data.expiration_date ?? data.policy_expiration ?? data.renewal_date) as string | undefined;
  const effectiveDate = (data.effective_date ?? data.policy_start ?? data.inception_date) as string | undefined;

  const policies: BookScanClientPayload["policies"] = [];

  // Only include policy data if we have at least a carrier and template type
  if (carrier && params.templateType && params.templateType !== "CUSTOM") {
    policies.push({
      externalId: `formflow_policy_${params.submissionId}`,
      lineOfBusiness: mapTemplateToLOB(params.templateType),
      carrier,
      premium: premium || 0,
      effectiveDate: effectiveDate || new Date().toISOString().split("T")[0],
      expirationDate:
        expirationDate ||
        new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: "Active",
    });
  }

  const client: BookScanClientPayload = {
    externalId: `formflow_${params.submissionId}`,
    name: `${params.firstName} ${params.lastName}`.trim() || "Unknown",
    email: params.email ?? undefined,
    phone: params.phone ?? undefined,
    address: params.address ?? undefined,
    city: params.city ?? undefined,
    state: params.state ?? undefined,
    zip: params.zip ?? undefined,
    policies: policies.length > 0 ? policies : undefined,
  };

  try {
    const response = await fetch(`${apiUrl}/api/v1/sync`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ clients: [client] }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "unknown");
      console.error(
        `[Integration] BookScan sync failed (${response.status}): ${errorText.substring(0, 200)}`
      );
      return null;
    }

    const result = (await response.json()) as BookScanSyncResponse;
    console.log(
      `[Integration] BookScan sync success: clients=${result.clientsUpserted} policies=${result.policiesUpserted}`
    );
    return result;
  } catch (error) {
    console.error("[Integration] BookScan sync error:", error);
    return null;
  }
}

/**
 * Test the BookScan connection by hitting the status endpoint.
 */
export async function testBookScanConnection(
  apiUrl: string,
  apiKey: string
): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch(`${apiUrl}/api/v1/status`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      signal: AbortSignal.timeout(5_000),
    });

    if (response.ok) {
      return { ok: true, message: "Connected successfully" };
    }
    return { ok: false, message: `HTTP ${response.status}: ${response.statusText}` };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Connection failed",
    };
  }
}

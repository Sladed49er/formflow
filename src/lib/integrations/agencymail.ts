/**
 * FormFlow -> AgencyMail integration.
 * Syncs new prospects/submissions to AgencyMail as contacts.
 */

import { getIntegrationConfig } from "./config";
import type { ContactSyncPayload, AgencyMailSyncResponse } from "./types";

/**
 * Sync a prospect to AgencyMail as a contact.
 * Fails silently (logs error) so FormFlow submissions are never blocked.
 */
export async function syncProspectToAgencyMail(params: {
  submissionId: string;
  firstName: string;
  lastName: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  formName: string;
  templateType?: string | null;
}): Promise<AgencyMailSyncResponse | null> {
  const config = getIntegrationConfig();

  if (!config.agencymail?.enabled) {
    return null;
  }

  const { apiUrl, apiKey } = config.agencymail;

  const tags = ["formflow-intake"];
  if (params.templateType) {
    tags.push(params.templateType.toLowerCase().replace(/_/g, "-"));
  }

  const contact: ContactSyncPayload = {
    externalId: `formflow_${params.submissionId}`,
    firstName: params.firstName,
    lastName: params.lastName,
    email: params.email ?? undefined,
    phone: params.phone ?? undefined,
    address: params.address ?? undefined,
    city: params.city ?? undefined,
    state: params.state ?? undefined,
    zip: params.zip ?? undefined,
    policyType: params.templateType ?? undefined,
    tags,
    source: "FormFlow",
    metadata: {
      formName: params.formName,
      submissionId: params.submissionId,
    },
  };

  try {
    const response = await fetch(`${apiUrl}/api/v1/contacts/sync`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ contacts: [contact] }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "unknown");
      console.error(
        `[Integration] AgencyMail sync failed (${response.status}): ${errorText.substring(0, 200)}`
      );
      return null;
    }

    const result = (await response.json()) as AgencyMailSyncResponse;
    console.log(
      `[Integration] AgencyMail sync success: created=${result.created} updated=${result.updated}`
    );
    return result;
  } catch (error) {
    console.error("[Integration] AgencyMail sync error:", error);
    return null;
  }
}

/**
 * Test the AgencyMail connection by hitting the status endpoint.
 */
export async function testAgencyMailConnection(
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

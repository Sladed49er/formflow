import { z } from "zod/v4";
import { router, protectedProcedure } from "../init";
import { testAgencyMailConnection } from "@/lib/integrations/agencymail";
import { testBookScanConnection } from "@/lib/integrations/bookscan";
import { getIntegrationConfig } from "@/lib/integrations/config";

export const integrationsRouter = router({
  /** Get current integration status (configured/enabled) */
  status: protectedProcedure.query(async () => {
    const config = getIntegrationConfig();
    return {
      agencymail: {
        configured: !!(config.agencymail?.apiUrl && config.agencymail?.apiKey),
        enabled: config.agencymail?.enabled ?? false,
        apiUrl: config.agencymail?.apiUrl ? maskUrl(config.agencymail.apiUrl) : null,
      },
      bookscan: {
        configured: !!(config.bookscan?.apiUrl && config.bookscan?.apiKey),
        enabled: config.bookscan?.enabled ?? false,
        apiUrl: config.bookscan?.apiUrl ? maskUrl(config.bookscan.apiUrl) : null,
      },
    };
  }),

  /** Test AgencyMail connection */
  testAgencyMail: protectedProcedure.mutation(async () => {
    const config = getIntegrationConfig();
    if (!config.agencymail?.apiUrl || !config.agencymail?.apiKey) {
      return { ok: false, message: "AgencyMail is not configured. Set AGENCYMAIL_API_URL and AGENCYMAIL_API_KEY." };
    }
    return testAgencyMailConnection(config.agencymail.apiUrl, config.agencymail.apiKey);
  }),

  /** Test BookScan connection */
  testBookScan: protectedProcedure.mutation(async () => {
    const config = getIntegrationConfig();
    if (!config.bookscan?.apiUrl || !config.bookscan?.apiKey) {
      return { ok: false, message: "BookScan is not configured. Set BOOKSCAN_API_URL and BOOKSCAN_API_KEY." };
    }
    return testBookScanConnection(config.bookscan.apiUrl, config.bookscan.apiKey);
  }),
});

/** Show partial URL for display (hide credentials if embedded in URL) */
function maskUrl(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return url.substring(0, 30) + "...";
  }
}

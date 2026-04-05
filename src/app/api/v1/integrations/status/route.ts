import { validateApiKey } from "@/lib/api-auth";
import { getIntegrationConfig } from "@/lib/integrations/config";
import { testAgencyMailConnection } from "@/lib/integrations/agencymail";
import { testBookScanConnection } from "@/lib/integrations/bookscan";

export async function GET(request: Request) {
  const auth = await validateApiKey(request);
  if (!auth) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = getIntegrationConfig();

  return Response.json({
    agencymail: {
      configured: !!(config.agencymail?.apiUrl && config.agencymail?.apiKey),
      enabled: config.agencymail?.enabled ?? false,
    },
    bookscan: {
      configured: !!(config.bookscan?.apiUrl && config.bookscan?.apiKey),
      enabled: config.bookscan?.enabled ?? false,
    },
  });
}

export async function POST(request: Request) {
  const auth = await validateApiKey(request);
  if (!auth) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = getIntegrationConfig();
  const results: Record<string, { ok: boolean; message: string }> = {};

  if (config.agencymail?.enabled) {
    results.agencymail = await testAgencyMailConnection(
      config.agencymail.apiUrl,
      config.agencymail.apiKey
    );
  }

  if (config.bookscan?.enabled) {
    results.bookscan = await testBookScanConnection(
      config.bookscan.apiUrl,
      config.bookscan.apiKey
    );
  }

  return Response.json({ results });
}

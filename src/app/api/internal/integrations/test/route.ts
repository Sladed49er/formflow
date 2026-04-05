import { auth } from "@clerk/nextjs/server";
import { getIntegrationConfig } from "@/lib/integrations/config";
import { testAgencyMailConnection } from "@/lib/integrations/agencymail";
import { testBookScanConnection } from "@/lib/integrations/bookscan";

/**
 * Internal endpoint for testing integration connections from the settings UI.
 * Uses Clerk auth (not API key auth).
 */
export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { integration: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const config = getIntegrationConfig();

  if (body.integration === "agencymail") {
    if (!config.agencymail?.apiUrl || !config.agencymail?.apiKey) {
      return Response.json({
        ok: false,
        message: "Not configured. Set AGENCYMAIL_API_URL and AGENCYMAIL_API_KEY environment variables.",
      });
    }
    const result = await testAgencyMailConnection(config.agencymail.apiUrl, config.agencymail.apiKey);
    return Response.json(result);
  }

  if (body.integration === "bookscan") {
    if (!config.bookscan?.apiUrl || !config.bookscan?.apiKey) {
      return Response.json({
        ok: false,
        message: "Not configured. Set BOOKSCAN_API_URL and BOOKSCAN_API_KEY environment variables.",
      });
    }
    const result = await testBookScanConnection(config.bookscan.apiUrl, config.bookscan.apiKey);
    return Response.json(result);
  }

  return Response.json({ error: "Unknown integration" }, { status: 400 });
}

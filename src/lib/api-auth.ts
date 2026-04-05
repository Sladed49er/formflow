import { createHash } from "crypto";
import { db } from "@/lib/db";

export async function validateApiKey(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const apiKey = authHeader.substring(7);
  const keyHash = createHash("sha256").update(apiKey).digest("hex");

  const key = await db.apiKey.findUnique({
    where: { keyHash },
    include: { org: true },
  });

  if (!key) return null;

  // Update last used
  await db.apiKey.update({
    where: { id: key.id },
    data: { lastUsedAt: new Date() },
  });

  return { org: key.org, keyId: key.id };
}

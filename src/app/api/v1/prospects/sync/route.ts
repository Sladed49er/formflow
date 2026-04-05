import { validateApiKey } from "@/lib/api-auth";
import { db } from "@/lib/db";
import { z } from "zod/v4";

const syncSchema = z.object({
  prospects: z.array(
    z.object({
      firstName: z.string(),
      lastName: z.string(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      zip: z.string().optional(),
      tags: z.array(z.string()).optional(),
    })
  ),
});

export async function POST(request: Request) {
  const auth = await validateApiKey(request);
  if (!auth) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = syncSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", details: parsed.error.issues },
      { status: 400 }
    );
  }

  const results = [];
  for (const prospect of parsed.data.prospects) {
    const created = await db.prospect.create({
      data: {
        orgId: auth.org.id,
        firstName: prospect.firstName,
        lastName: prospect.lastName,
        email: prospect.email,
        phone: prospect.phone,
        address: prospect.address,
        city: prospect.city,
        state: prospect.state,
        zip: prospect.zip,
        source: "API Sync",
        tags: prospect.tags ?? [],
      },
    });
    results.push({ id: created.id, name: `${prospect.firstName} ${prospect.lastName}` });
  }

  return Response.json({
    success: true,
    synced: results.length,
    prospects: results,
  });
}

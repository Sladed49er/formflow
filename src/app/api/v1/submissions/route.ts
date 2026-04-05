import { validateApiKey } from "@/lib/api-auth";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const auth = await validateApiKey(request);
  if (!auth) {
    return Response.json({ error: "Unauthorized. Provide a valid API key." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const limit = parseInt(searchParams.get("limit") ?? "50", 10);
  const offset = parseInt(searchParams.get("offset") ?? "0", 10);

  const where: Record<string, unknown> = { orgId: auth.org.id };
  if (status) {
    where.status = status.toUpperCase();
  }

  const submissions = await db.intakeSubmission.findMany({
    where,
    take: Math.min(limit, 100),
    skip: offset,
    orderBy: { submittedAt: "desc" },
    include: {
      form: { select: { name: true, shareToken: true } },
    },
  });

  const total = await db.intakeSubmission.count({ where });

  return Response.json({
    data: submissions.map((sub) => ({
      id: sub.id,
      formName: sub.form.name,
      prospectName: sub.prospectName,
      prospectEmail: sub.prospectEmail,
      prospectPhone: sub.prospectPhone,
      status: sub.status,
      data: sub.data,
      submittedAt: sub.submittedAt.toISOString(),
      notes: sub.notes,
    })),
    total,
    limit,
    offset,
  });
}

import { z } from "zod/v4";
import { router, protectedProcedure } from "../init";

export const prospectsRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        search: z.string().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const where: Record<string, unknown> = { orgId: ctx.org.id };

      if (input?.search) {
        where.OR = [
          { firstName: { contains: input.search, mode: "insensitive" } },
          { lastName: { contains: input.search, mode: "insensitive" } },
          { email: { contains: input.search, mode: "insensitive" } },
        ];
      }

      const [prospects, total] = await Promise.all([
        ctx.db.prospect.findMany({
          where,
          orderBy: { createdAt: "desc" },
          take: input?.limit ?? 50,
          skip: input?.offset ?? 0,
          include: {
            _count: {
              select: { submissions: true, acordForms: true },
            },
          },
        }),
        ctx.db.prospect.count({ where }),
      ]);

      return { prospects, total };
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.prospect.findFirst({
        where: { id: input.id, orgId: ctx.org.id },
        include: {
          submissions: {
            orderBy: { submittedAt: "desc" },
            include: { form: { select: { name: true } } },
          },
          acordForms: {
            orderBy: { createdAt: "desc" },
            include: { template: { select: { formNumber: true, name: true } } },
          },
        },
      });
    }),

  exportCsv: protectedProcedure.query(async ({ ctx }) => {
    const prospects = await ctx.db.prospect.findMany({
      where: { orgId: ctx.org.id },
      orderBy: { createdAt: "desc" },
    });

    const headers = ["First Name", "Last Name", "Email", "Phone", "Address", "City", "State", "ZIP", "Source", "Created"];
    const rows = prospects.map((p) => [
      p.firstName,
      p.lastName,
      p.email ?? "",
      p.phone ?? "",
      p.address ?? "",
      p.city ?? "",
      p.state ?? "",
      p.zip ?? "",
      p.source ?? "",
      p.createdAt.toISOString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    return csv;
  }),
});

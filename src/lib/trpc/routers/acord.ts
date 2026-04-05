import { z } from "zod/v4";
import { router, protectedProcedure } from "../init";

export const acordRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.acordForm.findMany({
      where: { orgId: ctx.org.id },
      orderBy: { createdAt: "desc" },
      include: {
        template: { select: { formNumber: true, name: true } },
        prospect: { select: { firstName: true, lastName: true } },
      },
    });
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.acordForm.findFirst({
        where: { id: input.id, orgId: ctx.org.id },
        include: {
          template: true,
          prospect: true,
          submission: true,
        },
      });
    }),

  create: protectedProcedure
    .input(
      z.object({
        templateId: z.string(),
        prospectId: z.string().optional(),
        submissionId: z.string().optional(),
        fieldValues: z.record(z.string(), z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.acordForm.create({
        data: {
          orgId: ctx.org.id,
          templateId: input.templateId,
          prospectId: input.prospectId,
          submissionId: input.submissionId,
          fieldValues: (input.fieldValues ?? {}) as Record<string, string>,
          createdById: ctx.user.id,
        },
      });
    }),

  updateFields: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        fieldValues: z.record(z.string(), z.string()),
        completionPct: z.number().min(0).max(100),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.acordForm.update({
        where: { id: input.id, orgId: ctx.org.id },
        data: {
          fieldValues: input.fieldValues as Record<string, string>,
          completionPct: input.completionPct,
          status: input.completionPct === 100 ? "COMPLETED" : "DRAFT",
        },
      });
    }),

  markExported: protectedProcedure
    .input(z.object({ id: z.string(), pdfUrl: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.acordForm.update({
        where: { id: input.id, orgId: ctx.org.id },
        data: {
          status: "EXPORTED",
          pdfUrl: input.pdfUrl,
        },
      });
    }),
});

import { z } from "zod/v4";
import { router, protectedProcedure } from "../init";

export const submissionsRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        status: z.enum(["NEW", "REVIEWED", "CONVERTED"]).optional(),
        formId: z.string().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const where: Record<string, unknown> = { orgId: ctx.org.id };
      if (input?.status) where.status = input.status;
      if (input?.formId) where.formId = input.formId;

      const [submissions, total] = await Promise.all([
        ctx.db.intakeSubmission.findMany({
          where,
          orderBy: { submittedAt: "desc" },
          take: input?.limit ?? 50,
          skip: input?.offset ?? 0,
          include: {
            form: { select: { name: true } },
          },
        }),
        ctx.db.intakeSubmission.count({ where }),
      ]);

      return { submissions, total };
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.intakeSubmission.findFirst({
        where: { id: input.id, orgId: ctx.org.id },
        include: {
          form: { include: { template: true } },
          reviewedBy: { select: { name: true } },
        },
      });
    }),

  updateStatus: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(["NEW", "REVIEWED", "CONVERTED"]),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.intakeSubmission.update({
        where: { id: input.id, orgId: ctx.org.id },
        data: {
          status: input.status,
          reviewedById: input.status !== "NEW" ? ctx.user.id : undefined,
          notes: input.notes,
        },
      });
    }),

  convertToProspect: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const submission = await ctx.db.intakeSubmission.findFirst({
        where: { id: input.id, orgId: ctx.org.id },
        include: { form: true },
      });

      if (!submission) throw new Error("Submission not found");

      const data = submission.data as Record<string, string>;

      const prospect = await ctx.db.prospect.create({
        data: {
          orgId: ctx.org.id,
          firstName: data.first_name ?? data.contact_name ?? "Unknown",
          lastName: data.last_name ?? "",
          email: submission.prospectEmail,
          phone: submission.prospectPhone,
          address: data.address ?? data.business_address,
          city: data.city ?? data.business_city,
          state: data.state ?? data.business_state,
          zip: data.zip ?? data.business_zip,
          source: submission.form.name,
        },
      });

      await ctx.db.intakeSubmission.update({
        where: { id: input.id },
        data: {
          status: "CONVERTED",
          prospectId: prospect.id,
          reviewedById: ctx.user.id,
        },
      });

      return prospect;
    }),
});

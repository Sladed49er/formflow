import { z } from "zod/v4";
import { router, protectedProcedure } from "../init";

export const orgRouter = router({
  get: protectedProcedure.query(async ({ ctx }) => {
    return ctx.org;
  }),

  update: protectedProcedure
    .input(
      z.object({
        agencyName: z.string().optional(),
        agencyPhone: z.string().optional(),
        agencyEmail: z.string().optional(),
        website: z.string().optional(),
        brandColor: z.string().optional(),
        brandLogo: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.organization.update({
        where: { id: ctx.org.id },
        data: input,
      });
    }),

  dashboardStats: protectedProcedure.query(async ({ ctx }) => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [
      totalSubmissions,
      weekSubmissions,
      monthSubmissions,
      pendingReview,
      activeForms,
      totalProspects,
    ] = await Promise.all([
      ctx.db.intakeSubmission.count({ where: { orgId: ctx.org.id } }),
      ctx.db.intakeSubmission.count({
        where: { orgId: ctx.org.id, submittedAt: { gte: weekAgo } },
      }),
      ctx.db.intakeSubmission.count({
        where: { orgId: ctx.org.id, submittedAt: { gte: monthAgo } },
      }),
      ctx.db.intakeSubmission.count({
        where: { orgId: ctx.org.id, status: "NEW" },
      }),
      ctx.db.intakeForm.count({
        where: { orgId: ctx.org.id, status: "ACTIVE" },
      }),
      ctx.db.prospect.count({ where: { orgId: ctx.org.id } }),
    ]);

    return {
      totalSubmissions,
      weekSubmissions,
      monthSubmissions,
      pendingReview,
      activeForms,
      totalProspects,
    };
  }),
});

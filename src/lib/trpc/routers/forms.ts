import { z } from "zod/v4";
import { router, protectedProcedure } from "../init";
import { generateShareToken } from "@/lib/utils";

export const formsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.intakeForm.findMany({
      where: { orgId: ctx.org.id },
      orderBy: { createdAt: "desc" },
      include: {
        template: { select: { name: true, type: true } },
        _count: { select: { submissions: true } },
      },
    });
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.intakeForm.findFirst({
        where: { id: input.id, orgId: ctx.org.id },
        include: {
          template: true,
          submissions: {
            orderBy: { submittedAt: "desc" },
            take: 10,
          },
        },
      });
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        templateId: z.string(),
        welcomeMessage: z.string().optional(),
        thankYouMessage: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const shareToken = generateShareToken();

      return ctx.db.intakeForm.create({
        data: {
          orgId: ctx.org.id,
          templateId: input.templateId,
          name: input.name,
          shareToken,
          createdById: ctx.user.id,
          brandOverrides: input.welcomeMessage || input.thankYouMessage
            ? { welcomeMessage: input.welcomeMessage, thankYouMessage: input.thankYouMessage }
            : undefined,
        },
      });
    }),

  updateStatus: protectedProcedure
    .input(z.object({ id: z.string(), status: z.enum(["ACTIVE", "PAUSED"]) }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.intakeForm.update({
        where: { id: input.id, orgId: ctx.org.id },
        data: { status: input.status },
      });
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.intakeForm.delete({
        where: { id: input.id, orgId: ctx.org.id },
      });
    }),
});

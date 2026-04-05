import { router } from "./init";
import { formsRouter } from "./routers/forms";
import { submissionsRouter } from "./routers/submissions";
import { prospectsRouter } from "./routers/prospects";
import { acordRouter } from "./routers/acord";
import { orgRouter } from "./routers/org";
import { integrationsRouter } from "./routers/integrations";

export const appRouter = router({
  forms: formsRouter,
  submissions: submissionsRouter,
  prospects: prospectsRouter,
  acord: acordRouter,
  org: orgRouter,
  integrations: integrationsRouter,
});

export type AppRouter = typeof appRouter;

import { createRoute } from "hono-fsr";
import {
  duplicateOption,
  getOptionById,
} from "../../../../../features/projects/services.js";

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  if (!projectId || !optionId) {
    return c.notFound();
  }

  const [error, option] = await getOptionById(optionId);
  if (error || option.projectId !== projectId) {
    return c.notFound();
  }

  await duplicateOption(optionId);
  return c.redirect(`/projects/${projectId}`, 303);
});

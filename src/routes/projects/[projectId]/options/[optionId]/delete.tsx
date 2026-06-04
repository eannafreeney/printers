import { createRoute } from "hono-fsr";
import {
  deleteOptionById,
  getOptionsByProjectId,
} from "../../../../../features/projects/services.js";
import Alert from "../../../../../components/Alert.js";
import OptionTable from "../../../../../features/options/components/OptionTable.js";

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  if (!projectId || !optionId) {
    return c.notFound();
  }

  const [error] = await deleteOptionById(optionId);
  if (error) {
    return c.html(<Alert type="danger" message="Failed to delete option" />);
  }

  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);
  if (optionsError) {
    return c.html(<Alert type="danger" message="Failed to get options" />);
  }
  return c.html(
    <>
      <Alert type="success" message="Option deleted successfully" />
      <OptionTable options={allOptions} projectId={projectId} />
    </>,
  );
});

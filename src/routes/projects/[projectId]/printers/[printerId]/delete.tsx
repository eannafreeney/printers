import { createRoute } from "hono-fsr";

import Alert from "../../../../../components/Alert";
import PrintersTable from "../../../../../features/printers/PrintersTable";
import {
  deletePrinterById,
  getPrintersByProjectId,
} from "../../../../../features/projects/services";

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const printerId = c.req.param("printerId");
  if (!projectId || !printerId) {
    return c.html(<Alert type="danger" message="Failed to delete printer" />);
  }

  const [error] = await deletePrinterById(printerId);
  if (error) {
    return c.html(<Alert type="danger" message="Failed to delete printer" />);
  }

  const [printersError, printers] = await getPrintersByProjectId(projectId);

  if (printersError) {
    return c.html(<Alert type="danger" message="Failed to get printers" />);
  }

  return c.html(
    <>
      <Alert type="success" message="Printer deleted successfully" />
      <PrintersTable printers={printers} projectId={projectId} />
    </>,
  );
});

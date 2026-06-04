import { createRoute } from "hono-fsr";
import {
  createPrinter,
  getPrintersByProjectId,
} from "../../../../features/projects/services";
import Alert from "../../../../components/Alert";
import PrintersTable from "../../../../features/printers/PrintersTable";
import PrinterForm from "../../../../features/printers/PrinterForm";
import Modal from "../../../../components/Modal";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.notFound();
  }

  return c.html(
    <Modal title="Create Printer">
      <PrinterForm projectId={projectId} />
    </Modal>,
  );
});

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.notFound();
  }

  const formData = await c.req.formData();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !email) {
    return c.html(<Alert type="danger" message="Failed to create printer" />);
  }

  const [error] = await createPrinter({ projectId, name, email });

  if (error) {
    return c.html(<Alert type="danger" message="Failed to create printer" />);
  }

  const [printersError, printers] = await getPrintersByProjectId(projectId);
  if (printersError) {
    return c.html(<Alert type="danger" message="Failed to get printers" />);
  }

  return c.html(
    <>
      <Alert type="success" message="Printer created successfully" />
      <PrintersTable printers={printers} projectId={projectId} />
    </>,
  );
});

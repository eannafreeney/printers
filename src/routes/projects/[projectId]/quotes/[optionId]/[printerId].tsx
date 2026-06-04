import { createRoute } from "hono-fsr";
import Modal from "../../../../../components/Modal";
import QuoteDetailsForm from "../../../../../features/quotes/components/QuoteDetailsForm.js";
import { saveQuoteFromForm } from "../../../../../features/quotes/saveQuoteFromForm.js";
import { getQuoteByOptionPrinter } from "../../../../../features/projects/services.js";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  const printerId = c.req.param("printerId");
  if (!projectId || !optionId || !printerId) {
    return c.notFound();
  }

  const [error, quote] = await getQuoteByOptionPrinter(optionId, printerId);
  if (error) {
    return c.html(<div id="modal-root">Failed to load quote.</div>, 500);
  }

  return c.html(
    <Modal title="Quote Details">
      <QuoteDetailsForm
        variant="internal"
        projectId={projectId}
        optionId={optionId}
        printerId={printerId}
        quote={quote}
      />
    </Modal>,
  );
});

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  const printerId = c.req.param("printerId");
  if (!projectId || !optionId || !printerId) {
    return c.notFound();
  }

  const formData = await c.req.formData();
  await saveQuoteFromForm({
    projectId,
    optionId,
    printerId,
    formData,
    allowChooseAsFinal: true,
  });

  return c.redirect(`/projects/${projectId}/quotes`, 303);
});

import { createRoute } from "hono-fsr";
import {
  getOptionsByProjectId,
  getPrintersByProjectId,
  getProjectById,
  getQuotesByProjectId,
  upsertQuote,
} from "../../../../features/projects/services";
import Alert from "../../../../components/Alert";
import Modal from "../../../../components/Modal";
import QuoteRequestForm from "../../../../features/quotes/components/QuoteRequestForm";
import QuotesTable from "../../../../features/quotes/components/QuotesTable";
import { optionToQuoteRequest } from "../../../../features/options/components/OptionSummary";
import { getAppBaseUrl, sendQuoteRequestEmail } from "../../../../lib/mailer";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.notFound();
  }

  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);
  const [printersError, allPrinters] = await getPrintersByProjectId(projectId);

  if (optionsError || printersError) {
    return c.html(
      <Modal title="Request Quotes">
        <div>Failed to load options or printers</div>
      </Modal>,
    );
  }

  return c.html(
    <Modal title="Request Quotes">
      <QuoteRequestForm
        projectId={projectId}
        allOptions={allOptions}
        allPrinters={allPrinters}
      />
    </Modal>,
  );
});

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.html(<Alert type="danger" message="Project not found" />);
  }

  const formData = await c.req.formData();
  const optionIds = formData
    .getAll("optionIds")
    .map((value) => String(value).trim())
    .filter(Boolean);
  const printerIds = formData
    .getAll("printerIds")
    .map((value) => String(value).trim())
    .filter(Boolean);
  const notes = formData.get("notes")?.toString().trim() ?? "";

  if (optionIds.length === 0 || printerIds.length === 0) {
    return c.html(
      <Alert
        type="danger"
        message="Select at least one option and one printer"
      />,
    );
  }

  for (const optionId of optionIds) {
    for (const printerId of printerIds) {
      await upsertQuote({
        optionId,
        printerId,
        notes,
        status: "requested",
      });
    }
  }

  const [projectError, project] = await getProjectById(projectId);
  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);
  const [printersError, allPrinters] = await getPrintersByProjectId(projectId);
  const [quotesError, allQuotes] = await getQuotesByProjectId(projectId);

  if (projectError || optionsError || printersError || quotesError) {
    return c.html(<Alert type="danger" message="Failed to request quotes" />);
  }

  const selectedOptionIds = new Set(optionIds);
  const selectedPrinterIds = new Set(printerIds);
  const selectedOptions = allOptions.filter((option) =>
    selectedOptionIds.has(option.id),
  );
  const selectedPrinters = allPrinters.filter((printer) =>
    selectedPrinterIds.has(printer.id),
  );
  const appBaseUrl = getAppBaseUrl();

  await Promise.all(
    selectedPrinters.map(async (printer) => {
      if (!printer.email) {
        return;
      }

      const optionsForEmail = selectedOptions.map((option) =>
        optionToQuoteRequest(
          option,
          `${appBaseUrl}/projects/${projectId}/quotes/${option.id}/${printer.id}/respond`,
        ),
      );

      if (optionsForEmail.length === 0) {
        return;
      }

      try {
        await sendQuoteRequestEmail({
          to: printer.email,
          printerName: printer.name,
          projectTitle: project.title,
          options: optionsForEmail,
          notes,
        });
      } catch (error) {
        console.error(
          `Failed to send quote request email to ${printer.email}`,
          error,
        );
      }
    }),
  );

  const visibleQuotes = allQuotes.filter(
    (quote) =>
      quote.status !== ("not_requested" as (typeof allQuotes)[0]["status"]),
  );
  const visibleOptionIds = new Set(
    visibleQuotes.map((quote) => quote.optionId),
  );
  const visiblePrinterIds = new Set(
    visibleQuotes.map((quote) => quote.printerId),
  );
  const visibleOptions = allOptions.filter((option) =>
    visibleOptionIds.has(option.id),
  );
  const visiblePrinters = allPrinters.filter((printer) =>
    visiblePrinterIds.has(printer.id),
  );

  return c.html(
    <>
      <Alert type="success" message="Quotes sent successfully" />
      <QuotesTable
        visibleQuotes={visibleQuotes}
        visibleOptions={visibleOptions}
        visiblePrinters={visiblePrinters}
        projectId={projectId}
      />
    </>,
  );
});

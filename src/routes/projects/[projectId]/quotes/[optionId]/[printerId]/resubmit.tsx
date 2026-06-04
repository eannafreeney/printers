import { createRoute } from "hono-fsr";
import Alert from "../../../../../../components/Alert";
import QuotesTable from "../../../../../../features/quotes/components/QuotesTable.js";
import { optionToQuoteRequest } from "../../../../../../features/options/components/OptionSummary.js";
import { isStaleQuoteRequest } from "../../../../../../features/quotes/staleQuoteRequest.js";
import {
  getOptionById,
  getOptionsByProjectId,
  getPrinterById,
  getPrintersByProjectId,
  getProjectById,
  getQuoteByOptionPrinter,
  getQuotesByProjectId,
  upsertQuote,
} from "../../../../../../features/projects/services.js";
import { getAppBaseUrl, sendQuoteRequestEmail } from "../../../../../../lib/mailer.js";

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  const printerId = c.req.param("printerId");
  if (!projectId || !optionId || !printerId) {
    return c.html(<Alert type="danger" message="Quote not found" />);
  }

  const [quoteError, quote] = await getQuoteByOptionPrinter(optionId, printerId);
  const [optionError, option] = await getOptionById(optionId);
  const [printerError, printer] = await getPrinterById(printerId);
  const [projectError, project] = await getProjectById(projectId);

  if (
    quoteError ||
    optionError ||
    printerError ||
    projectError ||
    option.projectId !== projectId ||
    printer.projectId !== projectId ||
    !quote ||
    !isStaleQuoteRequest(quote)
  ) {
    return c.html(
      <Alert type="danger" message="This quote cannot be resubmitted" />,
    );
  }

  await upsertQuote({
    optionId,
    printerId,
    status: "requested",
    priceCents: null,
    notes: quote.notes ?? undefined,
  });

  const appBaseUrl = getAppBaseUrl();

  if (printer.email) {
    try {
      await sendQuoteRequestEmail({
        to: printer.email,
        printerName: printer.name,
        projectTitle: project.title,
        options: [
          optionToQuoteRequest(
            option,
            `${appBaseUrl}/projects/${projectId}/quotes/${optionId}/${printerId}/respond`,
          ),
        ],
        notes: quote.notes ?? undefined,
      });
    } catch (error) {
      console.error(
        `Failed to resend quote request email to ${printer.email}`,
        error,
      );
      return c.html(
        <Alert type="danger" message="Failed to send reminder email" />,
      );
    }
  }

  const [quotesError, allQuotes] = await getQuotesByProjectId(projectId);
  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);
  const [printersError, allPrinters] = await getPrintersByProjectId(projectId);

  if (quotesError || optionsError || printersError) {
    return c.html(<Alert type="danger" message="Failed to refresh quotes" />);
  }

  const visibleQuotes = allQuotes.filter(
    (q) => q.status !== ("not_requested" as (typeof allQuotes)[0]["status"]),
  );
  const visibleOptionIds = new Set(visibleQuotes.map((q) => q.optionId));
  const visiblePrinterIds = new Set(visibleQuotes.map((q) => q.printerId));
  const visibleOptions = allOptions.filter((o) => visibleOptionIds.has(o.id));
  const visiblePrinters = allPrinters.filter((p) =>
    visiblePrinterIds.has(p.id),
  );

  return c.html(
    <>
      <Alert type="success" message="Quote request resent" />
      <QuotesTable
        visibleQuotes={visibleQuotes}
        visibleOptions={visibleOptions}
        visiblePrinters={visiblePrinters}
        projectId={projectId}
      />
    </>,
  );
});

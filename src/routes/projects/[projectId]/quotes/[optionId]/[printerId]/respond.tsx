import { createRoute } from "hono-fsr";
import QuoteDetailsForm from "../../../../../../features/quotes/components/QuoteDetailsForm.js";
import OptionSummary from "../../../../../../features/options/components/OptionSummary.js";
import { saveQuoteFromForm } from "../../../../../../features/quotes/saveQuoteFromForm.js";
import {
  getPrinterById,
  getProjectById,
  getQuoteByOptionPrinter,
  getOptionById,
} from "../../../../../../features/projects/services.js";
import { MainLayout } from "../../../../../../layouts/MainLayout.js";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  const printerId = c.req.param("printerId");
  if (!projectId || !optionId || !printerId) {
    return c.notFound();
  }

  const [projectError, project] = await getProjectById(projectId);
  const [optionError, option] = await getOptionById(optionId);
  const [printerError, printer] = await getPrinterById(printerId);
  const [quoteError, quote] = await getQuoteByOptionPrinter(
    optionId,
    printerId,
  );

  if (
    projectError ||
    optionError ||
    printerError ||
    quoteError ||
    option.projectId !== projectId ||
    printer.projectId !== projectId
  ) {
    return c.html(
      <MainLayout title="Quote not found">
        <div class="mx-auto max-w-lg p-6">
          <h1 class="text-2xl font-semibold">Quote not found</h1>
          <p class="mt-2 text-slate-600 dark:text-slate-300">
            This quote link is invalid or has expired.
          </p>
        </div>
      </MainLayout>,
      404,
    );
  }

  const saved = c.req.query("saved") === "1";

  return c.html(
    <MainLayout title="Submit quote">
      <div class="mx-auto max-w-lg space-y-6 p-6">
        <header class="space-y-1">
          <h1 class="text-2xl font-semibold">Submit quote</h1>
          <p class="text-slate-600 dark:text-slate-300">
            Client:{" "}
            <span class="font-medium text-slate-900 dark:text-slate-100">
              Tom Sweeney
            </span>
          </p>
          <p class="text-slate-600 dark:text-slate-300">
            Project:{" "}
            <span class="font-medium text-slate-900 dark:text-slate-100">
              {project.title}
            </span>
          </p>
          <p class="text-slate-600 dark:text-slate-300">
            Printer:{" "}
            <span class="font-medium text-slate-900 dark:text-slate-100">
              {printer.name}
            </span>
          </p>
        </header>

        <section class="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
          <h2 class="mb-3 text-lg font-semibold">Option specifications</h2>
          <OptionSummary option={option} />
          {quote?.notes ? (
            <p class="text-slate-600 dark:text-slate-300">
              Notes:{" "}
              <span class="font-medium text-slate-900 dark:text-slate-100">
                {quote.notes}
              </span>
            </p>
          ) : null}
        </section>

        {saved ? (
          <div
            class="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-200"
            role="status"
          >
            Thank you — your quote has been saved. You can update it by
            reselecting the link if needed.
          </div>
        ) : (
          <section class="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
            <QuoteDetailsForm
              variant="printer"
              projectId={projectId}
              optionId={optionId}
              printerId={printerId}
              quote={quote}
            />
          </section>
        )}
      </div>
    </MainLayout>,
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
    allowChooseAsFinal: false,
  });

  return c.redirect(
    `/projects/${projectId}/quotes/${optionId}/${printerId}/respond?saved=1`,
    303,
  );
});

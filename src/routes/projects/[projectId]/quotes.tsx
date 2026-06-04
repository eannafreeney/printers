import { createRoute } from "hono-fsr";
import { ProjectTabs } from "../../../components/ProjectTabs.js";
import {
  getPrintersByProjectId,
  getProjectById,
  getQuotesByProjectId,
  getOptionsByProjectId,
  upsertQuote,
} from "../../../features/projects/services.js";
import { MainLayout } from "../../../layouts/MainLayout.js";
import QuotesMatrix from "../../../features/quotes/components/QuotesMatrix.js";
import { optionToQuoteRequest } from "../../../features/options/components/OptionSummary.js";
import { getAppBaseUrl, sendQuoteRequestEmail } from "../../../lib/mailer.js";
import ProjectForm from "../../../features/projects/components/ProjectForm.js";
import ProjectTitle from "../../../features/projects/components/ProjectTitle.js";
import ErrorPage from "../../../components/ErrorPage.js";
import Alert from "../../../components/Alert.js";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.notFound();
  }

  const [error, project] = await getProjectById(projectId);
  const [quotesError, allQuotes] = await getQuotesByProjectId(projectId);

  if (error || quotesError) {
    return c.html(
      <ErrorPage error={error?.reason ?? quotesError?.reason} />,
      404,
    );
  }

  return c.html(
    <MainLayout title="Quotes">
      <section class="grid gap-8">
        <a href="/">Back to Projects</a>
        <ProjectTitle project={project} />
        <ProjectTabs projectId={project.id} active="quotes" />
        <QuotesMatrix allQuotes={allQuotes} projectId={project.id} />
      </section>
    </MainLayout>,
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

  if (optionIds.length === 0 || printerIds.length === 0) {
    return c.html(<Alert type="danger" message="Failed to request quotes" />);
  }

  for (const optionId of optionIds) {
    for (const printerId of printerIds) {
      await upsertQuote({
        optionId,
        printerId,
        status: "requested",
      });
    }
  }

  const [projectError, project] = await getProjectById(projectId);
  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);
  const [printersError, allPrinters] = await getPrintersByProjectId(projectId);

  if (!projectError && !optionsError && !printersError) {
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
          });
        } catch (error) {
          console.error(
            `Failed to send quote request email to ${printer.email}`,
            error,
          );
        }
      }),
    );
  }

  return c.html(<Alert type="success" message="Quotes sent successfully" />);
});

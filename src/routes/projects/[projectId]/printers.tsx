import { createRoute } from "hono-fsr";
import { ProjectTabs } from "../../../components/ProjectTabs.js";
import {
  getPrintersByProjectId,
  getProjectById,
} from "../../../features/projects/services.js";
import { MainLayout } from "../../../layouts/MainLayout.js";
import PrintersTable from "../../../features/printers/PrintersTable.js";
import ProjectTitle from "../../../features/projects/components/ProjectTitle.js";
import ErrorPage from "../../../components/ErrorPage.js";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.notFound();
  }

  const [error, project] = await getProjectById(projectId);
  const [printersError, allPrinters] = await getPrintersByProjectId(projectId);

  if (error || printersError) {
    return c.html(
      <ErrorPage error={error?.reason ?? printersError?.reason} />,
      404,
    );
  }

  return c.html(
    <MainLayout title="Printers">
      <section class="grid gap-8">
        <a href="/">Back to Projects</a>
        <ProjectTitle project={project} />{" "}
        <ProjectTabs projectId={project.id} active="printers" />
        <PrintersTable printers={allPrinters} projectId={project.id} />
      </section>
    </MainLayout>,
  );
});

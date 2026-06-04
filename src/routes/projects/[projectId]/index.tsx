import { createRoute } from "hono-fsr";
import {
  createOption,
  getProjectById,
  getOptionsByProjectId,
} from "../../../features/projects/services.js";
import { ProjectTabs } from "../../../components/ProjectTabs.js";
import { MainLayout } from "../../../layouts/MainLayout.js";
import OptionTable from "../../../features/options/components/OptionTable.js";
import Alert from "../../../components/Alert.js";
import ProjectTitle from "../../../features/projects/components/ProjectTitle.js";
import ErrorPage from "../../../components/ErrorPage.js";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.html(<Alert type="danger" message="Project not found" />);
  }
  const [error, project] = await getProjectById(projectId);
  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);

  if (error || optionsError) {
    return c.html(
      <ErrorPage error={error?.reason ?? optionsError?.reason} />,
      404,
    );
  }

  return c.html(
    <MainLayout title="Edit Project">
      <section class="grid gap-8">
        <a href="/">Back to Projects</a>
        <ProjectTitle project={project} />
        <ProjectTabs projectId={project.id} active="options" />
        <OptionTable options={allOptions} projectId={project.id} />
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

  const name = String(formData.get("name") ?? "").trim();
  const format = String(formData.get("format") ?? "").trim();
  const size = String(formData.get("size") ?? "").trim();
  const pagesRaw = String(formData.get("pages") ?? "").trim();
  const cover = String(formData.get("cover") ?? "").trim();
  const interior = String(formData.get("interior") ?? "").trim();
  const copiesRaw = String(formData.get("copies") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (name.length === 0 || format.length === 0) {
    return c.html(<Alert type="danger" message="Failed to create option" />);
  }

  const [error] = await createOption({
    projectId,
    name,
    format,
    size: size || undefined,
    pages: pagesRaw ? Number(pagesRaw) : undefined,
    cover: cover || undefined,
    interior: interior || undefined,
    copies: copiesRaw ? Number(copiesRaw) : undefined,
    notes: notes || undefined,
  });
  if (error) {
    return c.html(<Alert type="danger" message="Failed to create option" />);
  }

  return c.html(<Alert type="success" message="Option created successfully" />);
});

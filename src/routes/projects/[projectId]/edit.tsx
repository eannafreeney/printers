import { createRoute } from "hono-fsr";
import {
  getProjectById,
  updateProjectTitle,
} from "../../../features/projects/services";

import Alert from "../../../components/Alert";
import Modal from "../../../components/Modal";
import ProjectForm from "../../../features/projects/components/ProjectForm";
import ProjectTitle from "../../../features/projects/components/ProjectTitle";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.html(<Alert type="danger" message="Project not found" />);
  }

  const [projectError, project] = await getProjectById(projectId);
  if (projectError) {
    return c.html(<Alert type="danger" message="Project not found" />);
  }

  return c.html(
    <Modal title="Edit Project">
      <ProjectForm project={project} />
    </Modal>,
  );
});

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");

  if (!projectId) {
    return c.html(<Alert type="danger" message="Project not found" />);
  }

  const formData = await c.req.formData();
  const title = String(formData.get("title") ?? "").trim();
  if (title.length === 0) {
    return c.html(<Alert type="danger" message="Title is required" />);
  }
  const [projectError, project] = await updateProjectTitle(projectId, title);
  if (projectError) {
    return c.html(<Alert type="danger" message="Failed to update project" />);
  }

  return c.html(
    <>
      <Alert type="success" message="Project updated successfully" />
      <ProjectTitle project={project} />
    </>,
  );
});

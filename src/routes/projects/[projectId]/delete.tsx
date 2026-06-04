import { createRoute } from "hono-fsr";
import {
  deleteProjectById,
  getProjects,
} from "../../../features/projects/services.js";
import Alert from "../../../components/Alert.js";
import { ProjectsTable } from "../../../features/projects/components/ProjectsTable.js";

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.html(<Alert type="danger" message="Project ID is required" />);
  }

  const [error] = await deleteProjectById(projectId);
  if (error) {
    return c.html(<Alert type="danger" message="Failed to delete project" />);
  }

  const [projectsError, projects] = await getProjects();

  if (projectsError) {
    return c.html(<Alert type="danger" message="Failed to get projects" />);
  }

  return c.html(
    <>
      <Alert type="success" message="Project deleted successfully" />
      <ProjectsTable projects={projects} />
    </>,
  );
});

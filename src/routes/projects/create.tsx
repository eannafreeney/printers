import { createProject, getProjects } from "../../features/projects/services";
import { ProjectsTable } from "../../features/projects/components/ProjectsTable";
import Modal from "../../components/Modal";
import { createRoute } from "hono-fsr";
import Alert from "../../components/Alert";
import ProjectForm from "../../features/projects/components/ProjectForm";

export const GET = createRoute(async (c) => {
  return c.html(
    <Modal title="Create Project">
      <ProjectForm />
    </Modal>,
  );
});

export const POST = createRoute(async (c) => {
  const formData = await c.req.formData();
  const title = String(formData.get("title") ?? "").trim();

  if (!title) {
    return c.html(<Alert type="danger" message="Title is required" />);
  }

  const [error, _] = await createProject(title);

  if (error) {
    return c.html(<Alert type="danger" message="Failed to create project" />);
  }

  const [projectsError, projects] = await getProjects();

  if (projectsError) {
    return c.html(<Alert type="danger" message="Failed to get projects" />);
  }

  return c.html(
    <>
      <Alert type="success" message="Project created successfully" />
      <ProjectsTable projects={projects} />
    </>,
  );
});

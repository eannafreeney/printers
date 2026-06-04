import { createRoute } from "hono-fsr";
import { ProjectsTable } from "../features/projects/components/ProjectsTable.js";
import { db } from "../db/index.js";
import { projects } from "../db/schema.js";
import { MainLayout } from "../layouts/MainLayout.js";
import { getProjects } from "../features/projects/services.js";

export const GET = createRoute(async (c) => {
  const [error, projects] = await getProjects();

  if (error) {
    return c.html(
      <MainLayout title="Projects">
        <h1>Projects</h1>
        <p>Error: {error.reason}</p>
      </MainLayout>,
    );
  }

  return c.html(
    <MainLayout title="Projects">
      <ProjectsTable projects={projects} />
    </MainLayout>,
  );
});

export const POST = createRoute(async (c) => {
  const formData = await c.req.formData();
  const title = String(formData.get("title") ?? "").trim();

  if (title.length > 0) {
    await db.insert(projects).values({ title });
  }

  return c.redirect("/", 303);
});

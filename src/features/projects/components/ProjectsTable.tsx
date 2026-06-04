import type { FC } from "hono/jsx";
import type { projects } from "../../../db/schema.js";
import EditButton from "../../../components/EditButton.js";
import DeleteButton from "../../../components/DeleteButton.js";
import Table from "../../../components/Table.js";
import TableHeader from "../../../components/TableHeader.js";

type Project = typeof projects.$inferSelect;

type ProjectsTableProps = {
  projects: Project[];
};

const formatDate = (value: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(value);

export const ProjectsTable: FC<ProjectsTableProps> = ({ projects }) => {
  return (
    <section id="projects-table" class="space-y-4">
      <TableHeader title="Projects" href="/projects/create" />
      {projects.length === 0 ? (
        <p class="text-slate-600 dark:text-slate-300">No projects yet.</p>
      ) : (
        <Table>
          <Table.Head>
            <Table.HeadRow>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200">
                Title
              </th>
              <th class="px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:text-slate-200">
                Created
              </th>
              <th class="px-4 py-3 text-right text-sm font-semibold text-slate-700 dark:text-slate-200">
                Actions
              </th>
            </Table.HeadRow>
          </Table.Head>
          <Table.Body>
            {projects.map((project) => (
              <Table.BodyRow>
                <td class="px-4 py-3 text-sm text-slate-900 dark:text-slate-100">
                  <a href={`/projects/${project.id}`} class="hover:underline">
                    {project.title}
                  </a>
                </td>
                <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                  {formatDate(project.createdAt)}
                </td>
                <td class="px-4 py-3">
                  <div class="flex items-center justify-end gap-2">
                    <EditButton href={`/projects/${project.id}`} />
                    <DeleteButton
                      action={`/projects/${project.id}/delete`}
                      xTarget="projects-table"
                    />
                  </div>
                </td>
              </Table.BodyRow>
            ))}
          </Table.Body>
        </Table>
      )}
    </section>
  );
};

import Input from "../../../components/Input";
import type { Project } from "../../../db/schema";

type Props = {
  project?: Project;
};

const ProjectForm = ({ project }: Props) => {
  const alpineAttrs = {
    "x-target": "project-title projects-table",
    "x-on:ajax:success": "$dispatch('dialog:close')",
  };

  const isEditMode = Boolean(project?.id);

  const action = isEditMode
    ? `/projects/${project?.id}/edit`
    : `/projects/create`;

  return (
    <form method="post" action={action} {...alpineAttrs}>
      <div class="grid max-w-md gap-3">
        <Input name="title" value={project?.title} />
        <div class="flex gap-2">
          <button type="submit" class="btn btn-sm btn-primary cursor-pointer">
            Save
          </button>
          <a href="/" class="btn btn-sm btn-outline cursor-pointer">
            Cancel
          </a>
        </div>
      </div>
    </form>
  );
};

export default ProjectForm;

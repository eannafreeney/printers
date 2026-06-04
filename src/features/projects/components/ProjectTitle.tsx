import EditButton from "../../../components/EditButton";
import { Project } from "../../../db/schema";

type Props = {
  project: Project;
};

const ProjectTitle = ({ project }: Props) => {
  return (
    <div id="project-title" class="flex items-center gap-2">
      <h1 class="text-2xl font-semibold">{project.title}</h1>
      <EditButton href={`/projects/${project.id}/edit`} xTarget="modal-root" />
    </div>
  );
};

export default ProjectTitle;

import { createRoute } from "hono-fsr";
import Modal from "../../../../components/Modal";
import { OptionForm } from "../../../../features/options/components/OptionForm";
import {
  createOption,
  getOptionsByProjectId,
} from "../../../../features/projects/services";
import Alert from "../../../../components/Alert";
import OptionTable from "../../../../features/options/components/OptionTable";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");

  if (!projectId) {
    return c.notFound();
  }

  return c.html(
    <Modal title="Create Option">
      <OptionForm projectId={projectId} />
    </Modal>,
  );
});

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  if (!projectId) {
    return c.notFound();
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

  if (!name || !format) {
    return c.redirect(`/projects/${projectId}`, 303);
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

  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);

  if (optionsError) {
    return c.html(<Alert type="danger" message="Failed to get options" />);
  }

  return c.html(
    <>
      <Alert type="success" message="Option created successfully" />
      <OptionTable options={allOptions} projectId={projectId} />
    </>,
  );
});

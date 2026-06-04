import { createRoute } from "hono-fsr";
import {
  getOptionById,
  getOptionsByProjectId,
  updateOptionById,
} from "../../../../../features/projects/services.js";
import Modal from "../../../../../components/Modal.js";
import { OptionForm } from "../../../../../features/options/components/OptionForm.js";
import Alert from "../../../../../components/Alert.js";
import OptionTable from "../../../../../features/options/components/OptionTable.js";

export const GET = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  if (!projectId || !optionId) {
    return c.notFound();
  }

  const [optionError, option] = await getOptionById(optionId);
  if (optionError || option.projectId !== projectId) {
    return c.notFound();
  }

  return c.html(
    <Modal title="Edit Option">
      <OptionForm projectId={projectId} values={option} />
    </Modal>,
  );
});

export const POST = createRoute(async (c) => {
  const projectId = c.req.param("projectId");
  const optionId = c.req.param("optionId");
  if (!projectId || !optionId) {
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
    return c.redirect(`/projects/${projectId}/options/${optionId}/edit`, 303);
  }

  const [error] = await updateOptionById({
    optionId,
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
    return c.html(<Alert type="danger" message="Failed to update option" />);
  }

  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);

  if (optionsError) {
    return c.html(<Alert type="danger" message="Failed to refresh options" />);
  }

  return c.html(
    <>
      <Alert type="success" message="Option updated successfully" />
      <OptionTable options={allOptions} projectId={projectId} />
    </>,
  );
});

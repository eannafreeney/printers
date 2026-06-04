import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  chooseFinalQuoteForProject,
  upsertQuote,
} from "../projects/services.js";

type SaveQuoteFromFormInput = {
  projectId: string;
  optionId: string;
  printerId: string;
  formData: FormData;
  allowChooseAsFinal?: boolean;
};

export type SaveQuoteFromFormResult = {
  ok: true;
  status: "quoted" | "requested" | "chosen" | "not_possible";
};

export const saveQuoteFromForm = async ({
  projectId,
  optionId,
  printerId,
  formData,
  allowChooseAsFinal = true,
}: SaveQuoteFromFormInput): Promise<SaveQuoteFromFormResult> => {
  const statusRaw = String(formData.get("status") ?? "requested");
  const priceRaw = String(formData.get("price") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  const attachmentRaw = formData.get("attachment");
  let attachmentUrl: string | undefined;

  if (attachmentRaw instanceof File && attachmentRaw.size > 0) {
    const fileExtension =
      path.extname(attachmentRaw.name).toLowerCase() || ".pdf";
    const fileName = `${optionId}-${printerId}-${Date.now()}${fileExtension}`;
    const relativeDir = path.join("uploads", "quotes", projectId);
    const absoluteDir = path.join(process.cwd(), relativeDir);
    const absolutePath = path.join(absoluteDir, fileName);

    await mkdir(absoluteDir, { recursive: true });
    await writeFile(
      absolutePath,
      new Uint8Array(await attachmentRaw.arrayBuffer()),
    );
    attachmentUrl = `/${path.join(relativeDir, fileName).replaceAll(path.sep, "/")}`;
  }

  const status =
    statusRaw === "requested" ||
    statusRaw === "quoted" ||
    statusRaw === "chosen" ||
    statusRaw === "not_possible"
      ? statusRaw
      : "requested";

  const priceCents =
    priceRaw.length > 0 && !Number.isNaN(Number(priceRaw))
      ? Math.round(Number(priceRaw) * 100)
      : undefined;
  const nextStatus = priceCents !== undefined ? "quoted" : status;
  const chooseAsFinal =
    allowChooseAsFinal && formData.get("chooseAsFinal") === "true";

  await upsertQuote({
    optionId,
    printerId,
    status: chooseAsFinal ? "chosen" : nextStatus,
    priceCents,
    isFinal: chooseAsFinal,
    attachmentUrl,
    notes: notes || undefined,
  });

  if (chooseAsFinal) {
    await chooseFinalQuoteForProject({
      projectId,
      optionId,
      printerId,
    });
  }

  return { ok: true, status: chooseAsFinal ? "chosen" : nextStatus };
};

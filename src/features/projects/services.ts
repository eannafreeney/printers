import { db } from "../../db/index.js";
import { printers, projects, quotes, options } from "../../db/schema.js";
import { and, desc, eq, inArray } from "drizzle-orm";
import { ok, err } from "../../lib/result.js";

export const getProjects = async () => {
  try {
    const allProjects = await db.query.projects.findMany({
      orderBy: desc(projects.createdAt),
    });
    return ok(allProjects);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to get projects list", error });
  }
};

export const createProject = async (title: string) => {
  try {
    const newProject = await db.insert(projects).values({ title }).returning();
    return ok(newProject);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to create project", error });
  }
};

export const getProjectById = async (id: string) => {
  try {
    const project = await db.query.projects.findFirst({
      where: eq(projects.id, id),
    });

    if (!project) {
      return err({ reason: "Project not found", error: null });
    }

    return ok(project);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to fetch project", error });
  }
};

export const updateProjectTitle = async (id: string, title: string) => {
  try {
    const updated = await db
      .update(projects)
      .set({ title, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();

    if (updated.length === 0) {
      return err({ reason: "Project not found", error: null });
    }

    return ok(updated[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to update project", error });
  }
};

export const deleteProjectById = async (id: string) => {
  try {
    const deleted = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning({ id: projects.id });

    if (deleted.length === 0) {
      return err({ reason: "Project not found", error: null });
    }

    return ok(deleted[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to delete project", error });
  }
};

export const getOptionsByProjectId = async (projectId: string) => {
  try {
    const allOptions = await db.query.options.findMany({
      where: eq(options.projectId, projectId),
      orderBy: desc(options.createdAt),
    });
    return ok(allOptions);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to fetch options", error });
  }
};

type CreateOptionInput = {
  projectId: string;
  name: string;
  format: string;
  size?: string;
  pages?: number;
  cover?: string;
  interior?: string;
  copies?: number;
  notes?: string;
};

export const createOption = async (input: CreateOptionInput) => {
  try {
    const created = await db
      .insert(options)
      .values({
        projectId: input.projectId,
        name: input.name,
        format: input.format,
        size: input.size,
        pages: input.pages,
        cover: input.cover,
        interior: input.interior,
        copies: input.copies,
        notes: input.notes,
      })
      .returning();

    return ok(created[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to create option", error });
  }
};

export const getOptionById = async (optionId: string) => {
  try {
    const option = await db.query.options.findFirst({
      where: eq(options.id, optionId),
    });
    if (!option) {
      return err({ reason: "Option not found", error: null });
    }
    return ok(option);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to fetch option", error });
  }
};

type UpdateOptionInput = {
  optionId: string;
  name: string;
  format: string;
  size?: string;
  pages?: number;
  cover?: string;
  interior?: string;
  copies?: number;
  notes?: string;
};

export const updateOptionById = async (input: UpdateOptionInput) => {
  try {
    const updated = await db
      .update(options)
      .set({
        name: input.name,
        format: input.format,
        size: input.size ?? null,
        pages: input.pages ?? null,
        cover: input.cover ?? null,
        interior: input.interior ?? null,
        copies: input.copies ?? null,
        notes: input.notes ?? null,
        updatedAt: new Date(),
      })
      .where(eq(options.id, input.optionId))
      .returning();
    if (updated.length === 0) {
      return err({ reason: "Option not found", error: null });
    }
    return ok(updated[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to update option", error });
  }
};

export const deleteOptionById = async (optionId: string) => {
  try {
    const deleted = await db
      .delete(options)
      .where(eq(options.id, optionId))
      .returning({ id: options.id });
    if (deleted.length === 0) {
      return err({ reason: "Option not found", error: null });
    }
    return ok(deleted[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to delete option", error });
  }
};

export const duplicateOption = async (optionId: string) => {
  try {
    const original = await db.query.options.findFirst({
      where: eq(options.id, optionId),
    });
    if (!original) {
      return err({ reason: "Option not found", error: null });
    }

    const duplicated = await db
      .insert(options)
      .values({
        projectId: original.projectId,
        name: `${original.name} (Copy)`,
        format: original.format,
        size: original.size ?? undefined,
        pages: original.pages ?? undefined,
        cover: original.cover ?? undefined,
        interior: original.interior ?? undefined,
        copies: original.copies ?? undefined,
        notes: original.notes ?? undefined,
        status: "draft",
      })
      .returning();
    return ok(duplicated[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to duplicate option", error });
  }
};

export const getPrintersByProjectId = async (projectId: string) => {
  try {
    const allPrinters = await db.query.printers.findMany({
      where: eq(printers.projectId, projectId),
      orderBy: desc(printers.createdAt),
    });
    return ok(allPrinters);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to fetch printers", error });
  }
};

export const createPrinter = async (input: {
  projectId: string;
  name: string;
  email: string;
}) => {
  try {
    const created = await db.insert(printers).values(input).returning();
    return ok(created[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to create printer", error });
  }
};

export const deletePrinterById = async (printerId: string) => {
  try {
    const deleted = await db
      .delete(printers)
      .where(eq(printers.id, printerId))
      .returning({ id: printers.id });
    return ok(deleted[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to delete printer", error });
  }
};

export const getPrinterById = async (printerId: string) => {
  try {
    const printer = await db.query.printers.findFirst({
      where: eq(printers.id, printerId),
    });
    if (!printer) {
      return err({ reason: "Printer not found", error: null });
    }
    return ok(printer);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to fetch printer", error });
  }
};

export const getQuotesByProjectId = async (projectId: string) => {
  try {
    const projectOptions = await db.query.options.findMany({
      where: eq(options.projectId, projectId),
    });
    const projectPrinters = await db.query.printers.findMany({
      where: eq(printers.projectId, projectId),
    });

    const optionIds = new Set(projectOptions.map((o) => o.id));
    const printerIds = new Set(projectPrinters.map((p) => p.id));
    const optionById = new Map(projectOptions.map((o) => [o.id, o]));
    const printerById = new Map(projectPrinters.map((p) => [p.id, p]));

    const allQuotes = await db.query.quotes.findMany({
      orderBy: desc(quotes.createdAt),
    });

    const filtered = allQuotes
      .filter(
        (quote) =>
          optionIds.has(quote.optionId) && printerIds.has(quote.printerId),
      )
      .map((quote) => ({
        ...quote,
        optionName: optionById.get(quote.optionId)?.name ?? "Unknown",
        printerName: printerById.get(quote.printerId)?.name ?? "Unknown",
      }));

    return ok(filtered);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to fetch quotes", error });
  }
};

export const createQuote = async (input: {
  optionId: string;
  printerId: string;
}) => {
  try {
    const created = await db
      .insert(quotes)
      .values({
        optionId: input.optionId,
        printerId: input.printerId,
        status: "requested",
      })
      .returning();
    return ok(created[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to create quote", error });
  }
};

export const getQuoteByOptionPrinter = async (
  optionId: string,
  printerId: string,
) => {
  try {
    const quote = await db.query.quotes.findFirst({
      where: and(
        eq(quotes.optionId, optionId),
        eq(quotes.printerId, printerId),
      ),
    });

    if (!quote) {
      return ok(null);
    }

    return ok(quote);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to fetch quote", error });
  }
};

export const upsertQuote = async (input: {
  optionId: string;
  printerId: string;
  status: "requested" | "quoted" | "chosen" | "not_possible";
  priceCents?: number | null;
  attachmentUrl?: string;
  isFinal?: boolean;
  notes?: string;
}) => {
  try {
    const existing = await db.query.quotes.findFirst({
      where: and(
        eq(quotes.optionId, input.optionId),
        eq(quotes.printerId, input.printerId),
      ),
    });

    if (existing) {
      const updated = await db
        .update(quotes)
        .set({
          status: input.status,
          priceCents:
            input.priceCents !== undefined
              ? (input.priceCents ?? null)
              : existing.priceCents,
          attachmentUrl: input.attachmentUrl ?? existing.attachmentUrl ?? null,
          isFinal: input.isFinal ?? existing.isFinal ?? false,
          notes: input.notes ?? null,
          updatedAt: new Date(),
        })
        .where(eq(quotes.id, existing.id))
        .returning();
      return ok(updated[0]);
    }

    const created = await db
      .insert(quotes)
      .values({
        optionId: input.optionId,
        printerId: input.printerId,
        status: input.status,
        priceCents: input.priceCents,
        attachmentUrl: input.attachmentUrl,
        isFinal: input.isFinal ?? false,
        notes: input.notes,
      })
      .returning();
    return ok(created[0]);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to save quote", error });
  }
};

export const chooseFinalQuoteForProject = async (input: {
  projectId: string;
  optionId: string;
  printerId: string;
}) => {
  try {
    await db.transaction(async (tx) => {
      const allOptions = await tx.query.options.findMany({
        where: eq(options.projectId, input.projectId),
      });

      for (const option of allOptions) {
        const optionStatus =
          option.id === input.optionId ? "selected" : "rejected";
        await tx
          .update(options)
          .set({ status: optionStatus, updatedAt: new Date() })
          .where(eq(options.id, option.id));
      }

      const optionIds = allOptions.map((option) => option.id);
      if (optionIds.length > 0) {
        await tx
          .update(quotes)
          .set({ isFinal: false, updatedAt: new Date() })
          .where(inArray(quotes.optionId, optionIds));
      }

      await tx
        .update(quotes)
        .set({ isFinal: true, status: "chosen", updatedAt: new Date() })
        .where(
          and(
            eq(quotes.optionId, input.optionId),
            eq(quotes.printerId, input.printerId),
          ),
        );
    });

    return ok(true);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to choose final quote", error });
  }
};

export const selectOptionForProject = async (
  projectId: string,
  selectedOptionId: string,
) => {
  try {
    const allOptions = await db.query.options.findMany({
      where: eq(options.projectId, projectId),
    });

    for (const option of allOptions) {
      const nextStatus =
        option.id === selectedOptionId ? "selected" : "rejected";
      await db
        .update(options)
        .set({ status: nextStatus, updatedAt: new Date() })
        .where(eq(options.id, option.id));
    }

    return ok(true);
  } catch (error) {
    console.error(error);
    return err({ reason: "Failed to select option", error });
  }
};

import { client, db } from "./index.js";
import { printers, projects, quotes, options } from "./schema.js";

const now = new Date();

async function seed() {
  await db.transaction(async (tx) => {
    await tx.delete(quotes);
    await tx.delete(printers);
    await tx.delete(options);
    await tx.delete(projects);

    const [project] = await tx
      .insert(projects)
      .values({
        title: "Spring Catalog Print Run",
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    const [optionA, optionB] = await tx
      .insert(options)
      .values([
        {
          projectId: project.id,
          name: "Premium A4",
          format: "A4",
          size: "210 x 297 mm",
          pages: 64,
          cover: "300gsm gloss, 4/4",
          interior: "115gsm silk, 4/4",
          copies: 2000,
          notes: "Priority candidate for launch event.",
          status: "selected",
          createdAt: now,
          updatedAt: now,
        },
        {
          projectId: project.id,
          name: "Budget A5",
          format: "A5",
          size: "148 x 210 mm",
          pages: 48,
          cover: "250gsm matt, 4/0",
          interior: "80gsm uncoated, 1/1",
          copies: 3000,
          notes: "Needs final decision after pricing.",
          status: "draft",
          createdAt: now,
          updatedAt: now,
        },
      ])
      .returning();

    const [printerA, printerB] = await tx
      .insert(printers)
      .values([
        {
          projectId: project.id,
          name: "Northside Press",
          email: "quotes@northsidepress.example",
          createdAt: now,
          updatedAt: now,
        },
        {
          projectId: project.id,
          name: "Metro Print Co",
          email: "sales@metroprintco.example",
          createdAt: now,
          updatedAt: now,
        },
      ])
      .returning();

    await tx.insert(quotes).values([
      {
        optionId: optionA.id,
        printerId: printerA.id,
        status: "quoted",
        priceCents: 389000,
        notes: "Includes delivery within 5 business days.",
        createdAt: now,
        updatedAt: now,
      },
      {
        optionId: optionA.id,
        printerId: printerB.id,
        status: "requested",
        priceCents: null,
        notes: "Awaiting cover lamination confirmation.",
        createdAt: now,
        updatedAt: now,
      },
      {
        optionId: optionB.id,
        printerId: printerA.id,
        status: "requested",
        priceCents: null,
        notes: "Request sent, awaiting reply.",
        createdAt: now,
        updatedAt: now,
      },
    ]);
  });
}

seed()
  .then(() => {
    console.log("Database seeded successfully.");
  })
  .catch((error) => {
    console.error("Failed to seed database.");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await client.end();
  });

import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

export const optionStatusEnum = pgEnum("option_status", [
  "draft",
  "selected",
  "rejected",
]);

export const quoteStatusEnum = pgEnum("quote_status", [
  "requested",
  "quoted",
  "chosen",
  "not_possible",
]);

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const options = pgTable("options", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, {
      onDelete: "cascade",
    }),
  name: text("name").notNull(),
  format: text("format").notNull(),
  size: text("size"),
  pages: integer("pages"),
  cover: text("cover"),
  interior: text("interior"),
  copies: integer("copies"),
  notes: text("notes"),
  status: optionStatusEnum("status").default("draft").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const printers = pgTable("printers", {
  id: uuid("id").defaultRandom().primaryKey(),

  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, {
      onDelete: "cascade",
    }),

  name: text("name").notNull(),

  email: text("email").notNull(),

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const quotes = pgTable(
  "quotes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    optionId: uuid("option_id")
      .notNull()
      .references(() => options.id, {
        onDelete: "cascade",
      }),
    printerId: uuid("printer_id")
      .notNull()
      .references(() => printers.id, {
        onDelete: "cascade",
      }),
    status: quoteStatusEnum("status").default("requested").notNull(),
    priceCents: integer("price_cents"),
    attachmentUrl: text("attachment_url"),
    isFinal: boolean("is_final").default(false).notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    optionPrinterUnique: unique("quotes_option_printer_unique").on(
      table.optionId,
      table.printerId,
    ),
  }),
);

export type Option = typeof options.$inferSelect;
export type Printer = typeof printers.$inferSelect;
export type Quote = typeof quotes.$inferSelect;
export type Project = typeof projects.$inferSelect;

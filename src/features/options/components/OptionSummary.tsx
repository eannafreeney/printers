import type { Option } from "../../../db/schema";

type OptionSummaryProps = {
  option: Pick<
    Option,
    | "name"
    | "format"
    | "size"
    | "pages"
    | "cover"
    | "interior"
    | "copies"
    | "notes"
  >;
};

const display = (value: string | number | null | undefined) => {
  if (value === null || value === undefined || value === "") {
    return "—";
  }
  return String(value);
};

const OptionSummary = ({ option }: OptionSummaryProps) => (
  <dl class="grid gap-2 text-sm sm:grid-cols-2">
    <div>
      <dt class="font-medium text-slate-500 dark:text-slate-400">Name</dt>
      <dd class="text-slate-900 dark:text-slate-100">{option.name}</dd>
    </div>
    <div>
      <dt class="font-medium text-slate-500 dark:text-slate-400">Format</dt>
      <dd class="text-slate-900 dark:text-slate-100">{option.format}</dd>
    </div>
    <div>
      <dt class="font-medium text-slate-500 dark:text-slate-400">Size</dt>
      <dd class="text-slate-900 dark:text-slate-100">{display(option.size)}</dd>
    </div>
    <div>
      <dt class="font-medium text-slate-500 dark:text-slate-400">Pages</dt>
      <dd class="text-slate-900 dark:text-slate-100">{display(option.pages)}</dd>
    </div>
    <div>
      <dt class="font-medium text-slate-500 dark:text-slate-400">Cover</dt>
      <dd class="text-slate-900 dark:text-slate-100">{display(option.cover)}</dd>
    </div>
    <div>
      <dt class="font-medium text-slate-500 dark:text-slate-400">Interior</dt>
      <dd class="text-slate-900 dark:text-slate-100">
        {display(option.interior)}
      </dd>
    </div>
    <div>
      <dt class="font-medium text-slate-500 dark:text-slate-400">Copies</dt>
      <dd class="text-slate-900 dark:text-slate-100">{display(option.copies)}</dd>
    </div>
    <div class="sm:col-span-2">
      <dt class="font-medium text-slate-500 dark:text-slate-400">Notes</dt>
      <dd class="whitespace-pre-wrap text-slate-900 dark:text-slate-100">
        {display(option.notes)}
      </dd>
    </div>
  </dl>
);

export default OptionSummary;

export type OptionQuoteRequest = {
  name: string;
  format: string;
  size: string | null;
  pages: number | null;
  cover: string | null;
  interior: string | null;
  copies: number | null;
  notes: string | null;
  quoteUrl: string;
};

export const optionToQuoteRequest = (
  option: Option,
  quoteUrl: string,
): OptionQuoteRequest => ({
  name: option.name,
  format: option.format,
  size: option.size,
  pages: option.pages,
  cover: option.cover,
  interior: option.interior,
  copies: option.copies,
  notes: option.notes,
  quoteUrl,
});

export const formatOptionDetailsText = (option: OptionQuoteRequest) => {
  const lines = [
    `Name: ${option.name}`,
    `Format: ${option.format}`,
    `Size: ${option.size ?? "—"}`,
    `Pages: ${option.pages ?? "—"}`,
    `Cover: ${option.cover ?? "—"}`,
    `Interior: ${option.interior ?? "—"}`,
    `Copies: ${option.copies ?? "—"}`,
    `Notes: ${option.notes ?? "—"}`,
  ];
  return lines.join("\n");
};

export const formatOptionDetailsHtml = (option: OptionQuoteRequest) => {
  const row = (label: string, value: string | number | null) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#64748b;vertical-align:top">${label}</td><td style="padding:4px 0">${value ?? "—"}</td></tr>`;

  return `
    <table style="border-collapse:collapse;font-size:14px;margin:8px 0 12px">
      ${row("Name", option.name)}
      ${row("Format", option.format)}
      ${row("Size", option.size)}
      ${row("Pages", option.pages)}
      ${row("Cover", option.cover)}
      ${row("Interior", option.interior)}
      ${row("Copies", option.copies)}
      ${row("Notes", option.notes)}
    </table>
  `;
};

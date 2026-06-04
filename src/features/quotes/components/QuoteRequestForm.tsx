import Textarea from "../../../components/Textarea";
import { Printer, Option } from "../../../db/schema";

type QuoteRequestFormProps = {
  projectId: string;
  allOptions: Option[];
  allPrinters: Printer[];
};

const QuoteRequestForm = ({
  projectId,
  allOptions,
  allPrinters,
}: QuoteRequestFormProps) => {
  const alpineAttrs = {
    "x-target": "quotes-table toast",
    "x-on:ajax:success": "$dispatch('dialog:close')",
  };

  return (
    <form
      method="post"
      action={`/projects/${projectId}/quotes/create`}
      class="grid max-w-3xl gap-3 sm:grid-cols-2"
      {...alpineAttrs}
    >
      <MultipleSelect
        options={allOptions}
        optionName="optionIds"
        title="Options"
      />
      <MultipleSelect
        options={allPrinters}
        optionName="printerIds"
        title="Printers"
      />
      <div class="grid gap-1 sm:col-span-2">
        <label for="notes">Notes</label>
        <Textarea name="notes" />
      </div>
      <div class="sm:col-span-2">
        <button
          type="submit"
          class="rounded-md bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 cursor-pointer"
        >
          Request Quotes
        </button>
      </div>
    </form>
  );
};

export default QuoteRequestForm;

type MultipleSelectProps = {
  options: { id: string; name: string }[];
  optionName: string;
  title: string;
};

const MultipleSelect = ({
  options,
  optionName,
  title,
}: MultipleSelectProps) => (
  <div class="grid gap-2">
    <details class="rounded-md border border-slate-300 dark:border-slate-700">
      <summary class="cursor-pointer px-3 py-2 text-sm font-medium">
        {title}
      </summary>
      <div class="max-h-56 space-y-2 overflow-auto p-3">
        {options.length === 0 ? (
          <p class="text-sm text-slate-500 dark:text-slate-400">
            No options yet.
          </p>
        ) : (
          options.map((option) => (
            <label class="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name={optionName}
                value={option.id}
                class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-700"
              />
              <span>{option.name}</span>
            </label>
          ))
        )}
      </div>
    </details>
  </div>
);

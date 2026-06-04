import Input from "../../../components/Input";
import Textarea from "../../../components/Textarea";
import { Quote } from "../../../db/schema";

type QuoteDetailsFormProps = {
  projectId: string;
  optionId: string;
  printerId: string;
  quote: Quote | null;
  variant?: "internal" | "printer";
};

const inputClass =
  "rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900";

const formatDateTime = (value: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);

const hasResponded = (quote: Quote) => quote.status !== "requested";

const QuoteUpdatedAt = ({ quote, label }: { quote: Quote; label: string }) =>
  hasResponded(quote) ? (
    <p class="text-sm text-slate-600 dark:text-slate-400">
      {label}:{" "}
      <time datetime={quote.updatedAt.toISOString()}>
        {formatDateTime(quote.updatedAt)}
      </time>
    </p>
  ) : null;

const QuoteDetailsForm = ({
  projectId,
  optionId,
  printerId,
  quote,
  variant = "internal",
}: QuoteDetailsFormProps) => {
  const isPrinter = variant === "printer";

  return isPrinter ? (
    <PrinterSubmitQuoteForm
      projectId={projectId}
      optionId={optionId}
      printerId={printerId}
      quote={quote}
    />
  ) : (
    <ManualAddQuoteForm
      projectId={projectId}
      optionId={optionId}
      printerId={printerId}
      quote={quote}
    />
  );
};

export default QuoteDetailsForm;

const StatusSelect = ({ initialStatus }: { initialStatus: string }) => {
  const selectAttrs = {
    "x-model": "status",
  };

  return (
    <div class="grid gap-1">
      <label for="status">Status</label>
      <select id="status" name="status" class={inputClass} {...selectAttrs}>
        <option value="requested" selected={initialStatus === "requested"}>
          Requested
        </option>
        <option value="quoted" selected={initialStatus === "quoted"}>
          Quoted
        </option>
        <option
          value="not_possible"
          selected={initialStatus === "not_possible"}
        >
          Not Possible
        </option>
      </select>
    </div>
  );
};

const ManualAddQuoteForm = ({
  projectId,
  optionId,
  printerId,
  quote,
}: {
  projectId: string;
  optionId: string;
  printerId: string;
  quote: Quote | null;
}) => {
  const initialStatus =
    quote?.status === "chosen" ? "quoted" : (quote?.status ?? "requested");

  const alpineAttrs = {
    "x-data": `{ status: '${initialStatus}' }`,
  };

  return (
    <form
      method="post"
      enctype="multipart/form-data"
      action={`/projects/${projectId}/quotes/${optionId}/${printerId}`}
      {...alpineAttrs}
    >
      {quote ? <QuoteUpdatedAt quote={quote} label="Last updated" /> : null}
      <div class="mt-3 grid gap-3">
        <StatusSelect initialStatus={initialStatus} />
        <div class="grid gap-1" {...{ "x-show": "status === 'quoted'" }}>
          <label for="price">Price (EUR)</label>
          <Input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={
              quote?.priceCents !== null && quote?.priceCents !== undefined
                ? (quote.priceCents / 100).toFixed(2)
                : ""
            }
          />
        </div>
        <div class="grid gap-1">
          <label for="notes">Notes</label>
          <Textarea name="notes" value={quote?.notes ?? ""} />
        </div>
        <div class="grid gap-1">
          {quote?.attachmentUrl ? (
            <a
              href={quote.attachmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-blue-600 hover:underline dark:text-blue-400"
            >
              View attachment
            </a>
          ) : (
            <div {...{ "x-show": "status === 'quoted'" }}>
              <label for="attachment">Quote PDF (optional)</label>
              <Input
                name="attachment"
                type="file"
                accept=".pdf,application/pdf"
              />
            </div>
          )}
        </div>
        <label
          class="flex items-center gap-2 text-sm"
          {...{ "x-show": "status === 'quoted'" }}
        >
          <input
            type="checkbox"
            name="chooseAsFinal"
            value="true"
            class="h-4 w-4 rounded border-slate-300 text-green-600 focus:ring-green-500 dark:border-slate-700"
            checked={quote?.isFinal ?? false}
          />
          <span>Choose as final</span>
        </label>
      </div>
      <button
        type="submit"
        class="mt-3 rounded-md bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 cursor-pointer"
      >
        Save
      </button>
    </form>
  );
};

type PrinterSubmitQuoteFormProps = {
  projectId: string;
  optionId: string;
  printerId: string;
  quote: Quote | null;
};

const PrinterSubmitQuoteForm = ({
  projectId,
  optionId,
  printerId,
  quote,
}: PrinterSubmitQuoteFormProps) => (
  <form
    method="post"
    enctype="multipart/form-data"
    action={`/projects/${projectId}/quotes/${optionId}/${printerId}/respond`}
  >
    {quote ? <QuoteUpdatedAt quote={quote} label="Last submitted" /> : null}
    <div class="mt-3 grid gap-3">
      <div class="grid gap-1">
        <label for="price">Price (EUR)</label>
        <Input name="price" type="number" min="0" step="0.01" required />
      </div>
      <div class="grid gap-1">
        <label for="attachment">Quote PDF (optional)</label>
        <Input name="attachment" type="file" accept=".pdf,application/pdf" />
      </div>
    </div>
    <div class="mt-3 grid gap-1">
      <label for="notes">Notes (optional)</label>
      <Textarea name="notes" />
    </div>
    <button class="mt-4 w-full rounded-md bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 sm:w-auto cursor-pointer">
      Submit quote
    </button>
  </form>
);

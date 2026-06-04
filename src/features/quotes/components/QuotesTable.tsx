import Table from "../../../components/Table";
import TableHeader from "../../../components/TableHeader";
import { Option, Printer, Quote } from "../../../db/schema";
import { isStaleQuoteRequest } from "../staleQuoteRequest";

type Props = {
  visibleQuotes: Quote[];
  visibleOptions: Option[];
  visiblePrinters: Printer[];
  projectId: string;
};

const QuotesTable = ({
  visibleQuotes,
  visibleOptions,
  visiblePrinters,
  projectId,
}: Props) => {
  const quoteByOptionPrinter = new Map(
    visibleQuotes.map((quote) => [
      `${quote.optionId}:${quote.printerId}`,
      quote,
    ]),
  );

  return (
    <section id="quotes-table" class="space-y-4">
      <TableHeader
        title="Quotes"
        href={`/projects/${projectId}/quotes/create`}
        createButtonText="Request"
      />
      {visibleQuotes.length === 0 ? (
        <p class="text-slate-600 dark:text-slate-300">
          No quotes requested yet.
        </p>
      ) : (
        <Table>
          <Table.Head>
            <Table.HeadRow>
              <th class="px-4 py-3 text-left text-sm font-semibold">Option</th>
              {visiblePrinters.map((printer) => (
                <PrinterName key={printer.id} name={printer.name} />
              ))}
            </Table.HeadRow>
          </Table.Head>
          <Table.Body>
            {visibleOptions.map((option) => (
              <OptionRow
                key={option.id}
                name={option.name}
                quoteByOptionPrinter={quoteByOptionPrinter}
                optionId={option.id}
                projectId={projectId}
                visiblePrinters={visiblePrinters}
              />
            ))}
          </Table.Body>
        </Table>
      )}
    </section>
  );
};

export default QuotesTable;

const PrinterName = ({ name }: { name: string }) => (
  <th class="px-4 py-3 text-left text-sm font-semibold">{name}</th>
);

const OptionRow = ({
  name,
  quoteByOptionPrinter,
  optionId,
  projectId,
  visiblePrinters,
}: {
  name: string;
  quoteByOptionPrinter: Map<string, Quote>;
  optionId: string;
  projectId: string;
  visiblePrinters: Printer[];
}) => (
  <Table.BodyRow>
    <td class="px-4 py-3 text-sm">{name}</td>
    {visiblePrinters.map((printer) => (
      <QuoteCell
        key={printer.id}
        quoteByOptionPrinter={quoteByOptionPrinter}
        optionId={optionId}
        printerId={printer.id}
        projectId={projectId}
      />
    ))}
  </Table.BodyRow>
);

const QuoteCell = ({
  quoteByOptionPrinter,
  optionId,
  printerId,
  projectId,
}: {
  quoteByOptionPrinter: Map<string, Quote>;
  optionId: string;
  printerId: string;
  projectId: string;
}) => {
  const quote = quoteByOptionPrinter.get(`${optionId}:${printerId}`);
  if (!quote) {
    return <td class="px-4 py-3 text-sm">-</td>;
  }

  const stale = isStaleQuoteRequest(quote);
  const resubmitAlpineAttrs = {
    "x-target": "quotes-table toast",
  };

  return (
    <td class="px-4 py-3 text-sm">
      <div
        class={`space-y-2 rounded-md p-2 ${
          quote.isFinal
            ? "bg-green-100 dark:bg-green-900/40"
            : stale
              ? "bg-amber-50 dark:bg-amber-900/20"
              : ""
        }`}
      >
        <a
          href={`/projects/${projectId}/quotes/${optionId}/${printerId}`}
          x-target="modal-root"
          class={`block rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 ${
            quote.isFinal ? "hover:bg-green-200 dark:hover:bg-green-900/60" : ""
          }`}
        >
          <div class="flex items-center gap-2">
            <div class="font-medium capitalize">
              {quote.status.replaceAll("_", " ")}
            </div>
            {quote.priceCents ? (
              <div class="text-slate-600 dark:text-slate-300">
                €{(quote.priceCents / 100).toFixed(2)}
              </div>
            ) : null}
            <span class="inline-flex rounded-md bg-slate-100 px-2 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Edit
            </span>
          </div>
        </a>
        {stale ? (
          <div class="space-y-2 border-t border-amber-200 pt-2 dark:border-amber-800">
            <p class="text-xs text-amber-900 dark:text-amber-200">
              No response after 5 days. Send a reminder?
            </p>
            <form
              method="post"
              action={`/projects/${projectId}/quotes/${optionId}/${printerId}/resubmit`}
              {...resubmitAlpineAttrs}
            >
              <button
                type="submit"
                class="cursor-pointer rounded-md bg-amber-600 px-2 py-1 text-xs font-medium text-white hover:bg-amber-700"
              >
                Resubmit
              </button>
            </form>
          </div>
        ) : null}
      </div>
    </td>
  );
};

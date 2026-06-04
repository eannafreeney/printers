import Table from "../../../components/Table";
import { Option, Printer, Quote } from "../../../db/schema";
import { getPrintersByProjectId } from "../../projects/services";
import { getOptionsByProjectId } from "../../projects/services";
import QuotesTable from "./QuotesTable";

type QuotesMatrixProps = {
  allQuotes: Quote[];
  projectId: string;
};

const QuotesMatrix = async ({ allQuotes, projectId }: QuotesMatrixProps) => {
  const [optionsError, allOptions] = await getOptionsByProjectId(projectId);
  const [printersError, allPrinters] = await getPrintersByProjectId(projectId);

  if (optionsError || printersError) {
    return <div>Failed to load options or printers</div>;
  }

  const visibleQuotes = allQuotes.filter(
    (quote) => quote.status !== ("not_requested" as Quote["status"]),
  );

  const visibleOptionIds = new Set(
    visibleQuotes.map((quote) => quote.optionId),
  );
  const visiblePrinterIds = new Set(
    visibleQuotes.map((quote) => quote.printerId),
  );
  const visibleOptions = allOptions.filter((option) =>
    visibleOptionIds.has(option.id),
  );
  const visiblePrinters = allPrinters.filter((printer) =>
    visiblePrinterIds.has(printer.id),
  );

  return (
    <QuotesTable
      visibleQuotes={visibleQuotes}
      visibleOptions={visibleOptions}
      visiblePrinters={visiblePrinters}
      projectId={projectId}
    />
  );
};

export default QuotesMatrix;

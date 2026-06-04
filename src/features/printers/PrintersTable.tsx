import DeleteButton from "../../components/DeleteButton";
import Table from "../../components/Table";
import TableHeader from "../../components/TableHeader";
import { Printer } from "../../db/schema";

type Props = {
  printers: Printer[];
  projectId: string;
};

const PrintersTable = ({ printers, projectId }: Props) => {
  return (
    <section id="printers-table" class="space-y-4">
      <TableHeader
        title="Printers"
        href={`/projects/${projectId}/printers/create`}
      />
      {printers.length === 0 ? (
        <p class="text-slate-600 dark:text-slate-300">No options yet.</p>
      ) : (
        <Table>
          <Table.Head>
            <tr class="bg-slate-50 dark:bg-slate-800/60">
              <th class="px-4 py-3 text-left text-sm font-semibold">Name</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Email</th>
              <th class="px-4 py-3 text-right text-sm font-semibold">
                Actions
              </th>
            </tr>
          </Table.Head>
          <Table.Body>
            {printers.map((printer) => (
              <Table.BodyRow>
                <td class="px-4 py-3 text-sm">{printer.name}</td>
                <td class="px-4 py-3 text-sm">{printer.email}</td>
                <td class="px-4 py-3">
                  <div class="flex justify-end gap-2">
                    <DeleteButton
                      action={`/projects/${projectId}/printers/${printer.id}/delete`}
                      xTarget="printers-table"
                    />
                  </div>
                </td>
              </Table.BodyRow>
            ))}
          </Table.Body>
        </Table>
      )}
    </section>
  );
};

export default PrintersTable;

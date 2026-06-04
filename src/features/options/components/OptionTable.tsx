import DeleteButton from "../../../components/DeleteButton";
import EditButton from "../../../components/EditButton";
import Table from "../../../components/Table";
import TableHeader from "../../../components/TableHeader";
import type { Option } from "../../../db/schema";

type Props = {
  options: Option[];
  projectId: string;
};

const cell = (value: string | number | null | undefined) =>
  value === null || value === undefined || value === "" ? "-" : String(value);

const OptionTable = ({ options, projectId }: Props) => {
  return (
    <section id="options-table" class="space-y-4">
      <TableHeader
        title="Options"
        href={`/projects/${projectId}/options/create`}
      />
      {options.length === 0 ? (
        <p class="text-slate-600 dark:text-slate-300">No options yet.</p>
      ) : (
        <Table>
          <Table.Head>
            <Table.HeadRow>
              <th class="px-4 py-3 text-left text-sm font-semibold">Name</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Size</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Pages</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Copies</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Format</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Notes</th>
              <th class="px-4 py-3 text-right text-sm font-semibold">
                Actions
              </th>
            </Table.HeadRow>
          </Table.Head>
          <Table.Body>
            {options.map((option) => (
              <Table.BodyRow>
                <td class="px-4 py-3 text-sm">{option.name}</td>
                <td class="px-4 py-3 text-sm">{cell(option.size)}</td>
                <td class="px-4 py-3 text-sm">{cell(option.pages)}</td>
                <td class="px-4 py-3 text-sm">{cell(option.copies)}</td>
                <td class="px-4 py-3 text-sm max-w-xs truncate">
                  <td class="px-4 py-3 text-sm">{option.format}</td>
                  {cell(option.notes)}
                </td>
                <td class="px-4 py-3">
                  <div class="flex justify-end gap-2">
                    <EditButton
                      href={`/projects/${projectId}/options/${option.id}/edit`}
                      xTarget="modal-root"
                    />
                    <DeleteButton
                      action={`/projects/${projectId}/options/${option.id}/delete`}
                      xTarget="options-table"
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

export default OptionTable;

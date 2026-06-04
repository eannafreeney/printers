import { PropsWithChildren } from "hono/jsx";
import { ChildType } from "../types.js";

type Props = PropsWithChildren<{
  id?: string;
}>;

const Table = ({ children, id }: Props) => {
  return (
    <div class="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table
        id={id}
        class="min-w-full divide-y divide-slate-200 dark:divide-slate-700"
      >
        {children}
      </table>
    </div>
  );
};

type TableHeadProps = {
  children: ChildType;
};

const TableHead = ({ children }: TableHeadProps) => <thead>{children}</thead>;

type TableHeadRowProps = {
  children: ChildType;
};

export const TableHeadRow = ({ children }: TableHeadRowProps) => (
  <tr class="bg-slate-50 dark:bg-slate-800/60">{children}</tr>
);

type TableBodyProps = {
  children: ChildType;
  id?: string;
  xMerge?: "replace" | "append";
  props?: PropsWithChildren;
};

const TableBody = ({
  children,
  id,
  xMerge = "replace",
  ...props
}: TableBodyProps) => (
  <tbody
    id={id}
    class="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900/40"
    x-merge={xMerge}
    {...props}
  >
    {children}
  </tbody>
);

type TableBodyRowProps = {
  children: ChildType;
};

export const TableBodyRow = ({ children }: TableBodyRowProps) => (
  <tr>{children}</tr>
);

Table.Head = TableHead;
Table.HeadRow = TableHeadRow;
Table.Body = TableBody;
Table.BodyRow = TableBodyRow;

export default Table;

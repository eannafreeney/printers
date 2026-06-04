import Input from "../../components/Input";

type PrinterFormProps = {
  projectId: string;
};

const PrinterForm = ({ projectId }: PrinterFormProps) => {
  const alpineAttrs = {
    "x-target": "printers-table toast",
    "x-on:ajax:success": "$dispatch('dialog:close')",
  };

  return (
    <form
      method="post"
      action={`/projects/${projectId}/printers/create`}
      {...alpineAttrs}
    >
      <div class="grid max-w-full gap-3 sm:grid-cols-2">
        <div class="grid gap-1 sm:col-span-2">
          <label for="name">Name</label>
          <Input name="name" required />
        </div>
        <div class="grid gap-1 sm:col-span-2">
          <label for="email">Email</label>
          <Input name="email" type="email" required />
        </div>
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

export default PrinterForm;

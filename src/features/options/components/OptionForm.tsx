import Input from "../../../components/Input";
import Textarea from "../../../components/Textarea";

type OptionFormValues = {
  id?: string;
  name?: string;
  format?: string;
  size?: string | null;
  pages?: number | null;
  cover?: string | null;
  interior?: string | null;
  copies?: number | null;
  notes?: string | null;
};

type OptionFormProps = {
  projectId: string;
  values?: OptionFormValues;
};

export const OptionForm = ({ projectId, values }: OptionFormProps) => {
  const alpineAttrs = {
    "x-target": "options-table toast",
    "x-on:ajax:success": "$dispatch('dialog:close')",
  };

  const isEditMode = Boolean(values?.id);

  const action = isEditMode
    ? `/projects/${projectId}/options/${values?.id}/edit`
    : `/projects/${projectId}/options/create`;

  return (
    <form method="post" action={action} {...alpineAttrs}>
      <div class="grid max-w-full gap-3 sm:grid-cols-2">
        <div class="grid gap-1 sm:col-span-2">
          <label for="name">Name</label>
          <Input name="name" value={values?.name ?? ""} required />
        </div>
        <div class="grid gap-1">
          <label for="format">Format</label>
          <Input name="format" value={values?.format ?? ""} required />
        </div>
        <div class="grid gap-1">
          <label for="copies">Copies</label>
          <Input
            name="copies"
            type="number"
            min="0"
            value={values?.copies ?? ""}
          />
        </div>
        <div class="grid gap-1">
          <label for="size">Size</label>
          <Input name="size" value={values?.size ?? ""} />
        </div>
        <div class="grid gap-1">
          <label for="pages">Pages</label>
          <Input
            name="pages"
            type="number"
            min="0"
            value={values?.pages ?? ""}
          />
        </div>
        <div class="grid gap-1 sm:col-span-2">
          <label for="cover">Cover</label>
          <Input name="cover" value={values?.cover ?? ""} />
        </div>
        <div class="grid gap-1 sm:col-span-2">
          <label for="interior">Interior</label>
          <Input name="interior" value={values?.interior ?? ""} />
        </div>

        <div class="grid gap-1 sm:col-span-2">
          <label for="notes">Notes (Book Specific)</label>
          <Textarea name="notes" value={values?.notes ?? ""} />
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

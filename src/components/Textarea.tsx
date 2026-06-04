type Props = {
  name: string;
  value?: string;
};

const Textarea = ({ name, value }: Props) => {
  return (
    <textarea
      id={name}
      name={name}
      class="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
    >
      {value ?? ""}
    </textarea>
  );
};

export default Textarea;

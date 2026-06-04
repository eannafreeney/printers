type Props = {
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  value?: string | number;
  min?: string | number;
  step?: string | number;
  accept?: string;
};

const Input = ({
  name,
  type = "text",
  required = false,
  placeholder,
  value,
  min,
  step,
  accept,
}: Props) => {
  return (
    <input
      id={name}
      name={name}
      value={value ?? ""}
      type={type}
      required={required}
      placeholder={placeholder}
      min={min}
      step={step}
      accept={accept}
      class="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
    />
  );
};

export default Input;

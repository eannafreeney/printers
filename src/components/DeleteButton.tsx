type Props = {
  action: string;
  xTarget?: string;
};

const DeleteButton = ({ action, xTarget }: Props) => {
  const targets = [xTarget, "toast"].filter(Boolean).join(" ");

  const alpineAttrs = {
    "x-target": targets,
    "x-on:ajax:success": "$dispatch('dialog:close')",
    "@ajax:before": "confirm('Are you sure?') || $event.preventDefault()",
  };

  return (
    <form method="post" action={action} {...alpineAttrs}>
      <button type="submit" class="btn btn-sm btn-error cursor-pointer">
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;

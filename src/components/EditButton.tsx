const EditButton = ({ href, xTarget }: { href: string; xTarget?: string }) => {
  return (
    <a
      href={href}
      x-target={xTarget}
      class="btn btn-sm btn-primary cursor-pointer"
    >
      Edit
    </a>
  );
};

export default EditButton;

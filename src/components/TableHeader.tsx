type Props = {
  title: string;
  href: string;
  createButtonText?: string;
};

const TableHeader = ({ title, href, createButtonText = "Create" }: Props) => (
  <div class="flex items-center gap-4">
    <h2 class="text-xl font-semibold">{title}</h2>
    <a href={href} x-target="modal-root" class="inline-block">
      <button class="btn btn-sm btn-primary cursor-pointer">
        {createButtonText}
      </button>
    </a>
  </div>
);

export default TableHeader;

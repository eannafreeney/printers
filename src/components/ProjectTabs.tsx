import type { FC } from "hono/jsx";

type TabKey = "options" | "quotes" | "printers";

type ProjectTabsProps = {
  projectId: string;
  active: TabKey;
};

const tabClass = (isActive: boolean) =>
  [
    "rounded-md px-3 py-2 text-sm font-medium transition",
    isActive
      ? "bg-blue-600 text-white"
      : "border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800",
  ].join(" ");

export const ProjectTabs: FC<ProjectTabsProps> = ({ projectId, active }) => {
  const tabs = [
    {
      key: "options" as const,
      href: `/projects/${projectId}`,
      label: "Options",
    },
    {
      key: "printers" as const,
      href: `/projects/${projectId}/printers`,
      label: "Printers",
    },
    {
      key: "quotes" as const,
      href: `/projects/${projectId}/quotes`,
      label: "Quotes",
    },
  ];

  return (
    <nav class="flex flex-wrap gap-2 justify-center">
      {tabs.map((tab) => (
        <a href={tab.href} class={tabClass(active === tab.key)}>
          {tab.label}
        </a>
      ))}
    </nav>
  );
};

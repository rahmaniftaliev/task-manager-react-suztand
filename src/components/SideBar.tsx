export type TaskFilter = "all" | "active" | "done";

interface SideBarProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  counts: { all: number; active: number; done: number };
}

const filters: { key: TaskFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "done", label: "Completed" },
];

const SideBar = ({ filter, onFilterChange, counts }: SideBarProps) => {
  return (
    <aside className="w-full shrink-0 border-b border-[var(--border)] px-4 py-4 sm:w-48 sm:border-b-0 sm:border-r">
      <nav className="flex gap-2 sm:flex-col">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`flex flex-1 items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors sm:flex-none ${
              filter === key
                ? "bg-[var(--accent-bg)] text-[var(--accent)] font-medium"
                : "text-[var(--text)] hover:bg-[var(--accent-bg)]"
            }`}
          >
            <span>{label}</span>
            <span className="text-xs opacity-70">{counts[key]}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default SideBar;

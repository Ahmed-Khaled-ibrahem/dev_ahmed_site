import {
  categoryLabels,
  statusLabels,
  type Category,
  type Status,
} from "@/lib/project-labels";

// Full class names, because Tailwind only finds classes written out in the code.
const statusColors: Record<Status, string> = {
  live: "bg-status-live",
  "open-source": "bg-status-open-source",
  "in-progress": "bg-status-in-progress",
  "client-work": "bg-status-client-work",
  retired: "bg-status-retired",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium">
      <span
        className={`size-2 rounded-full ${statusColors[status]}`}
        aria-hidden="true"
      />
      {statusLabels[status]}
    </span>
  );
}

export function CategoryList({ categories }: { categories: Category[] }) {
  return (
    <span className="text-sm text-muted">
      {categories.map((category) => categoryLabels[category]).join(", ")}
    </span>
  );
}

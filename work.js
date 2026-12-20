import source from "./data/work-items.json" with { type: "json" };
import directory from "./data/people-and-clients.json" with { type: "json" };
export const { today, items } = source;
export const people = Object.fromEntries(
  directory.people.map((p) => [p.initials, p]),
);
export const statuses = {
  blocked: "Blocked",
  in_progress: "In progress",
  client_review: "Client review",
  todo: "To do",
  done: "Done",
};
export const priorities = ["urgent", "high", "normal", "low"];
export const days = (job) =>
  (Date.parse(job.due) - Date.parse(today)) / 86400000;
export function group(job) {
  if (job.status === "done") return 3;
  return job.due < today ? 0 : job.due === today ? 1 : 2;
}
export function compare(a, b) {
  if (group(a) !== group(b)) return group(a) - group(b);
  if (group(a) === 3) return b.due.localeCompare(a.due);
  const order = Object.keys(statuses);
  return (
    priorities.indexOf(a.priority) - priorities.indexOf(b.priority) ||
    a.due.localeCompare(b.due) ||
    order.indexOf(a.status) - order.indexOf(b.status) ||
    a.id.localeCompare(b.id)
  );
}
export function dataset(mode) {
  if (mode === "Empty") return [];
  if (mode !== "Overloaded") return items;
  return Array.from({ length: 5 }, (_, i) =>
    items.map((job) => ({
      ...job,
      id: i ? job.id + "-" + (i + 1) : job.id,
    })),
  ).flat();
}
export function matches(job, filters) {
  const text = [
    job.id,
    job.title,
    job.client,
    job.brand,
    job.type,
    ...job.owners.map((id) => people[id].name),
  ]
    .join(" ")
    .toLowerCase();
  return (
    text.includes(filters.search.trim().toLowerCase()) &&
    Object.entries(filters).every(
      ([key, value]) =>
        key === "search" ||
        !value ||
        (key === "owners" ? job.owners.includes(value) : job[key] === value),
    )
  );
}

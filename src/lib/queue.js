export const PRIORITIES = ["high", "medium", "low"];

const rank = (priority) => {
  const index = PRIORITIES.indexOf(priority);
  return index === -1 ? PRIORITIES.indexOf("medium") : index;
};

/** High priority first; within a priority, whatever was added first. */
export function sortQueue(movies) {
  return [...movies].sort(
    (a, b) =>
      rank(a.priority) - rank(b.priority) ||
      String(a.created_at).localeCompare(String(b.created_at))
  );
}

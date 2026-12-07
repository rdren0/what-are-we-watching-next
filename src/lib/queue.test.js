import { describe, expect, it } from "vitest";
import { sortQueue } from "./queue";

describe("sortQueue", () => {
  it("puts higher priority first, then oldest first", () => {
    const movies = [
      { id: 1, priority: "low", created_at: "2025-01-01" },
      { id: 2, priority: "high", created_at: "2025-01-03" },
      { id: 3, priority: "medium", created_at: "2025-01-02" },
      { id: 4, priority: "high", created_at: "2025-01-02" },
    ];
    expect(sortQueue(movies).map((m) => m.id)).toEqual([4, 2, 3, 1]);
  });

  it("treats a missing priority as medium and does not mutate input", () => {
    const movies = [
      { id: 1, priority: "low", created_at: "2025-01-01" },
      { id: 2, priority: null, created_at: "2025-01-02" },
    ];
    expect(sortQueue(movies).map((m) => m.id)).toEqual([2, 1]);
    expect(movies[0].id).toBe(1);
  });
});

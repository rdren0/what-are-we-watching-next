import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./lib/moviesStore", () => {
  const rows = [
    { id: "a", title: "Alien", priority: "low", created_at: "2025-01-01", release_year: "1979" },
    { id: "b", title: "Heat", priority: "high", created_at: "2025-01-02", added_by: "Sam" },
  ];
  return {
    storeConfigured: true,
    subscribeMovies: (onChange) => {
      onChange(rows);
      return () => {};
    },
    addMovie: vi.fn(),
    removeMovie: vi.fn(),
  };
});

import App from "./App";

describe("App", () => {
  it("shows the highest-priority movie as Now Showing", async () => {
    render(<App />);
    expect(await screen.findByText("Heat")).toBeInTheDocument();
    expect(screen.getByText("NOW SHOWING").closest(".poster")).toHaveTextContent("Heat");
    expect(
      screen.getByText("COMING SOON", { selector: ".poster__label" }).closest(".poster")
    ).toHaveTextContent("Alien");
  });
});

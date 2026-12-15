import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen } from "@testing-library/react";
import AboutPage from "./AboutPage";

describe("About page leadership", () => {
  it("shows a card for every leader, including the Controller", () => {
    render(<AboutPage />);
    expect(screen.getAllByTestId(/^team-card-\d+$/)).toHaveLength(3);
    expect(screen.getByRole("img", { name: "Joe Balaja" })).toBeInTheDocument();
  });

  it("every leadership photo points at a file that ships in public/", () => {
    render(<AboutPage />);
    const imgs = screen.getAllByRole("img").filter((img) => img.getAttribute("src")?.startsWith("/team/"));
    expect(imgs.length).toBeGreaterThan(0);
    for (const img of imgs) {
      const src = img.getAttribute("src")!;
      expect(existsSync(resolve(__dirname, "../../public", src.slice(1))), src).toBe(true);
    }
  });
});

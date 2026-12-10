import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

function visit(path: string) {
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("routes", () => {
  beforeEach(() => {
    document.title = "";
  });

  it("/ renders the home page with a contact section and its own title", () => {
    visit("/");
    expect(screen.getByTestId("section-hero")).toBeInTheDocument();
    expect(screen.getByTestId("section-contact")).toHaveAttribute("id", "contact");
    expect(screen.getByTestId("contact-email")).toHaveAttribute("href", "mailto:chris@waystarservices.com");
    expect(document.title).toBe("Waystar Services | Specialty Finance Asset Servicing");
  });

  it("/about renders the about page with its own title", () => {
    visit("/about");
    expect(screen.getByTestId("section-team")).toBeInTheDocument();
    expect(screen.getByTestId("about-closer-phone")).toHaveAttribute("href", "tel:4104977185");
    expect(document.title).toBe("About | Waystar Services");
  });

  it("an unknown path renders the 404 page, not the home page", () => {
    visit("/no-such-page");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404");
    expect(screen.queryByTestId("section-hero")).not.toBeInTheDocument();
  });

  it("every page has the header and footer", () => {
    for (const path of ["/", "/about"]) {
      const { unmount } = visit(path);
      expect(screen.getByTestId("header")).toBeInTheDocument();
      expect(screen.getByTestId("footer")).toBeInTheDocument();
      unmount();
    }
  });
});

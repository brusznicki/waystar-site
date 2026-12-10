import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("gives working email and phone links", () => {
    render(<Footer />);
    expect(screen.getByTestId("footer-email")).toHaveAttribute("href", "mailto:chris@waystarservices.com");
    expect(screen.getByTestId("footer-phone")).toHaveAttribute("href", "tel:4104977185");
  });

  it("opens the taxlienfees.com link in a new tab without leaking the opener", () => {
    render(<Footer />);
    const link = screen.getByTestId("footer-taxlienfees-link");
    expect(link).toHaveAttribute("href", "https://taxlienfees.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});

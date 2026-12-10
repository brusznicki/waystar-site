import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { Header } from "./Header";

function renderHeader(path = "/") {
  const { hook } = memoryLocation({ path });
  return render(
    <Router hook={hook}>
      <Header />
      <section id="contact">contact section</section>
    </Router>,
  );
}

describe("Header", () => {
  afterEach(() => vi.restoreAllMocks());

  it("links the logo home and About to /about", () => {
    renderHeader();
    expect(screen.getByTestId("header-logo-link")).toHaveAttribute("href", "/");
    expect(screen.getByTestId("nav-about")).toHaveAttribute("href", "/about");
  });

  it("scrolls to the contact section when Contact is clicked", async () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    renderHeader();
    await userEvent.click(screen.getByTestId("nav-contact"));
    expect(scroll).toHaveBeenCalledOnce();
    expect(scroll.mock.contexts[0]).toBe(document.getElementById("contact"));
  });

  it("opens the mobile menu and closes it after choosing Contact", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    renderHeader();
    expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Toggle menu" }));
    expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
    expect(screen.getByTestId("mobile-nav-about")).toHaveAttribute("href", "/about");
    await userEvent.click(screen.getByTestId("mobile-nav-contact"));
    expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
  });

  it("toggles the mobile menu closed with the same button", async () => {
    renderHeader();
    const toggle = screen.getByRole("button", { name: "Toggle menu" });
    await userEvent.click(toggle);
    await userEvent.click(toggle);
    expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
  });
});

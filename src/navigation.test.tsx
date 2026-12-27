import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

function visit(path: string) {
  window.history.pushState({}, "", path);
  return render(<App />);
}

const canonical = () => document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");
const content = (selector: string) => document.head.querySelector(selector)?.getAttribute("content");

describe("moving between pages", () => {
  const scrollIntoView = vi.fn();
  const scrollTo = vi.fn();

  beforeEach(() => {
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal("scrollTo", scrollTo);
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it.each(["/about", "/no-such-page"])("Contact on %s goes to the home page's contact section", async (path) => {
    visit(path);
    await userEvent.click(screen.getByTestId("nav-contact"));
    expect(window.location.pathname + window.location.hash).toBe("/#contact");
    expect(scrollIntoView.mock.contexts.at(-1)).toBe(screen.getByTestId("section-contact"));
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("Contact in the mobile menu on /about closes the menu and goes to the contact section", async () => {
    visit("/about");
    await userEvent.click(screen.getByRole("button", { name: "Toggle menu" }));
    await userEvent.click(screen.getByTestId("mobile-nav-contact"));
    expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
    expect(scrollIntoView.mock.contexts.at(-1)).toBe(screen.getByTestId("section-contact"));
  });

  it("About in the mobile menu closes the menu and opens the page at the top", async () => {
    visit("/");
    await userEvent.click(screen.getByRole("button", { name: "Toggle menu" }));
    await userEvent.click(screen.getByTestId("mobile-nav-about"));
    expect(screen.getByTestId("section-team")).toBeInTheDocument();
    expect(screen.queryByTestId("mobile-menu")).not.toBeInTheDocument();
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "instant" });
  });
});

describe("search engine tags", () => {
  it.each([
    ["/", "https://www.waystarservices.com/"],
    ["/about", "https://www.waystarservices.com/about"],
  ])("%s is indexed under its own URL", (path, url) => {
    visit(path);
    expect(canonical()).toBe(url);
    expect(content('meta[property="og:url"]')).toBe(url);
    expect(content('meta[name="robots"]')).toBe("index, follow");
  });
});

describe("404 page", () => {
  beforeEach(() => vi.stubGlobal("scrollTo", vi.fn()));
  afterEach(() => vi.unstubAllGlobals());

  it("has the header and footer, links home and stays out of search results until the visitor leaves it", async () => {
    visit("/no-such-page");
    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("footer")).toBeInTheDocument();
    expect(document.title).toBe("Page not found | Waystar Services");
    expect(content('meta[name="robots"]')).toBe("noindex");
    expect(canonical()).toBeUndefined();

    await userEvent.click(screen.getByTestId("not-found-home-link"));
    expect(screen.getByTestId("section-hero")).toBeInTheDocument();
    expect(content('meta[name="robots"]')).toBe("index, follow");
    expect(canonical()).toBe("https://www.waystarservices.com/");
  });
});

describe("footer copyright", () => {
  afterEach(() => vi.useRealTimers());

  it("shows the current year", () => {
    vi.useFakeTimers({ now: new Date("2031-06-01T12:00:00Z"), toFake: ["Date"] });
    visit("/");
    expect(screen.getByTestId("footer-copyright")).toHaveTextContent("© 2031 Waystar Services, LLC");
  });
});

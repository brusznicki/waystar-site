import { describe, it, expect, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import { useDocumentMeta } from "./use-document-meta";

function Meta({ title, description }: { title: string; description: string }) {
  useDocumentMeta(title, description);
  return null;
}

const content = (selector: string) => document.head.querySelector(selector)?.getAttribute("content");

describe("useDocumentMeta", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.title = "";
  });

  it("sets the title and every description and preview tag", () => {
    render(<Meta title="About | Waystar" description="Who we are" />);
    expect(document.title).toBe("About | Waystar");
    expect(content('meta[name="description"]')).toBe("Who we are");
    expect(content('meta[property="og:title"]')).toBe("About | Waystar");
    expect(content('meta[property="og:description"]')).toBe("Who we are");
    expect(content('meta[name="twitter:title"]')).toBe("About | Waystar");
    expect(content('meta[name="twitter:description"]')).toBe("Who we are");
  });

  it("updates the tags from index.html in place instead of adding duplicates", () => {
    document.head.innerHTML =
      '<meta name="description" content="fallback"><meta property="og:title" content="fallback">';
    render(<Meta title="New" description="New description" />);
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('meta[property="og:title"]')).toHaveLength(1);
    expect(content('meta[name="description"]')).toBe("New description");
  });

  it("follows a route change to new values", () => {
    const { rerender } = render(<Meta title="Home" description="Home page" />);
    rerender(<Meta title="About" description="About page" />);
    expect(document.title).toBe("About");
    expect(content('meta[property="og:description"]')).toBe("About page");
  });
});

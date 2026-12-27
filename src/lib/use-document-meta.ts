import { useEffect } from "react";

const SITE = "https://www.waystarservices.com";

/**
 * Sets the document title, description and canonical URL for a route.
 *
 * Pass the route's path so search engines index it under its own URL. Omit it
 * for pages that should not be indexed (the 404 page).
 *
 * React 19 hoists <title>/<meta> rendered in a component into <head>, but it
 * appends them alongside the static tags in index.html rather than replacing
 * them, which leaves two of each. This updates the existing tags in place so
 * the head stays clean, and leaves index.html as the no-JS fallback for
 * crawlers.
 */
export function useDocumentMeta(title: string, description: string, path?: string) {
  useEffect(() => {
    document.title = title;

    const set = (selector: string, attr: string, name: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    set('meta[name="description"]', "name", "description", description);
    set('meta[property="og:title"]', "property", "og:title", title);
    set('meta[property="og:description"]', "property", "og:description", description);
    set('meta[name="twitter:title"]', "name", "twitter:title", title);
    set('meta[name="twitter:description"]', "name", "twitter:description", description);
    set('meta[name="robots"]', "name", "robots", path ? "index, follow" : "noindex");

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (path) {
      const url = SITE + path;
      set('meta[property="og:url"]', "property", "og:url", url);
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = url;
    } else {
      canonical?.remove();
    }
  }, [title, description, path]);
}

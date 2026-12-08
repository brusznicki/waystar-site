import { useEffect } from "react";

/**
 * Sets the document title and description for a route.
 *
 * React 19 hoists <title>/<meta> rendered in a component into <head>, but it
 * appends them alongside the static tags in index.html rather than replacing
 * them, which leaves two of each. This updates the existing tags in place so
 * the head stays clean, and leaves index.html as the no-JS fallback for
 * crawlers.
 */
export function useDocumentMeta(title: string, description: string) {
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
  }, [title, description]);
}

# Header and navigation

> **Ticket `header-nav`** · built **yes** · accepted **no** · [BOARD.md](./BOARD.md)
>
> Code: `src/components/Header.tsx`

## What this covers

Sticky header on every page: logo (links to `/`), About link, Contact button, and a mobile menu with the same two items.

## Questions

1. **Contact does nothing on the About page.** It scrolls to `#contact`, which exists only on the home page (verified by grep: `id="contact"` appears only in `HomePage.tsx`). Fix: on `/about`, navigate to `/#contact`. Alternative: make Contact a `mailto:` link. Which do you want?

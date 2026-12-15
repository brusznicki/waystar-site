# Spec: waystarservices.com

> **DRAFT, 2026-12-09.** Written by an agent from the code on `main` (commit 4faa0ce), not from Chris.
> It describes what the site does today. Nothing here is accepted until Chris reviews it.

## Purpose

A credibility page for Waystar Services, LLC, a specialty finance asset servicer in Annapolis, MD. Readers are
investment banks, institutional investors, lenders and funds considering a servicing mandate. The one action
the site asks for: contact Chris by email or phone. *(Inferred from the copy; confirm.)*

## Pages

| Route | File | Ticket |
|---|---|---|
| `/` | `src/pages/HomePage.tsx` | [home](tickets/home.md) |
| `/about` | `src/pages/AboutPage.tsx` | [about](tickets/about.md) |
| anything else | `src/pages/not-found.tsx` | [not-found](tickets/not-found.md) |

Shared on every page: header ([header-nav](tickets/header-nav.md)) and footer ([footer](tickets/footer.md)).

### Home `/`
Hero, Overview, Capabilities (4 cards: Full Servicing, Asset Verification, Cash Administration, Asset
Management Support), Asset Management Support Services (8 services), Technology (4 features), Servicing
Experience ($500M), Contact (address, Chris's email and phone).

### About `/about`
Firm overview, Leadership (Chris Brusznicki, Marisa Mullins, Joe Balaja, with photos, bios and credentials), closing
contact line.

## Cross-cutting

- **Metadata and sharing** ([seo-meta](tickets/seo-meta.md)): per-page title and description via
  `src/lib/use-document-meta.ts`; `index.html` holds the no-JS fallback, canonical and Open Graph tags.
- **Hosting** ([deploy](tickets/deploy.md)): Vercel, SPA rewrite and security headers in `vercel.json`.

## Out of scope (today)

No contact form, no CMS, no analytics, no blog, no client login. The lien payoff site (taxlienfees.com) is a
separate site; this one only links to it.

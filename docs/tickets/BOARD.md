# Ticket board

**The product is [`docs/spec.md`](../spec.md)** (draft). This board lists one ticket per page or feature. Each
ticket ends in `## Questions`; a question lives with the feature it blocks.

9 tickets. **8 built, 0 accepted.** 15 open questions.

## The two stages

| stage | means | who sets it |
|---|---|---|
| **built** | the code exists and does what the ticket says | an agent |
| **accepted** | **Chris has looked at it and said yes** | **Chris, and only Chris** |

**An agent never marks a ticket accepted.** The header line at the top of each ticket is the source; this
table repeats it. Change the ticket header first, then this table.

| ticket | what | built | accepted | open questions |
|---|---|---|---|---:|
| [`home`](./home.md) | Home page | yes | **no** | 2 |
| [`about`](./about.md) | About page | yes | **no** | 1 |
| [`header-nav`](./header-nav.md) | Header and navigation | yes | **no** | 1 |
| [`footer`](./footer.md) | Footer | yes | **no** | 2 |
| [`not-found`](./not-found.md) | 404 page | yes | **no** | 1 |
| [`seo-meta`](./seo-meta.md) | Titles, descriptions, link previews | yes | **no** | 3 |
| [`deploy`](./deploy.md) | Hosting and deploy | yes | **no** | 2 |
| [`ci`](./ci.md) | CI checks on every PR | yes | **no** | 1 |
| [`test-coverage`](./test-coverage.md) | Grow test coverage | no | **no** | 1 |

## Worth answering first

1. [`home`](./home.md) Q1: whether every claim on the home page is current.
2. [`about`](./about.md) Q1: whether the bios are current and approved.
3. [`footer`](./footer.md) Q2: whether to link to taxlienfees.com from this site.

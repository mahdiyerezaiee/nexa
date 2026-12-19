# Nexa architecture

Nexa uses the Next.js App Router. Routes define how customers reach a screen. Features own the customer capabilities that screen provides. A capability such as billing can appear on both an account overview and an invoice page without either route importing the other.

[ADR 0001](adr/0001-feature-based-architecture.md) records the decision and its trade-offs.

## Where code belongs

The application currently lives in `src/app/`. Create the other directories only when they have code to hold. Billing and profile below are illustrative examples.

| Location | Responsibility |
| --- | --- |
| `src/app/` | Route segments, pages, layouts, metadata, route handlers, global styles and composition of features. Keep route-specific presentation beside its route in a private folder such as `_components/`. |
| `src/features/<feature>/` | One customer capability. Keep its UI, business rules, data access, types and tests together. |
| `src/shared/` | Domain-independent code used across capabilities, such as a button or date formatter. |
| `public/` | Files intended for direct public access, such as static images. |
| `docs/` and `docs/adr/` | Current engineering guidance and the decision records that explain it. |

Start a feature with a single named module if that is enough. As it grows, group related files under `components/`, `hooks/` or `server/`. Keep tests next to the code they exercise. Avoid empty scaffolding.

## Imports and feature isolation

| Importing module | Allowed project dependencies |
| --- | --- |
| Route | Its own helpers, feature entry modules and shared code |
| Feature | Its own modules and shared code |
| Shared module | Other shared modules |

Keep imports acyclic. These rules include type-only imports and re-exports. Use `@/` for paths from `src/` and relative imports for nearby files.

- Expose a feature through explicitly chosen files at its root. For example, a page may import `@/features/billing/InvoiceSummary`. Only billing may import its internal `server/get-invoices.ts`. A separate export registry is unnecessary.
- Never import another feature's modules or reach into its state. When a page needs profile and billing together, compose both at the route. Pass each the required values, such as an authorized customer ID.
- Keep business concepts with their owner. Move code to shared only after independent consumers need the same behavior and it can be expressed without feature-specific types or assumptions.

## Server and client boundaries

Pages and layouts are Server Components by default. Keep data fetching, credentials and access checks on the server. Route handlers and Server Actions must validate inputs and authorize access to the requested customer resource on every call.

Place `'use client'` before imports at the smallest interactive entry point that needs state, event handlers or browser APIs. Its runtime imports join the client module graph. Keep server data access out of that graph, including through shared re-exports. A `server/` directory signals intent but does not enforce it.

For example, a server-rendered `InvoiceSummary` can load authorized invoices and pass only serializable display fields to an interactive `InvoiceFilter`. Keep upstream responses and tokens on the server. If a client wrapper needs server-rendered content, pass that content as children from a Server Component.

## Naming and review

- Use lowercase kebab-case for feature names, ordinary folders and utility files, such as `payment-methods/` and `format-amount.ts`.
- Use PascalCase for React components, their files and named types. Use camelCase for functions and variables. Prefix hooks and their filenames with `use`, as in `useInvoiceFilter.ts`.
- Preserve Next.js conventions such as `page.tsx`, `layout.tsx`, `route.ts` and `[invoiceId]/`. Name colocated tests after their subject, such as `format-amount.test.ts`.

During review, trace imports across folders and inspect the values crossing client boundaries. Run `npx --no-install tsc --noEmit` and `npm run lint`. The current checks do not enforce feature ownership.

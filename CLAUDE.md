# CLAUDE.md — The Bancey Foundation

## Project overview

Next.js 16 App Router site for The Bancey Foundation (Ghana charity). TypeScript, Tailwind v4, shadcn/ui, Hygraph CMS. See `CONTEXT.md` for full technical details.

---

## Critical rules

### Next.js params are async — always await them

```ts
// CORRECT
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

// WRONG — slug will be undefined
export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;
```

### Hygraph env var

Always `NEXT_HYGRAPH_ENDPOINT` — never `HYGRAPH_CONTENT_API` or any other name. No auth token (public API).

### GraphQL variables — never hardcode values in queries

```ts
// CORRECT
query GetArticle($slug: String!) { article(where: { slug: $slug }) { ... } }
variables: { slug }

// WRONG — slug will always return the same article
where: { slug: "some-hardcoded-slug" }
```

### Paystack amounts are in pesewas

`amount` sent to Paystack = GHS value × 100. Verify this on both client and server side. Currency must be `"GHS"`.

### Paystack secret key is server-only

`PAYSTACK_SECRET_KEY` — never prefix with `NEXT_PUBLIC_`. Only use in `app/api/` routes.

---

## Tailwind v4 — no tailwind.config.ts

This project uses Tailwind v4. There is **no `tailwind.config.ts`**. All configuration (colors, fonts, radius, container) lives in `app/globals.css` inside `@theme inline {}` and `:root {}`.

When adding new design tokens, add them to `globals.css` — not a config file.

Color semantic tokens to use in components:
- `bg-primary` / `text-primary` — blue (CTAs, links, active states)
- `bg-secondary` / `text-secondary` — green
- `bg-accent` / `text-accent` — gold/yellow
- `text-muted-foreground` — subdued text
- `bg-muted` — light gray backgrounds

---

## File conventions

- All components go in `components/` — not co-located with pages
- shadcn/ui components go in `components/ui/`
- Utility functions go in `lib/`
- `cn()` is available from `lib/utils.ts`
- The article route is `app/article/[slug]/` — NOT `/blog/`, NOT `/stories/`

---

## Adding a new page

1. Create `app/<route>/page.tsx`
2. Import and compose from components in `components/`
3. Add the route to `NAV_ITEMS` in `components/navbar.tsx` if it should appear in nav

---

## Adding a new article field

1. Add the field in Hygraph schema
2. Update `lib/hygraph.ts`:
   - Add to the `Article` TypeScript interface
   - Add to the GraphQL query in `getArticleBySlug`
3. Update `components/article-content.tsx` to render it

---

## Hygraph rich text

Use `@graphcms/rich-text-react-renderer` (NOT `@hygraph/rich-text-react-renderer` — the installed package is `@graphcms/...`):

```ts
import { RichText } from "@graphcms/rich-text-react-renderer";
```

---

## Hero slider animation

The `@keyframes heroIndicatorFill` animation must exist in `globals.css`. The `animKey` state variable in `hero-slider.tsx` increments on each slide change — this remounts the animated `<span>` with a new `key`, which restarts the CSS animation. Do not remove this pattern.

---

## Image config

All Hygraph images come from `graphassets.com`. The wildcard pattern in `next.config.ts` must stay:

```ts
remotePatterns: [{ protocol: "https", hostname: "**.graphassets.com" }]
```

---

## Donation flow (not yet built)

When building the donation components:
- `DonationDialog` is a client component
- It has two tabs: Paystack inline + manual (bank/MoMo)
- After Paystack payment, call `app/api/verify-payment/route.ts` before showing success
- Use EmailJS for manual donation confirmation emails (two templates: notify org + auto-reply donor)
- Preset amounts in GHS: 20, 50, 100, 200, 500, 1000
- See `CONTEXT.md` for full env var names

---

## Deployment

- Vercel (primary host) + Cloudflare (DNS/CDN)
- All env vars must be set in Vercel project settings
- `PAYSTACK_SECRET_KEY` is server-only — double-check it is NOT prefixed with `NEXT_PUBLIC_`

---

## Don't do these things

- Don't create `tailwind.config.ts` — this is Tailwind v4
- Don't use `HYGRAPH_CONTENT_API` or add an `Authorization` header to Hygraph requests
- Don't hardcode slugs or IDs in GraphQL queries — always use variables
- Don't put components inside `app/` — they belong in `components/`
- Don't use `params.slug` directly without awaiting `params` first
- Don't expose `PAYSTACK_SECRET_KEY` to the client

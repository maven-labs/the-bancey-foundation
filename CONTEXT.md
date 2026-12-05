# The Bancey Foundation — Project Context

## What This Is

The official website for **The Bancey Foundation**, a Ghana-based charity organisation. The site communicates the foundation's mission, impact stories, programs, and focus areas — and enables supporters to donate.

**Solo developer:** Wunnam (abassmutala@gmail.com)  
**Deployment:** Vercel + Cloudflare  
**Status:** In active development

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.1.5 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| CMS | Hygraph (GraphQL headless CMS) |
| Payments | Paystack (GHS, inline SDK) |
| Email | EmailJS (`@emailjs/browser`) |
| Animation | Framer Motion |
| Icons | Lucide React |
| Rich Text | `@graphcms/rich-text-react-renderer` |
| Package manager | npm |

---

## Environment Variables

```
NEXT_HYGRAPH_ENDPOINT=          # Hygraph public API endpoint (no auth token needed — public API)
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY= # Paystack publishable key (browser-safe)
PAYSTACK_SECRET_KEY=             # Paystack secret key (server-only, never NEXT_PUBLIC_)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_EMAILJS_TEMPLATE_NOTIFY=   # Template: notify org of new donation
NEXT_PUBLIC_EMAILJS_TEMPLATE_REPLY=    # Template: auto-reply to donor
```

---

## Route Structure

```
app/
├── page.tsx                  # Homepage
├── about/                    # About page
├── article/[slug]/           # Dynamic article/story pages (Hygraph-backed)
│   ├── page.tsx              # RSC: generateStaticParams, generateMetadata, fetch article
│   └── article-content.tsx  # Client component: full article layout
├── contact/                  # Contact page
├── focus-areas/              # Focus areas overview
├── impact-stories/           # Stories listing
└── programs/                 # Programs overview
```

All story/article content uses the same `article/[slug]` layout — there is one article template for every content type.

---

## Component Library

All components live in `components/`. Central, not co-located with pages.

Key components:
- `navbar.tsx` — transparent-to-white scroll, Obama.org-style mega dropdown for "Focus Areas", mobile slide-in panel with accordion
- `hero-slider.tsx` — Williams F1-style progress indicators, `animKey` trick to restart CSS animation
- `article-content.tsx` — three-column editorial layout (share sidebar | body | meta sidebar), rich text, pull quotes, photo strip
- `footer.tsx`
- `stories.tsx`, `all-stories.tsx` — story listings
- `gallery.tsx`, `mission.tsx`, `vision.tsx`, `stats.tsx`, `cta.tsx`, `quote.tsx`
- `ways-to-give.tsx` — donation section (DonationDialog with Paystack + manual fallback planned but not yet wired)
- `getting-involved.tsx`, `mentorship-registration-form.tsx`

`components/ui/` — shadcn/ui generated components

---

## Hygraph CMS Schema

### Article

```
slug              String (unique, used as URL param)
title             String
subtitle          String (optional)
category          String
location          String (optional)
readingTime       Int (minutes)
publishedAt       DateTime
heroImage         Asset
body              RichText
pullQuotes        [PullQuote]  (component repeater, max 2)
photoGallery      [Asset]      (multiple — shown as horizontal scroll strip)
references        [Reference]  (component repeater)
author            Author       (relation, optional — use "The Bancey Foundation" record for org posts)
```

### Author

```
name              String
role              String
bio               String (optional)
initials          String (2 chars, fallback avatar)
photo             Asset (optional)
```

### PullQuote (component)

```
quote             String
source            String (optional — who said it)
```

### Reference (component)

```
label             String  (e.g. "1")
text              String  (citation text)
url               String  (optional)
```

---

## Key Implementation Details

### Hygraph Client (`lib/hygraph.ts`)

- Native `fetch` — no Apollo, no SDK
- Public API: no `Authorization` header needed
- ISR: `next: { revalidate: 60 }` on all fetches
- Always use `NEXT_HYGRAPH_ENDPOINT` (not `HYGRAPH_CONTENT_API`)

### Next.js 15/16 Async Params

Params are a Promise and **must be awaited** in page components:

```ts
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
```

### Paystack Integration

- Currency: **GHS (Ghana Cedis)**
- Amounts sent to Paystack: **pesewas** (multiply GHS × 100)
- Inline JS SDK loaded via `<script>` tag in client component
- Server-side verification at `app/api/verify-payment/route.ts`
  - Validates: `status === "success"`, `amount === expectedAmount`, `currency === "GHS"`
  - Uses `PAYSTACK_SECRET_KEY` — never exposed to client

### EmailJS (manual donation fallback)

- Two templates: notify org + auto-reply to donor
- Initialized once per send (no global `emailjs.init()` call needed — pass public key per-call)
- Package: `@emailjs/browser`

### Tailwind v4 Configuration

- Config lives in `app/globals.css` via `@theme inline` and CSS custom properties
- **No `tailwind.config.ts`** — Tailwind v4 is configured entirely in CSS
- Color tokens (OKLCH):
  - `primary` → blue (`oklch(0.5587 0.122 246.61)`)
  - `secondary` → green (`oklch(0.553 0.12 158.26)`)
  - `accent` → gold/yellow (`oklch(0.7659 0.1453 79.89)`)
  - `background` → white / `foreground` → near-black
- `.container` class: max-widths 640/768/1024/1280/1536px with padding 20px→32px

### Hero Slider CSS Animation

`@keyframes heroIndicatorFill` must exist in `globals.css`:

```css
@keyframes heroIndicatorFill {
  from { width: 0% }
  to   { width: 100% }
}
```

The `animKey` state variable increments on each slide change to remount the `<span>` and restart the animation.

### Image Domains

Hygraph assets are served from `graphassets.com`. `next.config.ts` must allow:

```ts
images: {
  remotePatterns: [{ protocol: "https", hostname: "**.graphassets.com" }]
}
```

### PhotoStrip (horizontal scroll in articles)

The strip must not cause horizontal page overflow. The article body column sits inside a three-column grid. The strip breaks out of that column to span wider, using calculated padding to keep the first/last photo visually aligned with the body text:

- Page root needs `overflow-x-hidden`
- Strip padding: `calc((100vw - <container-max-width>px) / 2 + <left-sidebar-width>px + <gap>px)`

---

## shadcn/ui

Full setup via `components.json`. Components generated into `components/ui/`. Uses `cn()` from `lib/utils.ts` (clsx + tailwind-merge). `buttonVariants` from `components/ui/button.tsx`.

---

## What's NOT Built Yet

- `DonationDialog` component (Paystack + manual fallback) — designed, not yet implemented
- `app/api/verify-payment/route.ts` — not yet added
- EmailJS wiring in donation flow — not yet added
- SVG logo (triskelion) — raster image exists in `public/`, vector not yet resolved

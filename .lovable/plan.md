## StrateGen — Premium Digital Systems Studio

Multi-page TanStack Start site using the selected **Modernist Tech Studio** direction (Bricolage Grotesque + Inter, electric blue `#2D5BFF` accent on white with `#0F1115` ink). Faithful port of the prototype's composition, with brief copy adjusted toward the source brief where it deviates (e.g., the prototype headline "We build the engine…" stays as it tested well; eyebrow and CTAs realigned to brief language).

### Design tokens (src/styles.css)

- Add `--color-brand: oklch(...)` matching `#2D5BFF`, `--color-dark` matching `#0F1115`, mapped via `@theme inline` so utilities like `bg-brand`, `text-dark`, `text-brand` work alongside existing shadcn tokens.
- Load Bricolage Grotesque + Inter via `<link>` tags in `__root.tsx` head (never `@import` URLs in styles.css). Register `--font-display` and `--font-sans` in `@theme`.
- Keep existing shadcn tokens intact for the components that need them.

### Routes

```
src/routes/
  __root.tsx            (update head: fonts, brand meta)
  index.tsx             (homepage — full prototype port)
  services.tsx
  pricing.tsx
  process.tsx
  work.tsx              (case studies — "coming soon" + structure)
  about.tsx
  contact.tsx
```

Each route gets its own `head()` with route-specific title/description/og tags. Home title: "StrateGen — Premium websites & lead systems for local businesses in India."

### Shared components (src/components/)

- `SiteHeader.tsx` — sticky nav with full link set (Home, Services, Pricing, Process, Work, Contact) + "Book a call" CTA. Mobile menu (Sheet).
- `SiteFooter.tsx` — brand statement, nav, email, WhatsApp link, socials, copyright.
- `PackageCard.tsx` — reusable Foundation/Growth/Authority card (name, "Best for", price, outcome line, deliverables, CTA, optional "popular" badge).
- `ProcessSteps.tsx` — the 5-step dark band.
- `FaqAccordion.tsx` — shadcn Accordion wrapper.
- `Section.tsx` — consistent max-w-7xl + padding wrapper.

### Homepage sections (in order)

1. Sticky header
2. Hero: eyebrow "For local businesses in India", H1 "We build the engine, you just drive growth." (sub-treatment with brand accent on "engine"), subhead, primary CTA "Book a strategy call", trust strip
3. Problem section: "Is your business leaking revenue?" with 3 problem rows + supporting visual placeholder
4. Services overview: 5 offer blocks (Websites that build trust / Landing pages / Local visibility / Conversion flows / Automation)
5. Pricing preview: 3 PackageCards
6. Process: 5-step dark band with rounded top
7. Proof / case studies: 3 placeholder cards (Preschool, Dental clinic, Salon) clearly marked "Sample"
8. Why StrateGen: 6-point grid
9. FAQ: 6 questions
10. Final CTA band (brand blue)
11. Footer

### Other pages

- **Services**: hero + 7 service detail sections from brief
- **Pricing**: hero + full 3-card grid with "Best for / Includes / Outcome / Not for", comparison notes below, add-ons list
- **Process**: hero + 5 expanded step blocks (Discover/Structure/Build/Refine/Launch) with supporting copy
- **Work**: hero + "Selected case studies coming soon" note + placeholder card grid scaffolded for future content
- **About**: hero + founder-angle copy from brief
- **Contact**: hero + form (Name, Business name, Website/social, Services needed, Biggest problem, Budget range, Contact number) with WhatsApp + email fallback. Form submit shows toast confirmation (no backend wired this round — pure presentation per brief)

### Image placeholders

The prototype includes one `data-lov-image-placeholder`. Generate via imagegen, save to `src/assets/`, import as ES6 image. Generate a second hero/about image for the About page. Work-page placeholders stay as styled empty states until real content arrives.

### Copy

Use brief copy verbatim where natural (taglines, problem statement, process descriptions, FAQ, CTAs). Keep prototype headline since it tested. Indian ₹ formatting everywhere. No "Trusted by" logo wall. One CTA per hero.

### Out of scope this round

- No Lovable Cloud / backend / database / auth (informational site)
- No real form submission (toast only)
- No analytics wiring
- No blog/CMS

I'll implement after you approve.

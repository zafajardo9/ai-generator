# Design

Updated 2026-12-18: the public site (`apps/site`) now applies the FilePino Design System from Part I; the product app keeps the Forge workspace tokens until it is reconciled. Earlier the same day: merged the FilePino Design System into this record alongside the Forge surface contexts. Part I records the full FilePino design system (brand foundation, colour, typography, signature devices, logo, layout, website patterns, components, internal systems, voice, motion, accessibility, tokens, checklist and open items). Part II records the current Forge frontends: the shared styling and theming foundation, public site, product app, Settings hub and AI generation workspace. Both frontends use Tailwind CSS and shadcn/ui; the product app assessment and improvement plan reflect the current Studio and Settings surfaces.

# Part I — FilePino Design System

A single guide for everything FilePino builds: the public website, landing pages, client portals, and internal tools. Public and internal products share one foundation (tokens, type, voice) and differ only in density and tone.

> **Status:** v1.0 draft. Colors were sampled from the brand-story graphic, not from official brand files. Before shipping, confirm every hex value, the wordmark typeface, and the service list against FilePino's master brand assets (see §15).

---

## 1. Brand foundation

### 1.1 Who we are

> We are FilePino. We are your premier gateway to business success in the Philippines. We have served and continuously been serving thousands of foreign nationals, foreign business entities, and expats alike who share one goal — transform foreign visions into thriving local ventures.

### 1.2 The name

**FILE + PINO = Filing + Pinoy.** The work (filing, registration, compliance) done by people who know the country (Pinoy). Every design decision should carry both halves: the precision of paperwork done right, and the warmth of a local who has your back.

### 1.3 The mark

The logo is a sum, and the brand graphic says so literally:

| Ingredient | Meaning | Where it shows up in the system |
|---|---|---|
| Red, blue, yellow of the Philippine flag | National identity, local authority | The three brand colors (§3) |
| The salakot (traditional woven headgear) | Shelter, protection, Filipino craft | The faceted dome shape and the facet motif (§5) |
| Shards / facets inside the dome | Many separate filings assembled into one whole | Facet geometry used as the signature visual device |
| Curly braces under FILE and PINO | Two parts that define one meaning | The "brace" device for definitions and explanations (§5.3) |

### 1.4 Audience

| Audience | What they need from us | Design implication |
|---|---|---|
| Foreign investors and business entities | Confidence that their company will be set up correctly and legally | Clear process, proof (credentials, numbers), no vague promises |
| Expats and foreign nationals | A guide through an unfamiliar bureaucracy | Plain English, acronyms explained, step-by-step journeys |
| Existing clients | Status of their filings, what's next, what we need from them | Portal clarity: one status, one next action |
| FilePino staff | Fast, accurate work on confidential client data | Dense, calm, keyboard-friendly internal tools |

Most visitors are reading in their second or third language and are making a high-stakes, expensive decision in a country they don't know yet. Clarity beats cleverness every time.

### 1.5 Personality

| We are | We are not |
|---|---|
| Assured, like an advisor who has done this a thousand times | Corporate, cold, legalistic |
| Welcoming, like a local host | Touristy, kitschy, "tropical paradise" |
| Precise and organized | Cluttered, salesy, urgent |
| Proudly Filipino | Generic "Asia-Pacific consultancy" |

---

## 2. Design principles

1. **Shelter first.** The salakot protects whoever wears it. Every screen should reduce the visitor's anxiety: say what happens next, what it costs, how long it takes, and who is responsible.
2. **Assemble the pieces.** Like the faceted dome, complex processes are shown as distinct, named pieces that fit into one whole. Never dump a wall of requirements; break it into steps the visitor can see completing.
3. **Flag colors are earned, not sprayed.** Red, blue, and yellow appear together only in the mark and in the one signature facet moment per page. Everywhere else, one brand color leads at a time against calm neutrals.
4. **Explain the local.** Philippine terms (SEC, BIR, DTI, LGU, 9(g) visa, barangay clearance) are always defined on first use. We never make a foreigner feel stupid for not knowing.
5. **One system, two densities.** Website and internal tools share every token. The website breathes; internal tools pack information tightly. Neither invents its own colors.

---

## 3. Color

### 3.1 Brand palette

| Token | Name | Hex | Role |
|---|---|---|---|
| `--fp-red` | Salakot Red | `#D22F36` | Brand accent, signature facets, primary CTA on light backgrounds (one per view) |
| `--fp-blue` | Salakot Blue | `#1F8FD0` | Facets, illustrations, large display fills. **Not for body text** |
| `--fp-blue-deep` | Deep Blue | `#0D5A9E` | Links, primary buttons, active states, headings accent |
| `--fp-yellow` | Sun Yellow | `#F7C318` | Facets, highlights, focus rings on dark, badges. **Never for text on white** |
| `--fp-navy` | Flag Navy | `#14275E` | Dark surfaces: footer, hero bands, internal app sidebar |
| `--fp-straw` | Salakot Straw | `#C9A66B` | Rare warm accent from the woven hat: dividers on heritage content, illustration |

### 3.2 Neutrals

A cool-leaning neutral ramp, derived from Flag Navy so greys feel related to the brand rather than borrowed.

| Token | Hex | Use |
|---|---|---|
| `--fp-ink` | `#1C2233` | Primary text |
| `--fp-ink-muted` | `#5A6274` | Secondary text, captions, help text |
| `--fp-ink-subtle` | `#8A92A3` | Placeholders, disabled text (never for meaningful text) |
| `--fp-line` | `#D9DEE7` | Borders, table rules, input outlines |
| `--fp-line-soft` | `#EBEEF3` | Dividers inside cards, zebra rows |
| `--fp-surface-alt` | `#F4F6F9` | Alternate section background, internal app canvas |
| `--fp-surface` | `#FFFFFF` | Default page and card surface |
| `--fp-straw-wash` | `#FAF6EE` | Only behind heritage or "About" storytelling sections |

### 3.3 Tints (for backgrounds of chips, alerts, selected rows)

| Token | Hex |
|---|---|
| `--fp-red-50` | `#FDECEC` |
| `--fp-blue-50` | `#E8F3FB` |
| `--fp-yellow-50` | `#FEF7DC` |
| `--fp-green-50` | `#E7F5EC` |

### 3.4 Semantic colors

| Meaning | Foreground | Background | Notes |
|---|---|---|---|
| Info | `--fp-blue-deep` | `--fp-blue-50` | |
| Success | `#1F7A45` | `--fp-green-50` | Green is semantic only; it is not a brand color |
| Warning | `--fp-ink` text, `#B58600` icon | `--fp-yellow-50` | Text on yellow is always dark ink |
| Error / danger | `#B3262C` | `--fp-red-50` | Darker than Salakot Red so errors read differently from brand accents. Always pair with an icon and a message |

Because red is both a brand color and the error color, never use Salakot Red on form fields, validation, or destructive actions in a way that could be confused with branding. Errors always carry an icon and text.

### 3.5 Contrast reference (WCAG 2.2)

| Combination | Ratio | Allowed for |
|---|---|---|
| Ink `#1C2233` on white | ~16:1 | All text |
| Ink muted `#5A6274` on white | ~6.1:1 | All text |
| Deep Blue `#0D5A9E` on white | ~7.1:1 | All text, links |
| White on Deep Blue | ~7.1:1 | Buttons, all text |
| White on Salakot Red | ~5.0:1 | Buttons, all text |
| Salakot Red on white | ~5.0:1 | Text OK, prefer for headings/accents |
| Salakot Blue `#1F8FD0` on white | ~3.6:1 | Large text (24px+, or 19px+ bold) and graphics only |
| Ink on Sun Yellow | ~9.7:1 | Badges, highlights |
| White on Sun Yellow | ~1.6:1 | **Never** |
| White on Flag Navy | ~14:1 | All text |

### 3.6 Proportions

On any given page, roughly: **70% neutrals, 20% Flag Navy / Deep Blue, 10% red and yellow combined.** The full tricolor appears only inside the logo and in one facet composition per page (§5.1).

---

## 4. Typography

### 4.1 Typefaces

| Role | Typeface | Why |
|---|---|---|
| Display (H1, H2, hero, big figures) | **Josefin Sans** (300, 400, 600) | Its thin geometric forms and round O echo the FilePino wordmark, so headlines feel related to the logo without imitating it |
| Text and UI (body, H3 and below, forms, tables) | **Source Sans 3** (400, 600, 700) | Highly legible for non-native English readers, wide language coverage including Filipino and East Asian names in Latin script, true tabular figures for internal data |
| Code / IDs (internal only) | **Source Code Pro** (400) | Reference numbers, SEC registration numbers, TINs in internal tools only |

Both are free (Google Fonts / Adobe open source). Fallback stack:

```css
--fp-font-display: "Josefin Sans", "Century Gothic", "Avenir Next", sans-serif;
--fp-font-text: "Source Sans 3", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--fp-font-mono: "Source Code Pro", ui-monospace, Menlo, Consolas, monospace;
```

> If FilePino's brand files specify the actual wordmark typeface, swap it in for Josefin Sans in display roles only.

### 4.2 Rules

- **Sentence case** for all headings, buttons, labels, and navigation. ("Register your company", not "Register Your Company".)
- **Wide-tracked capitals belong to the wordmark.** Do not copy that treatment onto section labels or eyebrows. It dilutes the logo.
- Josefin Sans is display-only. Never set paragraphs, form labels, or table data in it; its thin strokes and short x-height hurt readability at small sizes.
- Body line length: 55–75 characters (`max-width: 68ch`).
- Do not emphasize a single word in a headline with a different color or weight. Let the headline do its job whole.
- Use tabular figures (`font-variant-numeric: tabular-nums`) in all tables, prices, and dates.

### 4.3 Scale (website)

Major third (1.25) from a 18px body on the website.

| Token | Size / line-height | Font | Weight | Use |
|---|---|---|---|---|
| `display` | clamp(2.75rem, 6vw, 4.5rem) / 1.05 | Display | 300 | Home hero only |
| `h1` | clamp(2.25rem, 4vw, 3.25rem) / 1.1 | Display | 400 | Page titles |
| `h2` | clamp(1.75rem, 3vw, 2.25rem) / 1.2 | Display | 400 | Section titles |
| `h3` | 1.375rem / 1.3 | Text | 600 | Subsections, card titles |
| `h4` | 1.125rem / 1.4 | Text | 700 | Small headings |
| `body-lg` | 1.25rem / 1.6 | Text | 400 | Lead paragraphs |
| `body` | 1.125rem / 1.6 | Text | 400 | Default website text |
| `small` | 0.9375rem / 1.5 | Text | 400 | Captions, legal |

### 4.4 Scale (internal systems)

Same families, tighter base of 14px.

| Token | Size / line-height | Weight |
|---|---|---|
| `app-title` | 1.5rem / 1.25 (Display 400) | Page title |
| `app-h2` | 1.125rem / 1.35 | 600 |
| `app-body` | 0.875rem / 1.45 | 400 |
| `app-label` | 0.8125rem / 1.35 | 600 |
| `app-meta` | 0.75rem / 1.35 | 400 |

---

## 5. Signature devices

These are what make a FilePino page recognizably FilePino. Spend the visual boldness here and keep everything else quiet.

### 5.1 Facets (from the salakot dome)

The logo dome is built from irregular triangular shards. Use that geometry as the one memorable element on a page:

- **Website hero:** a large faceted dome or facet field, cropped off the edge of the viewport, in the three flag colors plus Salakot Blue and white gaps. Only one per page.
- **Section transitions:** a single shallow faceted ridge (2–3 triangles) at the top edge of a navy band, rather than a straight line or a wave.
- **Feature panels:** one corner clipped at a facet angle (`clip-path` polygon) instead of rounded corners, reserved for the most important panel on a page.
- **Progress:** in multi-step journeys (company registration, visa application), each completed step fills one facet of a small dome. A finished dome means a finished engagement. This ties the "assemble the pieces" principle directly to the logo.

Rules: facets are flat color, no gradients, no drop shadows, no 3D. Gaps between facets are white (or the background) at a consistent 2–4px. Angles are irregular, never a tidy repeating triangle pattern.

```css
.fp-facet-corner { clip-path: polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%); }
```

### 5.2 The salakot character

The illustrated girl in the salakot is a friendly guide, not a mascot to plaster everywhere.

- Use in: empty states, 404 pages, onboarding, "how it works" illustrations, social media.
- Do not use in: legal pages, pricing tables, error messages about money or deadlines, anything a client might read during a stressful moment.
- Keep her expression consistent with the original: calm, smiling, eyes closed or soft. No new poses without the illustrator.

### 5.3 The brace

The logo explains itself with curly braces: `FILE` over "Filing", `PINO` over "Pinoy". Reuse that idea for definitions and explanations of local terms.

```
   SEC registration
  ⏟‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾⏟
  Registering your company with the Securities and
  Exchange Commission, the national company registry.
```

Use for: glossary terms, "what this means" callouts on service pages, plan comparisons. Draw the brace as a thin (1.5px) stroke in Deep Blue or Straw. Max one or two per page.

---

## 6. Logo usage

### 6.1 Versions

| Version | Use |
|---|---|
| Full lockup (dome above wordmark) | Footer, About page, documents, email signatures |
| Horizontal (dome left of wordmark) | Website header, app headers |
| Dome only | Favicon, app icon, avatar, loading indicator |
| Wordmark only | Narrow spaces where the dome would be under minimum size |

### 6.2 Rules

- **Clear space:** at least the height of the "F" in the wordmark on all sides.
- **Minimum size:** dome 24px tall on screen; horizontal lockup 120px wide.
- **Backgrounds:** full-color logo on white, Straw Wash, or very light neutrals. On Flag Navy, use the full-color dome with a white wordmark.
- **Don't:** recolor facets, add shadows or gradients, outline the wordmark, rearrange "FILE" and "PINO", place on busy photos, add taglines inside the clear space, or set the wordmark in a live font.
- The "Filing + Pinoy" braced explanation belongs to brand storytelling (About page, presentations), not to the everyday logo.

---

## 7. Layout

### 7.1 Grid and widths

| Token | Value |
|---|---|
| Columns | 12 (desktop), 8 (tablet), 4 (mobile) |
| Gutter | 24px desktop, 16px mobile |
| `--fp-container` | 1200px max content width |
| `--fp-container-wide` | 1440px for full-bleed bands |
| `--fp-measure` | 68ch for running text |

Website content is **left-aligned**. Center alignment is reserved for the hero headline (optional) and short closing CTAs. Long text is never centered or justified.

### 7.2 Breakpoints

| Name | Min width |
|---|---|
| `sm` | 480px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

Design mobile first. Many foreign clients first find FilePino on a phone, often from abroad on slower connections.

### 7.3 Spacing scale (4px base)

| Token | px |
|---|---|
| `--fp-space-1` | 4 |
| `--fp-space-2` | 8 |
| `--fp-space-3` | 12 |
| `--fp-space-4` | 16 |
| `--fp-space-5` | 24 |
| `--fp-space-6` | 32 |
| `--fp-space-7` | 48 |
| `--fp-space-8` | 64 |
| `--fp-space-9` | 96 |
| `--fp-space-10` | 128 |

Website sections: 96–128px vertical padding on desktop, 64px on mobile. Internal tools: 16–24px panel padding.

### 7.4 Shape and depth

| Token | Value | Use |
|---|---|---|
| `--fp-radius-sm` | 4px | Inputs, chips, buttons, table containers |
| `--fp-radius-md` | 8px | Cards, dialogs, menus |
| `--fp-radius-pill` | 999px | Status chips only |
| Facet corner | 48px clip | One hero panel per page (§5.1) |
| `--fp-shadow-1` | `0 1px 2px rgba(20,39,94,.08)` | Resting cards that need separation |
| `--fp-shadow-2` | `0 8px 24px rgba(20,39,94,.14)` | Menus, dialogs, popovers |

Prefer borders and background shifts over shadows. Shadows are tinted with Flag Navy, never neutral grey.

---

## 8. Website patterns

### 8.1 Header

```
┌────────────────────────────────────────────────────────────────┐
│ [dome] FILEPINO   Services ▾  How it works  About  Resources   │
│                                         Client login [Book a consultation] │
└────────────────────────────────────────────────────────────────┘
```

- White background, 1px `--fp-line` bottom border once scrolled. Sticky on scroll.
- One primary button (Salakot Red) per header. "Client login" is a text link.
- Services menu groups by visitor goal, not by government agency (e.g. "Start a company", "Live and work here", "Stay compliant").

### 8.2 Home hero

```
┌────────────────────────────────────────────────────────────────┐
│                                              ╱╲  ╱▔▔╲          │
│  Your company in the Philippines,          ╱▓▓╲╱░░░░╲         │
│  set up right.                            ╱▒▒▒▒╲▓▓▓▓▓▓╲  ← large│
│                                          ╱░░░░░░╲▒▒▒▒▒▒╲  facet │
│  We handle registration, visas and       ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔  dome,│
│  compliance for foreign investors,                       cropped│
│  so you can focus on the business.                              │
│                                                                 │
│  [Book a consultation]   See how it works                       │
│                                                                 │
│  Thousands of foreign clients served  ·  Licensed local team    │
└────────────────────────────────────────────────────────────────┘
```

- Left: headline (Display 300), one-sentence promise, one primary and one secondary action.
- Right: the faceted dome, large and cropped. This is the page's single tricolor moment.
- Trust line: real, verifiable figures only. Never invent client counts or years.

### 8.3 Services

Service pages follow the same skeleton so visitors learn to read them once:

1. **What it is** in one plain sentence, with local terms braced (§5.3).
2. **Who it's for** (e.g. 100% foreign-owned corporation, sole proprietor, branch office).
3. **What you get** (deliverables: certificates, permits, IDs).
4. **How it works** as numbered steps (a real sequence, so numbers are appropriate), with typical duration per step.
5. **What we need from you** (document checklist).
6. **Pricing or "request a quote"**, with what's included and excluded.
7. **FAQ.**
8. **Closing CTA.**

Avoid grids of identical icon cards for services. Use a list with clear titles and a one-line description, grouped by visitor goal.

### 8.4 Process / "How it works"

Horizontal on desktop, vertical on mobile. Each step: number, title, one sentence, typical duration. The completed-facet dome (§5.1) can sit at the end to represent the finished result.

### 8.5 Proof and trust

- Client stories: name, nationality/industry, what we set up, a short quote. Real photos with consent; no stock "handshake" images.
- Credentials: accreditations and memberships as small monochrome logos in a single row.
- Office presence: a real map and address. Foreigners want to know you physically exist.

### 8.6 Forms (consultation, inquiry)

- Ask only what's needed to respond: name, email, country, what they want to do, timeline. Everything else later.
- Country of residence and phone fields default to international formats (E.164 placeholder, country selector).
- After submission, say exactly what happens next and when: "We'll email you within one business day."

### 8.7 Footer

Flag Navy background, white text, full lockup with white wordmark, faceted ridge on the top edge. Contains: services by goal, company links, office address, contact, social, legal, data privacy notice (Data Privacy Act of 2012).

### 8.8 Imagery

- Real Philippine business contexts: Makati and BGC offices, government offices, the FilePino team, clients at work.
- Avoid: beaches, jeepneys, and tourist imagery as decoration on service pages. They frame the Philippines as a holiday, not a place to do business. Heritage imagery belongs in the About story.
- Photo treatment: natural color, no color overlays. If an overlay is needed for legibility, use a Flag Navy gradient at the bottom only.
- Icons: 1.5px stroke, rounded joins, 24px grid (e.g. Lucide or Phosphor Regular). One icon set across website and internal tools.

---

## 9. Components

### 9.1 Buttons

| Variant | Fill | Text | Use |
|---|---|---|---|
| Primary | Salakot Red | White | The one main action per view on the website ("Book a consultation") |
| Primary (app) | Deep Blue | White | Main action in internal tools and client portal |
| Secondary | White, 1.5px Deep Blue border | Deep Blue | Alternative action |
| Tertiary / text | None | Deep Blue, underline on hover | Low-emphasis actions |
| Danger | `#B3262C` | White | Destructive actions, always with confirmation |
| On dark | Sun Yellow | Ink | Primary action on Flag Navy bands |

- Heights: 48px website, 36px internal (32px compact tables).
- Labels say what happens: "Book a consultation", "Upload documents", "Save client". Never "Submit", "Click here", or "Learn more" alone.
- No arrows appended to labels.

Why red on the website but blue in apps: on marketing pages the CTA must stand out; in tools used all day, a field of red buttons would read as alarm and collide with error styling.

### 9.2 Links

Deep Blue, underlined in body text (underline offset 0.2em). Visited links keep the same color on marketing pages.

### 9.3 Form fields

- 1px `--fp-line` border, radius-sm, 48px tall (website) / 36px (internal).
- Label above field, always visible. Never placeholder-as-label.
- Help text below in Ink Muted. Error text below in error red with an icon, replacing the help text.
- Focus: 2px Deep Blue outline with 2px offset. On dark surfaces, Sun Yellow.
- Mark optional fields "(optional)" rather than marking required ones with asterisks.

### 9.4 Status chips

Pill shape, tint background, dark foreground, optional leading dot.

| Status | Background | Text |
|---|---|---|
| In progress | `--fp-blue-50` | Deep Blue |
| Needs your action | `--fp-yellow-50` | Ink |
| Completed | `--fp-green-50` | `#1F7A45` |
| On hold / blocked | `--fp-red-50` | `#B3262C` |
| Archived / inactive | `--fp-surface-alt` | Ink Muted |

### 9.5 Alerts and banners

Left border 4px in the semantic color, tint background, icon, title, one-line message, optional action. Never stack more than one banner per page.

### 9.6 Cards

Cards are for things that are actually separate objects (a client, a filing, an article). Do not wrap every section in a card. Within a page, vary emphasis: one featured element, the rest as lists or plain text.

---

## 10. Internal systems

Internal tools (client directory, case management, document tracking, admin dashboards) use the same tokens as the website. What changes:

| Aspect | Website | Internal |
|---|---|---|
| Base text size | 18px | 14px |
| Display font | Hero and section titles | Page titles only |
| Primary button | Salakot Red | Deep Blue |
| Facet motif | One composition per page | Only the dome logo and step-progress domes |
| Salakot character | Sparingly | Empty states only |
| Layout | Generous whitespace | Dense tables, side panels |

### 10.1 App shell

```
┌──────────┬───────────────────────────────────────────────────┐
│ [dome]   │ Clients                          [Search ⌘K] [JD] │
│          ├───────────────────────────────────────────────────┤
│ Clients  │ [All 1,240] [Inquiry] [Prospective] [Current] [Past]│
│ Filings  │ ┌───────────────────────────────────────────────┐ │
│ Documents│ │ Name           Country  Status      Owner  Upd │ │
│ Reports  │ │ ──────────────────────────────────────────────│ │
│          │ │ Acme Pte Ltd   SG       ● Current   MR    2d  │ │
│          │ │ J. Tanaka      JP       ● Inquiry   —     5h  │ │
│ Settings │ └───────────────────────────────────────────────┘ │
└──────────┴───────────────────────────────────────────────────┘
  navy sidebar          surface-alt canvas, white panels
```

- Sidebar: Flag Navy, white text, active item with a 3px Sun Yellow left bar.
- Canvas: `--fp-surface-alt`; panels and tables on white.
- Header shows the current page title, global search, and the signed-in user.

### 10.2 Client directory statuses

For the client directory, client lifecycle uses neutral-to-positive colors so no client category reads as an error:

| Lifecycle | Chip |
|---|---|
| Inquiry | Blue tint |
| Prospective | Yellow tint |
| Current | Green tint |
| Past | Neutral grey |

Red is never used for a client category, only for problems (failed sync, missing required data).

### 10.3 Data tables

- Row height 40px (default), 32px (compact toggle).
- Left-align text, right-align numbers and amounts, tabular figures.
- Header row: `app-label`, Ink Muted, sticky.
- Hover: `--fp-surface-alt`. Selected: `--fp-blue-50` with a 2px Deep Blue left edge.
- Zebra striping off by default; use 1px `--fp-line-soft` row dividers.
- IDs and registration numbers in Source Code Pro with a copy button.
- Dates: `12 Nov 2026` in tables (unambiguous across US and EU readers); relative time ("2d ago") allowed with the exact date on hover.

### 10.4 Confidential data

Internal tools handle client identity documents, TINs, passports, and financial details.

- Mask sensitive identifiers by default (`•••• 4417`), reveal on explicit click, and log the reveal.
- A slim Flag Navy banner reading "Confidential client data" at the top of screens that display personal documents.
- Never put personal data in URLs, page titles, or browser tab names.
- Exports show what will be included before downloading.

### 10.5 Desktop and Python tools

Non-web tools (e.g. Python GUIs built with Qt or Tkinter) should load the same tokens from `tokens.json` (§13.2) rather than hard-coding colors, so a change to the brand palette updates every tool at once. Use the system font if Source Sans 3 can't be bundled, but keep the color, spacing, and status-chip rules.

### 10.6 Client portal

The portal sits between website and internal: website typography at a 16px base, Deep Blue primary buttons. Each engagement shows the faceted step-progress dome, one current status, and one "what we need from you" action at the top.

---

## 11. Voice and content

### 11.1 Tone

Assured, warm, plain. Write like a senior consultant explaining things to a smart person who is new to the country.

| Instead of | Write |
|---|---|
| "We offer comprehensive end-to-end corporate solutions" | "We register your company, get your visas, and keep you compliant" |
| "Submit" | "Send inquiry" |
| "Your request has been processed successfully!" | "Inquiry sent. We'll reply within one business day." |
| "Invalid input" | "Enter a passport number with 8 or 9 characters" |
| "Oops! Something went wrong 😢" | "We couldn't upload this file. It's larger than 10 MB; compress it or upload pages separately." |

### 11.2 Rules

- Sentence case everywhere.
- Spell out acronyms on first use: "Bureau of Internal Revenue (BIR)".
- Give durations and costs as ranges with conditions, not promises: "Usually 3 to 4 weeks once we have your documents."
- Filipino words are welcome as warmth, always with meaning nearby: "Mabuhay! Welcome to FilePino." Use sparingly; the audience is international.
- Use "you" and "we". Avoid "the client" in client-facing copy.
- Errors explain what happened and how to fix it. They don't apologize and they're never vague.
- Empty states invite an action: "No clients match these filters. Clear filters to see all 1,240."
- An action keeps its name through a flow: "Upload documents" leads to "Documents uploaded".

### 11.3 Formats

| Thing | Format |
|---|---|
| Currency | `₱25,000` for peso; `USD 450` when showing foreign currency side by side |
| Dates (prose) | 12 November 2026 |
| Dates (tables) | 12 Nov 2026 |
| Time | 2:30 PM PHT (always state the timezone to foreign clients) |
| Phone | +63 2 8123 4567 |

---

## 12. Motion and accessibility

### 12.1 Motion

- One orchestrated moment per page at most: on the home page, facets of the hero dome settle into place on load (under 800ms total).
- Motion otherwise responds to actions: menus opening, a step facet filling when a step completes, a row highlighting after save.
- Durations: 120ms (hover/press), 200ms (menus, panels), 320ms (dialogs). Easing: `cubic-bezier(.2,.7,.2,1)`.
- Respect `prefers-reduced-motion`: disable the facet animation and all non-essential transitions.
- No scroll-triggered fade-ins on every section.

### 12.2 Accessibility (minimum bar)

- WCAG 2.2 AA throughout; see contrast table §3.5.
- Visible keyboard focus on every interactive element.
- Touch targets at least 44×44px on website and portal.
- Never convey status by color alone; chips have text, errors have icons.
- All facet illustrations are decorative (`aria-hidden="true"`) unless they convey progress, in which case provide text ("Step 3 of 5 complete").
- `lang` attributes on any Filipino-language text.
- Pages usable at 200% zoom and 320px width.

---

## 13. Tokens

### 13.1 CSS

```css
:root {
  /* Brand */
  --fp-red: #D22F36;
  --fp-blue: #1F8FD0;
  --fp-blue-deep: #0D5A9E;
  --fp-yellow: #F7C318;
  --fp-navy: #14275E;
  --fp-straw: #C9A66B;

  /* Neutrals */
  --fp-ink: #1C2233;
  --fp-ink-muted: #5A6274;
  --fp-ink-subtle: #8A92A3;
  --fp-line: #D9DEE7;
  --fp-line-soft: #EBEEF3;
  --fp-surface: #FFFFFF;
  --fp-surface-alt: #F4F6F9;
  --fp-straw-wash: #FAF6EE;

  /* Tints */
  --fp-red-50: #FDECEC;
  --fp-blue-50: #E8F3FB;
  --fp-yellow-50: #FEF7DC;
  --fp-green-50: #E7F5EC;

  /* Semantic */
  --fp-success: #1F7A45;
  --fp-warning-icon: #B58600;
  --fp-danger: #B3262C;
  --fp-info: var(--fp-blue-deep);

  /* Type */
  --fp-font-display: "Josefin Sans", "Century Gothic", "Avenir Next", sans-serif;
  --fp-font-text: "Source Sans 3", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --fp-font-mono: "Source Code Pro", ui-monospace, Menlo, Consolas, monospace;

  /* Space */
  --fp-space-1: 4px;  --fp-space-2: 8px;  --fp-space-3: 12px;
  --fp-space-4: 16px; --fp-space-5: 24px; --fp-space-6: 32px;
  --fp-space-7: 48px; --fp-space-8: 64px; --fp-space-9: 96px;
  --fp-space-10: 128px;

  /* Shape */
  --fp-radius-sm: 4px;
  --fp-radius-md: 8px;
  --fp-radius-pill: 999px;
  --fp-shadow-1: 0 1px 2px rgba(20, 39, 94, .08);
  --fp-shadow-2: 0 8px 24px rgba(20, 39, 94, .14);

  /* Layout */
  --fp-container: 1200px;
  --fp-container-wide: 1440px;
  --fp-measure: 68ch;

  /* Motion */
  --fp-ease: cubic-bezier(.2, .7, .2, 1);
  --fp-dur-fast: 120ms;
  --fp-dur-base: 200ms;
  --fp-dur-slow: 320ms;
}

/* Dark mode (internal tools and portal only; website stays light) */
@media (prefers-color-scheme: dark) {
  :root.fp-app {
    --fp-ink: #E8ECF3;
    --fp-ink-muted: #A9B1C2;
    --fp-ink-subtle: #7A8396;
    --fp-line: #2C3A63;
    --fp-line-soft: #23305A;
    --fp-surface: #172449;
    --fp-surface-alt: #0F1A3A;
    --fp-blue-deep: #6DB6EA;
    --fp-blue-50: #16345E;
    --fp-yellow-50: #3D3410;
    --fp-green-50: #143A2A;
    --fp-red-50: #43191E;
    --fp-danger: #F2777B;
    --fp-success: #6FCF97;
  }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

Dark mode is derived from Flag Navy rather than neutral black, so it still feels like FilePino. Validate dark-mode contrast before shipping.

### 13.2 JSON (for non-web tools and design software)

```json
{
  "color": {
    "brand": {
      "red": "#D22F36", "blue": "#1F8FD0", "blueDeep": "#0D5A9E",
      "yellow": "#F7C318", "navy": "#14275E", "straw": "#C9A66B"
    },
    "neutral": {
      "ink": "#1C2233", "inkMuted": "#5A6274", "inkSubtle": "#8A92A3",
      "line": "#D9DEE7", "lineSoft": "#EBEEF3",
      "surface": "#FFFFFF", "surfaceAlt": "#F4F6F9", "strawWash": "#FAF6EE"
    },
    "tint": {
      "red50": "#FDECEC", "blue50": "#E8F3FB", "yellow50": "#FEF7DC", "green50": "#E7F5EC"
    },
    "semantic": {
      "success": "#1F7A45", "warningIcon": "#B58600", "danger": "#B3262C", "info": "#0D5A9E"
    }
  },
  "font": {
    "display": "Josefin Sans", "text": "Source Sans 3", "mono": "Source Code Pro"
  },
  "space": [0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
  "radius": { "sm": 4, "md": 8, "pill": 999 },
  "status": {
    "inquiry":     { "bg": "#E8F3FB", "fg": "#0D5A9E" },
    "prospective": { "bg": "#FEF7DC", "fg": "#1C2233" },
    "current":     { "bg": "#E7F5EC", "fg": "#1F7A45" },
    "past":        { "bg": "#F4F6F9", "fg": "#5A6274" }
  }
}
```

Keep this file as the single source of truth in a shared repo; generate CSS, Tailwind config, and Python constants from it.

### 13.3 Tailwind (optional)

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        fp: {
          red: '#D22F36', blue: '#1F8FD0', 'blue-deep': '#0D5A9E',
          yellow: '#F7C318', navy: '#14275E', straw: '#C9A66B',
          ink: '#1C2233', muted: '#5A6274', line: '#D9DEE7',
          'surface-alt': '#F4F6F9',
        },
      },
      fontFamily: {
        display: ['"Josefin Sans"', '"Century Gothic"', 'sans-serif'],
        sans: ['"Source Sans 3"', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        mono: ['"Source Code Pro"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { sm: '4px', md: '8px' },
    },
  },
};
```

---

## 14. Review checklist

Before shipping any page or screen:

**Brand**
- [ ] The full tricolor appears only in the logo and at most one facet composition.
- [ ] Logo has clear space and is above minimum size.
- [ ] No tracked all-caps outside the wordmark.

**Clarity**
- [ ] A first-time foreign visitor can tell what this page offers within five seconds.
- [ ] Every local acronym is spelled out on first use.
- [ ] There is one obvious primary action.
- [ ] Durations, costs, and next steps are stated where relevant.

**Craft**
- [ ] Only tokens used; no one-off hex values.
- [ ] Display font used only at heading sizes.
- [ ] Numbers in tables use tabular figures and right alignment.

**Accessibility**
- [ ] Contrast passes AA (check yellow and Salakot Blue especially).
- [ ] Keyboard focus is visible everywhere.
- [ ] Works at 320px width and 200% zoom.
- [ ] Reduced motion respected.

**Internal tools**
- [ ] Sensitive identifiers masked by default.
- [ ] No personal data in URLs or tab titles.
- [ ] Red appears only for problems, never for a normal status.

---

## 15. Open items to confirm

1. Official hex values for the logo's red, blue, and yellow (replace the sampled values in §3 and §13).
2. The wordmark's actual typeface, and whether a licensed brand font exists.
3. Logo source files (SVG) in all four versions, plus a white-wordmark version for navy backgrounds.
4. Final service list and grouping for navigation (§8.1, §8.3).
5. Verified trust figures (clients served, years operating, accreditations).
6. Usage rights and additional poses for the salakot character illustration.

# Part II — Forge product design

## Styling and theming

Shared foundation for the public site (`apps/site`) and the signed-in product app (`apps/web`). Forge is a FilePino product. **The public site follows Part I directly**: FilePino tokens (§13.1), Josefin Sans and Source Sans 3, the Salakot Red website call to action, and the facet, ridge and brace devices. **The product app** still uses the light Forge workspace tokens and Geist recorded below, which adapt Part I's ideas (colour roles and contrast, type scale, spacing and shape, component states, data display, voice, motion, accessibility); move it onto Part I tokens in a separate change.

### Principles

1. **Say what happens next.** Every screen states the current status, the next action, and (where relevant) how long it takes or what it costs.
2. **Break the work into visible pieces.** Show multi-step work as named steps that visibly complete — queued → running → succeeded, connection setup, publishing.
3. **Accent is earned, not sprayed.** One primary action per view; semantic colours for state only; everything else stays on canvas, panel, text and border tokens.
4. **Explain the unfamiliar.** Define provider and platform terms on first use (bring your own key (BYOK), connector, prompt, AI-disclosure label) and write plainly for marketers, not AI engineers.
5. **One system, two densities.** The site breathes and the workspace is compact, but both use the same tokens, type roles, state patterns and voice.

### Colour

The stylesheets are the source of truth: [app tokens](apps/web/src/styles.css) and [site tokens](apps/site/app/styles.css). Use semantic roles through Tailwind utilities and shadcn variants; add a token before introducing a new value and never hard-code a hex literal in a component.

| Role | App (`apps/web`, light) | Site (`apps/site`, light, Part I tokens) |
| --- | --- | --- |
| Canvas | `--background #f4f6f9` | `--background` → `--fp-surface #FFFFFF` |
| Panel | `--card #ffffff` | `--card` → `--fp-surface`; alternate bands `--muted` → `--fp-surface-alt #F4F6F9` |
| Text | `--foreground #172338` | `--foreground` → `--fp-ink #1C2233` |
| Muted text | `--muted-foreground #55617a` | `--muted-foreground` → `--fp-ink-muted #5A6274` |
| Primary action | `--primary #244ed1` (white text) | `--primary` → `--fp-red #D22F36` (white text) |
| Secondary action | `--secondary #e7ecf7` | white with 1.5px `--fp-blue-deep #0D5A9E` border and text |
| Primary on navy | — | `--fp-yellow #F7C318` with `--fp-ink` text |
| Dark bands | — | `--fp-navy #14275E` (closing call to action, footer) |
| Border / input | `--border #dbe1eb` / `--input #7f8ba1` | `--border` / `--input` → `--fp-line #D9DEE7` |
| Destructive | `--destructive #a22435` | `--destructive` → `--fp-danger #B3262C` |
| Success | `--success #0f766e` | `--fp-success #1F7A45` |
| Focus ring | `--ring #244ed1` | `--ring` → `--fp-blue-deep`; `--fp-yellow` inside `.fp-on-dark` |

Rules:

- **One primary action per view.** Primary fills use `--primary`; alternative actions use the secondary, outline or ghost button variants; destructive actions use the destructive variant with a confirmation and a text label.
- **Semantic colour is for state, not decoration.** Success, destructive, info (primary) and warning (if added) appear only on status, alerts and affected controls.
- **Status is never colour alone.** Status chips and alerts always carry text; errors also carry an icon.
- **Proportions.** Most of a view is canvas, panels, text and borders. Action and state colour are accents; one prominent coloured element per screen is enough.
- **Focus is a solid ring.** Keep the global rule: `outline: 2px solid var(--ring)` with `outline-offset: 2px`, at least 3:1 against adjacent colours.

Contrast (WCAG 2.2 AA, measured from the current tokens):

| Pair | Ratio | Use |
| --- | --- | --- |
| App foreground on background | 14.5:1 | Body text |
| App foreground on card | 15.7:1 | Body text |
| App muted foreground on background / card | 5.7:1 / 6.2:1 | Secondary text |
| White on app primary | 6.8:1 | Primary buttons |
| White on app success | 5.5:1 | Success badges |
| White on app destructive | 7.4:1 | Destructive actions |
| App destructive on background | 6.8:1 | Error text |
| Site ink on white | ~16:1 | Body text |
| Site ink muted on white / surface-alt | ~6.1:1 / ~5.7:1 | Secondary text |
| Site white on Salakot Red | ~5.0:1 | Primary buttons |
| Site ink on Sun Yellow | ~9.7:1 | Primary button on navy |
| Site white on Flag Navy | ~14:1 | Closing band and footer text |
| Site Deep Blue on white | ~7.1:1 | Links, secondary button, focus ring |

Body text must reach 4.5:1, large text and meaningful graphics at least 3:1. Re-check contrast whenever a token, overlay or opacity changes.

### Typography

**Site:** Part I §4.1 faces, loaded locally with `@fontsource-variable/josefin-sans` (display: `--font-display` / `--font-heading`) and `@fontsource-variable/source-sans-3` (text: `--font-sans`). Josefin Sans is display-only. **App:** **Geist Variable** (`--font-sans`, loaded with `@fontsource-variable/geist`) serves both display and text roles; `--font-heading` aliases it. Fallback stack: `ui-sans-serif, system-ui, sans-serif`. Use the platform monospace stack (`ui-monospace, Menlo, Consolas, monospace`) for identifiers, keys and code until a dedicated mono token is added.

Rules:

- Sentence case for headings, buttons, labels and navigation. Tracked all-caps is reserved for the wordmark.
- Use heading sizes only at heading sizes; keep body text, labels, fields and table data at body sizes.
- Keep running text at 55–75 characters per line (about `max-w-prose`).
- Do not colour or weight a single word inside a headline; let the headline work whole.
- Use tabular numerals (`tabular-nums`) in tables, counts, dates and IDs.
- Keep the existing weight pattern: semibold for headings, medium for labels, buttons and badges, regular for body.

Website scale (`apps/site`, 18px base): Part I §4.3, as `type-*` utilities in the site stylesheet. They are named `type-*`, not `text-*`, so the `cn` class merge doesn't mistake them for text colours and drop the colour class.

| Utility | Size / line-height | Font | Weight | Use |
| --- | --- | --- | --- | --- |
| `type-display` | `clamp(2.75rem, 6vw, 4.5rem)` / 1.05 | Josefin Sans | 300 | Homepage hero only |
| `type-h1` | `clamp(2.25rem, 4vw, 3.25rem)` / 1.1 | Josefin Sans | 400 | Page titles |
| `type-h2` | `clamp(1.75rem, 3vw, 2.25rem)` / 1.2 | Josefin Sans | 400 | Section titles |
| `type-h3` | 1.375rem / 1.3 | Source Sans 3 | 600 | Subsections, list titles |
| `type-h4` | 1.125rem / 1.4 | Source Sans 3 | 700 | Small headings, FAQ questions |
| `type-lead` | 1.25rem / 1.6 | Source Sans 3 | 400 | Intro paragraphs |
| `type-body` | 1.125rem / 1.6 | Source Sans 3 | 400 | Default site text |
| `type-small` | 0.9375rem / 1.5 | Source Sans 3 | 400 | Captions, legal |

App scale (`apps/web`, 14px base):

| Role | Size / line-height | Weight | Use |
| --- | --- | --- | --- |
| App title | 1.5rem / 1.25, tracking-tight | 600 | Studio, Settings and page titles |
| App H2 | 1.125rem / 1.35 | 600 | Results and section titles |
| App body | 0.875rem / 1.45 | 400 | Forms, lists, body text |
| App label | 0.8125rem / 1.35 | 600 | Field and group labels |
| App meta | 0.75rem / 1.35 | 400 | Status meta, timestamps, hints |

Existing utilities in the components (for example `text-2xl font-semibold tracking-tight`, `text-lg font-semibold`, `text-sm`, `text-xs`) are the reference implementation.

### Layout, spacing and shape

- **Breakpoints:** app uses Tailwind defaults (`sm` 640px); the site overrides `sm` to Part I's 480px (`md` 768px, `lg` 1024px, `xl` 1280px in both). Design mobile-first. Verify every surface at 360, 768 and 1280px with no horizontal scroll.
- **Widths:** site content uses `container-fp` (`--fp-container` 1200px, 1rem side margin on mobile, 1.5rem from `md`) and `max-w-measure` (68ch) for running text; app content `max-w-6xl` inside the shell; focused forms centered (`max-w-md`–`max-w-4xl`); Studio uses a 24rem composer plus flexible results in two columns at `lg` and stacks below.
- **Spacing:** 4px base — 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px — via Tailwind spacing utilities. Website sections use 64px vertical padding on mobile and 96–128px on desktop; app panels use 16–24px padding.
- **Shape:** the site maps shadcn radii to Part I §7.4 (buttons and inputs `rounded-sm` 4px, cards and panels 8px, status chips pill). In the app, radii derive from `--radius: 0.6rem` in the shadcn scale. Cards use `rounded-xl`; buttons, alerts and media use `rounded-lg`; status badges use the pill shape (`rounded-4xl`); the output-type toggle uses `rounded-full`. Inputs follow the shared `Input`/`Textarea` primitives.
- **Depth:** separate surfaces with borders and background shifts before adding shadows. Any shadow is soft and tinted toward the theme's navy rather than neutral grey.
- **Targets:** interactive controls are at least 44×44px (`min-h-11`, `size-11`).

### Brand and signature elements

Both apps use a text "Forge" wordmark (Josefin Sans 600 on the site). There are no FilePino logo files yet (Part I §15.3), so the site does not show the FilePino logo or set it in a live font; the footer says "A FilePino product." in plain text. The site uses Part I's signature devices ([facet-dome.tsx](apps/site/components/brand/facet-dome.tsx)): one tricolor facet dome in the hero, cropped at the viewport edge, whose facets settle into place on load (under 800ms, off under reduced motion); a 3-facet navy ridge on top of the closing band; one `fp-facet-corner` panel (the bring-your-own-key panel); and one brace definition ("Bring your own key (BYOK)"). The workspace's signature moment is the generation row and its live status (queued → running → succeeded) with the row stagger and single success pulse. Keep that as the only orchestrated moment in the workspace.

### Components and states

Shared primitives live in [apps/web/src/components/ui](apps/web/src/components/ui) and [apps/site/components/ui](apps/site/components/ui) (shadcn/ui on Base UI). Build screens from these primitives and their variants; add missing primitives through the shadcn registry rather than writing bespoke CSS.

- **Buttons** ([button.tsx](apps/web/src/components/ui/button.tsx)): `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; all sizes keep a 44px height. Labels say what happens ("Generate", "Save connection", "Revoke"); avoid "Submit" or "Click here". Destructive actions are confirmed and are never the primary action.
- **Links:** primary colour, underlined in body text (`underline-offset-4`), visible focus. Keep link semantics (for example `buttonVariants` on an anchor, as on the homepage's Open Forge action).
- **Form fields:** visible label above every field; never placeholder-as-label. Mark optional fields "(optional)" instead of marking required fields with an asterisk. Help text sits below the field in muted text; errors sit below in destructive colour with text and an icon, and the invalid control gets `aria-invalid`. Touch surfaces keep 44px inputs.
- **Status chips and badges:** shadcn `Badge` with tonal surfaces and explicit text — queued = neutral secondary, running/generating = primary, succeeded/ready = success, failed = destructive — plus a polite live announcement for the latest change. Status never relies on colour alone; keep the `.status-queued`, `.status-running`, `.status-succeeded`, `.status-failed` hooks.
- **Alerts:** shadcn `Alert`. Destructive errors use `variant="destructive"` (which sets `role="alert"`); informational messages use the default variant with `role="status"`. Say what happened and how to fix it; one issue per alert; avoid stacking banners.
- **Cards:** a card is a separate object (a generation, a project, a Settings section). Do not wrap every section in a card; vary emphasis with one featured panel and lists or plain text for the rest. Use the shared `Card` header/content/description structure.
- **Navigation and app shell:** the signed-in shell ([app-shell.tsx](apps/web/src/components/app-shell.tsx)) is a collapsible sidebar with grouped nav items (Studio, Projects, Assets; Competitors marked "Soon"; Settings), a slim header bar with the sidebar trigger, and centered content. Keep icon + label items with tooltips when collapsed, active-route state, an accessible trigger label, and the user footer with email and Sign out.
- **Media:** generated images and videos sit full-width in cards with `object-contain`, rounded corners and a border; provide alt text/`aria-label` and video controls. Do not autoplay audio.

### Data display (forward standard)

No data tables ship yet; when the asset library, sessions list or competitor workspace adds one, use: sticky muted header labels; left-align text and right-align numbers, dates and amounts with tabular numerals; 40px rows (32px compact); 1px `--border` row dividers, no zebra striping; hover `--muted` and selected rows tinted with a 2px primary left edge; IDs and keys in monospace with a copy action; dates "12 Nov 2026" in tables and "12 November 2026" in prose, with relative time ("2d ago") only when the exact date is available on hover.

### Secrets and sensitive data

- Provider keys are entered, encrypted at rest and never returned; the UI shows only `hasKey`. Never echo a stored key, or put a key in a URL, log, analytics event or browser title.
- Mask personal identifiers and secrets in tables by default, reveal only on explicit action, and show what an export will include before download.
- Do not put email addresses or other personal data in URLs, page titles or tab titles.

### Voice and microcopy

Assured, warm and plain — like a senior teammate explaining things to a smart marketer. Use "you" and "we"; sentence case throughout; give limits and durations as ranges with conditions, not promises.

| Instead of | Write |
| --- | --- |
| "Submit" | "Generate", "Save connection", "Revoke" |
| "Your request has been processed successfully!" | "Generation started. It will appear in Results when it's ready." |
| "Invalid input" | "Enter a prompt of 1–4,000 characters." |
| "Oops! Something went wrong 😢" | "We couldn't reach the provider. Check the connection and try again." |
| "No data" | "No generations yet. Describe an image or video and choose a connector." |

Rules: spell out acronyms and jargon on first use (bring your own key (BYOK), connector, prompt, R2); errors explain what happened and how to fix it, never vaguely; empty states invite the next action; an action keeps its name through the flow ("Generate" → "Starting…" → "Ready"); after a sign-in, upload or save, state what happens next.

### Motion

The [Motion standards](#motion-standards) table remains authoritative. Additional theming rules: one orchestrated moment per view at most (the workspace's generation rows); no scroll-triggered fade-ins on every section; motion responds to an action; honour `prefers-reduced-motion` in both stylesheets (animations off, press scale reset, colour feedback kept). Timing: 120ms hover/press, 200ms menus and panels, 320ms dialogs; the current implementation uses `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, 220ms row-in and a 320ms success pulse.

### Accessibility

Minimum bar: WCAG 2.2 AA across both frontends. Keep the existing evidence in [Studio tests](e2e/studio.spec.ts) and extend it to new surfaces.

- Visible solid focus outline on every interactive element; keyboard reaches every control in order.
- Touch targets at least 44×44px on site and app.
- Status conveyed with text, not colour alone; `aria-live`/`role="status"` for progress, `role="alert"` for errors.
- Labels tied to inputs; decorative icons `aria-hidden="true"`; media has alt text or `aria-label`; video has controls.
- Reduced-motion branch honoured; usable at 200% zoom.
- `lang` on any non-English text; tests cover 360, 768 and 1280px with zero axe contrast violations.

### Token and theme contract

- The stylesheets remain the source of truth: [apps/web/src/styles.css](apps/web/src/styles.css) (light workspace) and [apps/site/app/styles.css](apps/site/app/styles.css) (dark marketing site). Both expose shadcn semantic variables and map them with `@theme inline` so utilities such as `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border` and `ring-ring` resolve through tokens.
- `components.json` in each app points shadcn at its `components/ui` directory; add new primitives with the registry/CLI instead of copying styles.
- To add a colour or state, define the token in the stylesheet and consume it through Tailwind/shadcn roles. No one-off hex values and no theme values hard-coded in components. Update this section and its contrast table when tokens change.
- Keep token changes in the same change as the stylesheet, the components, and this record.

### Review checklist

Before shipping any page or screen:

- **Clarity:** a first-time user can tell what the screen offers within five seconds; status, next action and relevant limits or durations are visible; acronyms are spelled out on first use; one obvious primary action.
- **Craft:** only tokens and Tailwind/shadcn utilities; no raw hex; type roles used at the right sizes; tabular numerals for numbers; no placeholder-as-label; one emphasized card per area.
- **States:** default, hover, focus-visible, pressed (0.97), disabled, loading, empty, error and success exist for every interactive surface; errors say how to fix; destructive actions are confirmed.
- **Responsive:** no horizontal scroll at 360, 768 and 1280px; controls remain reachable; targets are at least 44px.
- **Accessibility:** AA contrast for every text/background pair and focus indicator; visible focus everywhere; status is text + colour; labels and live regions present; reduced motion respected.
- **Secrets:** keys are never displayed after save; identifiers are masked by default; no secrets or personal data in URLs, logs or titles.
- **Motion:** at most one orchestrated moment per view; no scroll-triggered fade-ins; animation responds to actions and stops under reduced motion.

### Styling open items

1. Decide whether Forge keeps Geist as the single family or adds a distinct display face and a dedicated mono token for IDs and keys.
2. Confirm whether the product app needs a dark theme; it is light-only today while the site is dark. Derive any dark theme from the app's navy/surface tokens and re-check the contrast table.
3. Add warning and info tint tokens if those states become common; today they use existing primary/secondary tokens.
4. Confirm the Forge wordmark asset and its clear-space/minimum-size rules if a logo image is introduced.
5. Reconcile the product app (`apps/web`) tokens, type family and scales with the FilePino design system in Part I. The public site was moved onto Part I on 18 December 2026.
6. Add a privacy notice to the site footer (Part I §8.7 asks for one under the Data Privacy Act of 2012) once FilePino supplies the text and page.

## Public site design context

Forge helps marketing teams turn prompts into campaign images, short videos and post copy. The public [Next.js homepage](apps/site/app/page.tsx) introduces these outputs and sends visitors to Studio through a single account link. This record supersedes the [retired chatbot proposal](.harness/chatbot-marketing-homepage/context.md).

### Forge homepage

The [homepage](apps/site/app/page.tsx) follows Part I §8 on a light canvas, in this order:

1. **Header** ([site-header.tsx](apps/site/components/site-header.tsx)): white and sticky, with a 1px line once scrolled. Wordmark, in-page nav (What you can make, How it works, FAQ) from `lg`, a "Sign in" text link from `sm`, and one red **Create an account** button.
2. **Hero** (§8.2): left-aligned “Prompt in. Campaign out.” in `type-display`, one promise sentence, the red **Open Forge** link plus a "See how it works" text link, and a trust line of facts only (bring your own AI keys, keys encrypted at rest, images, video and copy in one studio). The facet dome sits on the right, cropped at the viewport edge.
3. **What you can make** (§8.3): a divided list, not icon cards. Campaign images, short video, post copy, and competitor analysis marked with a "Coming soon" chip.
4. **How it works** (§8.4) on `--muted`: four numbered steps with typical times, in a row from `lg` and stacked below.
5. **Your keys, your providers**: the page's one facet-corner panel, with the BYOK brace and the connections that work today (OpenAI, Anthropic, DeepSeek, any OpenAI-compatible service, Replicate for video when the workspace enables it).
6. **FAQ**: native `details`/`summary`. Pricing is described as not yet published.
7. **Closing band and footer** (§8.7) on Flag Navy with the facet ridge: a centred closing line and a yellow **Create an account** button, then the footer.

Every account link goes to the product's `/auth/sign-in`. Only the hero link is named **Open Forge**, because the deploy test selects that link by name. Links keep link semantics through `buttonVariants` on anchors. Don't state client counts, prices or features Forge doesn't have.

### Acceptance checks

- Match the [metadata](apps/site/app/layout.tsx) title “Forge — AI marketing studio” and describe the same three outputs as the homepage.
- At 360, 768 and 1280 pixels: no horizontal scroll, zero axe violations, every link, button and FAQ toggle at least 44 pixels high, and visible focus (Deep Blue on light, Sun Yellow on navy).
- The full tricolor appears only in the hero dome; red only on the two Create an account buttons and Open Forge; no tracked capitals.
- Build with NEXT_PUBLIC_WEB_ORIGIN set to the product origin. Verify Open Forge resolves to its /auth/sign-in route.

### Motion standards

| Rule | Standard |
| --- | --- |
| Entrances and moves | Ease-out entrances; ease-in-out moves |
| Dropdowns and exits | 150–250 ms for dropdowns; exits 20% shorter than matching entrances |
| Lists and details | 30 ms row stagger; stagger settling details |
| Press, popovers, and moving knobs | Press scale 0.97; popovers start at 0.95; moving knobs stretch 12% in the direction of travel |
| Object movement and bounds | Use arcs for physical object movement and rubber-band feedback past bounds |
| Confirmation and help | Pulse once for success; help surfaces stay stable while open |
| Everyday controls | No bounce |
| Anchoring and shared elements | Enter from and exit to the trigger; reuse the same `layoutId` or platform equivalent |
| State transitions and reveals | Overlap old and new states; use masks for reveals and color transitions |
| Icons | Crossfade with slight blur |
| Reduced motion | Honor `prefers-reduced-motion`; preserve content and input feedback |

Implementation: both stylesheets define the reduced-motion branch (animation disabled, press scale reset, transform/translate reset). Motion uses shadcn/Base UI transitions, `tw-animate-css`, and the `.generation` / `.status-succeeded` keyframes in the app stylesheet.

## Product app design context

The signed-in Forge Studio runs in apps/web with a Hono API and a separate generation worker.

### Frontend design system (system app and marketing site)

Both frontends standardize on **Tailwind CSS 4.3.5** with **shadcn/ui 4.24.1** (style `base-nova`, built on Base UI `@base-ui/react` 1.9.0). New surfaces in either app use this stack and its components rather than bespoke CSS widgets.

| Piece | System app (`apps/web`) | Marketing site (`apps/site`) |
| --- | --- | --- |
| Config | [components.json](apps/web/components.json); Tailwind plugin in [vite.config.ts](apps/web/vite.config.ts) | [components.json](apps/site/components.json); Turbopack loader in [next.config.mjs](apps/site/next.config.mjs) |
| Tokens and theme | CSS variables and `@theme inline` in [styles.css](apps/web/src/styles.css): light canvas, `--primary #244ed1`, `--destructive`, `--success`, radius, Geist | Part I `--fp-*` tokens in [styles.css](apps/site/app/styles.css) mapped to shadcn roles and exposed as `fp-*` colours; `type-*`, `container-fp`, `max-w-measure` and `fp-facet-corner` utilities |
| Components | [src/components/ui](apps/web/src/components/ui): alert, badge, button, card, checkbox, input, label, native-select, select, separator, sheet, sidebar, skeleton, tabs, textarea, toggle, toggle-group, tooltip | [components/ui](apps/site/components/ui): badge, button (`default` red, `secondary`, `link`, `onDark`, `destructive`, `ghost`; 48px), card, separator; [components/brand](apps/site/components/brand) |
| Utilities | `cn` from the `cn` package via [utils](apps/web/src/lib/utils.ts), `class-variance-authority`, `lucide-react`, `tw-animate-css` | same via [lib/utils](apps/site/lib/utils.ts) |
| Fonts | Geist Variable from `@fontsource-variable/geist` | Josefin Sans and Source Sans 3 from `@fontsource-variable/josefin-sans` and `@fontsource-variable/source-sans-3` |

Rules:

- The shared visual language — palette, type scale, component states, voice, motion and accessibility — is defined in [Styling and theming](#styling-and-theming); the table here records the current implementation.
- Build layout and visuals with Tailwind utilities and shadcn components; add new shadcn components into `components/ui` using the registry/CLI matching `components.json` instead of inventing primitives.
- Use semantic token roles (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `ring-ring`) and existing component variants; avoid raw color literals in components.
- Keep touch targets at least 44px, a solid `:focus-visible` outline (`2px solid var(--ring)`), and the reduced-motion branch in both stylesheets.
- Keep accessible labels/roles and the e2e-tested hooks (`.live`, `.live-notice`, `.generation`, `.connection`, `.connection-head`, `.status-*`). Native `select` controls that Playwright selects directly use the shadcn-styled `NativeSelect` wrapper.

### Detected stack

| Area | Detected | Evidence |
| --- | --- | --- |
| Framework and version | React 19.3.1 with Vite 8.4.4 (system app); Next.js 16.5.1 static export (public site) | [Web manifest](apps/web/package.json), [site manifest](apps/site/package.json), [lockfile](pnpm-lock.yaml) |
| Router | TanStack Router 1.171.0 with the route tree in code; Next.js App Router for the public site | [Web entry](apps/web/src/main.tsx), [site page](apps/site/app/page.tsx) |
| Language | TypeScript and TSX | [Web entry](apps/web/src/main.tsx), [web config](apps/web/vite.config.ts) |
| Styling and tokens | Tailwind CSS 4.3.5 with shadcn CSS variables and `@theme inline` tokens in both apps; `@tailwindcss/vite` for the app, `@tailwindcss/turbopack` for the site | [Web stylesheet](apps/web/src/styles.css), [site stylesheet](apps/site/app/styles.css), [components.json](apps/web/components.json) |
| Component library | shadcn/ui 4.24.1 (`base-nova`, Base UI `@base-ui/react` 1.9.0); components in `components/ui` in both apps | [Web components](apps/web/src/components/ui), [site components](apps/site/components/ui), [components.json](apps/site/components.json) |
| Animation | `tw-animate-css`, Base UI/shadcn transitions, custom `.generation` row-in and confirm-pulse keyframes, and a `prefers-reduced-motion` branch in both stylesheets | [Web manifest](apps/web/package.json), [Web stylesheet](apps/web/src/styles.css), [site stylesheet](apps/site/app/styles.css) |
| Icons and assets | `lucide-react` 1.92.0 icons (for example the select chevron); text wordmark, no image assets | [NativeSelect](apps/web/src/components/ui/native-select.tsx), [site page](apps/site/app/page.tsx) |
| Fonts | Geist Variable via `@fontsource-variable/geist` 5.3.1 | [Web stylesheet](apps/web/src/styles.css), [site stylesheet](apps/site/app/styles.css) |
| Data and state | TanStack Query 5.108.7 for server state; local `useState`; better-auth React client | [Web entry](apps/web/src/main.tsx), [auth client](apps/web/src/lib/auth.ts) |
| API contract | Typed Hono client via `hc<AppType>` in a shared package | [Project fetchers](apps/web/src/fetchers/projects/index.ts), [client package](packages/api-client/src/index.ts) |
| Backend | Hono 4.13.24 on Node, Drizzle ORM 0.45.4 with PostgreSQL, better-auth 1.7.30 | [API manifest](apps/api/package.json), [API app](apps/api/src/app.ts), [API auth](apps/api/src/auth.ts), [schema](apps/api/src/db/schema.ts) |
| Testing and visual checks | Type check (`tsc --noEmit`) and production builds; Playwright browser tests in [e2e](e2e/studio.spec.ts) and [deploy](deploy/railway.spec.ts); Node API tests in `apps/api/test`; browser re-run pending after the shadcn migration | [Web manifest](apps/web/package.json), [root manifest](package.json), [Playwright config](playwright.config.ts) |
| Accessibility tooling | `@axe-core/playwright` contrast audit, keyboard focus-order and 44px target checks, `aria-live`/`role="alert"`/`role="status"`, media alt/aria-label, solid `:focus-visible` outline | [Studio tests](e2e/studio.spec.ts), [Web stylesheet](apps/web/src/styles.css) |

Design implications: the design-system foundation now exists through Tailwind tokens and shadcn primitives shared across both frontends; keep extending UI through `components/ui` rather than adding bespoke CSS. Browser and axe verification of the rewritten screens needs a local PostgreSQL `forge_test` database. Settings and AI provider configuration are part of the signed-in app and must keep using the same tokens, states, and accessible controls.

### Product app design assessment

| Area | State | Evidence and gap |
| --- | --- | --- |
| Design tokens and theme | Existing | Tailwind v4 token layer with shadcn CSS variables in [Web stylesheet](apps/web/src/styles.css) and [site stylesheet](apps/site/app/styles.css); components use semantic roles. Gap: keep raw literals out of new components. |
| Typography | Existing | Geist Variable is loaded in both apps; headings, labels, metadata, and status text use Tailwind scale and weight utilities in [Workspace](apps/web/src/features/generation/Workspace.tsx) and [Settings](apps/web/src/features/settings/Settings.tsx). Gap: no dedicated typography specimen test. |
| Color and contrast | Existing | Light app palette (`#244ed1` primary) and dark navy site palette use token pairs; axe contrast audit is wired in [Studio tests](e2e/studio.spec.ts); focus outline is global in [styles.css](apps/web/src/styles.css). Gap: rerun contrast audit after the shadcn rewrite. |
| Spacing and layout | Existing | Tailwind spacing and responsive shell in [Web entry](apps/web/src/main.tsx); Studio uses a single column below `lg` and a two-column grid on desktop; cards and forms use consistent padding. Gap: none for current surfaces. |
| Components | Existing | shadcn/ui primitives in [components/ui](apps/web/src/components/ui) are used across auth, projects, Studio, Connections, and Settings; site uses shadcn `Badge` and button styles in [page.tsx](apps/site/app/page.tsx). Gap: the site currently uses only Badge/button/card/separator components from its registry set. |
| Component states | Existing | shadcn variants provide hover, focus-visible, pressed (`scale-[0.97]`), and disabled states; Alerts, Badges, loading, empty, error, and success feedback exist in Studio, Connections, and Settings. Gap: browser re-check pending. |
| Responsive behavior | Existing | Tailwind breakpoints and wrapping nav/grid; browser tests cover 360/768/1280px in [Studio tests](e2e/studio.spec.ts). Gap: Settings has no browser coverage yet. |
| Motion | Existing | Shared motion standards implemented with Base UI transitions, `tw-animate-css`, row stagger, success pulse, and reduced-motion resets in [styles.css](apps/web/src/styles.css). Gap: browser re-check pending after the shadcn rewrite. |
| Content and microcopy | Existing | Auth, projects, Studio, Connections, and Settings copy exist with explicit empty/loading/error/success messages. Gap: personal access token decision is still open. |
| Accessibility | Existing | Labels, landmarks, `aria-live` status, `role="alert"`, media alt/aria-label, 44px minimum targets, and focus-visible outlines are in place; axe audit and keyboard traversal live in [Studio tests](e2e/studio.spec.ts). Gap: Settings and Connections still need browser/axe coverage. |
| Design documentation | Existing | This file records the stack, design system, motion standards, and assessment as of 2026-12-16. Gap: none. |

### Product app improvement plan

| Priority | Step | Why and evidence | Verification |
| --- | --- | --- | --- |
| 1 | Re-run browser and axe checks against the shadcn surfaces | The Studio, Connections, auth, and shell were rewritten with shadcn components; existing tests preserve labels and hooks, but need a local PostgreSQL `forge_test` database to run. | `pnpm test:e2e` passes at 360/768/1280px with zero axe contrast violations, 44px targets, keyboard order, and reduced motion. |
| 2 | Add Settings and Connections browser coverage | Settings adds account, password, sessions, and provider management in [Settings](apps/web/src/features/settings/Settings.tsx); only API connection tests exist today. | Playwright covers name/email update, password change, session revocation, sign out, and provider create/edit/rotate/remove from `/settings` and `/connections`, including a second account isolation check. |
| 3 | Resolve the personal access token question | Provider keys are managed in Connections; Forge-issued tokens do not exist and are deferred in Settings. | Record the decision in a spec and, if approved, design the token UI with shadcn components and session-scoped API auth. |
| 4 | Keep new UI inside the shadcn/Tailwind system | The design system is now CSS tokens and `components/ui`; bespoke CSS would drift from the shared light and dark palettes. | A new surface uses only Tailwind utilities and `components/ui` primitives; `pnpm check` and `pnpm build` pass. |

## Settings hub

Spec: none yet. Workflow: none yet. Revision 2026-12-16. Requirement IDs will be assigned by the spec stage.

### Users and goal

A signed-in team member manages their account, security, and AI provider connections in one place. Success is observable when name and email updates, password change, session revocation, and provider create/edit/key-rotation/remove work from Settings (and `/connections` opens the same AI providers view).

### Directions considered

| Direction | Gain | Loss | Who bears the cost | Fit |
| --- | --- | --- | --- | --- |
| Single Settings page with tabs: Account, Security, AI providers | One home for user configuration; reuses the existing Connections panel | Account/security and providers are one level deeper than nav shortcuts | Implementer and QA | Proposed. Matches the internal-tool scope and avoids duplicating Connections UI. |
| Separate Account and Providers pages | Shorter individual pages | More navigation entries and duplicate session checks | Repeat users | Viable later if the surface grows. |
| Inline configuration in Studio | Fastest for provider setup | Crowds the generation workflow and hides security controls | First-time users | Rejected. |

### Chosen direction

A centered Settings page with three shadcn Tabs (Account, Security, AI providers) inside the existing app shell. `/connections` deep-links to the AI providers tab through the same component, and the header navigation stays Studio, Projects, Settings.

### Layout and components

- Account: a shadcn `Card` with Display name and Email forms (`Input`, `Label`, `Button`, `Alert`). Name uses `auth.updateUser`; email uses `auth.changeEmail` and verifies the new email with `auth.getSession`.
- Security: a change-password `Card` (Current password, New password, Confirm new password, `Checkbox` for Sign out other sessions, `Button`) and an active-sessions `Card` (list of `Card` rows with a This session `Badge`, Revoke `Button`s, Sign out other sessions, and Sign out).
- AI providers: reuses the existing `Connections` panel (Provider `NativeSelect`, Label, API key, Base URL, image/text model `Input`s, Save/Update `Button`, Edit/Remove `Button`s, `Badge` for provider, `Alert`s for errors). Only `hasKey` is shown; keys remain encrypted and are never returned.
- Content and microcopy: “Manage your account, security, and AI providers.”; password errors for short or mismatched new passwords; status notices for name, email, password, and session actions.

### States and responsive behavior

- States: default, hover, focus-visible, pressed (0.97), disabled, loading, empty, error, and success for each section; destructive actions use the destructive button variant and `window.confirm` for connection removal.
- Widths: single column at 360px with wrapped tabs; centered `max-w-4xl` content at 768px and 1280px; all controls keep at least 44px targets.
- Motion: shared motion standards; no entrance animation is required for Settings, and reduced motion disables press scale and transitions as defined globally.

### Accessibility

- Tabs are Base UI Tabs with keyboard activation; every input has an associated `Label`; forms submit with the primary `Button`.
- Errors render in `Alert` with `role="alert"`; notices use `role="status"`; the current session is marked and labelled; remove uses a confirmation dialog.
- Provider forms preserve the `Provider`, `Label (optional)`, `API key`, and `.connection` / `.connection-head` hooks used by the existing tests.

### Open questions

| Decision | Impact | Blocks handoff | Proposed answer and consequence |
| --- | --- | --- | --- |
| Whether Forge needs personal access tokens | 2/5 | No | Sessions only today; add tokens later if CLI or external API access is requested. |
| Email verification for external accounts | 3/5 | No | Direct email updates while no mail provider exists; add a mail provider and verification before exposing accounts beyond internal users. |

### Design acceptance checks

- From `/settings`, a signed-in user can update display name and email and sees success or error feedback.
- Password change requires the current password and a matching confirmation; optional sign-out of other sessions revokes them.
- Active sessions list the current session and allow revoking another session; Sign out returns to `/auth/sign-in`.
- AI providers add, edit, rotate keys, and remove from `/settings` and `/connections`, with keys never displayed after save and data scoped per account.
- At 360, 768, and 1280px there is no horizontal scroll, every control is reachable by keyboard with a visible focus outline and at least a 44px target, and axe contrast reports zero violations.

## AI generation workspace

Spec: none yet. Workflow: none yet. Revision 2026-12-14. Requirement IDs will be assigned by the spec stage.

### Users and goal

Internal marketing team members who need on-brand images, short video, and post copy for campaigns. Success is observable when a signed-in member can enter a prompt, choose a connector and output type, generate one result, and reuse it in a post draft without leaving the workspace.

### Directions considered

| Direction | Gain | Loss | Who bears the cost | Fit |
| --- | --- | --- | --- | --- |
| Studio split: composer left, results and job status right | Prompt and result stay in one view; fast repeat generation | Needs a responsive collapse and careful line length | Implementer and QA | Proposed. Best fit for a one-person, high-volume workflow. |
| Stepped wizard: prompt, connector, review, generate | Clear order for first-time users | Slower for repeat use and more clicks | Repeat users | Viable as onboarding, not the default. |
| Job board of queued generations | Good for many concurrent long video jobs | Weak for authoring a single prompt | Solo marketer | Defer until volume justifies it. |

### Proposed direction

Use the studio split. The left column holds the connector, output-type tabs, prompt, and generate action; the right column holds the active job and a result gallery. Below 56 rem, stack the composer above the results in document order. Reuse the product app's navy-on-light palette, not the public site's dark canvas.

### Layout and components

- Shell: the app shell in [Web entry](apps/web/src/main.tsx) has the Forge wordmark and Studio, Projects, and Settings navigation; sign-out is available in Studio and Settings.
- Composer: `Connector` `NativeSelect`, output-type `Toggle` buttons (`Image`, `Video`, `Post copy`), `Prompt` `Textarea`, and a primary `Generate` `Button`. Reuse the project scope so every generation belongs to the signed-in member.
- Results: job status `Badge` (queued, running, succeeded, failed), result rows with a 30 ms stagger, media `img`/`video`, retry and use-in-post `Button`s, and `Alert` errors.
- Post draft: a `Textarea` with a live status notice; Settings and Connections use the shared shadcn components documented above.
- Components come from the shared shadcn library in [components/ui](apps/web/src/components/ui); generation rows keep the `.generation`, `.generation-text`, and `.status-*` hooks for motion and tests.

### Content and microcopy

- Empty: "No generations yet. Describe the image or video you want and choose a connector."
- Loading: "Generating… this can take a moment for video." with an indeterminate progress state.
- Error: "The connector did not finish. Check the connector settings and try again." with a retry action.
- Success: one short confirmation, no repeat.
- Disabled: `Generate` is disabled until the prompt is non-empty and a connector is selected.

### States and responsive behavior

- States: default, hover, focus-visible, pressed (0.97), disabled, loading, empty, error, success.
- Widths: 360 px single column with 16 px gutters; 768 px stacked composer and results; 1280 px two columns. Touch targets at least 44 by 44 CSS pixels.
- Motion: ease-out entrances at 150-250 ms, 30 ms row stagger, one success pulse, exits 20% shorter. Under `prefers-reduced-motion`, keep status text and color feedback and remove scale, stagger, and pulse.

### Accessibility

- Keyboard path: connector, tabs, prompt, generate, then results. `aria-live="polite"` announces job status changes; failures use `role="alert"`.
- Media: generated images need author-supplied alt text before reuse; videos need captions or a transcript note where the connector provides one.
- Contrast: verify body text at 4.5:1 and focus indicators at 3:1 against adjacent surfaces.
- Known limit: connector latency is external; the UI must not block input while a job runs.

### Open questions

| Decision | Impact | Blocks handoff | Proposed answer and consequence |
| --- | --- | --- | --- |
| Where generated media is stored | 4/5 | No | Use an S3-compatible bucket; do not store large media in PostgreSQL. |
| Whether generations belong to a project or a global library | 3/5 | No | Scope to the existing project model first. |

### Design acceptance checks

| Check | Requirement |
| --- | --- |
| The workspace shows connector, type tabs, prompt, and a disabled Generate until input is valid. | Pending spec |
| Queued, running, success, and failure states are announced and visible; failure offers retry. | Pending spec |
| Results render at 360 px, 768 px, and 1280 px without horizontal scrolling. | Pending spec |
| Reduced motion removes scale, stagger, and pulse while keeping status text and color. | Pending spec |
| Keyboard reaches every control with a visible focus ring. | Pending spec |

These checks are pending a spec revision.

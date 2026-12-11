---
name: ui-ux-pro-max
description: "UI/UX design intelligence for web, mobile, and desktop. Use when designing, building, reviewing, or fixing interfaces, including pages, components, design systems, accessibility, interaction, responsive layout, typography, color, charts, and stack-specific UI implementation. Searchable local data: 80 searchable styles (51 active), 194 product palettes and reasoning profiles, 74 font pairings, 141 UX guidelines, 105 icons, 20 GSAP presets, 25 chart types, and 23 stacks."
license: MIT (see LICENSE)
---

# UI/UX Pro Max - Design Intelligence

Searchable local UI/UX guidance: 80 searchable styles (51 active), 194 product palettes and exact reasoning profiles, 74 font pairings, 141 UX guidelines, 105 curated icons, 20 GSAP presets, 25 chart types, and 23 technology stacks.

## When to Apply

Use this Skill when the task involves **UI structure, visual design decisions, interaction patterns, or user experience quality control**: designing new pages, creating/refactoring UI components, choosing color/typography/spacing/layout systems, reviewing UI for UX/accessibility/consistency, implementing navigation/animation/responsive behavior, or improving perceived quality and usability.

Skip it for pure backend logic, API/database design, non-visual performance work, infrastructure/DevOps, or non-visual scripts — unless the task changes how something **looks, feels, moves, or is interacted with**.

## Rule Categories by Priority

*Follow priority 1→10 to decide which category to focus on first; use `--domain <Domain>` to query full details. The full rule text for every category lives in `references/quick-reference.md` — read it on demand rather than loading it every time.*

| Priority | Category | Impact | Domain | Key Checks (Must Have) | Anti-Patterns (Avoid) |
|----------|----------|--------|--------|------------------------|------------------------|
| 1 | Accessibility | CRITICAL | `ux` | Contrast 4.5:1, Alt text, Keyboard nav, Aria-labels | Removing focus rings, Icon-only buttons without labels |
| 2 | Touch & Interaction | CRITICAL | `ux` | Min size 44×44px, 8px+ spacing, Loading feedback | Reliance on hover only, Instant state changes (0ms) |
| 3 | Performance | HIGH | `ux` | WebP/AVIF, Lazy loading, Reserve space (CLS < 0.1) | Layout thrashing, Cumulative Layout Shift |
| 4 | Style Selection | HIGH | `style`, `product` | Match product type, Consistency, SVG icons (no emoji) | Mixing flat & skeuomorphic randomly, Emoji as icons |
| 5 | Layout & Responsive | HIGH | `ux` | Mobile-first breakpoints, Viewport meta, No horizontal scroll | Horizontal scroll, Fixed px container widths, Disable zoom |
| 6 | Typography & Color | MEDIUM | `typography`, `color` | Base 16px, Line-height 1.5, Semantic color tokens | Text < 12px body, Gray-on-gray, Raw hex in components |
| 7 | Animation | MEDIUM | `ux`, `gsap` | Context-aware timing, Motion conveys meaning, Spatial continuity | One duration for every transition, Animating width/height, No reduced-motion |
| 8 | Forms & Feedback | MEDIUM | `ux` | Visible labels, Error near field, Helper text, Progressive disclosure | Placeholder-only label, Errors only at top, Overwhelm upfront |
| 9 | Navigation Patterns | HIGH | `ux` | Predictable back, Bottom nav ≤5, Deep linking | Overloaded nav, Broken back behavior, No deep links |
| 10 | Charts & Data | LOW | `chart` | Legends, Tooltips, Accessible colors | Relying on color alone to convey meaning |

For the full rule list per category (all 141 UX guidelines with rationale), read `references/quick-reference.md`. For app-specific polish rules (icons, touch feedback, dark mode contrast, safe areas) and the canonical pre-delivery checklist, read `references/pro-rules.md`.

## Running the Search Tool

Run these examples from the directory containing this SKILL.md. To keep your shell in the project, replace `scripts/search.py` with its quoted absolute path inside the installed skill. When saving results with `--persist` or `--output-dir`, pass the absolute project output directory.

```bash
python scripts/search.py "<query>" --domain <domain>
```

If `python` is not found, try `python3`, then `py -3`. Requires Python 3.x, no external dependencies (see README for install instructions if Python is missing).

## Workflow

### Step 1: Analyze User Requirements

Extract from the user request:
- **Product type**: SaaS, e-commerce, portfolio, dashboard, entertainment, tool, productivity, or hybrid
- **Target audience & context**: age group, usage context (commute, leisure, work)
- **Style keywords**: visual tone or layout terms matched against `data/styles.csv` via `--domain style` (e.g., minimal, dark mode, glassmorphism, brutalism, bento, claymorphism, aurora, playful, vibrant, or immersive)
- **Stack**: detect from the project — check `package.json` deps (react/next/vue/svelte/nuxt/@angular), `pubspec.yaml` (Flutter), `*.xcodeproj`/`Package.swift` (SwiftUI), `composer.json` (Laravel), or React Native markers (`app.json` + `react-native` dep). If nothing is detectable and stack guidance matters, ask the user. **Never assume a stack** — a hardcoded default silently misroutes every recommendation.

### Step 2: Generate Design System (REQUIRED for new pages/projects)

Use `--design-system` when the task needs a coherent product-wide visual direction:

```bash
python scripts/search.py "<product_type> <industry> <keywords>" --design-system [-p "Project Name"]
```

This aggregates product/style/color/landing/typography matches, applies reasoning rules from `ui-reasoning.csv`, and returns pattern, style, colors, typography, effects, and anti-patterns to avoid.

**Example:**
```bash
python scripts/search.py "beauty spa wellness service" --design-system -p "Serenity Spa"
```

### Step 3: Supplement with Detailed Searches

Run focused domain searches when Step 2's design system lacks component-level UX, accessibility, icon, chart, font, or motion details (or skip Step 2 for an isolated component or UI bug):

```bash
python scripts/search.py "<keyword>" --domain <domain> [-n <max_results>]
```

| Need | Domain | Example |
|------|--------|---------|
| Product type patterns | `product` | `"entertainment social" --domain product` |
| More style options | `style` | `"glassmorphism dark" --domain style` |
| Color palettes | `color` | `"entertainment vibrant" --domain color` |
| Font pairings | `typography` | `"playful modern" --domain typography` |
| Individual Google Fonts | `google-fonts` | `"sans serif popular variable" --domain google-fonts` |
| Chart recommendations | `chart` | `"real-time dashboard" --domain chart` |
| UX best practices | `ux` | `"error summary validation" --domain ux` |
| Landing page structure | `landing` | `"hero social-proof" --domain landing` |
| Icon recommendations | `icons` | `"decorative icon aria hidden" --domain icons` |
| GSAP animation presets | `gsap` | `"scroll reveal stagger" --domain gsap` |
| React/Next.js performance | `react` | `"rerender memo list" --domain react` |
| App/native interface guidelines | `web` | `"accessibilityLabel touch safe-areas" --domain web` |
| RTL compatibility | `style`, `product` | `"dashboard" --domain style --rtl=full` |

Domain is auto-detected from the query if `--domain` is omitted — but auto-detection can misroute overlapping terms (e.g. "font" matches both `typography` and `google-fonts`). If results look off-topic, pass `--domain` explicitly.

### Step 4: Stack Guidelines

```bash
python scripts/search.py "<keyword>" --stack <stack>
```

**Available stacks:** `react`, `nextjs`, `vue`, `svelte`, `astro`, `nuxtjs`, `nuxt-ui`, `angular`, `laravel`, `swiftui`, `react-native`, `flutter`, `jetpack-compose`, `html-tailwind`, `shadcn`, `threejs`, `javafx`, `wpf`, `winui`, `avalonia`, `uno`, `uwp`. Use the stack detected in Step 1.

## If a search returns 0 results

Do not fabricate output. Instead:
1. Retry once with a narrower query or an explicit domain/stack.
2. If still empty, fall back to the priority table above and say explicitly to the user that this recommendation came from the built-in defaults, not a database match.
3. Never present a 0-result search as if it returned data.

## Before Delivering App UI

Read `references/pro-rules.md` and run through its canonical Pre-Delivery Checklist (icon/visual-element discipline, interaction feedback, light/dark contrast, safe-area layout, and accessibility — scoped to native/mobile app UI such as iOS, Android, React Native, and Flutter). Also read `references/quick-reference.md` directly for the §1–§3 (CRITICAL + HIGH) final pass.

## Data Resources

The skill references the following independently licensed datasets at the upstream repository:
- `src/ui-ux-pro-max/data/styles.csv` — 80 searchable UI styles (51 active)
- `src/ui-ux-pro-max/data/colors.csv` — 194 product color palettes
- `src/ui-ux-pro-max/data/typography.csv` — 74 font pairings
- `src/ui-ux-pro-max/data/ux-guidelines.csv` — 141 UX guidelines
- `src/ui-ux-pro-max/data/ui-reasoning.csv` — 194 product reasoning profiles
- `src/ui-ux-pro-max/data/icons.csv` — 105 curated icons
- `src/ui-ux-pro-max/data/motion.csv` — 20 GSAP presets
- `src/ui-ux-pro-max/data/charts.csv` — 25 chart types
- `src/ui-ux-pro-max/data/landing.csv` — 34 landing page patterns
- `src/ui-ux-pro-max/data/app-interface.csv` — native interface guidelines
- `src/ui-ux-pro-max/data/react-performance.csv` — React performance rules
- `src/ui-ux-pro-max/data/google-fonts.csv` — 1934 Google Fonts catalog
- `src/ui-ux-pro-max/data/phosphor-icons-upstream.json` — 1512 Phosphor icons
- `src/ui-ux-pro-max/data/data-provenance.json` — dataset verification and provenance
- `src/ui-ux-pro-max/data/catalog-summary.json` — catalog snapshot summary
- `src/ui-ux-pro-max/data/stacks/` — stack-specific guidelines

**No installer or commercial dependency required.** The skill works with local data files and Python 3.x standard library only. The `npx ui-ux-pro-max-cli` installer referenced upstream is optional and not part of this catalog import. Paid premium features advertised upstream (brand identity, logo design, enterprise architecture) are out of scope and not included.

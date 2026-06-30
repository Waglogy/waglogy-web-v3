@AGENTS.md

# Waglogy LLP — Project Guidelines

## Typography
- **Inter** (Google Font, loaded via `next/font/google` in `layout.tsx`)
- CSS variable: `--font-inter`
- Use via Tailwind: `font-sans` (already set as default)

## Color Palette

### Primary Colors
| Token          | Hex       | Tailwind Class     | Usage                              |
|----------------|-----------|--------------------|------------------------------------|
| Primary Blue   | `#2563EB` | `text-primary`, `bg-primary` | Buttons, links, hover states, highlights |
| Navy           | `#0F172A` | `text-navy`, `bg-navy` | Logo text, navigation, headings    |
| Light Blue     | `#60A5FA` | `text-accent`, `bg-accent` | Icons, small highlights, badges    |

### Backgrounds
| Token               | Hex       | Tailwind Class          | Usage                    |
|----------------------|-----------|-------------------------|--------------------------|
| White                | `#FFFFFF` | `bg-bg`                 | Main background          |
| Secondary Background | `#F8FAFC` | `bg-bg-secondary`       | Section alternating bg   |

### Text
| Token  | Hex       | Tailwind Class  | Usage              |
|--------|-----------|------------------|--------------------|
| Body   | `#475569` | `text-body`      | Default body text  |
| Muted  | `#64748B` | `text-muted`     | Secondary/muted text |

### Utility
| Token   | Hex       | Tailwind Class    | Usage             |
|---------|-----------|-------------------|-------------------|
| Border  | `#E2E8F0` | `border-border`   | All borders       |
| Success | `#22C55E` | `text-success`, `bg-success` | Success states |

### Quick Reference
```
bg-primary       → #2563EB (blue buttons, CTAs)
text-primary     → #2563EB (links, highlights)
text-navy        → #0F172A (headings, nav)
text-accent      → #60A5FA (icons, badges)
bg-bg            → #FFFFFF (main background)
bg-bg-secondary  → #F8FAFC (section backgrounds)
text-body        → #475569 (body text)
text-muted       → #64748B (secondary text)
border-border    → #E2E8F0 (borders)
text-success     → #22C55E (success)
```

## Dark Mode (MANDATORY)
- **Every component must support dark mode.** Always add `dark:` variants alongside light styles.
- Toggle is in the Header via `ThemeToggle` component. Theme state lives in `src/context/ThemeProvider.tsx`.
- Dark mode uses the `dark` class on `<html>` (class-based, not media query).
- Stored in `localStorage` under key `"theme"`. Respects system preference on first visit.

### Dark mode color mapping
| Light                  | Dark                          |
|------------------------|-------------------------------|
| `bg-bg` (#FFFFFF)      | `dark:bg-navy` (#0F172A)      |
| `bg-bg-secondary`      | `dark:bg-[#1E293B]`           |
| `text-navy`            | `dark:text-white`             |
| `text-body`            | `dark:text-[#CBD5E1]`         |
| `text-muted`           | `dark:text-[#94A3B8]`         |
| `border-border`        | `dark:border-[#334155]`       |
| `bg-primary`           | `dark:bg-primary` (unchanged) |
| `text-primary`         | `dark:text-primary-light`     |

### Checklist for every new component
1. Text colors → add `dark:` variant
2. Background colors → add `dark:` variant
3. Border colors → add `dark:` variant
4. Hover states → add `dark:hover:` variant if different

## Key Rules
- All data comes from the backend API — no hardcoded content
- SEO and geo-centric design
- Use `primary` (#2563EB) as the main brand color, `accent` (#60A5FA) for secondary highlights
- **Always implement dark mode for every component** — see Dark Mode section above
- Font is **Inter** — do not use Satoshi or other fonts

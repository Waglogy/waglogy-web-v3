@AGENTS.md

# Waglogy LLP — Project Guidelines

## Font
- **Satoshi** (local, from `public/fonts/satoshi/`)
- Weights: Light (300), Regular (400), Medium (500), Bold (700), Black (900) — all with italic variants
- Use via Tailwind: `font-sans` (already set as default)

## Color Palette

### Primary Colors (Blue) — `primary-{50–600}`
| Token         | Hex       | Usage                        |
|---------------|-----------|------------------------------|
| `primary-50`  | `#F2FAFF` | Backgrounds, hover states    |
| `primary-100` | `#A3D9FE` | Light accents, borders       |
| `primary-200` | `#38B6FD` | **Brand blue — buttons, links, CTAs** |
| `primary-300` | `#1093D3` | Active states                |
| `primary-400` | `#096D9F` | Dark buttons, emphasis       |
| `primary-500` | `#044769` | Headings on light bg         |
| `primary-600` | `#012539` | Dark sections, footer bg     |

### Accent Colors (Orange) — `accent-{50–600}`
| Token        | Hex       | Usage                        |
|--------------|-----------|------------------------------|
| `accent-50`  | `#FFF2EC` | Light orange bg              |
| `accent-100` | `#FEBD9E` | Soft highlights              |
| `accent-200` | `#FD7F38` | **Brand orange — secondary CTAs, badges** |
| `accent-300` | `#D45E0E` | Hover states on orange       |
| `accent-400` | `#9E4507` | Dark orange emphasis         |
| `accent-500` | `#682B03` | Text on light bg             |
| `accent-600` | `#371301` | Darkest orange               |

### Neutral Colors (Gray) — `neutral-{50–600}`
| Token         | Hex       | Usage                        |
|---------------|-----------|------------------------------|
| `neutral-50`  | `#EDEFF0` | Page backgrounds, cards      |
| `neutral-100` | `#C2C9CC` | Borders, dividers            |
| `neutral-200` | `#9BA3A8` | Placeholder text             |
| `neutral-300` | `#7B8285` | Secondary text               |
| `neutral-400` | `#595F61` | Body text                    |
| `neutral-500` | `#383B3D` | Strong text                  |
| `neutral-600` | `#191B1C` | Headings, darkest text       |

### Tailwind Usage
```
text-primary-200    → brand blue
bg-accent-200       → brand orange
text-neutral-600    → dark text
bg-primary-50       → light blue background
```

## Dark Mode (MANDATORY)
- **Every component must support dark mode.** Always add `dark:` variants alongside light styles.
- Toggle is in the Header via `ThemeToggle` component. Theme state lives in `src/context/ThemeProvider.tsx`.
- Dark mode uses the `dark` class on `<html>` (class-based, not media query).
- Stored in `localStorage` under key `"theme"`. Respects system preference on first visit.

### Dark mode color mapping
| Light                  | Dark                       |
|------------------------|----------------------------|
| `bg-white`             | `dark:bg-neutral-600`      |
| `text-neutral-600`     | `dark:text-white`          |
| `text-neutral-400`     | `dark:text-neutral-100`    |
| `text-neutral-300`     | `dark:text-neutral-100`    |
| `text-neutral-200`     | `dark:text-neutral-200`    |
| `border-neutral-100`   | `dark:border-neutral-500`  |
| `border-neutral-50`    | `dark:border-neutral-500`  |
| `bg-neutral-50`        | `dark:bg-neutral-500`      |
| `bg-white/80` (nav)    | `dark:bg-neutral-600/80`   |

### Checklist for every new component
1. Text colors → add `dark:` variant
2. Background colors → add `dark:` variant
3. Border colors → add `dark:` variant
4. Hover states → add `dark:hover:` variant if different

## Key Rules
- All data comes from the backend API — no hardcoded content
- SEO and geo-centric design
- Use `primary-200` (#38B6FD) and `accent-200` (#FD7F38) as the two main brand colors
- **Always implement dark mode for every component** — see Dark Mode section above

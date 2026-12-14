# Pebble Tree — Design System (`DESIGN.md`)

Single source of truth for colours, typography, spacing, surfaces, and motion across **Pebble Tree** (published in Mumbai by Coact Imprints Pvt. Ltd.).

---

## 1. Brand Direction

- **Product:** Indian children's picture book press publishing 100% screen-free paperbacks, activity & colouring sets, and storybooks for ages 2–7+.
- **Character:** Warm, tactile, unhurried.
- **World:** A sunlit Indian children's bookshop and bedtime reading lamp — thick matte soy-ink paper, linen bookcloth, espresso ink, and garden canopy green.
- **Colour rule:** Chrome and page surfaces stay quiet warm paper. Rich colour lives inside the **books themselves** (3D hero book, shelf covers, bento little books, and illustrated spreads).
- **Signature detail:** Crisp `10%` ink hairline rules (`border-ink/10`) and tabular mono colophon indices (`01`, `02`, `03`, `04`).

---

## 2. Colour Scheme

### Warm Paper Neutrals (Surfaces & Chrome)
| Token | Hex | Role |
| --- | --- | --- |
| `pearl` | `#FAF8F4` | Primary page background (matte warm paper) |
| `linen` | `#F3EEE4` | Raised cards, alternating bands, showcase frames |
| `sand` | `#EAE3D5` | Footer band, secondary hover surface |
| `line` | `#E3DCD0` / `ink/10` | Quiet hairline borders and dividers |

### Ink Roles (Text & Icons)
| Token | Hex | Role |
| --- | --- | --- |
| `espresso` / `ink` | `#1F1B16` | Primary headings, primary buttons, body emphasis |
| `soft` | `#5E554A` | Secondary body copy, nav links |
| `muted` | `#7B7266` | Mono colophon indices, captions, metadata, regular icons (4.5:1+ on `pearl`) |

### Brand Accent (Used Sparingly in Chrome)
| Token | Hex | Role |
| --- | --- | --- |
| `canopy` | `#1E3529` | Deep velvety forest pine for primary CTAs, active tabs, and links (12.8:1 contrast with `pearl`, hover `#14261D`) |

### Bookcloth Palette (Used Only on Book Covers & Illustrations)
| Name | Hex | Deep Shade |
| --- | --- | --- |
| Terracotta / Coral | `#C24124` | `#7A2512` |
| Canopy Green | `#237036` | `#154220` |
| River Teal | `#1F7A80` | `#12484C` |
| Mango Ochre | `#C48B16` | `#75500A` |
| Monsoon Slate | `#2D3F61` | `#1A253B` |
| Espresso Cloth | `#1F1B16` | `#14110E` |

### Forbidden Surface Patterns
- No solid black (`#1F1B16`) primary buttons — use deep forest pine `canopy` (`#1E3529`, hover `#14261D`) for primary CTAs and soft tinted paper (`#EAEFE9`) for highlight cards.
- No blurred radial color washes (`blur-3xl` blobs) behind sections.
- No colored drop shadows or glows on chrome.
- No multi-color pastel UI cards competing with book covers.
- No decorative `<Sparkle />` icons or emoji in chrome.

---

## 3. Typography

| Role | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display headings | `Fraunces` | 400, 500 | `tracking-[-0.02em]`, `text-wrap: balance`, no trailing periods |
| Interface & body | `Plus Jakarta Sans` | 400, 500 | Sentence case everywhere; no `font-bold` (700) in chrome |
| Colophon, prices, ISBNs | `IBM Plex Mono` | 400, 500 | Always pair numeric values with `tabular-nums` |
| Brand logo pebbles | `Fredoka` | 600, 700 | Reserved exclusively for `Logo.jsx` |

---

## 4. Spacing & Radii

- **Grid:** Strict 4px scale (`4, 8, 12, 16, 20, 24, 32, 48, 64, 96`).
- **Page edges:** `px-6 sm:px-8` inside `max-w-6xl`.
- **Section rhythm:** `py-16 sm:py-24`.
- **Nested radii:**
  - Outer panel / card: `rounded-2xl` (`16px`)
  - Inner container: `rounded-xl` (`12px`) with `p-1` (`4px`)
  - Controls / buttons / active tabs: `rounded-lg` (`8px`)
  - Physical book covers: asymmetric spine-to-fore-edge radius `rounded-[4px_12px_12px_4px]` (front) and `rounded-[12px_4px_4px_12px]` (back) with stacked cream paper fore-edge (`#FAF4E6` / `#E4D8C1`).

---

## 5. Icons & Motion

- **Icons:** `@phosphor-icons/react`, uniform `weight="regular"`, `size={16}` or `size={18}`, inheriting `text-muted` or button text color.
- **Easing curve:** Single curve `cubic-bezier(0.22, 1, 0.36, 1)` (`EASE` in `src/lib/motion.js`).
- **Standard UI feedback:** `150ms` `transition-colors`, `active:scale-[0.98]`. Never use `transition-all`.
- **Tactile book flip (Bento little books):** `280ms` hover-in delay (`160ms` hover-out delay) followed by a `1200ms` physical 3D `rotateY(180deg)` turn at `perspective: 1600px`.

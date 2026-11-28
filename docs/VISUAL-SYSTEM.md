# AppBot Showcase — Visual System

Audience: technical + collector. Tone: quiet editorial studio.  
Dials: **DESIGN_VARIANCE=6**, **MOTION_INTENSITY=3**, **VISUAL_DENSITY=3**.

## Palette (site chrome)

| Token | Hex | Use |
|-------|-----|-----|
| Paper | `#F5F1EB` | Page ground |
| Paper 2 | `#EDE7DF` | Soft fills, code chips |
| Ink | `#1A1816` | Primary text, primary button |
| Ink soft | `#4A453F` | Body secondary |
| Ink faint | `#7A736A` | Meta, captions |
| Hairline | `rgba(26,24,22,0.12)` | Borders |

**Per-app accent** lives only on cards / detail hero (`--accent` from `apps.json`). Never paint site chrome with one shared brand purple.

### Locked accents (anti-twin)

| App | Metaphor | Accent |
|-----|----------|--------|
| ScentLedger | AtomizerTray | `#7A2E3A` Garnet |
| NutriFolio | ChopBoardIndex | `#D4722A` Saffron |
| MatFolio | WebbingStudio | `#C45C38` Terracotta |
| SkyFolio | PlanisphereDisc | `#3EC7C2` Instrument Teal |
| CashBezel (offline) | TellerWindow | `#1E3A8A` Federal Blue |

Other apps each keep a distinct accent in `config/apps.json`. Do not reuse Blotter Rose / Specimen Cobalt / Lotus Jade / StarIce for new twins.

## Type

- **Display / titles:** `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`
- **UI / body:** `-apple-system, "SF Pro Text", …`
- Measure ~65–75ch on legal; homepage hero title uses the wrap (no 14ch lock); dek ~52ch.
- No Inter, no gradient text, no kicker/eyebrow labels above headings.

## Cards

- Asymmetric 12-column spans (5 / 4 / 3), not three equal tiles.
- Real screenshot crop on card hero when available; else metaphor wash (blotter stripes / label stripe / cork rice).
- Name (serif), tagline, 3-line summary clamp. No metaphor chip.
- Hairline border, 14px radius; hover lift **2px** only (motion dial 3).

## Detail page

1. Crumb back to shelf  
2. Hero: accent wash + copy + App Store CTA (or disabled “soon”) + portrait UI shot (`object-fit: contain`)  
3. Feature grid (top hairlines, not nested cards)  
4. Larger primary screenshot + thumb strip with lightbox  
5. In-site Privacy / Terms links  

## Empty state

Dashed hairline panel: “Nothing on the shelf yet” + pointer to `online` in `apps.json`.

## Motion

Almost static. Allowed: 220ms ease-out translateY on card hover; sticky nav with light blur. No staggered entrance parade, no glassmorphism stack, no mesh gradients.

## Anti-slop (refuse)

- Inter + purple mesh / glass cards as default  
- Three identical icon+title+text cards as page structure  
- Fake phone frames drawn in divs instead of real store PNGs  
- Shared chrome color across apps (4.3 spirit for the showcase itself)

## Legal pages

Long-form serif H1/H2, sans body; bilingual fragments with `.legal-lang[data-lang]` shown via language toggle.

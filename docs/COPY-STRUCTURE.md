# Copy structure (EN / ZH)

Source of truth for runtime copy is `config/apps.json`. UI chrome strings live in `assets/js/app.js` (`UI.en` / `UI.zh`).

## Site (`site`)

| Field | EN | ZH | Notes |
|-------|----|----|-------|
| `title` | Independent iOS apps… | 独立 iOS 应用… | `document.title` on home |
| `tagline` | Independent iOS apps, made with care | 独立 iOS 应用，认真做成 | Hero H1 via JS i18n keys |
| `author` | Lisha Gan | — | Footer |
| `contact` | luanlzsn@gmail.com | — | Mailto |
| `defaultLang` | `en` | — | Overridden by `localStorage['apps-site-lang']` |

## App object (`apps[]`)

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | Stable key, e.g. `ScentLedger` |
| `slug` | string | URL-friendly |
| `online` | bool | Homepage lists **only** `true` |
| `bundleId` | string? | Optional |
| `adamId` | string? | Optional App Store id |
| `accent` | hex | Card/detail `--accent` |
| `metaphor` | string | Chip label; drives CSS treatment |
| `category` | string | Meta line |
| `surfaces` | object? | Optional metaphor surface hexes |
| `assets.icon` | path? | Optional |
| `assets.screenshots` | path[] | Relative to site root |
| `assets.header` | path? | Creative header |
| `legal.privacy` | path | Fragment HTML |
| `legal.terms` | path | Fragment HTML |

## `i18n.en` / `i18n.zh`

| Field | Purpose |
|-------|---------|
| `name` | Short name on cards / titles |
| `nameFull` | Store-style full name (optional display) |
| `tagline` | One-line promise |
| `summary` | 1–2 sentence card/detail blurb |
| `promo` | Optional longer promo |
| `features[]` | 4–6 concrete capabilities |
| `storeUrl` | App Store URL or `null` |

### Voice

- EN: editorial, concrete, anti-hype (“not a video coach”, “not a calorie diary”).  
- ZH: same facts, natural product Chinese; keep metaphor nouns (香柜 / 标本卡 / 宣纸垫).  
- Never promise medical diagnosis, cloud encyclopedias, or social feeds these apps refuse.

## Legal fragments

Files: `content/legal/<id>/privacy.html`, `terms.html`.

Structure produced from `_appbot-legal` bilingual pages:

```html
<div class="legal-note">…</div>
<div class="legal-lang" data-lang="en">…</div>
<div class="legal-lang" data-lang="zh">…</div>
```

`legal.html` shows the fragment matching the active language.

## Language behavior

1. Default **English**  
2. Toggle EN | 中文 writes `localStorage['apps-site-lang']`  
3. Cards, detail, legal, and chrome strings all switch on reload of the mount function

## Cover and store URL rules

- `assets.cover` is the homepage card and detail-page hero. It must be a content screen that clearly shows the main product UI (home list, workspace, or the official App Store lead screenshot). Do not use a launch screen, system dialog, settings page, or paywall.
- If `assets.cover` is omitted, the first entry in `assets.screenshots` is used. Prefer setting `cover` explicitly.
- `i18n.*.storeUrl` must be the official US App Store product page from iTunes lookup `trackViewUrl` (include `/us/app/{slug}/id{adamId}`). Do not use the short `https://apps.apple.com/app/id{adamId}` form: on a mainland network Apple redirects that to the China App Store Today page, not the product page.


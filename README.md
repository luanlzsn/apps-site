# AppBot — personal App showcase (static)

Quiet editorial portfolio for independent iOS apps by **Lisha Gan**.  
Config-driven: flip `online` in JSON, refresh, shelf updates.

## Preview

```bash
cd /workspace/apps-site   # or Mac: ~/Desktop/AppBot/apps-site
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

> Must be served over HTTP (not `file://`) so `fetch('config/apps.json')` works.

## `online` flag

Edit `config/apps.json`:

```json
{ "id": "ScentLedger", "online": true, ... }
```

- Homepage renders **only** `online: true` apps.  
- Config is fetched with `cache: "no-store"` and a cache-bust query.  
- Detail/legal URLs still work for offline apps if you know the `id`.

## Language

- Default: **English**  
- Toggle in the nav; persisted as `localStorage['apps-site-lang']` = `en` | `zh`  
- Legal body switches EN/ZH sections with the same toggle.

## Layout

```
apps-site/
  config/apps.json
  index.html
  app.html
  legal.html
  assets/css/site.css
  assets/js/app.js
  assets/<AppId>/screenshots/…
  assets/<AppId>/creative/…
  content/legal/<AppId>/{privacy,terms}.html
  deploy/nginx.conf
  docs/VISUAL-SYSTEM.md
  docs/COPY-STRUCTURE.md
  README.md
```

## Deploy

Sample nginx config: `deploy/nginx.conf`. CEO owns cloud deploy / domain.

**Do not** modify the GitHub `appbot-legal` Pages repo from this site—legal is **embedded** under `content/legal/`.

## Mac path

Target checkout: `/Users/luan/Desktop/AppBot/apps-site/`

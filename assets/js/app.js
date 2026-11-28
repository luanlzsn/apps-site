/* AppBot showcase — config-driven, EN default, localStorage lang */
(function () {
  "use strict";

  const LANG_KEY = "apps-site-lang";
  const CONFIG_URL = "config/apps.json";

  const UI = {
    en: {
      "nav.apps": "Apps",
      "nav.home": "Home",
      "hero.title": "Independent iOS apps",
      "hero.lede": "iOS apps by Lisha Gan. They work without an account, and without a network connection.",
      "hero.aside": "",
      "section.online": "The apps",
      "section.count": "{n} apps",
      "card.open": "Open",
      "card.category": "Category",
      "empty.title": "Nothing to show right now",
      "empty.body": "Please check back later.",
      "detail.back": "All apps",
      "detail.features": "What it does",
      "detail.shots": "Screenshots",
      "detail.store": "View on the App Store",
      "detail.storeSoon": "Not on the App Store yet",
      "detail.privacy": "Privacy Policy",
      "detail.terms": "Terms of Use",
      "legal.back": "Back to app",
      "footer.made": "Independent iOS · AppBot",
      "footer.contact": "Contact",
      "error.config": "This page couldn’t load. Please try again later.",
      "error.unknownApp": "This app isn’t on the site.",
      "legal.missing": "Legal copy isn’t available yet.",
      "detail.shotsSoon": "Screenshots coming soon.",
      "detail.enlarge": "Click to enlarge",
      "lightbox.close": "Close",
      "lightbox.prev": "Previous",
      "lightbox.next": "Next",
      "loading": "Loading…"
    },
    zh: {
      "nav.apps": "应用",
      "nav.home": "首页",
      "hero.title": "独立 iOS 应用",
      "hero.lede": "Lisha Gan 做的 iOS 应用。不用注册，断网也能用。",
      "hero.aside": "",
      "section.online": "这些应用",
      "section.count": "{n} 款",
      "card.open": "打开",
      "card.category": "分类",
      "empty.title": "暂时还没有可展示的应用",
      "empty.body": "过几天再来看看。",
      "detail.back": "全部应用",
      "detail.features": "能做什么",
      "detail.shots": "截图",
      "detail.store": "在 App Store 查看",
      "detail.storeSoon": "尚未上架 App Store",
      "detail.privacy": "隐私政策",
      "detail.terms": "用户协议",
      "legal.back": "返回应用",
      "footer.made": "独立 iOS · AppBot",
      "footer.contact": "联系",
      "error.config": "页面暂时加载不出来，请稍后再试。",
      "error.unknownApp": "没有找到这个应用。",
      "legal.missing": "法务文案暂缺。",
      "detail.shotsSoon": "截图稍后补上。",
      "detail.enlarge": "点击放大",
      "lightbox.close": "关闭",
      "lightbox.prev": "上一张",
      "lightbox.next": "下一张",
      "loading": "加载中…"
    }
  };

  function getLang() {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === "en" || stored === "zh") return stored;
    return "en";
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
  }

  function t(key) {
    const lang = getLang();
    const table = (UI[lang] && Object.prototype.hasOwnProperty.call(UI[lang], key) && UI[lang]) || UI.en;
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    if (Object.prototype.hasOwnProperty.call(UI.en, key)) return UI.en[key];
    return key;
  }

  function applyUIStrings(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
  }

  async function loadConfig() {
    const url = CONFIG_URL + "?_=" + Date.now();
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("config " + res.status);
    return res.json();
  }

  function loc(app) {
    const lang = getLang();
    return (app.i18n && (app.i18n[lang] || app.i18n.en)) || {};
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderNav(active) {
    return `
<header class="site-header">
  <div class="wrap nav">
    <a class="brand" href="index.html">
      <span class="brand-mark">AppBot</span>
      <span class="brand-sub">studio</span>
    </a>
    <div class="nav-actions">
      <a class="nav-link" href="index.html#shelf" data-i18n="nav.apps">Apps</a>
      <div class="lang-toggle" role="group" aria-label="Language">
        <button type="button" data-lang-set="en" aria-pressed="${getLang() === "en"}">EN</button>
        <button type="button" data-lang-set="zh" aria-pressed="${getLang() === "zh"}">中文</button>
      </div>
    </div>
  </div>
</header>`;
  }

  function renderFooter(site) {
    const contact = (site && site.contact) || "luanlzsn@gmail.com";
    return `
<footer class="site-footer">
  <div class="wrap footer-row">
    <div>
      <div data-i18n="footer.made">Independent iOS · AppBot</div>
      <div>${esc((site && site.author) || "Lisha Gan")}</div>
    </div>
    <div>
      <span data-i18n="footer.contact">Contact</span>:
      <a href="mailto:${esc(contact)}">${esc(contact)}</a>
    </div>
  </div>
</footer>`;
  }

  function bindLangToggle(reload) {
    document.querySelectorAll("[data-lang-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.getAttribute("data-lang-set"));
        if (typeof reload === "function") reload();
        else location.reload();
      });
    });
  }


  function normalizeShots(app) {
    const raw = (app.assets && app.assets.screenshots) || [];
    return raw
      .map((s) => {
        if (typeof s === "string") return { src: s, caption: shotCaption(s) };
        const cap = s && s.caption;
        let text = "";
        if (cap && typeof cap === "object") text = cap[getLang()] || cap.en || "";
        else if (typeof cap === "string") text = cap;
        else text = shotCaption((s && s.src) || "");
        return { src: s && s.src, caption: text };
      })
      .filter((s) => s.src);
  }

  function firstShotSrc(app) {
    const shots = normalizeShots(app);
    return shots.length ? shots[0].src : null;
  }

  // Cover rule: homepage card + detail hero must be a content screen
  // (main list / workspace / official first store shot). Never a launch
  // screen, system dialog, settings page, or paywall.
  function coverSrc(app) {
    const cover = app.assets && app.assets.cover;
    if (cover) return cover;
    return firstShotSrc(app);
  }

  function storeHref(app, L) {
    if (L && L.storeUrl) return L.storeUrl;
    if (app && app.adamId) return "https://apps.apple.com/us/app/id" + app.adamId;
    return null;
  }

  let lightboxState = null;

  function ensureLightbox() {
    let el = document.getElementById("lightbox");
    if (el) return el;
    el = document.createElement("div");
    el.id = "lightbox";
    el.className = "lightbox";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML =
      '<div class="lightbox-scrim" data-lightbox-close="1"></div>' +
      '<button type="button" class="lightbox-close" data-lightbox-close="1"></button>' +
      '<button type="button" class="lightbox-prev" data-lightbox-prev="1">‹</button>' +
      '<div class="lightbox-frame"><img alt=""/><p class="lightbox-cap"></p></div>' +
      '<button type="button" class="lightbox-next" data-lightbox-next="1">›</button>';
    document.body.appendChild(el);
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-lightbox-close]")) closeLightbox();
      else if (e.target.closest("[data-lightbox-prev]")) stepLightbox(-1);
      else if (e.target.closest("[data-lightbox-next]")) stepLightbox(1);
    });
    if (!ensureLightbox.bound) {
      ensureLightbox.bound = true;
      document.addEventListener("keydown", onLightboxKey);
    }
    return el;
  }

  function renderLightbox() {
    if (!lightboxState) return;
    const el = ensureLightbox();
    const item = lightboxState.shots[lightboxState.index];
    const img = el.querySelector("img");
    img.src = item.src;
    img.alt = item.caption || "";
    el.querySelector(".lightbox-cap").textContent = item.caption || "";
    const many = lightboxState.shots.length > 1;
    el.querySelector(".lightbox-prev").hidden = !many;
    el.querySelector(".lightbox-next").hidden = !many;
    const closeBtn = el.querySelector(".lightbox-close");
    closeBtn.textContent = t("lightbox.close");
    el.querySelector(".lightbox-prev").setAttribute("aria-label", t("lightbox.prev"));
    el.querySelector(".lightbox-next").setAttribute("aria-label", t("lightbox.next"));
    el.setAttribute("aria-label", t("detail.shots"));
  }

  function openLightbox(shots, index) {
    if (!shots || !shots.length) return;
    const n = shots.length;
    lightboxState = {
      shots: shots,
      index: ((index % n) + n) % n,
      lastFocus: document.activeElement
    };
    const el = ensureLightbox();
    el.hidden = false;
    document.body.classList.add("lightbox-open");
    renderLightbox();
    el.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    const el = document.getElementById("lightbox");
    if (el) el.hidden = true;
    document.body.classList.remove("lightbox-open");
    const prev = lightboxState && lightboxState.lastFocus;
    lightboxState = null;
    if (prev && typeof prev.focus === "function") prev.focus();
  }

  function stepLightbox(dir) {
    if (!lightboxState) return;
    const n = lightboxState.shots.length;
    lightboxState.index = (lightboxState.index + dir + n) % n;
    renderLightbox();
  }

  function onLightboxKey(e) {
    if (!lightboxState) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightbox(1);
    }
  }

  function bindShotClicks(root, shots) {
    (root || document).querySelectorAll("[data-shot-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(shots, Number(btn.getAttribute("data-shot-index")));
      });
    });
  }

  function shotCaption(path) {
    const base = path.split("/").pop().replace(/-en\.png$/i, "").replace(/^\d+-/, "");
    return base.replace(/-/g, " ");
  }

  function cardHTML(app) {
    const L = loc(app);
    const shot = coverSrc(app);
    const hasShot = !!shot;
    return `
<a class="app-card" style="--accent:${esc(app.accent || "#888")}" href="app.html?id=${encodeURIComponent(app.id)}">
  <div class="card-hero${hasShot ? " has-shot" : ""}">
    ${hasShot ? `<img class="card-shot" src="${esc(shot)}" alt="" loading="lazy"/>` : ""}
  </div>
  <div class="card-body">
    <h3>${esc(L.name || app.id)}</h3>
    <p class="card-tagline">${esc(L.tagline || "")}</p>
    <p class="card-summary">${esc(L.summary || "")}</p>
    <div class="card-footer">
      <span>${esc(app.category || "")}</span>
      <span class="card-cta">${esc(t("card.open"))} →</span>
    </div>
  </div>
</a>`;
  }

  async function mountIndex() {
    setLang(getLang());
    const root = document.getElementById("app");
    root.innerHTML = renderNav("home") + `<main class="wrap"><p class="loading" data-i18n="loading">${t("loading")}</p></main>` + renderFooter(null);
    applyUIStrings();
    bindLangToggle(() => mountIndex());

    let data;
    try {
      data = await loadConfig();
    } catch (e) {
      root.querySelector("main").innerHTML = `<div class="error-box">${esc(t("error.config"))}</div>`;
      return;
    }

    const site = data.site || {};
    const online = (data.apps || []).filter((a) => a.online);
    document.title = (site.title && (site.title[getLang()] || site.title.en)) || "AppBot";

    const cards = online.length
      ? `<div class="app-grid">${online.map(cardHTML).join("")}</div>`
      : `<div class="empty-state"><h3 data-i18n="empty.title">${t("empty.title")}</h3><p data-i18n="empty.body">${t("empty.body")}</p></div>`;

    root.innerHTML =
      renderNav("home") +
      `<main>
        <section class="wrap hero${t("hero.aside") ? "" : " hero-solo"}">
          <div>
            <h1 data-i18n="hero.title">${t("hero.title")}</h1>
            <p class="hero-lede" data-i18n="hero.lede">${t("hero.lede")}</p>
          </div>
          ${t("hero.aside") ? `<aside class="hero-aside" data-i18n="hero.aside">${t("hero.aside")}</aside>` : ""}
        </section>
        <section class="wrap section" id="shelf">
          <div class="section-head">
            <h2 data-i18n="section.online">${t("section.online")}</h2>
            <span class="section-meta">${t("section.count").replace("{n}", String(online.length))}</span>
          </div>
          ${cards}
        </section>
      </main>` +
      renderFooter(site);

    applyUIStrings();
    bindLangToggle(() => mountIndex());
  }

  async function mountDetail() {
    setLang(getLang());
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const root = document.getElementById("app");
    root.innerHTML = renderNav() + `<main class="wrap"><p class="loading">${t("loading")}</p></main>` + renderFooter(null);
    bindLangToggle(() => mountDetail());

    let data;
    try {
      data = await loadConfig();
    } catch (e) {
      root.querySelector("main").innerHTML = `<div class="error-box">${esc(t("error.config"))}</div>`;
      return;
    }

    const site = data.site || {};
    const app = (data.apps || []).find((a) => a.id === id || a.slug === id);
    if (!app) {
      root.querySelector("main").innerHTML = `<p class="crumb"><a href="index.html">${t("detail.back")}</a></p><div class="error-box">${esc(t("error.unknownApp"))}</div>`;
      bindLangToggle(() => mountDetail());
      return;
    }

    const L = loc(app);
    document.title = (L.name || app.id) + " · AppBot";
    closeLightbox();
    const shots = normalizeShots(app);
    const heroImg = coverSrc(app) || (shots[0] ? shots[0].src : null);
    const features = L.features || [];
    const storeUrl = storeHref(app, L);

    const featureHTML = features
      .map((f) => `<article class="feature"><p>${esc(f)}</p></article>`)
      .join("");

    const shotBtn = (shot, i, kind) => {
      const isPrimary = kind === "primary";
      const cap = !isPrimary && shot.caption ? `<span class="shot-cap">${esc(shot.caption)}</span>` : "";
      const hint = isPrimary ? `<span class="shot-enlarge">${esc(t("detail.enlarge"))}</span>` : "";
      const label = (shot.caption ? shot.caption + " — " : "") + t("detail.enlarge");
      const current = !isPrimary && i === 0 ? " is-current" : "";
      return `<button type="button" class="${isPrimary ? "shot-primary" : "shot-thumb"}${current}" data-shot-index="${i}" aria-label="${esc(label)}"><img src="${esc(shot.src)}" alt="${esc(shot.caption || L.name || app.id)}" loading="${i === 0 ? "eager" : "lazy"}"/>${hint}${cap}</button>`;
    };

    const shotsHTML = shots.length
      ? `<div class="shot-gallery">
            ${shotBtn(shots[0], 0, "primary")}
            <div class="shot-thumbs">${shots.map((s, i) => shotBtn(s, i, "thumb")).join("")}</div>
          </div>`
      : `<p class="loading">${esc(t("detail.shotsSoon"))}</p>`;

    root.innerHTML =
      renderNav() +
      `<main class="wrap" style="--accent:${esc(app.accent || "#888")}">
        <p class="crumb"><a href="index.html">${t("detail.back")}</a> / ${esc(L.name || app.id)}</p>
        <section class="detail-hero">
          <div class="detail-hero-copy">
            <h1>${esc(L.name || app.id)}</h1>
            <p class="tagline-lg">${esc(L.tagline || "")}</p>
            <p class="summary-lg">${esc(L.summary || L.promo || "")}</p>
            <div class="btn-row">
              ${
                storeUrl
                  ? `<a class="btn" href="${esc(storeUrl)}" rel="noopener" target="_blank">${t("detail.store")}</a>`
                  : `<span class="btn" aria-disabled="true">${t("detail.storeSoon")}</span>`
              }
              <a class="btn btn-ghost" href="legal.html?id=${encodeURIComponent(app.id)}&doc=privacy">${t("detail.privacy")}</a>
            </div>
          </div>
          <div class="detail-hero-visual">
            ${
              heroImg
                ? `<button type="button" class="hero-shot" data-shot-index="0" aria-label="${esc(t("detail.enlarge"))}"><img src="${esc(heroImg)}" alt="${esc((shots[0] && shots[0].caption) || L.name || app.id)}"/></button>`
                : ""
            }
          </div>
        </section>

        <section class="section">
          <div class="section-head">
            <h2 data-i18n="detail.features">${t("detail.features")}</h2>
            ${app.category ? `<span class="section-meta">${esc(app.category)}</span>` : ""}
          </div>
          <div class="feature-grid">${featureHTML}</div>
        </section>

        <section class="section">
          <div class="section-head">
            <h2 data-i18n="detail.shots">${t("detail.shots")}</h2>
            ${shots.length ? `<span class="section-meta" data-i18n="detail.enlarge">${t("detail.enlarge")}</span>` : ""}
          </div>
          ${shotsHTML}
        </section>

        <div class="legal-links">
          <a href="legal.html?id=${encodeURIComponent(app.id)}&doc=privacy">${t("detail.privacy")}</a>
          <a href="legal.html?id=${encodeURIComponent(app.id)}&doc=terms">${t("detail.terms")}</a>
        </div>
      </main>` +
      renderFooter(site);

    applyUIStrings();
    bindShotClicks(root, shots);
    bindLangToggle(() => {
      closeLightbox();
      mountDetail();
    });
  }

  async function mountLegal() {
    setLang(getLang());
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const doc = params.get("doc") === "terms" ? "terms" : "privacy";
    const root = document.getElementById("app");
    root.innerHTML = renderNav() + `<main class="wrap legal-page"><p class="loading">${t("loading")}</p></main>` + renderFooter(null);
    bindLangToggle(() => mountLegal());

    let data;
    try {
      data = await loadConfig();
    } catch (e) {
      root.querySelector("main").innerHTML = `<div class="error-box">${esc(t("error.config"))}</div>`;
      return;
    }
    const site = data.site || {};
    const app = (data.apps || []).find((a) => a.id === id || a.slug === id);
    if (!app) {
      root.querySelector("main").innerHTML = `<div class="error-box">${esc(t("error.unknownApp"))}</div>`;
      return;
    }
    const L = loc(app);
    const path = app.legal && app.legal[doc];
    document.title = (doc === "terms" ? t("detail.terms") : t("detail.privacy")) + " · " + (L.name || app.id);

    let frag = "";
    if (path) {
      try {
        const res = await fetch(path + "?_=" + Date.now(), { cache: "no-store" });
        if (res.ok) frag = await res.text();
        else frag = `<p>${esc(t("legal.missing"))}</p>`;
      } catch (e) {
        frag = `<p>${esc(t("legal.missing"))}</p>`;
      }
    }

    root.innerHTML =
      renderNav() +
      `<main class="wrap legal-page" style="--accent:${esc(app.accent || "#888")}">
        <p class="crumb">
          <a href="index.html">${t("nav.home")}</a> /
          <a href="app.html?id=${encodeURIComponent(app.id)}">${esc(L.name || app.id)}</a> /
          ${doc === "terms" ? t("detail.terms") : t("detail.privacy")}
        </p>
        <article class="legal-article" id="legal-root">${frag}</article>
        <p style="margin-top:2rem"><a href="app.html?id=${encodeURIComponent(app.id)}">← ${t("legal.back")}</a></p>
      </main>` +
      renderFooter(site);

    // language visibility
    const lang = getLang();
    document.querySelectorAll("#legal-root .legal-lang").forEach((el) => {
      const show = el.getAttribute("data-lang") === lang;
      el.hidden = !show;
    });

    applyUIStrings();
    bindLangToggle(() => mountLegal());
  }

  window.AppsSite = { mountIndex, mountDetail, mountLegal, getLang, setLang, t };
})();

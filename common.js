/* ==========================================================
   common.js – shared by index.html, product.html and pay.html
   Needs data.js loaded first.
   ========================================================== */
const Site = (() => {
  let lang = "en";
  try {
    const saved = localStorage.getItem("lang");
    const nav = (navigator.language || "").toLowerCase();
    lang = saved || (nav.startsWith("nb") || nav.startsWith("no") || nav.startsWith("nn") ? "no" : "en");
  } catch (e) {}

  const listeners = [];
  const t = (k) => (UI[lang] && UI[lang][k]) || UI.en[k] || k;
  const fmt = (n) => new Intl.NumberFormat(lang === "no" ? "nb-NO" : "en-US").format(n);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const imgSrc = (f) => IMG_BASE + f;
  const link = (u) => (u.startsWith("http") ? u : SITE + u);
  const unit = (v) => (lang === "no" ? v.replace(/km\/h/g, "km/t") : v);

  const logo = (cls) => `
    <a class="logo ${cls || ""}" href="index.html" aria-label="Arngren home">
      <svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#c2410c"/>
        <path d="M22.5 6 11 22h8l-2 12 12-17h-8.2z" fill="#fff"/>
      </svg>
      <span class="logo-text"><strong>Arngren</strong><small>Sky Commuter AS</small></span>
    </a>`;

  const headerHTML = () => `
    <a class="skip" href="#main" data-i18n="skip">Skip to content</a>
    <header class="site-header">
      <div class="container header-row">
        ${logo()}
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
        <nav class="nav" id="nav" aria-label="Main">
          <ul>
            <li><a href="index.html" data-i18n="nav_home">Home</a></li>
            <li><a href="index.html#cars" data-i18n="nav_cars">Electric cars</a></li>
            <li><a href="index.html#bikes" data-i18n="nav_bikes">Bikes & scooters</a></li>
            <li><a href="index.html#outdoor" data-i18n="nav_outdoor">ATV & outdoor</a></li>
            <li><a href="index.html#gadgets" data-i18n="nav_gadgets">Gadgets & robots</a></li>
            <li><a href="index.html#contact" data-i18n="nav_contact">Contact</a></li>
          </ul>
          <div class="nav-tools">
            <div class="lang" role="group" aria-label="Language">
              <button type="button" data-lang="en" aria-pressed="true">EN</button>
              <button type="button" data-lang="no" aria-pressed="false">NO</button>
            </div>
            <a class="btn btn-primary btn-sm" href="pay.html" data-i18n="nav_pay">How to pay</a>
          </div>
        </nav>
      </div>
    </header>`;

  const footerHTML = () => `
    <footer class="site-footer" id="contact">
      <div class="container footer-grid">
        <div class="f-brand">
          ${logo("logo-light")}
          <p data-i18n="f_about">Electric vehicles, robots and gadgets for kids and adults. Selling online since 2004.</p>
          <ul class="social" aria-label="Social media">
            <!-- Replace each "#" with the real profile link -->
            <li><a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg></a></li>
            <li><a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a></li>
            <li><a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg></a></li>
            <li><a href="#" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a></li>
          </ul>
        </div>
        <div>
          <h3 data-i18n="f_shop">Shop</h3>
          <ul class="f-links">
            <li><a href="index.html#cars" data-i18n="nav_cars">Electric cars</a></li>
            <li><a href="index.html#bikes" data-i18n="nav_bikes">Bikes & scooters</a></li>
            <li><a href="index.html#outdoor" data-i18n="nav_outdoor">ATV & outdoor</a></li>
            <li><a href="index.html#gadgets" data-i18n="nav_gadgets">Gadgets & robots</a></li>
            <li><a href="pay.html" data-i18n="nav_pay">How to pay</a></li>
          </ul>
        </div>
        <div>
          <h3 data-i18n="f_address">Address</h3>
          <address>
            Arngren Sky Commuter AS<br>
            <span data-i18n="f_att">Att. Frithjof Arngren (M.Sc. Eng.)</span><br>
            Sondreveien 3 K<br>
            0378 Oslo, Norway<br>
            <a href="https://www.google.com/maps/search/?api=1&query=Sondreveien+3+K+0378+Oslo" data-i18n="f_map">View on map</a>
          </address>
          <p class="f-small"><span data-i18n="f_org">Org. no.</span> 965 175 113 MVA</p>
        </div>
        <div>
          <h3 data-i18n="f_contact">Contact</h3>
          <ul class="f-contact">
            <li><span data-i18n="f_tel">Phone</span> <a href="tel:+4722149166">+47 22 14 91 66</a></li>
            <li><span data-i18n="f_mob">Mobile</span> <a href="tel:+4792060873">+47 92 06 08 73</a></li>
            <li><span data-i18n="f_fax">Fax</span> +47 22 14 82 37</li>
            <li><span>Skype</span> frithjof.arngren</li>
            <li><a href="mailto:frithjof@arngren.net">frithjof@arngren.net</a></li>
            <li><a href="mailto:frithjof.arngren@gmail.com">frithjof.arngren@gmail.com</a></li>
          </ul>
          <p class="f-small" data-i18n="f_hours">Phone hours: Mon–Fri 09–17</p>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <span>© ${new Date().getFullYear()} Arngren Sky Commuter AS</span>
          <a href="https://www.arngren.net" data-i18n="f_orig">Visit the original site</a>
        </div>
      </div>
    </footer>`;

  function applyI18n(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  function setMenu(open) {
    const nav = document.getElementById("nav");
    const btn = document.getElementById("menuBtn");
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  /* Reusable product card (home page and "related" lists) */
  function card(p) {
    const x = p[lang];
    const price = p.price == null
      ? `<span class="price">${t("see_page")}</span>`
      : `<span class="price">${p.from ? `<small>${t("from")}</small>` : ""}kr ${fmt(p.price)}</span>`;
    const badge = p.badge ? `<span class="badge">${t(p.badge)}</span>` : p.age ? `<span class="badge">${p.age}+</span>` : "";
    const href = "product.html?p=" + encodeURIComponent(p.id);
    return `
      <article class="card">
        <a class="card-img" href="${href}" tabindex="-1" aria-hidden="true">
          ${badge}
          <img src="${imgSrc(p.img)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
        </a>
        <div class="card-body">
          <h3><a class="card-title" href="${href}">${esc(x.n)}</a></h3>
          <p class="spec">${esc(x.s)}</p>
          <div class="card-foot">
            ${price}
            <a class="card-link" href="${href}" aria-label="${t("view")}: ${esc(x.n)}">${t("view")}</a>
          </div>
        </div>
      </article>`;
  }

  function init(onRender) {
    document.getElementById("site-header").innerHTML = headerHTML();
    document.getElementById("site-footer").innerHTML = footerHTML();

    const nav = document.getElementById("nav");
    const btn = document.getElementById("menuBtn");
    btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("ul a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 921px)").addEventListener("change", () => setMenu(false));

    document.querySelectorAll(".lang button").forEach((b) =>
      b.addEventListener("click", () => {
        lang = b.dataset.lang;
        try { localStorage.setItem("lang", lang); } catch (e) {}
        render();
      })
    );

    const page = location.pathname.split("/").pop();
    if (page === "pay.html") document.querySelector(".nav-tools .btn")?.setAttribute("aria-current", "page");

    if (onRender) listeners.push(onRender);
    render();

    /* Jump to #section links (e.g. index.html#cars from another page) after the page has been built */
    if (location.hash.length > 1) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) requestAnimationFrame(() => target.scrollIntoView());
    }
  }

  function render() {
    listeners.forEach((fn) => fn());
    applyI18n();
  }

  return { init, t, fmt, esc, imgSrc, link, unit, card, applyI18n, get lang() { return lang; } };
})();

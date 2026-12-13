/* product.js – renders one product from ?p=<id> */
const params = new URLSearchParams(location.search);
const product = PRODUCTS.find((p) => p.id === params.get("p"));
const root = document.getElementById("product-root");
const SECTION = { highlights: "highlights", cars: "cars", bikes: "bikes", outdoor: "outdoor", gadgets: "gadgets" };
const SECTION_KEY = { highlights: "hl_title", cars: "nav_cars", bikes: "nav_bikes", outdoor: "nav_outdoor", gadgets: "nav_gadgets" };

function priceBlock(p) {
  if (p.price == null) return `<div class="detail-price">${Site.t("see_page")}</div>`;
  return `<div class="detail-price">${p.from ? `<small>${Site.t("from")}</small>` : ""}kr ${Site.fmt(p.price)}</div>`;
}

function mailto(p) {
  const x = p[Site.lang];
  const body = [Site.t("mail_hi"), "", Site.t("mail_want"), x.n + (p.price ? " (kr " + Site.fmt(p.price) + ")" : ""), "",
    Site.t("mail_qty") + " 1", Site.t("mail_name"), Site.t("mail_addr"), Site.t("mail_tel"), Site.t("mail_paid")].join("\n");
  return "mailto:frithjof@arngren.net?subject=" + encodeURIComponent(Site.t("mail_subject") + ": " + x.n) + "&body=" + encodeURIComponent(body);
}

function render() {
  if (!product) {
    document.title = Site.t("p_nf_t") + " – Arngren";
    root.innerHTML = `
      <div class="empty">
        <h1>${Site.t("p_nf_t")}</h1>
        <p>${Site.t("p_nf_d")}</p>
        <a class="btn btn-primary" href="index.html#cars">${Site.t("p_back")}</a>
      </div>`;
    return;
  }

  const p = product, x = p[Site.lang];
  document.title = x.n + " – Arngren";

  const specs = p.specs.length
    ? `<section class="panel"><h2>${Site.t("p_specs")}</h2>
        <dl class="specs">${p.specs.map((s) => {
          const label = Site.lang === "no" ? s[1] : s[0];
          const value = Site.lang === "no" && s[3] ? s[3] : s[2];
          return `<div><dt>${Site.esc(label)}</dt><dd>${Site.esc(Site.unit(value))}</dd></div>`;
        }).join("")}</dl></section>` : "";

  const variants = p.variants.length
    ? `<section class="panel"><h2>${Site.t("p_variants")}</h2>
        <ul class="variants">${p.variants.map((v) =>
          `<li><span>${Site.esc(v[Site.lang])}</span><strong>${v.from ? Site.t("from") + " " : ""}kr ${Site.fmt(v.price)}</strong></li>`).join("")}</ul></section>` : "";

  const related = PRODUCTS.filter((r) => r.cat === p.cat && r.id !== p.id).slice(0, 4);

  root.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="index.html">${Site.t("crumb_home")}</a><span aria-hidden="true">/</span>
      <a href="index.html#${SECTION[p.cat]}">${Site.t(SECTION_KEY[p.cat])}</a><span aria-hidden="true">/</span>
      <span aria-current="page">${Site.esc(x.n)}</span>
    </nav>

    <div class="detail">
      <div class="detail-media">
        <img src="${Site.imgSrc(p.img)}" alt="${Site.esc(x.n)}" onerror="this.style.visibility='hidden'">
      </div>

      <div class="detail-main">
        <h1>${Site.esc(x.n)}</h1>
        <p class="detail-lead">${Site.esc(x.s)}</p>
        ${priceBlock(p)}
        <p class="detail-note">${Site.t("p_price_note")}</p>

        <div class="order-box">
          <h2>${Site.t("p_order")}</h2>
          <p>${Site.t("p_ship")}</p>
          <div class="order-actions">
            <a class="btn btn-primary" href="${mailto(p)}">${Site.t("p_btn_mail")}</a>
            <a class="btn btn-outline" href="tel:+4722149166">${Site.t("p_btn_call")}</a>
          </div>
          <a class="text-link" href="pay.html">${Site.t("p_how")}</a>
        </div>

        <ul class="assurance">
          <li>${Site.t("p_info1")}</li><li>${Site.t("p_info2")}</li>
          <li>${Site.t("p_info3")}</li><li>${Site.t("p_info4")}</li>
        </ul>
      </div>
    </div>

    <div class="detail-panels">${specs}${variants}</div>

    <p class="orig"><a href="${Site.link(p.url)}" target="_blank" rel="noopener">${Site.t("p_orig")}</a></p>

    ${related.length ? `
    <section class="related">
      <h2>${Site.t("p_related")}</h2>
      <div class="grid">${related.map(Site.card).join("")}</div>
    </section>` : ""}`;
}

Site.init(render);

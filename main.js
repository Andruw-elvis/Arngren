/* main.js – home page: renders the product grids */
const CATS = ["highlights", "cars", "bikes", "outdoor", "gadgets"];

function renderHome() {
  CATS.forEach((cat) => {
    const el = document.getElementById("grid-" + cat);
    if (el) el.innerHTML = PRODUCTS.filter((p) => p.cat === cat).map(Site.card).join("");
  });
}

document.querySelectorAll("[data-img]").forEach((img) => { img.src = Site.imgSrc(img.dataset.img); });
Site.init(renderHome);

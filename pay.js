/* pay.js – copy buttons and the payment calculator */
const items = document.getElementById("calcItems");
const ship = document.getElementById("calcShip");
const out = document.getElementById("calcOut");

function calc() {
  const total = (parseFloat(items.value) || 0) + (parseFloat(ship.value) || 0);
  out.textContent = "kr " + Site.fmt(total);
}
items.addEventListener("input", calc);
ship.addEventListener("input", calc);

document.querySelectorAll(".copy").forEach((btn) =>
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); } catch (e) { return; }
    btn.textContent = Site.t("pay_copied");
    setTimeout(() => { btn.textContent = Site.t("pay_copy"); }, 1500);
  })
);

Site.init(calc);

"use strict";

const FREE_SHIPPING = 599;
const MIN_SHIPPING = 39;

const PRODUCTS = [
  {id:"classic", name:"Classic Fit", color:"#e63e6d", price:149, count:12, width:53, thickness:0.06, material:"přírodní latex", lube:"silikonový lubrikant", tags:["standard"],
   badge:"Nejprodávanější", desc:"Univerzální kondom pro běžné použití. Hladký povrch, reservoár na špičce.", features:["Anatomický tvar","Hladký povrch","Reservoár"]},
  {id:"thin", name:"Ultra Thin", color:"#2b6cf0", price:199, count:12, width:52, thickness:0.045, material:"přírodní latex", lube:"silikonový lubrikant", tags:["thin"],
   badge:"Nejtenčí", desc:"Extra tenká stěna pro větší citlivost, při zachování pevnosti.", features:["Extra tenký","Vyšší citlivost","Extra lubrikace"]},
  {id:"xl", name:"XL Comfort", color:"#6a3de8", price:229, count:10, width:57, thickness:0.07, material:"přírodní latex", lube:"silikonový lubrikant", tags:["xl"],
   desc:"Širší kondom pro větší obvod. Netlačí a neklouže.", features:["Šířka 57 mm","Délka 190 mm","Reservoár"]},
  {id:"snug", name:"Snug", color:"#14a38b", price:169, count:12, width:49, thickness:0.06, material:"přírodní latex", lube:"silikonový lubrikant", tags:["small"],
   desc:"Užší střih pro menší obvod, pevně sedí a nesklouzává.", features:["Šířka 49 mm","Přilnavý střih","Hladký povrch"]},
  {id:"texture", name:"Texture", color:"#f2a007", price:189, count:12, width:53, thickness:0.06, material:"přírodní latex", lube:"silikonový lubrikant", tags:["standard"],
   desc:"Vroubkovaný a tečkovaný povrch pro intenzivnější pocit obou partnerů.", features:["Vroubky a tečky","Extra lubrikace","Reservoár"]},
  {id:"latexfree", name:"Latex-free", color:"#0e8fb5", price:289, count:10, width:55, thickness:0.05, material:"polyisopren (bez latexu)", lube:"silikonový lubrikant", tags:["allergy","thin"],
   badge:"Bez latexu", desc:"Pro alergiky na latex. Měkký, tenký a přitom odolný materiál.", features:["Bez latexových bílkovin","Přenos tepla","Bez zápachu"]},
  {id:"mix", name:"Mix 36", color:"#15203b", price:449, count:36, width:"52–53", thickness:"0,045–0,06", material:"přírodní latex", lube:"silikonový lubrikant", tags:["standard","thin"],
   badge:"Výhodné balení", desc:"Zásoba na dlouho. Dvanáct kusů Classic, Ultra Thin a Texture v jedné krabici.", features:["3 druhy","Nejnižší cena za kus","Krabice bez loga"]}
];

const FILTERS = [
  ["all","Vše"],["standard","Standard"],["thin","Tenké"],["small","Užší (49 mm)"],["xl","Větší (57 mm)"],["allergy","Bez latexu"]
];

const $ = s => document.querySelector(s);
const kc = n => n.toLocaleString("cs-CZ") + " Kč";
const num = v => String(v).replace(".", ",");

let filter = "all", sort = "default";
let cart = {};
try { cart = JSON.parse(localStorage.getItem("safeoCart")) || {}; } catch (e) { cart = {}; }

function save() { try { localStorage.setItem("safeoCart", JSON.stringify(cart)); } catch (e) {} }
const unitPrice = p => p.price / p.count;

/* ---------- Produkty ---------- */
function renderFilters() {
  $("#filters").innerHTML = FILTERS.map(([k, l]) =>
    `<button data-f="${k}" aria-pressed="${k === filter}">${l}</button>`).join("");
}

function renderGrid() {
  let list = PRODUCTS.filter(p => filter === "all" || p.tags.includes(filter));
  if (sort === "asc") list.sort((a, b) => a.price - b.price);
  if (sort === "desc") list.sort((a, b) => b.price - a.price);
  if (sort === "unit") list.sort((a, b) => unitPrice(a) - unitPrice(b));
  $("#grid").innerHTML = list.length ? list.map(p => `
    <article class="card">
      <div class="pack" style="--c:${p.color}">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <ul class="chips">
        <li>${num(p.width)} mm</li><li>${num(p.thickness)} mm tl.</li><li>${p.count} ks</li>
      </ul>
      <div class="price-row">
        <span class="price">${kc(p.price)}</span>
        <span class="unit">${num(unitPrice(p).toFixed(1))} Kč / ks</span>
      </div>
      <div class="actions">
        <button class="btn ghost" data-detail="${p.id}">Parametry</button>
        <button class="btn" data-add="${p.id}">Do košíku</button>
      </div>
    </article>`).join("") : `<p class="empty">V této kategorii nic není.</p>`;
}

function openDetail(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const d = $("#detail");
  d.innerHTML = `
    <div class="dlg">
      <div class="pack" style="--c:${p.color}"></div>
      <h2>${p.name}</h2>
      <p>${p.desc}</p>
      <table><tbody>
        <tr><td>Počet v balení</td><td>${p.count} ks</td></tr>
        <tr><td>Nominální šířka</td><td>${num(p.width)} mm</td></tr>
        <tr><td>Délka</td><td>${p.id === "xl" ? 190 : 180} mm</td></tr>
        <tr><td>Tloušťka stěny</td><td>${num(p.thickness)} mm</td></tr>
        <tr><td>Materiál</td><td>${p.material}</td></tr>
        <tr><td>Lubrikace</td><td>${p.lube}</td></tr>
        <tr><td>Vlastnosti</td><td>${p.features.join(", ")}</td></tr>
        <tr><td>Normy</td><td>EN ISO 4074, CE</td></tr>
        <tr><td>Cena</td><td><strong>${kc(p.price)}</strong> (${num(unitPrice(p).toFixed(1))} Kč / ks)</td></tr>
      </tbody></table>
      <div class="actions">
        <button class="btn ghost" data-close>Zavřít</button>
        <button class="btn" data-add="${p.id}" data-close>Do košíku</button>
      </div>
    </div>`;
  d.showModal();
}

/* ---------- Košík ---------- */
function shippingCost(sub) { return sub === 0 || sub >= FREE_SHIPPING ? 0 : MIN_SHIPPING; }

function renderCart() {
  const items = Object.entries(cart).map(([id, q]) => ({p: PRODUCTS.find(x => x.id === id), q})).filter(i => i.p);
  const sub = items.reduce((s, i) => s + i.p.price * i.q, 0);
  const count = items.reduce((s, i) => s + i.q, 0);
  const ship = shippingCost(sub);

  $("#cartCount").textContent = count;
  $("#cartList").innerHTML = items.length ? items.map(({p, q}) => `
    <li>
      <div class="pack" style="--c:${p.color}"></div>
      <div>
        <div class="name">${p.name}</div>
        <div class="sub">${p.count} ks / ${kc(p.price)}</div>
        <div class="qty">
          <button data-dec="${p.id}" aria-label="Ubrat kus">−</button>
          <span>${q}</span>
          <button data-inc="${p.id}" aria-label="Přidat kus">+</button>
          <button class="rm" data-rm="${p.id}">Odebrat</button>
        </div>
      </div>
      <strong>${kc(p.price * q)}</strong>
    </li>`).join("") : `<li class="empty-cart">Košík je prázdný. Přidej něco z nabídky.</li>`;

  $("#subtotal").textContent = kc(sub);
  $("#shipping").textContent = sub === 0 ? "0 Kč" : ship === 0 ? "zdarma" : kc(ship);
  $("#total").textContent = kc(sub + ship);
  $("#shipFill").style.width = Math.min(100, sub / FREE_SHIPPING * 100) + "%";
  $("#shipMsg").textContent = sub >= FREE_SHIPPING
    ? "Máš dopravu zdarma."
    : `Do dopravy zdarma ti chybí ${kc(FREE_SHIPPING - sub)}.`;
  save();
}

function add(id) { cart[id] = (cart[id] || 0) + 1; renderCart(); toggleCart(true); }
function toggleCart(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
  $("#overlay").hidden = !open;
  if (open) $("#msg").textContent = "";
}

/* ---------- Události ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.f) { filter = t.dataset.f; renderFilters(); renderGrid(); }
  if (t.dataset.detail) openDetail(t.dataset.detail);
  if (t.dataset.add) add(t.dataset.add);
  if (t.dataset.inc) { cart[t.dataset.inc]++; renderCart(); }
  if (t.dataset.dec) { cart[t.dataset.dec]--; if (cart[t.dataset.dec] <= 0) delete cart[t.dataset.dec]; renderCart(); }
  if (t.dataset.rm) { delete cart[t.dataset.rm]; renderCart(); }
  if (t.hasAttribute("data-close")) $("#detail").close();
});

$("#sort").addEventListener("change", e => { sort = e.target.value; renderGrid(); });
$("#openCart").addEventListener("click", () => toggleCart(true));
$("#closeCart").addEventListener("click", () => toggleCart(false));
$("#overlay").addEventListener("click", () => toggleCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleCart(false); });
$("#detail").addEventListener("click", e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

$("#checkout").addEventListener("click", () => {
  $("#msg").textContent = Object.keys(cart).length
    ? "Ukázkový e-shop: tady by následoval formulář s adresou a platbou."
    : "Nejdřív přidej něco do košíku.";
});

renderFilters(); renderGrid(); renderCart();

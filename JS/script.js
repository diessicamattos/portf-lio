"use strict";

/* ===== Configuração ===== */
// Número do WhatsApp (DDI + DDD + número, só dígitos). Mesmo número da landing AdaptU.
const WHATSAPP = "5551995126781";

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== Header: borda ao rolar ===== */
const header = $("[data-header]");
const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ===== Menu mobile ===== */
const menuBtn = $("[data-menu-btn]");
const menu = $("[data-menu]");
const setMenu = (open) => {
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menu.classList.toggle("is-open", open);
};
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ===== Link ativo no menu ===== */
const navLinks = $$('.menu a[href^="#"]:not(.btn)');
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => {
      if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => spy.observe(s));

/* ===== Render "Mais projetos" (JS/projects.js) ===== */
const ICONS = {
  finance: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  gem: '<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 6 3-6M12 21L9 9M12 21l3-12"/>',
  default: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/>',
};
const LABELS = { catalogo: "Catálogo", site: "Site", app: "App" };

const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function projectCard(p) {
  const title = escapeHTML(p.titulo);
  const visual = p.imagens.length
    ? `<div class="carousel" data-carousel>${p.imagens.map(([src, w, h], i) =>
        `<img src="${escapeHTML(src)}" width="${w}" height="${h}" alt="${title}: tela ${i + 1}" loading="lazy"${i === 0 ? ' class="is-active"' : ""}>`
      ).join("")}</div>`
    : `<div class="placeholder" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[p.icone] || ICONS.default}</svg></div>`;

  const chips = p.stack.length ? `<ul class="chips">${p.stack.map((s) => `<li>${escapeHTML(s)}</li>`).join("")}</ul>` : "";

  return `
    <article class="card reveal" data-cat="${escapeHTML(p.categoria)}">
      ${visual}
      <div class="card-body">
        <p class="tag-line">${LABELS[p.categoria] || ""}</p>
        <h3>${title}</h3>
        <p>${escapeHTML(p.descricao)}</p>
        ${chips}
        <a class="link" href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer">Ver projeto <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
}

const grid = $("[data-grid]");
grid.innerHTML = (window.PROJECTS || []).map(projectCard).join("");

// esconde filtros sem projetos (ex.: nenhum "App" cadastrado)
$$("[data-filters] button[data-filter]").forEach((btn) => {
  const cat = btn.dataset.filter;
  btn.hidden = cat !== "todos" && !(window.PROJECTS || []).some((p) => p.categoria === cat);
});

/* ===== Filtros (com View Transitions quando disponível) ===== */
$("[data-filters]").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  const cat = btn.dataset.filter;
  const apply = () => {
    $$("[data-filters] button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    $$(".card", grid).forEach((card) => { card.hidden = cat !== "todos" && card.dataset.cat !== cat; });
  };
  document.startViewTransition && !reduceMotion ? document.startViewTransition(apply) : apply();
});

/* ===== Carrosséis ===== */
$$("[data-carousel]").forEach((carousel) => {
  const imgs = $$("img", carousel);
  if (imgs.length < 2) return;
  let i = 0;
  let timer;

  carousel.insertAdjacentHTML("beforeend", `
    <button type="button" class="car-btn car-prev" aria-label="Imagem anterior">‹</button>
    <button type="button" class="car-btn car-next" aria-label="Próxima imagem">›</button>
    <div class="car-dots" aria-hidden="true">${imgs.map(() => "<i></i>").join("")}</div>`);
  const dots = $$(".car-dots i", carousel);

  const show = (n) => {
    i = (n + imgs.length) % imgs.length;
    imgs.forEach((img, k) => img.classList.toggle("is-active", k === i));
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
  };
  const play = () => { if (!reduceMotion) timer = setInterval(() => show(i + 1), 4000); };
  const stop = () => clearInterval(timer);

  $(".car-prev", carousel).addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
  $(".car-next", carousel).addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", play);
  carousel.addEventListener("click", () => openLightbox(imgs, i));

  // só roda quando está visível (economiza CPU/bateria)
  new IntersectionObserver(([entry]) => { stop(); if (entry.isIntersecting) play(); }).observe(carousel);
  show(0);
});

/* ===== Lightbox (<dialog>) ===== */
const lb = $("[data-lightbox]");
const lbImg = $("[data-lb-img]");
const lbCount = $("[data-lb-count]");
let lbList = [];
let lbIndex = 0;

function renderLightbox() {
  const img = lbList[lbIndex];
  lbImg.src = img.currentSrc || img.src;
  lbImg.alt = img.alt;
  lbCount.textContent = `${lbIndex + 1} / ${lbList.length}`;
}
function openLightbox(list, index) {
  lbList = list;
  lbIndex = index;
  renderLightbox();
  lb.showModal();
}
const lbStep = (d) => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; renderLightbox(); };

$("[data-lb-next]").addEventListener("click", () => lbStep(1));
$("[data-lb-prev]").addEventListener("click", () => lbStep(-1));
$("[data-lb-close]").addEventListener("click", () => lb.close());
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") lbStep(1);
  if (e.key === "ArrowLeft") lbStep(-1);
});

/* ===== Brilho que segue o mouse nos cards ===== */
if (matchMedia("(hover: hover)").matches) {
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ===== Formulário → WhatsApp ===== */
const form = $("[data-form]");
const validate = (field) => {
  const input = $("input, textarea", field);
  const error = $(".error", field);
  if (!input.required || !error) return true;
  const ok = input.value.trim().length >= 2;
  field.classList.toggle("has-error", !ok);
  input.setAttribute("aria-invalid", String(!ok));
  error.textContent = ok ? "" : "Preencha este campo para eu entender seu pedido.";
  return ok;
};
$$(".field", form).forEach((field) => {
  const input = $("input, textarea", field);
  input.addEventListener("blur", () => validate(field));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = $$(".field", form);
  const valid = fields.map(validate).every(Boolean);
  if (!valid) { $(".has-error input, .has-error textarea", form)?.focus(); return; }

  const data = new FormData(form);
  const text = [
    `Olá, Diéssica! Sou ${data.get("nome").trim()}.`,
    data.get("negocio").trim() && `Meu negócio: ${data.get("negocio").trim()}.`,
    `Preciso de: ${data.get("mensagem").trim()}`,
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

/* ===== Ano no rodapé ===== */
$("[data-year]").textContent = new Date().getFullYear();

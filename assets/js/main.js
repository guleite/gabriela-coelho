/* =========================================================
   GABRIELA COELHO ARQUITETURA · scripts
   - abertura, topo com seção ativa, menu, rolagem suave
   - revelações, parallax, manifesto que "acende" com a rolagem
   - processo em painéis (fixado no desktop), visualizador de projetos
   - caso Kitnet CC: projeto 3D x resultado, depoimentos
   - formulário qualificador que termina no WhatsApp
   ========================================================= */

// WhatsApp da Gabriela: formato internacional, só dígitos. (Não há número público no Instagram: trocar.)
const GC_WHATSAPP = "5561000000000";
// Endereço opcional para receber o lead (CRM, planilha, e-mail). Vazio = só registra no console.
const GC_LEAD_ENDPOINT = "";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const hasGsap = !!(window.gsap && window.ScrollTrigger);
const animate = hasGsap && !reduced;
const track = (event, data = {}) => { (window.dataLayer = window.dataLayer || []).push({ event, ...data }); };

document.body.classList.toggle("js", animate);
$$(".js-year").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Black Friday: some sozinha depois do prazo ---------- */
$$("[data-promo-until]").forEach((el) => {
  if (Date.now() > new Date(el.dataset.promoUntil).getTime()) el.classList.add("is-expired");
});

/* ---------- Rolagem suave ---------- */
let lenis = null;
if (hasGsap) gsap.registerPlugin(ScrollTrigger);
if (window.Lenis && !reduced) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  if (hasGsap) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
const lockScroll = (on) => {
  document.body.classList.toggle("is-locked", on);
  if (lenis) on ? lenis.stop() : lenis.start();
};
const scrollToEl = (t) => {
  if (!t) return;
  if (lenis) lenis.scrollTo(t, { duration: 1.6, offset: t.id === "inicio" ? 0 : -10 });
  else t.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
};
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.hasAttribute("data-open-lead")) return;
  const id = a.getAttribute("href");
  if (id.length < 2) return;
  const t = document.querySelector(id);
  if (!t) return;
  e.preventDefault();
  if (document.documentElement.classList.contains("menu-open")) closeMenu();
  scrollToEl(t);
});

/* ---------- Quebra de títulos em palavras ---------- */
$$("[data-split]").forEach((el) => {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
});

/* ---------- Manifesto: cada palavra vira um span ---------- */
const fill = $("[data-fill]");
if (fill) {
  const words = (txt, cls) => txt.split(/(\s+)/).map((w) => (/^\s+$/.test(w) || !w ? w : `<span class="fw ${cls}">${w}</span>`)).join("");
  fill.innerHTML = [...fill.childNodes].map((n) => {
    if (n.nodeType === 3) return words(n.textContent.replace(/\s+/g, " "), "");
    return words(n.textContent, "fw--s");
  }).join("").trim();
}

/* ---------- Abertura + hero ---------- */
const showChrome = () => $(".wa-float")?.classList.add("is-in");
function heroIntro(tl) {
  tl.fromTo(".hero__media img", { scale: 1.18 }, { scale: 1, duration: 2.6, ease: "expo.out" }, 0)
    .to(".hero__title .line > span", { y: 0, duration: 1.4, stagger: 0.12, ease: "expo.out" }, 0.2)
    .to(".hero__content [data-hero]", { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: "expo.out" }, 0.45)
    .fromTo(".hero__lines", { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.9)
    .fromTo(".hero__dot", { scale: 0 }, { scale: 1, duration: 0.9, stagger: 0.12, ease: "back.out(2)" }, 1)
    .to(".hero__note", { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, ease: "expo.out" }, 0.95)
    .add(showChrome, 1.3);
}
if (animate) {
  lockScroll(true);
  const tl = gsap.timeline({ onComplete: () => { $(".loader").remove(); document.body.classList.remove("is-loading"); } });
  tl.to(".loader__bar", { scaleX: 1, duration: 0.9, stagger: 0.1, ease: "expo.inOut" })
    .to(".loader__name span", { y: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.3)
    .to(".loader__sub", { opacity: 0.85, duration: 0.6 }, 0.8)
    .to(".loader__inner", { opacity: 0, y: -24, duration: 0.6, ease: "power2.in" }, 1.75)
    .to(".loader", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, 2.05)
    .add(() => lockScroll(false), 2.35);
  const h = gsap.timeline();
  tl.add(h, 2.3);
  heroIntro(h);
} else {
  $(".loader")?.remove();
  document.body.classList.remove("is-loading");
  showChrome();
}

/* ---------- Topo: some ao descer, volta ao subir; seção ativa ---------- */
const nav = $(".nav");
let lastY = 0;
const onScroll = (y) => {
  nav.classList.toggle("is-solid", y > innerHeight * 0.75);
  if (!document.documentElement.classList.contains("menu-open")) nav.classList.toggle("is-hidden", y > lastY && y > innerHeight);
  lastY = y;
};
if (lenis) lenis.on("scroll", ({ scroll }) => onScroll(scroll));
else addEventListener("scroll", () => onScroll(scrollY), { passive: true });

const setActive = (id) => $$(".nav__pill a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
if (hasGsap) {
  ["inicio", "sobre", "servicos", "processo", "projetos", "depoimentos", "contato"].forEach((id) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: "top 45%", end: "bottom 45%", refreshPriority: -1, onToggle: (st) => st.isActive && setActive(id) });
  });
}

/* ---------- Menu ---------- */
const burger = $(".nav__burger");
function openMenu() {
  document.documentElement.classList.add("menu-open");
  burger.setAttribute("aria-expanded", "true");
  $(".menu").setAttribute("aria-hidden", "false");
  lockScroll(true);
  if (animate) gsap.fromTo(".menu nav a", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.9, delay: 0.25, ease: "expo.out" });
}
function closeMenu() {
  document.documentElement.classList.remove("menu-open");
  burger.setAttribute("aria-expanded", "false");
  $(".menu").setAttribute("aria-hidden", "true");
  lockScroll(false);
}
burger.addEventListener("click", () => (document.documentElement.classList.contains("menu-open") ? closeMenu() : openMenu()));

/* ---------- Animações de rolagem ---------- */
if (animate) {
  // títulos palavra a palavra
  $$("[data-split]").forEach((el) => {
    gsap.to($$(".w > span", el), {
      y: 0, duration: 1.2, stagger: 0.05, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });
  // blocos de texto
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: "expo.out", overwrite: true }),
  });
  // imagens: cortina + zoom
  $$(".reveal-img").forEach((box) => {
    const img = $("img", box);
    gsap.timeline({ scrollTrigger: { trigger: box, start: "top 88%" } })
      .to(box, { clipPath: "inset(0% 0 0 0)", duration: 1.5, ease: "expo.inOut" })
      .to(img, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.15);
  });
  // parallax dentro do quadro
  $$("[data-parallax]").forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, {
      yPercent: 6, ease: "none",
      scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  });
  // manifesto acende palavra por palavra
  if (fill) {
    gsap.to($$(".fw", fill), {
      color: "#2b1a17", stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: fill, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  }
  // marcadores da moldura
  $$(".tick").forEach((t) => gsap.from(t, { scale: 0, rotate: 90, duration: 0.9, ease: "back.out(2)", scrollTrigger: { trigger: t.parentElement, start: "top 85%" } }));
  // hero: imagem desce e conteúdo some ao rolar
  gsap.to(".hero__media img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__layer", { opacity: 0, y: -50, ease: "none", scrollTrigger: { trigger: ".hero", start: "25% top", end: "75% top", scrub: true } });
  // serviços em sequência
  gsap.from(".svc", { y: 70, opacity: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".services__grid", start: "top 80%" } });
  // diferenciais
  gsap.from(".feat svg", { scale: 0.4, opacity: 0, duration: 1, stagger: 0.1, ease: "back.out(2)", scrollTrigger: { trigger: ".feats", start: "top 85%" } });
  // marquee acelera com a rolagem
  const mq = $(".marquee__track");
  ScrollTrigger.create({
    trigger: ".marquee", start: "top bottom", end: "bottom top",
    onUpdate: (st) => { mq.style.animationDuration = `${Math.max(12, 38 - Math.abs(st.getVelocity()) / 55)}s`; },
  });
  // depoimentos e rodapé
  gsap.from(".quote > *", { x: 50, opacity: 0, duration: 1.2, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: ".quotes", start: "top 80%" } });
}

/* ---------- Processo: painéis ---------- */
const panels = $$(".panel");
const dots = $$(".panels__dots i");
let panelIdx = 1;
function setPanel(i) {
  panelIdx = i;
  panels.forEach((p, k) => p.classList.toggle("is-active", k === i));
  dots.forEach((d, k) => d.classList.toggle("is-on", k === i));
}
panels.forEach((p, k) => {
  p.addEventListener("click", () => setPanel(k));
  if (finePointer) p.addEventListener("pointerenter", () => { if (!pinActive) setPanel(k); });
});
let pinActive = false;
if (animate) {
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px) and (min-height: 620px)", () => {
    setPanel(0);
    const st = ScrollTrigger.create({
      trigger: ".process__pin", start: "bottom bottom", end: "+=130%", pin: true, pinSpacing: true,
      onToggle: (s) => (pinActive = s.isActive),
      onUpdate: (s) => {
        const i = Math.min(2, Math.floor(s.progress * 3));
        if (i !== panelIdx) setPanel(i);
      },
    });
    return () => { st.kill(); setPanel(1); };
  });
  gsap.from(".panel", { y: 80, opacity: 0, duration: 1.3, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".panels", start: "top 85%" } });
}

/* ---------- Caso Kitnet CC: projeto 3D x resultado ---------- */
const viz = $(".viz"), tg = $(".toggle"), vizTag = $(".js-viz-tag");
function setViz(which) {
  const btns = $$("button", tg);
  btns.forEach((b) => { const on = b.dataset.show === which; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
  const on = btns.find((b) => b.dataset.show === which);
  const pill = $(".toggle__pill", tg);
  pill.style.width = `${on.offsetWidth}px`;
  pill.style.transform = `translateX(${on.offsetLeft - 4}px)`;
  viz.classList.toggle("is-b", which === "b");
  vizTag.textContent = which === "b" ? "Resultado real" : "Projeto 3D";
}
let vizAuto = true;
$$("button", tg).forEach((b) => b.addEventListener("click", () => { vizAuto = false; setViz(b.dataset.show); }));
requestAnimationFrame(() => setViz("a"));
addEventListener("resize", () => setViz(viz.classList.contains("is-b") ? "b" : "a"));
if (hasGsap) {
  ScrollTrigger.create({
    trigger: viz, start: "top 65%", once: true,
    onEnter: () => setTimeout(() => vizAuto && setViz("b"), 1400),
  });
}

/* ---------- Depoimentos: rotação automática ---------- */
const quotes = $$(".quote");
let qIdx = quotes.findIndex((q) => q.classList.contains("is-active"));
let qTimer = null, qInView = false;
const setQuote = (i) => { qIdx = i; quotes.forEach((q, k) => q.classList.toggle("is-active", k === i)); };
const qStart = () => { clearInterval(qTimer); qTimer = setInterval(() => setQuote((qIdx + 1) % quotes.length), 5200); };
quotes.forEach((q, k) => q.addEventListener("click", () => { setQuote(k); if (qInView) qStart(); }));
if ("IntersectionObserver" in window && !reduced) {
  new IntersectionObserver(([e]) => { qInView = e.isIntersecting; qInView ? qStart() : clearInterval(qTimer); }, { threshold: 0.4 }).observe($(".quotes"));
}

/* ---------- Visualizador de projetos ---------- */
const lb = $(".lightbox");
function openLb(fig) {
  $("img", lb).src = fig.dataset.full;
  $("img", lb).alt = $("img", fig).alt;
  $(".lightbox__cap", lb).textContent = $("figcaption b", fig).textContent;
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");
  lockScroll(true);
  track("project_view", { project: $("figcaption b", fig).textContent });
}
function closeLb() {
  lb.classList.remove("is-open");
  lb.setAttribute("aria-hidden", "true");
  lockScroll(false);
}
$$(".work").forEach((f) => f.addEventListener("click", () => openLb(f)));
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lightbox__close")) closeLb(); });

/* ---------- Cursor "Ver" e botões magnéticos ---------- */
if (finePointer && animate) {
  const cur = $(".cursor");
  const xTo = gsap.quickTo(cur, "x", { duration: 0.5, ease: "power3" });
  const yTo = gsap.quickTo(cur, "y", { duration: 0.5, ease: "power3" });
  addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); });
  $$("[data-cursor]").forEach((c) => {
    c.addEventListener("pointerenter", () => cur.classList.add("is-on"));
    c.addEventListener("pointerleave", () => cur.classList.remove("is-on"));
  });
  $$("[data-magnetic]").forEach((b) => {
    const mx = gsap.quickTo(b, "x", { duration: 0.6, ease: "power3" });
    const my = gsap.quickTo(b, "y", { duration: 0.6, ease: "power3" });
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * 0.22);
      my((e.clientY - r.top - r.height / 2) * 0.32);
    });
    b.addEventListener("pointerleave", () => { mx(0); my(0); });
  });
}

/* =========================================================
   FORMULÁRIO QUALIFICADOR → WhatsApp
   Ficha de briefing em forma de prancha: cada resposta preenche o carimbo
   e desenha uma camada da planta; a linha de cota mostra (e volta) as etapas.
   ========================================================= */
const lead = $("#lead"), form = $(".lead__form", lead);
const qs = $$(".q:not(.q--done)", form);
const nextBtn = $(".lead__next", lead), backBtn = $(".lead__back", lead);
const cota = $$(".cota li", lead);
const planLayers = $$(".plan [data-s]", lead);
const pad2 = (n) => String(n).padStart(2, "0");
let step = 0, reached = 0, leadTrigger = null;

// rascunho apagado da planta por baixo, para a área não começar vazia
{
  const svg = $(".plan svg", lead);
  const ghost = document.createElementNS("http://www.w3.org/2000/svg", "g");
  ghost.setAttribute("class", "pl-ghost");
  planLayers.forEach((g) => {
    const c = g.cloneNode(true);
    c.removeAttribute("data-s");
    $$("text, .pl-erase", c).forEach((x) => x.remove());
    $$("path", c).forEach((p) => p.removeAttribute("pathLength"));
    ghost.appendChild(c);
  });
  svg.prepend(ghost);
}

const hoje = new Date();
$(".js-data", lead).textContent = hoje.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" });
$(".js-ficha", lead).textContent = `Nº GC-${pad2(hoje.getDate())}${pad2(hoje.getMonth() + 1)}`;

const answered = (i) => {
  const q = qs[i];
  if (q.classList.contains("q--form")) return true;
  return !!$("input:checked", q);
};
const contactOk = () => form.elements.nome.value.trim().length >= 2 && form.elements.whatsapp.value.replace(/\D/g, "").length >= 10;

// carimbo e planta acompanham as respostas
function syncSheet() {
  const fd = new FormData(form);
  const v = {
    nome: (fd.get("nome") || "").trim(), servico: fd.get("servico") || "", imovel: fd.get("imovel") || "",
    ambiente: fd.getAll("ambiente").join(", "), fase: fd.get("fase") || "", prazo: fd.get("prazo") || "",
  };
  $$("[data-k]", lead).forEach((dd) => {
    const val = v[dd.dataset.k] || "";
    if ((dd.dataset.v || "") === val) return;
    dd.dataset.v = val;
    dd.textContent = val || "—";
    dd.classList.toggle("is-empty", !val);
    dd.classList.remove("is-new");
    if (val) { void dd.offsetWidth; dd.classList.add("is-new"); }
  });
  const done = lead.classList.contains("is-done");
  planLayers.forEach((g) => {
    const s = +g.dataset.s;
    g.classList.toggle("is-drawn", s < 5 ? answered(s) : s === 5 ? contactOk() || done : done);
  });
  $(".js-plan-cap", lead).textContent = done ? "projeto pronto para começar" : "cada resposta desenha uma parte";
}

function showStep(i) {
  step = i;
  reached = Math.max(reached, i);
  qs.forEach((q, k) => q.classList.toggle("is-on", k === i));
  $(".q--done", form).classList.remove("is-on");
  cota.forEach((li, k) => {
    li.classList.toggle("is-current", k === i);
    li.classList.toggle("is-done", k !== i && k <= reached && answered(k));
    const b = $("button", li);
    b.disabled = k === i || k > reached;
    b.setAttribute("aria-current", k === i ? "step" : "false");
  });
  $(".js-step", lead).textContent = pad2(i + 1);
  $(".js-label", lead).textContent = qs[i].dataset.label;
  $(".js-folha", lead).textContent = `${pad2(i + 1)}/${pad2(qs.length)}`;
  backBtn.classList.toggle("is-on", i > 0);
  nextBtn.disabled = !answered(i);
  $("span", nextBtn).textContent = i === qs.length - 1 ? "Ir para o WhatsApp" : "Continuar";
  form.scrollTop = 0;
  // o foco não pode ficar num campo que acabou de sumir (os atalhos de teclado dependem disso)
  if (lead.contains(document.activeElement) && !qs[i].contains(document.activeElement) && !document.activeElement.closest(".lead__nav, .sheet__head")) {
    qs[i].focus({ preventScroll: true });
  }
  syncSheet();
  track("lead_step", { step: i + 1 });
}
function openLead(opts = {}, trigger) {
  leadTrigger = trigger || document.activeElement;
  form.reset();
  $(".err", form).textContent = "";
  $$(".is-bad", form).forEach((x) => x.classList.remove("is-bad"));
  lead.classList.remove("is-done");
  form.elements.origem.value = opts.origem || "";
  let first = 0;
  if (opts.servico) {
    const c = $$('input[name="servico"]', form).find((x) => x.value === opts.servico);
    if (c) { c.checked = true; first = 1; }
  }
  reached = 0;
  showStep(first);
  lead.classList.add("is-open");
  lead.setAttribute("aria-hidden", "false");
  lockScroll(true);
  track("lead_open", { servico: opts.servico || "", origem: opts.origem || "" });
  // foco na pergunta (não num cartão, que pareceria já escolhido); Tab segue para as opções
  setTimeout(() => qs[first].focus({ preventScroll: true }), 500);
}
function closeLead() {
  lead.classList.remove("is-open");
  lead.setAttribute("aria-hidden", "true");
  lockScroll(false);
  leadTrigger?.focus?.({ preventScroll: true });
}
$$("[data-open-lead]").forEach((b) => b.addEventListener("click", (e) => {
  e.preventDefault();
  if (document.documentElement.classList.contains("menu-open")) closeMenu();
  openLead({ servico: b.dataset.servico, origem: b.dataset.origem }, b);
}));
$$("[data-close-lead]", lead).forEach((b) => b.addEventListener("click", closeLead));
cota.forEach((li, k) => $("button", li).addEventListener("click", () => { if (k <= reached && k !== step) showStep(k); }));

form.addEventListener("change", (e) => {
  syncSheet();
  if (e.target.type === "checkbox" && e.target.name === "ambiente") { nextBtn.disabled = !answered(step); return; }
  if (e.target.type !== "radio" || e.target.name === "formato") return;
  nextBtn.disabled = false;
  const at = step;
  setTimeout(() => { if (step === at && lead.classList.contains("is-open")) showStep(at + 1); }, 420);
});
form.addEventListener("input", (e) => { if (e.target.name === "nome" || e.target.name === "whatsapp") syncSheet(); });
backBtn.addEventListener("click", () => step > 0 && showStep(step - 1));
nextBtn.addEventListener("click", () => {
  if (step < qs.length - 1) { if (answered(step)) showStep(step + 1); return; }
  submitLead();
});
form.addEventListener("submit", (e) => { e.preventDefault(); if (step === qs.length - 1) submitLead(); });
$$(".q--form input[type=text], .q--form input[type=tel]", form).forEach((inp) => inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); submitLead(); } }));

// atalhos no computador: letra escolhe a opção, Enter segue
addEventListener("keydown", (e) => {
  if (!lead.classList.contains("is-open") || lead.classList.contains("is-done")) return;
  if (e.metaKey || e.ctrlKey || e.altKey || e.key === "Escape") return;
  const t = e.target;
  if (t.matches?.("input[type=text], input[type=tel]")) return;
  if (e.key === "Enter") {
    if (t.matches?.("button, a")) return;
    e.preventDefault();
    if (!nextBtn.disabled) nextBtn.click();
    return;
  }
  const q = qs[step];
  if (q.classList.contains("q--form") || !/^[a-z]$/i.test(e.key)) return;
  const opt = $$("input", q)[e.key.toLowerCase().charCodeAt(0) - 97];
  if (opt) { e.preventDefault(); opt.click(); opt.focus({ preventScroll: true }); }
});

// máscara do telefone
const tel = $('input[name="whatsapp"]', form);
tel.addEventListener("input", () => {
  const d = tel.value.replace(/\D/g, "").slice(0, 11);
  let out = d;
  if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 7) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  tel.value = out;
});

function submitLead() {
  const fd = new FormData(form);
  const nome = (fd.get("nome") || "").trim();
  const fone = (fd.get("whatsapp") || "").replace(/\D/g, "");
  const err = $(".err", form);
  $$(".is-bad", form).forEach((x) => x.classList.remove("is-bad"));
  if (nome.length < 2) { $('input[name="nome"]', form).classList.add("is-bad"); err.textContent = "Me conta o seu nome."; return; }
  if (fone.length < 10) { tel.classList.add("is-bad"); err.textContent = "Confira o seu WhatsApp com DDD."; return; }
  if (!fd.get("lgpd")) { err.textContent = "Preciso do seu ok para entrar em contato."; return; }
  err.textContent = "";

  const payload = {
    nome, whatsapp: fone, local: (fd.get("local") || "").trim(), formato: fd.get("formato") || "",
    servico: fd.get("servico") || "", imovel: fd.get("imovel") || "", ambientes: fd.getAll("ambiente").join(", "),
    fase: fd.get("fase") || "", prazo: fd.get("prazo") || "", origem_campanha: fd.get("origem") || "",
    origem: "LP Gabriela Coelho Arquitetura", pagina: location.href, data: new Date().toISOString(),
  };
  const linhas = [
    `Olá, Gabriela! Vim pelo site e quero um orçamento.`,
    payload.origem_campanha ? `(Vi a condição de ${payload.origem_campanha})` : null,
    ``,
    `• Serviço: ${payload.servico || "-"}`,
    `• Imóvel: ${payload.imovel || "-"}`,
    `• Ambientes: ${payload.ambientes || "-"}`,
    `• Fase do imóvel: ${payload.fase || "-"}`,
    `• Quando quero começar: ${payload.prazo || "-"}`,
    `• Atendimento: ${payload.formato || "-"}`,
    ``,
    `Nome: ${nome}`,
    payload.local ? `Local: ${payload.local}` : null,
  ].filter((l) => l !== null);
  const url = `https://wa.me/${GC_WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`;
  $(".js-wa", form).href = url;
  $(".js-name", form).textContent = nome.split(" ")[0];

  if (GC_LEAD_ENDPOINT) {
    fetch(GC_LEAD_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
  } else {
    console.info("[lead]", payload);
  }
  track("lead_submit", { servico: payload.servico, imovel: payload.imovel, fase: payload.fase, prazo: payload.prazo });

  qs.forEach((q) => q.classList.remove("is-on"));
  $(".q--done", form).classList.add("is-on");
  lead.classList.add("is-done");
  cota.forEach((li) => { li.classList.remove("is-current"); li.classList.add("is-done"); $("button", li).disabled = true; });
  $(".js-folha", lead).textContent = `${pad2(qs.length)}/${pad2(qs.length)}`;
  syncSheet();
  window.open(url, "_blank", "noopener");
}

/* ---------- Esc fecha o que estiver aberto ---------- */
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (lead.classList.contains("is-open")) return closeLead();
  if (lb.classList.contains("is-open")) return closeLb();
  if (document.documentElement.classList.contains("menu-open")) closeMenu();
});

// ordena os gatilhos pela posição na página (o processo fixado empurra o que vem depois)
const stRefresh = () => { if (!hasGsap) return; ScrollTrigger.sort(); ScrollTrigger.refresh(); };
stRefresh();
addEventListener("load", stRefresh);

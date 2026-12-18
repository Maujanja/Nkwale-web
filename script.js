// Namba ya WhatsApp (bila alama ya +)
const WHATSAPP_NUMBER = "255784882183";

function bookBalcony() {
  const ujumbe =
    "Habari NKWALE WINDOWS WASH,\n\n" +
    "Ningependa kufanya booking ya *Usafi wa Balcony*.\n" +
    "--------------------------------\n" +
    "Tafadhali tuweze kujadiliana bei kulingana na ukubwa wa balcony yangu.\n" +
    "--------------------------------\n\nAsante.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(ujumbe), "_blank");
}

function bookNego(huduma) {
  const ujumbe =
    "Habari NKWALE WINDOWS WASH,\n\n" +
    "Ningependa kufanya booking ya *" + huduma + "*.\n" +
    "--------------------------------\n" +
    "Tafadhali tuweze kufanya maelewano ya bei kulingana na ukubwa wa jengo na idadi ya madirisha.\n" +
    "--------------------------------\n\nAsante.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(ujumbe), "_blank");
}

function book(huduma, bei) {
  const ujumbe =
    "Habari NKWALE WINDOWS WASH,\n\n" +
    "Ningependa kufanya booking ya huduma ifuatayo:\n" +
    "--------------------------------\n" +
    "*Huduma:* " + huduma + "\n" +
    "*Bei:* " + bei + "\n" +
    "--------------------------------\n\n" +
    "Tafadhali nijulishe muda na maelezo zaidi.\nAsante.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(ujumbe), "_blank");
}

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Kadi za huduma: rangi na picha zinaingia kwa prototype unapo-scroll =====
// Picha: kila kadi ina orodha ya picha kwenye imgs, zinabadilika zenyewe. Badilisha majina ya mafaili hapa ukitaka picha nyingine.
const SERVICES = [
  { g: 0, t: "Mlango wa Kioo", sub: "Square Mita 0 hadi 4", p: 20000, c: "#4a5bc4", bg: "#d6daf6", huduma: "Mlango Square Mita 0-4", bei: "Tsh 20,000", imgs: ["pic-mlango-mbao.webp", "pic-dirisha-aluminium.webp"] },
  { g: 0, t: "Mlango wa Kioo", sub: "Square Mita 4 hadi 8", p: 40000, c: "#d93a4d", bg: "#f8c9c4", huduma: "Mlango Square Mita 4-8", bei: "Tsh 40,000", imgs: ["pic-dirisha-aluminium.webp", "pic-mlango-mbao.webp"] },
  { g: 1, t: "Nyumba ya Vyumba 4", sub: "Usafi wa Madirisha", p: 350000, c: "#8f5546", bg: "#e8d0c6", huduma: "Nyumba ya Vyumba 4", bei: "Tsh 350,000", imgs: ["pic-nyumba-nyeupe.webp", "pic-nyumba-ukumbi.webp"] },
  { g: 1, t: "Nyumba ya Vyumba 3", sub: "Usafi wa Madirisha", p: 250000, c: "#0e8a8f", bg: "#c4e8e8", huduma: "Nyumba ya Vyumba 3", bei: "Tsh 250,000", imgs: ["pic-nyumba-njano.webp", "pic-nyumba-nyeupe.webp"] },
  { g: 1, t: "Nyumba ya Vyumba 2", sub: "Usafi wa Madirisha", p: 150000, c: "#7b4fc4", bg: "#ddd0f3", huduma: "Nyumba ya Vyumba 2", bei: "Tsh 150,000", imgs: ["pic-nyumba-mbao.webp", "pic-nyumba-njano.webp"] },
  { g: 1, t: "Usafi wa Ghorofa", sub: "Usafi wa Madirisha", p: 0, alt: "Bei kwa Maelewano", c: "#2f7d4f", bg: "#cfe8d6", nego: true, huduma: "Usafi wa Ghorofa", imgs: ["pic-ghorofa-nyeupe.webp", "pic-ghorofa-mbao.webp"] },
  { g: 2, t: "Usafi wa Balcony", sub: "Huduma Maalum", p: 0, alt: "Bei kwa Mazungumzo", c: "#bf5a14", bg: "#f6dcc0", balcony: true, imgs: ["pic-jengo-vioo.webp", "pic-mlango-mbao.webp"] }
];

(function initCards() {
  if (!document.querySelector("[data-cards]")) return;
  const chat = '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v14l4-4h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/></svg>';
  const cards = [];

  SERVICES.forEach((s, i) => {
    const host = document.querySelector(`[data-cards="${s.g}"]`);
    const figs = s.imgs.map(src => `<figure><img src="${src}" alt="${s.t} — ${s.sub}" loading="lazy"></figure>`).join("");
    const price = s.p ? `Tsh <span data-count="${s.p}">${s.p.toLocaleString("en-US")}</span>/=` : s.alt;
    host.insertAdjacentHTML("beforeend",
      `<article class="scard" style="--c:${s.c};--p:${s.bg};--k:${host.children.length}"><div class="fill"></div><div class="sbody">` +
      `<div class="txt"><span class="chip">${s.sub}</span><h3>${s.t}</h3><div class="price${s.p ? "" : " negotiate"}">${price}</div>` +
      `<button class="btn-book" ${s.balcony ? 'data-balcony="1"' : s.nego ? `data-nego="1" data-huduma="${s.huduma}"` : `data-huduma="${s.huduma}" data-bei="${s.bei}"`}>${chat}Fanya Booking</button></div>` +
      `<div class="pill"><div class="pill-track">${figs}</div></div></div></article>`);
    cards.push(host.lastElementChild);
  });

  // Rangi na picha zinaingia kila kadi inapoonekana (scroll juu au chini)
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    const c = en.target;
    if (en.isIntersecting && en.intersectionRatio >= 0.35) {
      if (c.classList.contains("in")) return;
      const half = (en.rootBounds ? en.rootBounds.height : innerHeight) / 2;
      const fromBelow = en.boundingClientRect.top > half; // user ana-scroll chini
      c.classList.add("noanim");
      c.style.setProperty("--dir", fromBelow ? 1 : -1);
      void c.offsetWidth;
      c.classList.remove("noanim");
      c.classList.add("in");
      const num = c.querySelector("[data-count]");
      if (num) countUp(num);
    } else if (en.intersectionRatio === 0) {
      c.classList.remove("in");
    }
  }), { threshold: [0, 0.35] });
  cards.forEach(c => io.observe(c));

  // Picha ndani ya kidonge zinabadilika zenyewe
  cards.forEach((c, i) => {
    const tr = c.querySelector(".pill-track"), n = tr.children.length;
    if (n < 2) return;
    let j = 0;
    setInterval(() => {
      if (reduce || !c.classList.contains("in")) return;
      j = (j + 1) % n;
      tr.style.transform = `translateX(${-j * 100}%)`;
    }, 4200 + i * 350);
  });
})();


// Buttons: booking + ripple
document.querySelectorAll(".btn-book").forEach(btn => {
  btn.addEventListener("click", e => {
    const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height);
    const s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    btn.appendChild(s);
    setTimeout(() => s.remove(), 600);
    if (btn.dataset.balcony) bookBalcony();
    else if (btn.dataset.nego) bookNego(btn.dataset.huduma);
    else book(btn.dataset.huduma, btn.dataset.bei);
  });
});

// Floating WhatsApp button
document.getElementById("waFloat").addEventListener("click", () => {
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" +
    encodeURIComponent("Habari NKWALE WINDOWS WASH, ningependa kupata maelezo zaidi kuhusu huduma zenu."), "_blank");
});

// Count-up for prices
function countUp(el) {
  const target = +el.dataset.count;
  if (reduce) return;
  const t0 = performance.now(), dur = 1300;
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString("en-US");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

// Scroll reveal with stagger
document.querySelectorAll(".cards").forEach(g =>
  g.querySelectorAll(".reveal").forEach((c, i) => c.style.setProperty("--d", i * 0.12 + "s")));

const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("visible");
    const n = en.target.querySelector("[data-count]");
    if (n) countUp(n);
    io.unobserve(en.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Scroll progress bar
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + "%";
}, { passive: true });

// Rising bubbles
if (!reduce) {
  const box = document.getElementById("bubbles");
  const count = window.innerWidth < 600 ? 30 : 55;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("span"), s = 8 + Math.random() * 52;
    b.className = "bubble";
    b.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() * 100}%;` +
      `--dx:${(Math.random() - .5) * 160}px;animation-duration:${7 + Math.random() * 11}s;animation-delay:${-Math.random() * 18}s`;
    box.appendChild(b);
  }
}

// ===== Toast =====
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg, type) {
  toastEl.textContent = msg;
  toastEl.className = "toast show " + (type || "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
}

// ===== Mhusika wa rating =====
const charEl = document.querySelector(".fb-char");
function hop() {
  if (!charEl) return;
  charEl.classList.remove("hop"); void charEl.offsetWidth; charEl.classList.add("hop");
}

// ===== Stars =====
let selectedStars = 0;
const stars = document.querySelectorAll("#starsInput button");
function paintStars(n) { stars.forEach(s => s.classList.toggle("active", +s.dataset.value <= n)); }
stars.forEach(s => {
  s.addEventListener("click", () => {
    selectedStars = +s.dataset.value;
    paintStars(selectedStars);
    hop();
    stars.forEach(x => x.classList.remove("pop"));
    void s.offsetWidth;
    stars.forEach(x => { if (+x.dataset.value <= selectedStars) x.classList.add("pop"); });
  });
  s.addEventListener("mouseenter", () => paintStars(+s.dataset.value));
});
document.getElementById("starsInput").addEventListener("mouseleave", () => paintStars(selectedStars));

// ===== Feedback (inahifadhiwa kwenye browser ya mtumiaji) =====
const STORAGE_KEY = "nkwale_feedbacks";
function getData() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch (e) { return []; }
}
function esc(t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

function render(newest) {
  const data = getData(), list = document.getElementById("feedbackList");
  if (!data.length) {
    list.innerHTML = '<div class="no-feedback"><svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v14l4-4h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/></svg>Bado hakuna feedback. Kuwa wa kwanza kuacha maoni yako!</div>';
    return;
  }
  list.innerHTML = data.map((f, i) => `
    <div class="feedback-item${newest && i === 0 ? " fresh" : ""}" style="animation-delay:${newest ? 0 : i * 0.08}s">
      <div class="head">
        <span class="avatar">${esc(f.name.charAt(0).toUpperCase())}</span>
        <span class="name">${esc(f.name)}</span>
        <span class="stars">${"&#9733;".repeat(f.stars)}<i>${"&#9733;".repeat(5 - f.stars)}</i></span>
      </div>
      <div class="msg">${esc(f.message)}</div>
    </div>`).join("");
}

function shake(el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); el.focus && el.focus(); }

document.getElementById("fbSubmit").addEventListener("click", e => {
  const nameEl = document.getElementById("fbName"), msgEl = document.getElementById("fbMessage");
  const name = nameEl.value.trim(), message = msgEl.value.trim();
  if (!name) { shake(nameEl); return toast("Tafadhali weka jina lako.", "err"); }
  if (!selectedStars) { shake(document.getElementById("starsInput")); return toast("Tafadhali chagua nyota za kiwango cha huduma.", "err"); }
  if (!message) { shake(msgEl); return toast("Tafadhali andika ujumbe wa feedback.", "err"); }

  const data = getData();
  data.unshift({ name, message, stars: selectedStars });
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (err) {}
  nameEl.value = ""; msgEl.value = ""; selectedStars = 0; paintStars(0);
  e.currentTarget.classList.add("sent");
  setTimeout(() => e.currentTarget.classList.remove("sent"), 1200);
  render(true);
  toast("Asante kwa feedback yako!", "ok");
  hop();
});
render(false);

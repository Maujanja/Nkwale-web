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
// Kutumia picha halisi: weka picha kwenye folda "images" kisha andika njia zake kwenye imgs,
// mfano imgs: ["images/nyumba4.jpg", "images/dirisha.jpg"] (picha zitabadilika zenyewe kwenye kadi)
const SERVICES = [
  { g: 0, t: "Mlango wa Kioo", sub: "Square Mita 0 hadi 4", p: 20000, c: "#4a5bc4", bg: "#d6daf6", huduma: "Mlango Square Mita 0-4", bei: "Tsh 20,000", imgs: [], arts: [i => doorArt(i, false), i => closeupArt(i, "#4a5bc4")] },
  { g: 0, t: "Mlango wa Kioo", sub: "Square Mita 4 hadi 8", p: 40000, c: "#d93a4d", bg: "#f8c9c4", huduma: "Mlango Square Mita 4-8", bei: "Tsh 40,000", imgs: [], arts: [i => doorArt(i, true), i => closeupArt(i, "#d93a4d")] },
  { g: 1, t: "Nyumba ya Vyumba 4", sub: "Usafi wa Madirisha", p: 350000, c: "#8f5546", bg: "#e8d0c6", huduma: "Nyumba ya Vyumba 4", bei: "Tsh 350,000", imgs: [], arts: [i => houseArt(i, 4), i => closeupArt(i, "#8f5546")] },
  { g: 1, t: "Nyumba ya Vyumba 3", sub: "Usafi wa Madirisha", p: 250000, c: "#0e8a8f", bg: "#c4e8e8", huduma: "Nyumba ya Vyumba 3", bei: "Tsh 250,000", imgs: [], arts: [i => houseArt(i, 3), i => closeupArt(i, "#0e8a8f")] },
  { g: 1, t: "Nyumba ya Vyumba 2", sub: "Usafi wa Madirisha", p: 150000, c: "#7b4fc4", bg: "#ddd0f3", huduma: "Nyumba ya Vyumba 2", bei: "Tsh 150,000", imgs: [], arts: [i => houseArt(i, 2), i => closeupArt(i, "#7b4fc4")] },
  { g: 2, t: "Usafi wa Balcony", sub: "Huduma Maalum", p: 0, alt: "Bei kwa Mazungumzo", c: "#bf5a14", bg: "#f6dcc0", balcony: true, imgs: [], arts: [i => balconyArt(i), i => closeupArt(i, "#bf5a14")] }
];

// --- Michoro (SVG) ---
const star = (x, y, s, dl) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="twinkle" style="animation-delay:${dl}s" d="M0-12c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z"/></g>`;
const defs = i => `<defs><linearGradient id="sk${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcdf5"/><stop offset="1" stop-color="#eaf8ff"/></linearGradient><linearGradient id="gl${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4f0ff"/><stop offset="1" stop-color="#58b2e4"/></linearGradient></defs>`;
const skyBg = i => defs(i) + `<rect width="300" height="450" fill="url(#sk${i})"/><circle class="sun" cx="238" cy="72" r="28" fill="#ffd966"/><g class="cloud"><ellipse cx="70" cy="70" rx="38" ry="13" fill="#fff" opacity=".9"/><ellipse cx="96" cy="60" rx="24" ry="12" fill="#fff" opacity=".9"/></g><g class="cloud" style="animation-delay:-6s"><ellipse cx="210" cy="140" rx="30" ry="10" fill="#fff" opacity=".7"/></g>`;
const glass = (i, x, y, w, h, dl, bars) => `<svg x="${x}" y="${y}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#gl${i})"/>` +
  (bars ? `<path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fff" stroke-width="2" opacity=".75"/>` : "") +
  `<rect class="wipe" x="-30" width="16" height="${h}" fill="#fff" opacity=".65" style="--tx:${w + 70}px;animation-delay:${dl}s"/></svg>`;
const win = (i, x, y, w, h, dl) => `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="3" fill="#fff" stroke="#17324a" stroke-width="2"/>` + glass(i, x, y, w, h, dl, true);

function houseArt(i, n) {
  let w = win(i, 66, 252, 50, 50, 0) + win(i, 184, 252, 50, 50, .5);
  if (n === 3) w += win(i, 128, 160, 44, 38, 1);
  if (n === 4) w += win(i, 100, 166, 34, 32, 1) + win(i, 166, 166, 34, 32, 1.4);
  return skyBg(i) + `<rect y="378" width="300" height="72" fill="#7cc77f"/><rect x="45" y="222" width="210" height="160" fill="#fff6e8" stroke="#17324a" stroke-width="2"/>` +
    `<rect x="205" y="120" width="22" height="50" fill="#a94a3d"/><polygon points="30,226 150,96 270,226" fill="#c95b4b" stroke="#17324a" stroke-width="2"/>` + w +
    `<rect x="125" y="302" width="50" height="80" rx="3" fill="#8b5a3c"/><circle cx="165" cy="344" r="3" fill="#ffd966"/>` + star(40, 200, 1, 0) + star(262, 250, .8, 1);
}
function doorArt(i, dbl) {
  const wall = defs(i) + `<rect width="300" height="450" fill="#efe9df"/><rect y="382" width="300" height="68" fill="#cfc6b8"/>`;
  const d = dbl
    ? `<rect x="36" y="96" width="228" height="286" rx="5" fill="#17324a"/>` + glass(i, 46, 106, 98, 266, 0) + glass(i, 156, 106, 98, 266, .6) + `<rect x="138" y="230" width="5" height="56" rx="2" fill="#dfe7ee"/><rect x="157" y="230" width="5" height="56" rx="2" fill="#dfe7ee"/>`
    : `<rect x="86" y="96" width="128" height="286" rx="5" fill="#17324a"/>` + glass(i, 96, 106, 108, 266, 0) + `<rect x="190" y="230" width="6" height="56" rx="2" fill="#dfe7ee"/>`;
  return wall + d + star(44, 80, 1.1, 0) + star(258, 140, .8, .9) + star(240, 60, .6, 1.5);
}
function balconyArt(i) {
  let posts = "";
  for (let x = 10; x < 300; x += 30) posts += `M${x} 318V372`;
  return skyBg(i) + `<rect y="372" width="300" height="78" fill="#d8cdbd"/>` + win(i, 40, 96, 220, 190, 0) +
    `<path d="M0 318H300M0 372H300${posts}" stroke="#17324a" stroke-width="4" stroke-linecap="round" fill="none"/>` +
    `<rect x="46" y="342" width="30" height="34" rx="3" fill="#c0714a"/><circle cx="61" cy="334" r="19" fill="#4caf6a"/>` +
    `<rect x="226" y="342" width="30" height="34" rx="3" fill="#c0714a"/><circle cx="241" cy="334" r="19" fill="#3f9d5d"/>` + star(30, 60, 1, 0) + star(270, 300, .7, 1);
}
// Picha ya karibu ya dirisha lenye mapovu
function closeupArt(i, frame) {
  let b = "";
  [[70, 330, 9], [120, 360, 6], [190, 340, 11], [230, 370, 7], [95, 300, 5]].forEach(([x, y, r], k) =>
    b += `<circle class="bub" cx="${x}" cy="${y}" r="${r}" style="animation-delay:${k * .7}s"/>`);
  return defs(i) + `<rect width="300" height="450" fill="url(#sk${i})"/><rect x="26" y="50" width="248" height="350" rx="16" fill="#fff" stroke="${frame}" stroke-width="6"/>` +
    glass(i, 38, 62, 224, 326, 0, true) + b + star(70, 110, 1, 0) + star(236, 160, .8, 1) + star(200, 330, .6, .5);
}

(function initCards() {
  if (!document.querySelector("[data-cards]")) return;
  const chat = '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v14l4-4h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/></svg>';
  const cards = [];

  SERVICES.forEach((s, i) => {
    const host = document.querySelector(`[data-cards="${s.g}"]`);
    const figs = (s.imgs.length
      ? s.imgs.map(src => `<img src="${src}" alt="${s.t} — ${s.sub}" loading="lazy">`)
      : s.arts.map((a, k) => `<svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${s.t} — ${s.sub}">${a(i * 10 + k)}</svg>`)
    ).map(x => `<figure>${x}</figure>`).join("");
    const price = s.p ? `Tsh <span data-count="${s.p}">${s.p.toLocaleString("en-US")}</span>/=` : s.alt;
    host.insertAdjacentHTML("beforeend",
      `<article class="scard" style="--c:${s.c};--p:${s.bg};--k:${host.children.length}"><div class="fill"></div><div class="sbody">` +
      `<div class="txt"><span class="chip">${s.sub}</span><h3>${s.t}</h3><div class="price${s.p ? "" : " negotiate"}">${price}</div>` +
      `<button class="btn-book" ${s.balcony ? 'data-balcony="1"' : `data-huduma="${s.huduma}" data-bei="${s.bei}"`}>${chat}Fanya Booking</button></div>` +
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

// ===== Stars =====
let selectedStars = 0;
const stars = document.querySelectorAll("#starsInput button");
function paintStars(n) { stars.forEach(s => s.classList.toggle("active", +s.dataset.value <= n)); }
stars.forEach(s => {
  s.addEventListener("click", () => {
    selectedStars = +s.dataset.value;
    paintStars(selectedStars);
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
});
render(false);

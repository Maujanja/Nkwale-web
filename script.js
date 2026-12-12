// Namba ya WhatsApp (bila alama ya +)
const WHATSAPP_NUMBER = "255784882183";

function book(huduma, bei) {
  const ujumbe =
    "Habari NKWALE COMPANY LTD,\n\n" +
    "Ningependa kufanya booking ya huduma ifuatayo:\n" +
    "--------------------------------\n" +
    "*Huduma:* " + huduma + "\n" +
    "*Bei:* " + bei + "\n" +
    "--------------------------------\n\n" +
    "Tafadhali nijulishe muda na maelezo zaidi.\nAsante.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(ujumbe), "_blank");
}

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Buttons: booking + ripple
document.querySelectorAll(".btn-book").forEach(btn => {
  btn.addEventListener("click", e => {
    const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height);
    const s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    btn.appendChild(s);
    setTimeout(() => s.remove(), 600);
    book(btn.dataset.huduma, btn.dataset.bei);
  });
});

// Floating WhatsApp button
document.getElementById("waFloat").addEventListener("click", () => {
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" +
    encodeURIComponent("Habari NKWALE COMPANY LTD, ningependa kupata maelezo zaidi kuhusu huduma zenu."), "_blank");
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
  for (let i = 0; i < 14; i++) {
    const b = document.createElement("span"), s = 12 + Math.random() * 34;
    b.className = "bubble";
    b.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() * 100}%;` +
      `--dx:${(Math.random() - .5) * 120}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 14}s`;
    box.appendChild(b);
  }
}

/* main.js — bosh sahifaning barcha interaktivligi */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const t = (k) => (window.i18n ? window.i18n.t(k) : k);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Toast (kichik xabar) ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 3200);
  }

  /* ---------- Rasmlar: fayl bor bo'lsa ko'rsatamiz, yo'q bo'lsa gradient qoladi ---------- */
  $$(".img-slot[data-img]").forEach((slot) => {
    const url = "assets/images/" + slot.dataset.img;
    const img = new Image();
    img.onload = () => { slot.style.backgroundImage = 'url("' + url + '")'; slot.classList.add("has-img"); };
    img.src = url; // topilmasa hech narsa bo'lmaydi (xato chiqmaydi)
  });

  /* ---------- Header: skroll, progress, menyu ---------- */
  const header = $("#header"), progress = $("#scrollProgress");
  function onScroll() {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("is-scrolled", y > 30);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger"), nav = $("#nav");
  function closeNav() { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $$(".nav__link").forEach((a) => a.addEventListener("click", closeNav));

  // Qaysi bo'limda ekanimizni menyuda belgilash
  const links = $$(".nav__link");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((l) => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });

  /* ---------- Til tanlash ---------- */
  const lang = $("#lang"), langBtn = $("#langBtn");
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = lang.classList.toggle("is-open");
    langBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", () => { lang.classList.remove("is-open"); langBtn.setAttribute("aria-expanded", "false"); });
  $$("#langMenu [data-lang]").forEach((b) => b.addEventListener("click", () => window.i18n.setLang(b.dataset.lang)));

  /* ---------- Paydo bo'lish animatsiyasi (reveal) ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => {
    // bir guruhdagi elementlar ketma-ket chiqishi uchun kichik kechikish
    const idx = Array.from(el.parentElement.children).indexOf(el);
    if (!el.closest(".hero")) el.style.setProperty("--d", Math.min(idx, 6) * 0.08 + "s");
    io.observe(el);
  });

  /* ---------- Raqamlar sanash animatsiyasi ---------- */
  const counters = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      counters.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
      if (reduced) { el.textContent = end + suf; return; }
      const t0 = performance.now(), dur = 1800;
      (function tick(now) {
        const p = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased) + suf;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => counters.observe(el));

  /* ---------- Tugma effektlari: ripple + magnit ---------- */
  $$(".btn").forEach((btn) => {
    btn.addEventListener("pointerdown", (e) => {
      const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height);
      const s = document.createElement("span");
      s.className = "ripple";
      s.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + (e.clientX - r.left - size / 2) + "px;top:" + (e.clientY - r.top - size / 2) + "px";
      btn.appendChild(s);
      setTimeout(() => s.remove(), 700);
    });
    if (!reduced && matchMedia("(hover: hover)").matches) {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.translate = (e.clientX - r.left - r.width / 2) * 0.12 + "px " + (e.clientY - r.top - r.height / 2) * 0.18 + "px";
      });
      btn.addEventListener("pointerleave", () => { btn.style.translate = ""; });
    }
  });

  /* ---------- 3D "tilt" kartalar ---------- */
  if (!reduced && matchMedia("(hover: hover)").matches) {
    $$(".tilt").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(700px) rotateX(" + -y * 9 + "deg) rotateY(" + x * 9 + "deg) translateY(-6px)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------- Hero parallax ---------- */
  const heroBg = $(".hero__bg");
  if (!reduced) {
    addEventListener("scroll", () => {
      if (scrollY < innerHeight * 1.2) heroBg.style.translate = "0 " + scrollY * 0.25 + "px";
    }, { passive: true });
  }

  /* ---------- Hali tayyor bo'lmagan bo'limlar (halol xabar) ---------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-soon]");
    if (el) toast(t("toast.soon"));
  });

  /* ---------- AI dizayner: rasm yuklash (haqiqiy) ---------- */
  const dz = $("#dropzone"), file = $("#roomFile"), prev = $("#preview"), empty = $("#dropEmpty");
  const status = $("#aiStatus");
  let hasPhoto = false;

  function showFile(f) {
    if (!f) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) { setStatus(t("ai.errType"), true); return; }
    if (f.size > 8 * 1024 * 1024) { setStatus(t("ai.errSize"), true); return; }
    const reader = new FileReader();
    reader.onload = () => { prev.src = reader.result; prev.hidden = false; empty.hidden = true; hasPhoto = true; setStatus(""); };
    reader.readAsDataURL(f);
  }
  function setStatus(msg, err) { status.textContent = msg; status.classList.toggle("is-error", !!err); }
  file.addEventListener("change", () => showFile(file.files[0]));
  ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add("is-over"); }));
  ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove("is-over"); }));
  dz.addEventListener("drop", (e) => showFile(e.dataTransfer.files[0]));

  $("#swatches").addEventListener("click", (e) => {
    const s = e.target.closest(".swatch"); if (!s) return;
    $$(".swatch").forEach((x) => x.classList.toggle("is-active", x === s));
  });

  // MUHIM: Haqiqiy AI API hali ulanmagan (5-bosqichda ulanadi). Soxta natija ko'rsatmaymiz.
  const genBtn = $("#generateBtn");
  genBtn.addEventListener("click", () => {
    if (!hasPhoto) { setStatus(t("ai.errNoPhoto"), true); return; }
    genBtn.classList.add("is-loading");
    setStatus("");
    setTimeout(() => { genBtn.classList.remove("is-loading"); setStatus(t("ai.notConnected")); }, 1100);
  });

  /* ---------- Ranglar psixologiyasi ---------- */
  const palette = $("#palette"), info = $("#paletteInfo"), cName = $("#colorName"), cDesc = $("#colorDesc");
  let activeColor = "beige";
  function renderColor() {
    cName.textContent = t("color." + activeColor + ".n");
    cDesc.textContent = t("color." + activeColor + ".d");
  }
  palette.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip"); if (!chip) return;
    activeColor = chip.dataset.color;
    $$(".chip").forEach((c) => c.classList.toggle("is-active", c === chip));
    info.classList.remove("swap"); void info.offsetWidth; info.classList.add("swap");
    renderColor();
  });
  document.addEventListener("langchange", renderColor);

  /* ---------- Galereya filtri ---------- */
  const filtersEl = $("#filters");
  if (filtersEl) filtersEl.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill"); if (!pill) return;
    $$(".pill").forEach((p) => p.classList.toggle("is-active", p === pill));
    const f = pill.dataset.filter;
    $$(".g-item").forEach((item) => {
      const show = f === "all" || item.dataset.cat === f;
      if (show) { item.classList.remove("is-hidden"); requestAnimationFrame(() => item.classList.remove("is-fade")); }
      else { item.classList.add("is-fade"); setTimeout(() => { if (item.classList.contains("is-fade")) item.classList.add("is-hidden"); }, 400); }
    });
  });

  /* ---------- Obuna formasi ---------- */
  const form = $("#subscribeForm"), msg = $("#subMsg"), email = $("#subEmail");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    msg.classList.toggle("is-error", !ok);
    // Baza hali ulanmagan: email saqlanmaydi. Foydalanuvchiga buni halol aytamiz.
    msg.textContent = ok ? t("community.demo") : t("community.invalid");
    if (ok) form.reset();
  });
})();

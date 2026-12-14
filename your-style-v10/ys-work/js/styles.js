/* styles.js — Dizayn uslublari sahifasi.
   Uslublar ro'yxati shu yerda; MATNLARI esa locales/*.json da (st.<id>.d, st.<id>.f1 ...).
   Yangi uslub qo'shish: STYLES ga bitta qator + locales'ga matnlar + assets/images ga rasm. */
(function () {
  "use strict";
  const STYLES = [
    { id: "modern",       px: 7533755, scene: "living", colors: ["#2b2623", "#c9b79c", "#f1e7d6", "#8a6a4f"] },
    { id: "minimalism",   px: 7587368, scene: "light",  colors: ["#f4f1ec", "#d9d4cc", "#8d8880", "#2b2623"] },
    { id: "scandinavian", px: 9565782, scene: "cream",  colors: ["#f6f3ee", "#d8cfc2", "#9fb3a8", "#b98d63"] },
    { id: "classic",      px: 29021436, scene: "warm",   colors: ["#4a2f22", "#b9985a", "#efe3cc", "#6b2d2d"] },
    { id: "industrial",   px: 29252604, scene: "dusk",   colors: ["#2f2f2f", "#6b6b6b", "#b5651d", "#d9d4cc"] },
    { id: "japandi",      px: 8251293, scene: "wood",   colors: ["#e9e1d3", "#b5a58c", "#6f7d62", "#3b3028"] },
    { id: "contemporary", px: 39134570, scene: "light",  colors: ["#ece7df", "#bfb5a5", "#3b3b3b", "#c9a27a"] },
    { id: "gothic",       px: 38924068, scene: "dusk",   colors: ["#1b1618", "#4a1e2a", "#7a6a58", "#b9a47a"] },
    { id: "artdeco",      px: 36601407, scene: "warm",   colors: ["#14352f", "#c9a24a", "#f1e7d6", "#1a1a1a"] }
  ];

  const YS = window.YS, $ = (s) => document.querySelector(s);
  const t = (k) => (window.i18n ? window.i18n.t(k) : k);
  const grid = $("#styleGrid"), modal = $("#styleModal");
  let current = null, lastFocus = null;

  /* ---- Kartalarni yaratish (matn data-i18n orqali tarjima qilinadi) ---- */
  STYLES.forEach((s) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "style-tile reveal-card";
    el.dataset.id = s.id;
    el.innerHTML =
      '<div class="img-slot" data-scene="' + s.scene + '"></div>' +
      '<div class="style-tile__body">' +
        '<h2 data-i18n="styles.' + s.id + '"></h2>' +
        '<p data-i18n="st.' + s.id + '.d"></p>' +
        '<div class="swatch-row">' + s.colors.map((c) => '<i style="--c:' + c + '"></i>').join("") + "</div>" +
        '<span class="style-tile__more" data-i18n="stylespage.more">Details</span>' +
      "</div>";
    el.addEventListener("click", () => openModal(s));
    grid.appendChild(el);

    // Rasm fayli bo'lsa ko'rsatamiz, bo'lmasa gradient qoladi
    const slot = el.querySelector(".img-slot"), img = new Image(), url = YS.px(s.px, 900);
    img.onload = () => { slot.style.backgroundImage = 'url("' + url + '")'; slot.classList.add("has-img"); };
    img.src = url;
  });

  /* ---- Oyna ---- */
  function fill(s) {
    $("#mTitle").textContent = t("styles." + s.id);
    $("#mDesc").textContent = t("st." + s.id + ".d");
    $("#mMaterials").textContent = t("st." + s.id + ".m");
    $("#mFeatures").innerHTML = "";
    ["f1", "f2", "f3"].forEach((k) => { const li = document.createElement("li"); li.textContent = t("st." + s.id + "." + k); $("#mFeatures").appendChild(li); });
    $("#mColors").innerHTML = s.colors.map((c) => '<i style="--c:' + c + '" title="' + c + '"></i>').join("");
  }
  function openModal(s) {
    current = s; lastFocus = document.activeElement; fill(s);
    const img = $("#mImg"), src = grid.querySelector('[data-id="' + s.id + '"] .img-slot');
    img.dataset.scene = s.scene;
    img.style.backgroundImage = src.style.backgroundImage;
    img.classList.toggle("has-img", src.classList.contains("has-img"));
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
  }
  function closeModal() {
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; current = null;
    if (lastFocus) lastFocus.focus();
  }
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && current) closeModal(); });
  // Oyna ochiq paytda til almashsa, matn ham yangilansin
  document.addEventListener("langchange", () => { if (current) fill(current); });
})();

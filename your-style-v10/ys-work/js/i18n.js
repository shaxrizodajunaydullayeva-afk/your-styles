/* i18n.js — 3 tilli tizim (uz / ru / en)
   Qanday ishlaydi:
   - HTML'dagi data-i18n="kalit" belgisi matnni locales/xx.json dan oladi
   - data-i18n-html  : matn ichida <em> kabi teg bo'lsa
   - data-i18n-ph    : input placeholder uchun
   - Tanlangan til brauzerda (localStorage) eslab qolinadi
*/
(function () {
  const SUPPORTED = ["uz", "ru", "en"];
  const DEFAULT = "uz";
  let dict = {};

  function detect() {
    const url = new URLSearchParams(location.search).get("lang");
    if (SUPPORTED.includes(url)) return url;
    try {
      const saved = localStorage.getItem("ys-lang");
      if (SUPPORTED.includes(saved)) return saved;
    } catch (e) { /* localStorage yopiq bo'lishi mumkin */ }
    const nav = (navigator.language || "").slice(0, 2);
    return SUPPORTED.includes(nav) ? nav : DEFAULT;
  }

  // Kalit bo'yicha tarjimani olish. Topilmasa — kalitning o'zi qaytadi (xatoni darrov ko'rish uchun)
  function t(key) { return dict[key] !== undefined ? dict[key] : key; }

  function apply() {
    document.querySelectorAll("[data-i18n]").forEach(el => { if (dict[el.dataset.i18n] !== undefined) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { if (dict[el.dataset.i18nHtml] !== undefined) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { if (dict[el.dataset.i18nPh] !== undefined) el.placeholder = dict[el.dataset.i18nPh]; });
  }

  async function setLang(lang) {
    if (!SUPPORTED.includes(lang)) lang = DEFAULT;
    document.documentElement.lang = lang;
    try {
      const res = await fetch("locales/" + lang + ".json");
      if (!res.ok) throw new Error("HTTP " + res.status);
      dict = await res.json();
    } catch (err) {
      console.error("[i18n] Tarjima fayli yuklanmadi:", err);
      return; // sahifadagi standart (inglizcha) matn qoladi
    }
    document.documentElement.lang = lang;
    document.title = dict[document.body.dataset.titleKey || "meta.title"] || document.title;
    try { localStorage.setItem("ys-lang", lang); } catch (e) {}
    apply();
    const cur = document.getElementById("langCurrent");
    if (cur) cur.textContent = lang.toUpperCase();
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("is-active", b.dataset.lang === lang));
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  window.i18n = { t, setLang, apply, current: () => document.documentElement.lang };
  setLang(detect());
})();

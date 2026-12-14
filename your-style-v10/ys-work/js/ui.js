/* ui.js — barcha sahifalar uchun umumiy yordamchilar va KARTA yasovchilar.
   Rasm manbai: Pexels (https://www.pexels.com). Pexels rasm manzili shunday quriladi:
   https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg
   Shuning uchun ma'lumot fayllarida faqat rasm RAQAMI (ID) saqlanadi. Rasmni almashtirish = raqamni almashtirish.
   Rasm yuklanmasa, avtomatik chiroyli zaxira rasm (fallback) ko'rsatiladi. */
(function () {
  "use strict";
  const YS = (window.YS = window.YS || {});

  /* ---------- Zaxira rasm (internet bo'lmasa ham ko'rinadi) ---------- */
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#6a4a32'/><stop offset='1' stop-color='#1c1511'/></linearGradient></defs>" +
    "<rect width='800' height='600' fill='url(#g)'/>" +
    "<g fill='none' stroke='#d8a878' stroke-opacity='.55' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'>" +
    "<path d='M300 340h200v-60a30 30 0 0 0-30-30H330a30 30 0 0 0-30 30z'/><path d='M280 340h240v50H280zM310 390v24M490 390v24'/></g></svg>";
  const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(svg);

  YS.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  YS.q = (name) => new URLSearchParams(location.search).get(name);
  YS.px = (id, w) => "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + (w || 900);
  YS.pxPage = (id) => "https://www.pexels.com/photo/" + id + "/";
  YS.ytThumb = (vid) => "https://img.youtube.com/vi/" + vid + "/hqdefault.jpg";
  YS.imgFail = (el) => { el.onerror = null; el.src = FALLBACK; el.classList.add("is-fallback"); };
  YS.img = (id, alt, w, cls) =>
    '<img class="' + (cls || "") + '" src="' + YS.px(id, w) + '" alt="' + YS.esc(alt || "") + '" loading="lazy" decoding="async" onerror="YS.imgFail(this)">';
  YS.thumb = (vid, alt) =>
    '<img src="' + YS.ytThumb(vid) + '" alt="' + YS.esc(alt || "") + '" loading="lazy" decoding="async" onerror="YS.imgFail(this)">';

  YS.words = (blocks) => blocks.reduce((n, b) => n + String(b.p || b.h || (b.ul || []).join(" ")).split(/\s+/).length, 0);
  YS.readTime = (blocks) => Math.max(1, Math.round(YS.words(blocks) / 200));
  YS.fmtDate = (iso) => {
    const lang = (window.i18n && window.i18n.current()) || "en";
    try { return new Date(iso + "T12:00:00").toLocaleDateString({ uz: "uz-UZ", ru: "ru-RU", en: "en-GB" }[lang] || "en-GB", { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return iso; }
  };
  /* ---------- Tarjima (uz/ru): ma'lumot fayllari inglizcha, tarjimalar js/data/tr-uz.js va tr-ru.js da ---------- */
  YS.lang = () => (window.i18n && window.i18n.current && window.i18n.current()) || "en";
  const TR = () => (YS.tr && YS.tr[YS.lang()]) || null;
  YS.loc = (kind, item) => { const t = TR(), x = t && t[kind] && t[kind][item.id]; return x ? Object.assign({}, item, x) : item; };
  YS.locAt = (kind, i, item) => { const t = TR(), x = t && t[kind] && t[kind][i]; return x ? Object.assign({}, item, x) : item; };
  YS.cat = (c) => { const t = TR(); return (t && t.cats && t.cats[c]) || c; };
  YS.byId = (list, id) => list.find((x) => x.id === id);
  YS.pick = (list, ids) => ids.map((id) => YS.byId(list, id)).filter(Boolean);

  /* ---------- Karta yasovchilar (hamma joyda bir xil ko'rinish) ---------- */
  YS.cards = {
    gallery(g) {
      g = YS.loc("gallery", g);
      return '<a class="g-card reveal" href="gallery-item.html?id=' + g.id + '" data-style="' + g.style + '">' +
        '<div class="g-card__media">' + YS.img(g.px, g.title, 800) + "</div>" +
        '<div class="g-card__body"><span class="tag" data-i18n="cat.' + g.style + '"></span><h3>' + YS.esc(g.title) + "</h3></div></a>";
    },
    article(a) {
      a = YS.loc("articles", a);
      return '<a class="m-card reveal" href="article.html?id=' + a.id + '">' +
        '<div class="m-card__media">' + YS.img(a.px, a.title, 800) + "</div>" +
        '<div class="m-card__body"><span class="tag">' + YS.esc(YS.cat(a.category)) + " · " + YS.readTime(a.body) + ' <span data-i18n="ui.minRead">min read</span></span>' +
        "<h3>" + YS.esc(a.title) + "</h3><p>" + YS.esc(a.summary) + "</p></div></a>";
    },
    video(v) {
      v = YS.loc("videos", v);
      return '<a class="m-card reveal" href="video.html?id=' + v.id + '">' +
        '<div class="m-card__media m-card__media--video">' + YS.thumb(v.yt, v.title) + '<span class="play" aria-hidden="true"></span></div>' +
        '<div class="m-card__body"><span class="tag">' + YS.esc(YS.cat(v.category)) + "</span><h3>" + YS.esc(v.title) + "</h3><p>" + YS.esc(v.summary) + "</p></div></a>";
    },
    news(n) {
      n = YS.loc("news", n);
      return '<a class="m-card reveal" href="news-post.html?id=' + n.id + '">' +
        '<div class="m-card__media">' + YS.img(n.px, n.title, 800) + '<span class="sample-badge" data-i18n="ui.sample">Sample editorial</span></div>' +
        '<div class="m-card__body"><span class="tag">' + YS.esc(YS.cat(n.category)) + " · " + YS.fmtDate(n.date) + "</span><h3>" + YS.esc(n.title) + "</h3><p>" + YS.esc(n.summary) + "</p></div></a>";
    }
  };

  /* Skrollda paydo bo'lish animatsiyasi (dinamik yaratilgan kartalar uchun ham) */
  let io = null;
  YS.reveal = () => {
    const els = document.querySelectorAll(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("is-in")); return; }
    io = io || new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    els.forEach((e, i) => { e.style.setProperty("--d", Math.min(i % 6, 5) * 0.07 + "s"); io.observe(e); });
  };

  /* Sahifa sarlavhasi (tafsilot sahifalari uchun, til almashganda ham) */
  YS.setTitle = (text) => {
    YS._title = text; document.title = text + " — Your Style";
    if (!YS._titleBound) { YS._titleBound = true; document.addEventListener("langchange", () => { document.title = YS._title + " — Your Style"; }); }
  };
  YS.notFound = (container) => {
    container.innerHTML = '<div class="empty"><p data-i18n="ui.notFound">We could not find this page.</p><a class="btn btn--primary btn--sm" href="index.html"><span data-i18n="auth.back">Back to home</span></a></div>';
  };
})();

/* home.js — bosh sahifadagi ma'lumotli bo'limlarni to'ldiradi:
   Featured categories, Featured designs, Trending, Popular articles, Latest videos, Latest news.
   Ma'lumotlar js/data/*.js fayllaridan olinadi. Bu fayl main.js dan OLDIN yuklanadi. */
(function () {
  "use strict";
  const YS = window.YS, $ = (s) => document.querySelector(s);
  const STYLE_KEYS = ["royal", "modern", "minimalist", "scandinavian", "luxury", "classic", "japandi", "industrial", "bohemian"];

  /* Rasm joylari (data-px): Pexels rasmi yuklansa ko'rsatiladi, aks holda gradient qoladi */
  document.querySelectorAll(".img-slot[data-px]").forEach((slot) => {
    const url = YS.px(slot.dataset.px, slot.classList.contains("hero__bg") ? 1920 : 1000), img = new Image();
    img.onload = () => { slot.style.backgroundImage = 'url("' + url + '")'; slot.classList.add("has-img"); };
    img.src = url;
  });

  const put = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

  function render() {
  put("#homeCats", STYLE_KEYS.map((k) => {
    const first = YS.gallery.find((g) => g.style === k);
    return '<a class="cat-chip reveal" href="gallery.html?style=' + k + '"><span class="cat-chip__img">' + YS.img(first.px, "", 300) +
      '</span><span class="cat-chip__name" data-i18n="cat.' + k + '"></span></a>';
  }).join(""));

  put("#homeFeatured", YS.gallery.filter((g) => g.featured).slice(0, 8).map(YS.cards.gallery).join(""));
  put("#homeTrending", YS.gallery.filter((g) => g.trending).slice(0, 6).map(YS.cards.gallery).join(""));
  put("#homeArticles", YS.articles.filter((a) => a.popular).slice(0, 3).map(YS.cards.article).join(""));
  put("#homeVideos", YS.pick(YS.videos, ["inside-luxury-mansion-tour", "psychology-of-color-home", "dramatic-layered-lighting"]).map(YS.cards.video).join(""));
  put("#homeNews", YS.news.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(YS.cards.news).join(""));

  YS.reveal(); if (window.i18n && window.i18n.apply) window.i18n.apply();
  }
  let drawn = false;
  const go = () => { drawn = true; render(); };
  document.addEventListener("langchange", go);
  setTimeout(() => { if (!drawn) go(); }, 2500);

  document.querySelectorAll(".style-card").forEach((c) => c.addEventListener("click", () => { location.href = "styles.html"; }));
})();

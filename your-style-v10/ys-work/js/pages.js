/* pages.js — ro'yxat va tafsilot sahifalarini chizadi (gallery, articles, videos, news, colors).
   Qaysi sahifa ekanini <body data-page="..."> dan biladi. Ma'lumotlar js/data/*.js dan olinadi. */
(function () {
  "use strict";
  const YS = window.YS, $ = (s) => document.querySelector(s);
  const page = document.body.dataset.page;
  const STYLE_KEYS = ["royal", "modern", "minimalist", "scandinavian", "luxury", "classic", "japandi", "industrial", "bohemian"];

  const state = {}; /* tanlangan filtr (til almashganda saqlanadi) */
  function refresh() { YS.reveal(); if (window.i18n && window.i18n.apply) window.i18n.apply(); }

  /* Filtr tugmalari: items = [{key, label?, i18n?}] */
  function filters(el, items, active, onPick) {
    el.innerHTML = items.map((it) =>
      '<button type="button" class="pill' + (it.key === active ? " is-active" : "") + '" data-k="' + YS.esc(it.key) + '"' +
      (it.i18n ? ' data-i18n="' + it.i18n + '"' : "") + ">" + (it.i18n ? "" : YS.esc(it.label)) + "</button>").join("");
    el.onclick = (e) => {
      const b = e.target.closest(".pill"); if (!b) return;
      el.querySelectorAll(".pill").forEach((p) => p.classList.toggle("is-active", p === b));
      state[page] = b.dataset.k;
      onPick(b.dataset.k);
    };
  }
  function related(list, current, make, n) {
    return list.filter((x) => x.id !== current.id).slice(0, n || 3).map(make).join("");
  }
  const back = (href, key, text) => '<a class="back-link" href="' + href + '">← <span data-i18n="' + key + '">' + text + "</span></a>";

  const pages = {
    /* ---------- Galereya ---------- */
    gallery() {
      const grid = $("#grid"), start = state.gallery || (STYLE_KEYS.includes(YS.q("style")) ? YS.q("style") : "all");
      state.gallery = start;
      const draw = (k) => { grid.innerHTML = YS.gallery.filter((g) => k === "all" || g.style === k).map(YS.cards.gallery).join(""); refresh(); };
      filters($("#filters"), [{ key: "all", i18n: "ui.all" }].concat(STYLE_KEYS.map((k) => ({ key: k, i18n: "cat." + k }))), start, draw);
      draw(start);
    },
    "gallery-item"() {
      const g0 = YS.byId(YS.gallery, YS.q("id")), box = $("#detail");
      if (!g0) return YS.notFound(box);
      const g = YS.loc("gallery", g0);
      YS.setTitle(g.title);
      box.innerHTML = back("gallery.html", "ui.backGallery", "Back to gallery") +
        '<div class="detail__media">' + YS.img(g.px, g.title, 1600) + "</div>" +
        '<div class="detail__head"><span class="tag" data-i18n="cat.' + g.style + '"></span> <span class="tag tag--muted" data-i18n="room.' + g.room + '"></span>' +
        "<h1>" + YS.esc(g.title) + "</h1><p class=\"lead\">" + YS.esc(g.desc) + "</p>" +
        '<div class="detail__actions"><a class="btn btn--primary btn--sm" href="index.html#ai"><span data-i18n="stylespage.try">Try this style with AI</span></a>' +
        '<a class="btn btn--ghost btn--sm" href="gallery.html?style=' + g.style + '"><span data-i18n="ui.moreStyle">More in this style</span></a></div>' +
        '<p class="credit"><span data-i18n="ui.photo">Photo from Pexels</span> · <a href="' + YS.pxPage(g.px) + '" target="_blank" rel="noopener noreferrer">pexels.com</a></p></div>' +
        '<h2 class="detail__sub" data-i18n="ui.related">You may also like</h2><div class="grid grid--3">' +
        YS.gallery.filter((x) => x.id !== g.id && x.style === g.style).concat(YS.gallery.filter((x) => x.style !== g.style)).slice(0, 3).map(YS.cards.gallery).join("") + "</div>";
      refresh();
    },

    /* ---------- Maqolalar ---------- */
    articles() {
      const grid = $("#grid"), cats = Array.from(new Set(YS.articles.map((a) => a.category)));
      const draw = (k) => { grid.innerHTML = YS.articles.filter((a) => k === "all" || a.category === k).map(YS.cards.article).join(""); refresh(); };
      filters($("#filters"), [{ key: "all", i18n: "ui.all" }].concat(cats.map((c) => ({ key: c, label: YS.cat(c) }))), state.articles || "all", draw);
      draw(state.articles || "all");
    },
    article() {
      const a0 = YS.byId(YS.articles, YS.q("id")), box = $("#detail");
      if (!a0) return YS.notFound(box);
      const a = YS.loc("articles", a0);
      YS.setTitle(a.title);
      const body = a.body.map((b) => b.h ? "<h2>" + YS.esc(b.h) + "</h2>" : b.ul ? "<ul>" + b.ul.map((i) => "<li>" + YS.esc(i) + "</li>").join("") + "</ul>" : "<p>" + YS.esc(b.p) + "</p>").join("");
      box.innerHTML = back("articles.html", "ui.backArticles", "All articles") +
        '<div class="detail__head"><span class="tag">' + YS.esc(YS.cat(a.category)) + " · " + YS.readTime(a.body) + ' <span data-i18n="ui.minRead">min read</span></span><h1>' + YS.esc(a.title) + '</h1><p class="lead">' + YS.esc(a.summary) + "</p></div>" +
        '<div class="detail__media">' + YS.img(a.px, a.title, 1600) + '</div><article class="prose">' + body + "</article>" +
        '<p class="credit"><span data-i18n="ui.photo">Photo from Pexels</span> · <a href="' + YS.pxPage(a.px) + '" target="_blank" rel="noopener noreferrer">pexels.com</a></p>' +
        '<h2 class="detail__sub" data-i18n="ui.related">You may also like</h2><div class="grid grid--3">' + related(YS.articles, a, YS.cards.article, 3) + "</div>";
      refresh();
    },

    /* ---------- Videolar ---------- */
    videos() {
      const grid = $("#grid"), cats = Array.from(new Set(YS.videos.map((v) => v.category)));
      const draw = (k) => { grid.innerHTML = YS.videos.filter((v) => k === "all" || v.category === k).map(YS.cards.video).join(""); refresh(); };
      filters($("#filters"), [{ key: "all", i18n: "ui.all" }].concat(cats.map((c) => ({ key: c, label: YS.cat(c) }))), state.videos || "all", draw);
      draw(state.videos || "all");
    },
    video() {
      const v0 = YS.byId(YS.videos, YS.q("id")), box = $("#detail");
      if (!v0) return YS.notFound(box);
      const v = YS.loc("videos", v0);
      YS.setTitle(v.title);
      box.innerHTML = back("videos.html", "ui.backVideos", "All videos") +
        '<div class="video-frame" id="vf"><button type="button" class="video-frame__poster" id="vPlay" aria-label="Play">' + YS.thumb(v.yt, v.title) + '<span class="play play--lg" aria-hidden="true"></span></button></div>' +
        '<div class="detail__head"><span class="tag">' + YS.esc(YS.cat(v.category)) + "</span><h1>" + YS.esc(v.title) + '</h1>' +
        (v.title !== v0.title ? '<p class="orig"><span data-i18n="ui.origTitle">Original title</span>: ' + YS.esc(v0.title) + "</p>" : "") + '<p class="lead">' + YS.esc(v.desc) + "</p>" +
        '<div class="detail__actions"><a class="btn btn--ghost btn--sm" href="https://www.youtube.com/watch?v=' + v.yt + '" target="_blank" rel="noopener noreferrer"><span data-i18n="ui.watchYT">Watch on YouTube</span></a></div>' +
        '<p class="credit" data-i18n="ui.videoNote">Video hosted on YouTube. If it does not play here, open it on YouTube.</p></div>' +
        '<h2 class="detail__sub" data-i18n="ui.related">You may also like</h2><div class="grid grid--3">' + related(YS.videos, v, YS.cards.video, 3) + "</div>";
      $("#vPlay").addEventListener("click", () => {
        $("#vf").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.yt + '?autoplay=1&rel=0" title="' + YS.esc(v.title) +
          '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      });
      refresh();
    },

    /* ---------- Yangiliklar (namuna) ---------- */
    news() { $("#grid").innerHTML = YS.news.map(YS.cards.news).join(""); refresh(); },
    "news-post"() {
      const n0 = YS.byId(YS.news, YS.q("id")), box = $("#detail");
      if (!n0) return YS.notFound(box);
      const n = YS.loc("news", n0);
      YS.setTitle(n.title);
      box.innerHTML = back("news.html", "ui.backNews", "All news") +
        '<div class="notice" data-i18n="ui.sampleNote">Sample editorial for demonstration. It is not real news.</div>' +
        '<div class="detail__head"><span class="tag">' + YS.esc(YS.cat(n.category)) + " · " + YS.fmtDate(n.date) + "</span><h1>" + YS.esc(n.title) + '</h1><p class="lead">' + YS.esc(n.summary) + "</p></div>" +
        '<div class="detail__media">' + YS.img(n.px, n.title, 1600) + '</div><article class="prose">' + n.body.map((p) => "<p>" + YS.esc(p) + "</p>").join("") + "</article>" +
        '<p class="credit"><span data-i18n="ui.photo">Photo from Pexels</span> · <a href="' + YS.pxPage(n.px) + '" target="_blank" rel="noopener noreferrer">pexels.com</a></p>' +
        '<h2 class="detail__sub" data-i18n="ui.related">You may also like</h2><div class="grid grid--3">' + related(YS.news, n, YS.cards.news, 3) + "</div>";
      refresh();
    },

    /* ---------- Ranglar ---------- */
    colors() {
      $("#colorGrid").innerHTML = YS.colors.map((c0) => { const c = YS.loc("colors", c0); return 
        '<article class="color-card reveal"><div class="color-card__swatch" style="--c:' + c.hex + '"><span>' + c.hex + "</span></div>" +
        '<div class="color-card__body"><h3>' + YS.esc(c.name) + '</h3><p class="mood">' + YS.esc(c.mood) + "</p><p>" + YS.esc(c.effect) + "</p>" +
        '<dl><dt data-i18n="colorspage.rooms">Best in</dt><dd>' + YS.esc(c.rooms) + '</dd><dt data-i18n="colorspage.pairs">Pairs well with</dt><dd class="mini">' +
        c.pairs.map((h) => '<i style="--c:' + h + '" title="' + h + '"></i>').join("") + '</dd></dl><p class="tip">' + YS.esc(c.tip) + "</p></div></article>"; }).join("");
      $("#paletteGrid").innerHTML = YS.palettes.map((p0, i) => { const p = YS.locAt("palettes", i, p0); return
        '<article class="palette-card reveal"><div class="palette-card__bar">' + p.colors.map((h) => '<i style="--c:' + h + '"></i>').join("") + "</div><h3>" + YS.esc(p.name) + "</h3><p>" + YS.esc(p.note) + "</p></article>"; }).join("");
      $("#tipList").innerHTML = YS.colorTips.map((t0, i) => { const t = YS.locAt("tips", i, t0); return '<li class="reveal"><b>' + (i + 1) + "</b><div><h3>" + YS.esc(t.t) + "</h3><p>" + YS.esc(t.d) + "</p></div></li>"; }).join("");
      refresh();
    }
  };

  /* Sahifa tilga qarab chiziladi; til almashganda qayta chiziladi. i18n yuklanmasa 2.5 s dan keyin baribir chiziladi. */
  if (pages[page]) {
    let drawn = false;
    const go = () => { drawn = true; pages[page](); };
    document.addEventListener("langchange", go);
    setTimeout(() => { if (!drawn) go(); }, 2500);
  }
})();

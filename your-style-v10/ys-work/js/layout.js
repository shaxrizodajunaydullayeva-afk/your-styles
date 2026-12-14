/* layout.js — ichki sahifalar uchun UMUMIY header va footer.
   Har sahifada <div id="site-header"></div> va <div id="site-footer"></div> qo'yiladi,
   bu fayl ularni to'ldiradi. Shunda header/footer o'zgarsa, faqat shu yerni tahrirlaymiz.
   Tartib muhim: bu fayl i18n.js dan OLDIN yuklanishi kerak (tarjima tayyor elementlarga qo'llansin). */
(function () {
  "use strict";
  const here = location.pathname.split("/").pop() || "index.html";
  const active = (file) => (here === file ? " is-active" : "");

  let inWorkspace = false;
  try { inWorkspace = sessionStorage.getItem("ys-workspace") === "1"; } catch (e) {}
  if (inWorkspace) {
    const icons = {
      home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
      ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/>',
      styles: '<path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6"/>',
      colors: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="15.5" cy="10" r="1.2"/>',
      gallery: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-4 4 3 3-2 6 4"/>',
      furniture: '<path d="M5 12V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M3 12a2 2 0 0 1 2 2v4h14v-4a2 2 0 0 1 4 0v4H1v-4a2 2 0 0 1 2-2z"/>',
      book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>',
      news: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h4"/>',
      video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
      community: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5M15 15c3 0 6 1.4 6 4"/>',
      planner: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h8v11M11 14h10"/>',
      mood: '<rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/>',
      calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2"/>'
    };
    const navItems = [
      ["nav.home", "app.html", "home"], ["nav.ai", "ai.html", "ai"], ["nav.styles", "styles.html", "styles"],
      ["nav.colors", "colors.html", "colors"], ["nav.gallery", "gallery.html", "gallery"], ["nav.furniture", "app.html#feature-furniture", "furniture"],
      ["nav.encyclopedia", "articles.html", "book"], ["nav.news", "news.html", "news"], ["nav.videos", "videos.html", "video"],
      ["nav.community", "app.html#feature-community", "community"], ["nav.planner", "app.html#feature-planner", "planner"], ["nav.moodboard", "app.html#feature-moodboard", "mood"],
      ["nav.calculator", "app.html#feature-budget", "calc"]
    ];
    const icon = (key) => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[key] + "</svg>";
    const isActive = (file) => here === file ||
      (file === "gallery.html" && here === "gallery-item.html") ||
      (file === "articles.html" && here === "article.html") ||
      (file === "news.html" && here === "news-post.html") ||
      (file === "videos.html" && here === "video.html");
    const app = document.createElement("div");
    app.className = "app";
    app.innerHTML = '<aside class="side" id="side" aria-label="Main">' +
      '<a href="app.html" class="logo side__logo" aria-label="Your Style"><span class="logo__mark">Y</span><span class="logo__text">Your Style</span></a>' +
      '<nav class="side__nav" id="sideNav">' + navItems.map((item) => '<a href="' + item[1] + '" class="side__link' + (isActive(item[1]) ? " is-active" : "") + '"' + (item[3] ? ' data-soon' : "") + '>' + icon(item[2]) + '<span data-i18n="' + item[0] + '"></span>' + (item[3] ? '<em class="chip-soon" data-i18n="app.soonShort"></em>' : "") + "</a>").join("") +
      '<div class="premium"><h4 data-i18n="app.premium">Upgrade to Premium</h4><p data-i18n="app.premiumText">Unlock more features</p><button type="button" class="btn btn--primary btn--sm" data-soon data-i18n="app.soon">Coming soon</button></div></aside>' +
      '<div class="side-backdrop" id="sideBackdrop"></div><div class="main"><header class="top">' +
      '<button type="button" class="top__burger" id="sideBtn" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<nav class="top__nav" aria-label="Quick"><a href="app.html" data-i18n="nav.home">Home</a><a href="styles.html" data-i18n="nav.styles">Styles</a><a href="colors.html" data-i18n="nav.colors">Colors</a><a href="gallery.html" data-i18n="nav.gallery">Inspiration</a><a href="news.html" data-i18n="nav.news">News</a><a href="videos.html" data-i18n="nav.videos">Videos</a></nav>' +
      '<div class="lang" id="lang"><button class="lang__btn" id="langBtn" aria-haspopup="true" aria-expanded="false"><span id="langCurrent">UZ</span><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button><ul class="lang__menu" id="langMenu"><li><button data-lang="uz">O‘zbekcha</button></li><li><button data-lang="ru">Русский</button></li><li><button data-lang="en">English</button></li></ul></div>' +
      '<a href="profile.html" class="avatar" id="avatar" aria-label="Profile" title="Profile">?</a></header></div>';
    const content = document.querySelector("main");
    document.body.classList.add("app-body", "app-workspace");
    if (content) {
      content.classList.add("content");
      app.querySelector(".main").appendChild(content);
    }
    document.querySelectorAll("#site-header, #site-footer, .auth-top").forEach((el) => el.remove());
    document.body.prepend(app);
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.id = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);

    const sideBtn = document.getElementById("sideBtn"), side = document.getElementById("side");
    const setSide = (open) => { document.body.classList.toggle("side-open", open); sideBtn.setAttribute("aria-expanded", String(open)); };
    sideBtn.addEventListener("click", () => setSide(!document.body.classList.contains("side-open")));
    document.getElementById("sideBackdrop").addEventListener("click", () => setSide(false));
    side.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link) setSide(false);
      const soon = event.target.closest("[data-soon]");
      if (soon) { event.preventDefault(); const notice = document.getElementById("toast"); notice.textContent = window.i18n ? window.i18n.t("toast.soon") : "Coming soon"; notice.classList.add("is-show"); setTimeout(() => notice.classList.remove("is-show"), 2600); }
    });
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (href && /^index\.html(?:#.*)?$/.test(href)) { event.preventDefault(); location.href = href.includes("#ai") ? "ai.html" : "app.html"; }
    });
    const lang = document.getElementById("lang"), langBtn = document.getElementById("langBtn");
    langBtn.addEventListener("click", (event) => { event.stopPropagation(); const open = lang.classList.toggle("is-open"); langBtn.setAttribute("aria-expanded", String(open)); });
    document.addEventListener("click", () => { lang.classList.remove("is-open"); langBtn.setAttribute("aria-expanded", "false"); });
    document.querySelectorAll("#langMenu [data-lang]").forEach((button) => button.addEventListener("click", () => window.i18n.setLang(button.dataset.lang)));
    document.addEventListener("pointerdown", (event) => {
      const button = event.target.closest(".btn");
      if (!button) return;
      const rect = button.getBoundingClientRect(), size = Math.max(rect.width, rect.height), ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + (event.clientX - rect.left - size / 2) + "px;top:" + (event.clientY - rect.top - size / 2) + "px";
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
    return;
  }

  const header = `
  <header class="header is-scrolled" id="header">
    <div class="container header__inner">
      <a href="index.html" class="logo" aria-label="Your Style"><span class="logo__mark">Y</span><span class="logo__text">Your Style</span></a>
      <nav class="nav" id="nav" aria-label="Main">
        <a href="index.html#ai" class="nav__link" data-i18n="nav.ai">AI Designer</a>
        <a href="styles.html" class="nav__link${active("styles.html")}" data-i18n="nav.styles">Styles</a>
        <a href="gallery.html" class="nav__link${active("gallery.html") || active("gallery-item.html")}" data-i18n="nav.gallery">Inspiration</a>
        <a href="articles.html" class="nav__link${active("articles.html") || active("article.html")}" data-i18n="nav.articles">Articles</a>
        <a href="videos.html" class="nav__link${active("videos.html") || active("video.html")}" data-i18n="nav.videos">Videos</a>
        <a href="colors.html" class="nav__link${active("colors.html")}" data-i18n="nav.colors">Colors</a>
        <a href="news.html" class="nav__link${active("news.html") || active("news-post.html")}" data-i18n="nav.news">News</a>
        <a href="index.html#community" class="nav__link" data-i18n="nav.community">Community</a>
        <a href="login.html" class="nav__link nav__auth" data-i18n="nav.login">Log in</a>
      </nav>
      <div class="header__actions">
        <div class="lang" id="lang">
          <button class="lang__btn" id="langBtn" aria-haspopup="true" aria-expanded="false"><span id="langCurrent">UZ</span>
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
          <ul class="lang__menu" id="langMenu">
            <li><button data-lang="uz">O‘zbekcha</button></li><li><button data-lang="ru">Русский</button></li><li><button data-lang="en">English</button></li>
          </ul>
        </div>
        <a href="login.html" class="header__login" data-i18n="nav.login">Log in</a>
        <a href="register.html" class="btn btn--primary btn--sm header__cta" data-i18n="nav.getStarted">Get Started</a>
        <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="footer">
    <div class="container footer__grid">
      <div><a href="index.html" class="logo"><span class="logo__mark">Y</span><span class="logo__text">Your Style</span></a>
        <p class="footer__tag" data-i18n="footer.tag">Design. Inspire. Live Better.</p></div>
      <div><h4 data-i18n="footer.links">Quick Links</h4>
        <a href="index.html" data-i18n="nav.home">Home</a><a href="index.html#ai" data-i18n="nav.ai">AI Designer</a>
        <a href="styles.html" data-i18n="nav.styles">Styles</a><a href="gallery.html" data-i18n="nav.gallery">Inspiration</a></div>
      <div><h4 data-i18n="footer.resources">Resources</h4>
        <a href="news.html" data-i18n="nav.news">News</a><a href="articles.html" data-i18n="nav.articles">Articles</a><a href="videos.html" data-i18n="nav.videos">Videos</a><a href="colors.html" data-i18n="nav.colors">Colors</a></div>
      <div><h4 data-i18n="footer.support">Support</h4>
        <button type="button" class="linklike" data-soon data-i18n="footer.faq">FAQ</button>
        <button type="button" class="linklike" data-soon data-i18n="footer.privacy">Privacy Policy</button>
        <button type="button" class="linklike" data-soon data-i18n="footer.terms">Terms of Service</button></div>
    </div>
    <p class="footer__copy">© 2026 Your Style. <span data-i18n="footer.rights">All rights reserved.</span></p>
  </footer>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  const h = document.getElementById("site-header"), f = document.getElementById("site-footer");
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  /* ---- Header ishlashi: til menyusi, burger, "tez orada" xabari ---- */
  const $ = (s) => document.querySelector(s);
  const lang = $("#lang"), langBtn = $("#langBtn"), burger = $("#burger"), nav = $("#nav"), toastEl = $("#toast");
  let timer;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-show"); clearTimeout(timer); timer = setTimeout(() => toastEl.classList.remove("is-show"), 3200); }

  langBtn.addEventListener("click", (e) => { e.stopPropagation(); const o = lang.classList.toggle("is-open"); langBtn.setAttribute("aria-expanded", String(o)); });
  document.addEventListener("click", (e) => {
    lang.classList.remove("is-open");
    const soon = e.target.closest("[data-soon]");
    if (soon) toast(window.i18n ? window.i18n.t("toast.soon") : "Coming soon");
  });
  document.querySelectorAll("#langMenu [data-lang]").forEach((b) => b.addEventListener("click", () => window.i18n.setLang(b.dataset.lang)));
  burger.addEventListener("click", () => { const o = nav.classList.toggle("is-open"); burger.setAttribute("aria-expanded", String(o)); });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); } });

  // Tugmalar bosilganda to'lqin effekti
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".btn"); if (!btn) return;
    const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height), s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + (e.clientX - r.left - size / 2) + "px;top:" + (e.clientY - r.top - size / 2) + "px";
    btn.appendChild(s); setTimeout(() => s.remove(), 700);
  });
})();

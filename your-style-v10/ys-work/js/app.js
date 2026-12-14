/* app.js — authenticated dashboard, workspace navigation, search and user-owned browser data. */
(function () {
  "use strict";
  const YS = window.YS, $ = (selector) => document.querySelector(selector), t = (key) => (window.i18n ? window.i18n.t(key) : key);
  const icon = (path) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg>";
  const I = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    styles: '<path d="M4 20V10l8-6 8 6v10"/><path d="M9 20v-6h6v6"/>',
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
  const NAV = [
    ["nav.home", "app.html", "home"], ["nav.ai", "ai.html", "ai"], ["nav.styles", "styles.html", "styles"], ["nav.colors", "colors.html", "colors"],
    ["nav.gallery", "gallery.html", "gallery"], ["nav.furniture", "#feature-furniture", "furniture"], ["nav.encyclopedia", "articles.html", "book"], ["nav.news", "news.html", "news"],
    ["nav.videos", "videos.html", "video"], ["nav.community", "#feature-community", "community"], ["nav.planner", "#feature-planner", "planner"], ["nav.moodboard", "#feature-moodboard", "mood"], ["nav.calculator", "#feature-budget", "calc"]
  ];
  const STYLES = [["modern", 7533755], ["minimalism", 7587368], ["scandinavian", 9565782], ["classic", 29021436], ["industrial", 29252604], ["japandi", 8251293], ["contemporary", 39134570], ["gothic", 38924068], ["artdeco", 36601407]];
  const INSPIRATION_IDS = ["royal-velvet-lounge", "minimalist-kitchen", "minimal-white-bedroom", "marble-bathroom", "japandi-wood-calm", "industrial-loft-interior"];
  const imageId = (item) => item.id === "marble-bathroom" ? 7031840 : item.px;
  let activeUser = null, userData = null, showAllProjects = false, toastTimer;

  $("#sideNav").innerHTML = NAV.map((item) => '<a href="' + item[1] + '" class="side__link' + (item[1] === "app.html" ? " is-active" : "") + '"' + (item[3] ? " data-soon" : "") + ">" + icon(I[item[2]]) + '<span data-i18n="' + item[0] + '"></span>' + (item[3] ? '<em class="chip-soon" data-i18n="app.soonShort"></em>' : "") + "</a>").join("");

  const sideBtn = $("#sideBtn"), side = $("#side");
  const setSide = (open) => { document.body.classList.toggle("side-open", open); sideBtn.setAttribute("aria-expanded", String(open)); };
  sideBtn.addEventListener("click", () => setSide(!document.body.classList.contains("side-open")));
  $("#sideBackdrop").addEventListener("click", () => setSide(false));
  side.addEventListener("click", (event) => { if (event.target.closest("a")) setSide(false); });

  const lang = $("#lang"), langBtn = $("#langBtn");
  langBtn.addEventListener("click", (event) => { event.stopPropagation(); const open = lang.classList.toggle("is-open"); langBtn.setAttribute("aria-expanded", String(open)); });
  document.addEventListener("click", () => { lang.classList.remove("is-open"); langBtn.setAttribute("aria-expanded", "false"); });
  document.querySelectorAll("#langMenu [data-lang]").forEach((button) => button.addEventListener("click", () => window.i18n.setLang(button.dataset.lang)));

  function toast(message) {
    const element = $("#toast");
    element.textContent = message;
    element.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => element.classList.remove("is-show"), 2800);
  }

  const input = $("#searchInput"), results = $("#searchResults");
  const SEARCH_SOURCES = [["gallery", "gallery", "gallery-item.html", "nav.gallery"], ["articles", "articles", "article.html", "nav.encyclopedia"], ["videos", "videos", "video.html", "nav.videos"], ["news", "news", "news-post.html", "nav.news"]];
  function closeSearch() { results.hidden = true; }
  function doSearch() {
    const query = input.value.trim().toLowerCase();
    if (query.length < 2) return closeSearch();
    const matches = [];
    SEARCH_SOURCES.forEach((source) => (YS[source[0]] || []).forEach((item) => {
      const localized = YS.loc(source[1], item);
      if ((localized.title + " " + item.title).toLowerCase().includes(query)) matches.push('<a href="' + source[2] + "?id=" + item.id + '"><span class="tag">' + YS.esc(t(source[3])) + "</span>" + YS.esc(localized.title) + "</a>");
    }));
    results.innerHTML = matches.length ? matches.slice(0, 8).join("") : '<p class="search__none">' + YS.esc(t("app.noResults")) + "</p>";
    results.hidden = false;
  }
  input.addEventListener("input", doSearch);
  input.addEventListener("focus", doSearch);
  document.addEventListener("click", (event) => { if (!event.target.closest("#search")) closeSearch(); });

  function storageKey() { return "ys-dashboard:" + activeUser.userId; }
  function readUserData() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey()) || "{}");
      return {
        projects: Array.isArray(saved.projects) ? saved.projects : [],
        designs: Array.isArray(saved.designs) ? saved.designs : [],
        styles: Array.isArray(saved.styles) ? saved.styles : [],
        activity: Array.isArray(saved.activity) ? saved.activity : []
      };
    } catch (error) {
      return { projects: [], designs: [], styles: [], activity: [] };
    }
  }
  function saveUserData() {
    try { localStorage.setItem(storageKey(), JSON.stringify(userData)); return true; }
    catch (error) { toast(t("dash.storageError")); return false; }
  }
  function recordActivity(type, label) {
    userData.activity.unshift({ type, label: label || "", createdAt: new Date().toISOString() });
    userData.activity = userData.activity.slice(0, 30);
  }
  function animateStat(element, value) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || value > 40) { element.textContent = String(value); return; }
    const started = performance.now(), duration = 420;
    const step = (now) => {
      const progress = Math.min(1, (now - started) / duration);
      element.textContent = String(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function revealCards() {
    const elements = document.querySelectorAll(".dash-reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { elements.forEach((element) => element.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver((entries, currentObserver) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); currentObserver.unobserve(entry.target); }
    }), { threshold: 0.08 });
    elements.forEach((element) => observer.observe(element));
  }
  function renderProjectOptions() {
    $("#projectStyle").innerHTML = '<option value="" disabled selected>' + YS.esc(t("dash.chooseStyle")) + "</option>" + STYLES.map((style) => '<option value="' + style[0] + '">' + YS.esc(t("styles." + style[0])) + "</option>").join("");
    $("#projectReference").innerHTML = '<option value="" disabled selected>' + YS.esc(t("dash.chooseReference")) + "</option>" + YS.gallery.map((item) => {
      const localized = YS.loc("gallery", item);
      return '<option value="' + item.id + '">' + YS.esc(localized.title) + "</option>";
    }).join("");
  }
  function renderStyles() {
    $("#styleGrid").innerHTML = STYLES.map((style) => {
      const [id, imageId] = style, galleryStyle = YS.gallery.find((item) => item.style === id), image = galleryStyle ? galleryStyle.px : imageId;
      const favorite = userData.styles.includes(id), title = YS.esc(t("styles." + id));
      return '<article class="dash-style"><a class="dash-style__link" href="styles.html" aria-label="' + title + '">' + YS.img(image, title, 620) + '<span class="dash-style__shade"></span><span class="dash-style__copy"><b>' + title + '</b><small>' + YS.esc(t("st." + id + ".d")) + '</small></span></a><button type="button" class="dash-save" data-favorite-style="' + id + '" aria-pressed="' + favorite + '" aria-label="' + YS.esc(t(favorite ? "dash.removeFavorite" : "dash.addFavorite")) + '"><span aria-hidden="true">' + (favorite ? "★" : "☆") + '</span></button></article>';
    }).join("");
  }
  function renderInspiration() {
    const items = INSPIRATION_IDS.map((id) => YS.gallery.find((item) => item.id === id)).filter(Boolean);
    $("#inspirationGrid").innerHTML = items.map((item) => {
      const localized = YS.loc("gallery", item), saved = userData.designs.includes(item.id);
      return '<article class="dash-inspiration"><a class="dash-inspiration__link" href="gallery-item.html?id=' + item.id + '">' + YS.img(imageId(item), localized.title, 860) + '<span class="dash-inspiration__shade"></span><span class="dash-inspiration__caption"><small data-i18n="room.' + item.room + '"></small><b>' + YS.esc(localized.title) + '</b></span></a><button type="button" class="dash-save" data-save-design="' + item.id + '" aria-pressed="' + saved + '" aria-label="' + YS.esc(t(saved ? "dash.removeSaved" : "dash.saveDesign")) + '"><span aria-hidden="true">' + (saved ? "♥" : "♡") + '</span></button></article>';
    }).join("");
  }
  function renderProjects() {
    const projects = userData.projects.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const visible = showAllProjects ? projects : projects.slice(0, 3);
    $("#projectGrid").innerHTML = visible.map((project) => {
      const reference = YS.gallery.find((item) => item.id === project.referenceId), styleName = t("styles." + project.style);
      return '<article class="dash-project"><div class="dash-project__image">' + (reference ? YS.img(imageId(reference), YS.loc("gallery", reference).title, 760) : "") + '<span data-i18n="dash.referenceImage">Inspiration reference</span></div><div class="dash-project__body"><p class="dash-project__meta"><span data-i18n="room.' + project.room + '"></span><i></i><span>' + YS.esc(styleName) + '</span></p><h3>' + YS.esc(project.name) + '</h3><div class="dash-project__foot"><small><span data-i18n="dash.updated">Updated</span> ' + YS.esc(YS.fmtDate(project.updatedAt.slice(0, 10))) + '</small><button type="button" data-view-project="' + YS.esc(project.id) + '"><span data-i18n="dash.viewProject">View project</span><span aria-hidden="true">↗</span></button></div></div></article>';
    }).join("");
    $("#projectsEmpty").hidden = projects.length > 0;
    $("#projectsToggle").hidden = projects.length < 4;
    $("#projectsToggle").dataset.i18n = showAllProjects ? "dash.showLess" : "dash.viewAll";
    if (window.i18n) window.i18n.apply();
  }
  function renderActivity() {
    const labels = { projectCreated: "dash.activityProject", styleSaved: "dash.activityStyle", styleRemoved: "dash.activityUnstyle", designSaved: "dash.activityDesign", designRemoved: "dash.activityUndesign" };
    $("#activityList").innerHTML = userData.activity.slice(0, 5).map((activity) => {
      const styleName = activity.type === "styleSaved" || activity.type === "styleRemoved" ? t("styles." + activity.label) : "";
      const design = activity.type === "designSaved" || activity.type === "designRemoved" ? YS.gallery.find((item) => item.id === activity.label) : null;
      const itemName = styleName || (design ? YS.loc("gallery", design).title : activity.label);
      return '<article class="dash-activity__item"><span class="dash-activity__dot" aria-hidden="true"></span><div><p>' + YS.esc(t(labels[activity.type] || "dash.activityUpdate")) + (itemName ? ' <strong>' + YS.esc(itemName) + "</strong>" : "") + '</p><time>' + YS.esc(YS.fmtDate(activity.createdAt.slice(0, 10))) + "</time></div></article>";
    }).join("");
    $("#activityEmpty").hidden = userData.activity.length > 0;
  }
  function renderSavedDesigns() {
    const items = userData.designs.map((id) => YS.gallery.find((item) => item.id === id)).filter(Boolean);
    $("#savedDesigns").innerHTML = items.slice(0, 4).map((item) => {
      const localized = YS.loc("gallery", item);
      return '<article class="dash-saved__item"><a href="gallery-item.html?id=' + item.id + '">' + YS.img(item.px, localized.title, 240) + '<span><b>' + YS.esc(localized.title) + '</b><small data-i18n="room.' + item.room + '"></small></span></a><button type="button" data-save-design="' + item.id + '" aria-label="' + YS.esc(t("dash.removeSaved")) + '">×</button></article>';
    }).join("");
    $("#savedEmpty").hidden = items.length > 0;
  }
  function renderStats() {
    const values = { projects: userData.projects.length, designs: userData.designs.length, styles: userData.styles.length, activity: userData.activity.length };
    Object.keys(values).forEach((key) => animateStat(document.querySelector('[data-stat="' + key + '"]'), values[key]));
  }
  function renderDashboard() {
    if (!activeUser) return;
    userData = readUserData();
    $("#dashUserName").textContent = activeUser.userName || t("dash.there");
    const now = new Date(), locale = { uz: "uz-UZ", ru: "ru-RU", en: "en-GB" }[YS.lang()] || "en-GB";
    $("#dashDate").textContent = now.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("#yr").textContent = String(now.getFullYear());
    if (!$("#dashHeroVisual img")) $("#dashHeroVisual").innerHTML = YS.img(33685850, t("app.aiTitle"), 1800, "dash-welcome__photo");
    renderProjectOptions();
    renderStyles();
    renderInspiration();
    renderProjects();
    renderActivity();
    renderSavedDesigns();
    renderStats();
    if (window.i18n) window.i18n.apply();
    revealCards();
  }

  function openProjectDialog() {
    renderProjectOptions();
    $("#projectForm").reset();
    $("#projectFormError").hidden = true;
    $("#projectDialog").showModal();
    $("#projectName").focus();
  }
  function showProject(projectId) {
    const project = userData.projects.find((item) => item.id === projectId);
    if (!project) return;
    const reference = YS.gallery.find((item) => item.id === project.referenceId), title = YS.esc(project.name);
    $("#projectDetails").innerHTML = (reference ? '<div class="dash-project-view__image">' + YS.img(imageId(reference), YS.loc("gallery", reference).title, 1000) + "</div>" : "") +
      '<div class="dash-project-view__copy"><p class="dash-eyebrow" data-i18n="dash.referenceImage">INSPIRATION REFERENCE</p><h2 id="projectViewTitle">' + title + '</h2><p>' + YS.esc(t("room." + project.room)) + " · " + YS.esc(t("styles." + project.style)) + '</p><p><span data-i18n="dash.updated">Updated</span> ' + YS.esc(YS.fmtDate(project.updatedAt.slice(0, 10))) + '</p><a class="btn btn--ghost btn--sm" href="gallery-item.html?id=' + YS.esc(project.referenceId) + '"><span data-i18n="dash.openReference">Open reference</span><span aria-hidden="true">↗</span></a></div>';
    if (window.i18n) window.i18n.apply();
    $("#projectViewDialog").showModal();
  }
  function toggleItem(listName, itemId, activityAdded, activityRemoved) {
    const list = userData[listName], index = list.indexOf(itemId), adding = index < 0;
    if (adding) list.unshift(itemId); else list.splice(index, 1);
    recordActivity(adding ? activityAdded : activityRemoved, itemId);
    if (!saveUserData()) {
      if (adding) list.shift(); else list.splice(index, 0, itemId);
      userData.activity.shift();
      return;
    }
    renderDashboard();
    toast(t(adding ? (listName === "styles" ? "dash.styleAdded" : "dash.designAdded") : (listName === "styles" ? "dash.styleRemoved" : "dash.designRemoved")));
  }

  document.addEventListener("click", (event) => {
    const soon = event.target.closest("[data-soon]");
    if (soon) { event.preventDefault(); toast(t("toast.soon")); }
    if (event.target.closest("[data-open-project]")) openProjectDialog();
    if (event.target.closest("[data-close-dialog]")) event.target.closest("dialog").close();
    const favorite = event.target.closest("[data-favorite-style]");
    if (favorite) { event.preventDefault(); event.stopPropagation(); toggleItem("styles", favorite.dataset.favoriteStyle, "styleSaved", "styleRemoved"); }
    const saved = event.target.closest("[data-save-design]");
    if (saved) { event.preventDefault(); event.stopPropagation(); toggleItem("designs", saved.dataset.saveDesign, "designSaved", "designRemoved"); }
    const view = event.target.closest("[data-view-project]");
    if (view) showProject(view.dataset.viewProject);
    if (event.target.closest("#projectsToggle")) { showAllProjects = !showAllProjects; renderProjects(); }
  });
  $("#projectForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#projectName").value.trim(), room = $("#projectRoom").value, style = $("#projectStyle").value, referenceId = $("#projectReference").value;
    if (!name || !room || !style || !referenceId) { $("#projectFormError").textContent = t("dash.requiredFields"); $("#projectFormError").hidden = false; return; }
    const project = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), name, room, style, referenceId, updatedAt: new Date().toISOString() };
    userData.projects.unshift(project);
    recordActivity("projectCreated", name);
    if (!saveUserData()) { userData.projects.shift(); userData.activity.shift(); return; }
    $("#projectDialog").close();
    renderDashboard();
    toast(t("dash.projectAdded"));
  });
  $("#projectDialog").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });
  $("#projectViewDialog").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") { setSide(false); closeSearch(); } });
  document.addEventListener("langchange", () => { if (activeUser) renderDashboard(); doSearch(); });
  document.addEventListener("ys:authenticated", (event) => { activeUser = event.detail; renderDashboard(); });
})();

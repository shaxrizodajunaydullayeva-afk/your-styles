import { supabase } from "./supabase.js";

(async function () {
  "use strict";
  const YS = window.YS, root = document.getElementById("featuresRoot"), body = document.body;
  const $ = (selector, scope = root) => scope.querySelector(selector);
  const copy = {
    en: { loading: "Loading your workspace…", error: "Could not load this section. Check your connection and Supabase setup.", saved: "Saved", save: "Save", cancel: "Cancel", create: "Create", remove: "Remove", edit: "Edit", close: "Close", all: "All", search: "Search furniture or materials", furniture: "Furniture & Materials", furnitureSub: "Thoughtful pieces, honest materials, and details made to last.", categories: "Furniture", materials: "Materials", material: "Material", details: "Details", styles: "Suitable styles", favorite: "Save favorite", unfavorite: "Remove favorite", noProducts: "No pieces match these filters.", community: "Community", communitySub: "Share a corner of your home and discover what others are creating.", newPost: "Share a design", image: "Photo", description: "Tell us about this space", publish: "Publish post", postsEmpty: "The feed is quiet for now.", beFirst: "Share the first space with the community.", like: "Like", unlike: "Unlike", savePost: "Save post", unsavePost: "Remove saved post", comment: "Write a comment…", send: "Send", postEdit: "Edit post", postDelete: "Delete post", confirmDelete: "Delete this post?", roomPlanner: "Room Planner", plannerSub: "Shape a room in two dimensions. Drag pieces to find a layout that feels right.", planName: "Plan name", roomType: "Room type", width: "Width (m)", depth: "Length (m)", addItem: "Add furniture", furnitureType: "Choose a piece", add: "Add to room", savePlan: "Save plan", savedPlans: "Saved plans", newPlan: "New plan", emptyPlan: "Start with an open room, then place a few pieces.", moodboard: "Moodboard", moodSub: "Gather images, colors, and notes into a board for one evolving idea.", boardName: "Board name", newBoard: "New moodboard", chooseBoard: "Choose a moodboard", addImage: "Add inspiration image", addColor: "Add palette color", addNote: "Add a note", notePlaceholder: "A thought, material, or detail to remember…", emptyBoard: "Your board is ready for its first idea.", moveLeft: "Move earlier", moveRight: "Move later", budget: "Budget Calculator", budgetSub: "Plan the renovation with a clear view of every so'm.", planned: "Planned budget (UZS)", expenses: "Expenses", addExpense: "Add expense", expenseName: "Expense name", expenseCategory: "Category", amount: "Amount (UZS)", total: "Total expenses", remaining: "Remaining", breakdown: "By category", newBudget: "New budget", saveBudget: "Save budget", budgetEmpty: "Add expenses to see your breakdown.", confirmRemove: "Remove this item?", profile: "View profile", chooseImage: "Choose an image", noBoards: "No saved boards yet", noBudgets: "No saved budgets yet", savedOnly: "Saved to your account", select: "Select", updated: "Updated" },
    uz: { loading: "Ish joyingiz yuklanmoqda…", error: "Bo‘limni yuklab bo‘lmadi. Internet va Supabase sozlamalarini tekshiring.", saved: "Saqlandi", save: "Saqlash", cancel: "Bekor qilish", create: "Yaratish", remove: "O‘chirish", edit: "Tahrirlash", close: "Yopish", all: "Barchasi", search: "Mebel yoki material qidirish", furniture: "Mebel va materiallar", furnitureSub: "Puxta tanlangan buyumlar, tabiiy materiallar va uzoq xizmat qiladigan detallar.", categories: "Mebel", materials: "Materiallar", material: "Material", details: "Tafsilotlar", styles: "Mos uslublar", favorite: "Sevimlilarga saqlash", unfavorite: "Sevimlilardan olib tashlash", noProducts: "Bu filtrlarga mos buyum topilmadi.", community: "Hamjamiyat", communitySub: "Uyingizdagi bir burchakni ulashing va boshqalar yaratgan g‘oyalarni ko‘ring.", newPost: "Dizayn ulashish", image: "Rasm", description: "Bu makon haqida yozing", publish: "Postni ulashish", postsEmpty: "Lenta hozircha bo‘sh.", beFirst: "Hamjamiyat bilan birinchi makonni ulashing.", like: "Yoqdi", unlike: "Yoqmadi", savePost: "Postni saqlash", unsavePost: "Saqlangan postni olib tashlash", comment: "Izoh yozing…", send: "Yuborish", postEdit: "Postni tahrirlash", postDelete: "Postni o‘chirish", confirmDelete: "Bu post o‘chirilsinmi?", roomPlanner: "Xona rejalashtirgich", plannerSub: "Xonani ikki o‘lchamda rejalang. Mos joylashuvni topish uchun buyumlarni suring.", planName: "Reja nomi", roomType: "Xona turi", width: "Eni (m)", depth: "Uzunligi (m)", addItem: "Mebel qo‘shish", furnitureType: "Buyumni tanlang", add: "Xonaga qo‘shish", savePlan: "Rejani saqlash", savedPlans: "Saqlangan rejalar", newPlan: "Yangi reja", emptyPlan: "Bo‘sh xonadan boshlang va bir nechta buyum joylashtiring.", moodboard: "Moodboard", moodSub: "Rasm, rang va qaydlarni bitta g‘oya taxtasiga jamlang.", boardName: "Moodboard nomi", newBoard: "Yangi moodboard", chooseBoard: "Moodboard tanlang", addImage: "Ilhom rasmi qo‘shish", addColor: "Palitra rangi qo‘shish", addNote: "Qayd qo‘shish", notePlaceholder: "Esda qoladigan fikr, material yoki detal…", emptyBoard: "Moodboard birinchi g‘oyangizni kutmoqda.", moveLeft: "Oldinga surish", moveRight: "Keyinga surish", budget: "Byudjet kalkulyatori", budgetSub: "Ta’mirlash rejasidagi har bir so‘mni nazorat qiling.", planned: "Rejalashtirilgan byudjet (UZS)", expenses: "Xarajatlar", addExpense: "Xarajat qo‘shish", expenseName: "Xarajat nomi", expenseCategory: "Turkum", amount: "Miqdori (UZS)", total: "Jami xarajatlar", remaining: "Qolgan mablag‘", breakdown: "Turkum bo‘yicha", newBudget: "Yangi byudjet", saveBudget: "Byudjetni saqlash", budgetEmpty: "Taqsimotni ko‘rish uchun xarajat kiriting.", confirmRemove: "Bu element olib tashlansinmi?", profile: "Profilni ko‘rish", chooseImage: "Rasm tanlang", noBoards: "Saqlangan moodboard yo‘q", noBudgets: "Saqlangan byudjet yo‘q", savedOnly: "Hisobingizga saqlandi", select: "Tanlash", updated: "Yangilandi" },
    ru: { loading: "Загружаем ваше пространство…", error: "Не удалось загрузить раздел. Проверьте подключение и настройки Supabase.", saved: "Сохранено", save: "Сохранить", cancel: "Отмена", create: "Создать", remove: "Удалить", edit: "Изменить", close: "Закрыть", all: "Все", search: "Поиск мебели или материалов", furniture: "Мебель и материалы", furnitureSub: "Продуманные предметы, натуральные материалы и детали на долгие годы.", categories: "Мебель", materials: "Материалы", material: "Материал", details: "Детали", styles: "Подходит стилям", favorite: "В избранное", unfavorite: "Убрать из избранного", noProducts: "По этим фильтрам ничего не найдено.", community: "Сообщество", communitySub: "Поделитесь уголком своего дома и узнайте, что создают другие.", newPost: "Опубликовать дизайн", image: "Фото", description: "Расскажите об этом пространстве", publish: "Опубликовать", postsEmpty: "Лента пока пуста.", beFirst: "Поделитесь первым пространством с сообществом.", like: "Нравится", unlike: "Не нравится", savePost: "Сохранить публикацию", unsavePost: "Убрать сохранённую публикацию", comment: "Написать комментарий…", send: "Отправить", postEdit: "Изменить публикацию", postDelete: "Удалить публикацию", confirmDelete: "Удалить эту публикацию?", roomPlanner: "Планировщик комнаты", plannerSub: "Спланируйте комнату в двух измерениях. Перемещайте предметы, чтобы найти удобную расстановку.", planName: "Название плана", roomType: "Тип комнаты", width: "Ширина (м)", depth: "Длина (м)", addItem: "Добавить мебель", furnitureType: "Выберите предмет", add: "Добавить в комнату", savePlan: "Сохранить план", savedPlans: "Сохранённые планы", newPlan: "Новый план", emptyPlan: "Начните с пустой комнаты и расставьте несколько предметов.", moodboard: "Мудборд", moodSub: "Соберите изображения, цвета и заметки в единую доску идей.", boardName: "Название мудборда", newBoard: "Новый мудборд", chooseBoard: "Выберите мудборд", addImage: "Добавить изображение", addColor: "Добавить цвет палитры", addNote: "Добавить заметку", notePlaceholder: "Мысль, материал или деталь, которую стоит запомнить…", emptyBoard: "Доска ждёт вашей первой идеи.", moveLeft: "Переместить раньше", moveRight: "Переместить позже", budget: "Калькулятор бюджета", budgetSub: "Планируйте ремонт и учитывайте каждый сум.", planned: "Планируемый бюджет (UZS)", expenses: "Расходы", addExpense: "Добавить расход", expenseName: "Название расхода", expenseCategory: "Категория", amount: "Сумма (UZS)", total: "Всего расходов", remaining: "Остаток", breakdown: "По категориям", newBudget: "Новый бюджет", saveBudget: "Сохранить бюджет", budgetEmpty: "Добавьте расходы, чтобы увидеть распределение.", confirmRemove: "Удалить этот элемент?", profile: "Открыть профиль", chooseImage: "Выберите изображение", noBoards: "Нет сохранённых мудбордов", noBudgets: "Нет сохранённых бюджетов", savedOnly: "Сохранено в вашем аккаунте", select: "Выбрать", updated: "Обновлено" }
  };
  const language = () => window.i18n?.current?.() || "en";
  const tx = (key) => (copy[language()] && copy[language()][key]) || copy.en[key] || key;
  const esc = YS.esc;
  const featureRoutes = { "feature-furniture": "furniture", "feature-community": "community", "feature-planner": "planner", "feature-moodboard": "moodboard", "feature-budget": "budget" };
  const categories = ["sofas", "chairs", "tables", "beds", "lighting", "cabinets", "decorations"];
  const materials = ["wood", "marble", "glass", "metal", "fabric", "stone"];
  const roomTypes = ["bedroom", "living", "kitchen", "bathroom", "office"];
  const plannerPieces = ["sofa", "chair", "table", "bed", "lamp", "cabinet", "plant"];
  const expenseCategories = ["furniture", "lighting", "materials", "decorations", "labor"];
  const categoryLabels = {
    en: { sofas: "Sofas", chairs: "Chairs", tables: "Tables", beds: "Beds", lighting: "Lighting", cabinets: "Cabinets", decorations: "Decorations", wood: "Wood", marble: "Marble", glass: "Glass", metal: "Metal", fabric: "Fabric", stone: "Stone", bedroom: "Bedroom", living: "Living room", kitchen: "Kitchen", bathroom: "Bathroom", office: "Office", furniture: "Furniture", materials: "Materials", labor: "Labor", sofa: "Sofa", chair: "Chair", table: "Table", bed: "Bed", lamp: "Lighting", cabinet: "Cabinet", plant: "Plant" },
    uz: { sofas: "Divanlar", chairs: "Stullar", tables: "Stollar", beds: "Karavotlar", lighting: "Yoritish", cabinets: "Shkaflar", decorations: "Dekor", wood: "Yog‘och", marble: "Marmar", glass: "Shisha", metal: "Metall", fabric: "Mato", stone: "Tosh", bedroom: "Yotoqxona", living: "Mehmonxona", kitchen: "Oshxona", bathroom: "Vannaxona", office: "Ish xonasi", furniture: "Mebel", materials: "Materiallar", labor: "Usta haqi", sofa: "Divan", chair: "Stul", table: "Stol", bed: "Karavot", lamp: "Chiroq", cabinet: "Shkaf", plant: "O‘simlik" },
    ru: { sofas: "Диваны", chairs: "Стулья", tables: "Столы", beds: "Кровати", lighting: "Освещение", cabinets: "Шкафы", decorations: "Декор", wood: "Дерево", marble: "Мрамор", glass: "Стекло", metal: "Металл", fabric: "Ткань", stone: "Камень", bedroom: "Спальня", living: "Гостиная", kitchen: "Кухня", bathroom: "Ванная", office: "Кабинет", furniture: "Мебель", materials: "Материалы", labor: "Работа", sofa: "Диван", chair: "Стул", table: "Стол", bed: "Кровать", lamp: "Светильник", cabinet: "Шкаф", plant: "Растение" }
  };
  const label = (key) => categoryLabels[language()]?.[key] || categoryLabels.en[key] || key;
  const numberFormat = new Intl.NumberFormat("uz-UZ", { maximumFractionDigits: 0 });
  const UZS = (amount) => new Intl.NumberFormat("uz-UZ", { style: "currency", currency: "UZS", maximumFractionDigits: 0 }).format(Number(amount) || 0);
  const toast = (message) => { const el = document.getElementById("toast"); if (!el) return; el.textContent = message; el.classList.add("is-show"); setTimeout(() => el.classList.remove("is-show"), 2500); };
  let userId = null, furnitureFilter = { category: "all", material: "all", query: "" }, favorites = new Set(), communityCache = [], activePost = null, planner = null, moodboard = null, budget = null;

  const header = (eyebrow, title, description, action = "") => '<header class="feature-heading"><div><p class="dash-eyebrow">' + esc(eyebrow) + '</p><h1 id="featureTitle">' + esc(title) + '</h1><p>' + esc(description) + '</p></div>' + action + '</header>';
  const filterButtons = (items, type, current) => '<div class="feature-filter" role="group">' + items.map((item) => '<button type="button" class="feature-filter__button' + (item === current ? " is-active" : "") + '" data-filter-' + type + '="' + item + '">' + esc(item === "all" ? tx("all") : label(item)) + "</button>").join("") + "</div>";
  function featureTemplate(name) {
    const views = {
      furniture: '<section class="feature-view" aria-labelledby="featureTitle">' + header(tx("categories"), tx("furniture"), tx("furnitureSub")) + '<div class="feature-toolbar"><label class="feature-search"><span aria-hidden="true">⌕</span><input id="furnitureSearch" type="search" placeholder="' + esc(tx("search")) + '" autocomplete="off"></label><span class="feature-count" id="furnitureCount"></span></div><div class="feature-filter-block"><h2>' + esc(tx("categories")) + '</h2>' + filterButtons(["all", ...categories], "category", furnitureFilter.category) + '</div><div class="feature-filter-block"><h2>' + esc(tx("materials")) + '</h2>' + filterButtons(["all", ...materials], "material", furnitureFilter.material) + '</div><div class="feature-product-grid" id="furnitureGrid"></div><p class="feature-empty" id="furnitureEmpty" hidden>' + esc(tx("noProducts")) + "</p></section>",
      community: '<section class="feature-view" aria-labelledby="featureTitle">' + header(tx("community"), tx("community"), tx("communitySub"), '<button class="btn btn--primary btn--sm" type="button" data-action="new-post">＋ ' + esc(tx("newPost")) + "</button>") + '<div class="feature-message" id="communityMessage" hidden></div><div class="community-feed" id="communityFeed"><div class="feature-skeleton"></div><div class="feature-skeleton"></div></div></section>',
      planner: '<section class="feature-view" aria-labelledby="featureTitle">' + header(tx("roomPlanner"), tx("roomPlanner"), tx("plannerSub")) + '<div class="planner-controls"><label>' + esc(tx("planName")) + '<input id="plannerTitle" maxlength="100" value="' + esc(tx("newPlan")) + '"></label><label>' + esc(tx("roomType")) + '<select id="plannerRoom">' + roomTypes.map((room) => '<option value="' + room + '">' + esc(label(room)) + "</option>").join("") + '</select></label><label>' + esc(tx("width")) + '<input id="plannerWidth" type="number" min="1" max="30" step="0.5" value="5"></label><label>' + esc(tx("depth")) + '<input id="plannerDepth" type="number" min="1" max="30" step="0.5" value="4"></label><label>' + esc(tx("savedPlans")) + '<select id="plannerSaved"><option value="">' + esc(tx("select")) + "</option></select></label>" + '<button class="btn btn--ghost btn--sm" type="button" data-action="planner-new">＋ ' + esc(tx("newPlan")) + '</button></div><div class="planner-workspace"><div class="planner-toolbox"><label>' + esc(tx("furnitureType")) + '<select id="plannerPiece">' + plannerPieces.map((piece) => '<option value="' + piece + '">' + esc(label(piece)) + "</option>").join("") + '</select></label><button class="btn btn--ghost btn--sm" type="button" data-action="planner-add">＋ ' + esc(tx("add")) + '</button><p>' + esc(tx("emptyPlan")) + '</p></div><div class="planner-floor-wrap"><div id="plannerFloor" class="planner-floor" aria-label="Room layout"></div></div></div><div class="feature-footer"><span id="plannerMessage" class="feature-status"></span><button class="btn btn--primary btn--sm" type="button" data-action="planner-save">' + esc(tx("savePlan")) + "</button></div></section>",
      planner: '<section class="feature-view" aria-labelledby="featureTitle">' + header(tx("roomPlanner"), tx("roomPlanner"), tx("plannerSub")) + '<div class="planner-controls"><label>' + esc(tx("planName")) + '<input id="plannerTitle" maxlength="100" value="' + esc(tx("newPlan")) + '"></label><label>' + esc(tx("roomType")) + '<select id="plannerRoom">' + roomTypes.map((room) => '<option value="' + room + '">' + esc(label(room)) + "</option>").join("") + '</select></label><label>' + esc(tx("width")) + '<input id="plannerWidth" type="number" min="1" max="30" step="0.5" value="5"></label><label>' + esc(tx("depth")) + '<input id="plannerDepth" type="number" min="1" max="30" step="0.5" value="4"></label><label>' + esc(tx("savedPlans")) + '<select id="plannerSaved"><option value="">' + esc(tx("select")) + "</option></select></label>" + '<button class="btn btn--ghost btn--sm" type="button" data-action="planner-new">＋ ' + esc(tx("newPlan")) + '</button></div><div class="planner-workspace"><div class="planner-toolbox"><label>' + esc(tx("furnitureType")) + '<select id="plannerPiece">' + plannerPieces.map((piece) => '<option value="' + piece + '">' + esc(label(piece)) + "</option>").join("") + '</select></label><button class="btn btn--ghost btn--sm" type="button" data-action="planner-add">＋ ' + esc(tx("add")) + '</button><p>' + esc(tx("emptyPlan")) + '</p></div><div class="planner-floor-wrap"><div id="plannerFloor" class="planner-floor" aria-label="Room layout"></div></div></div><div class="feature-footer"><span id="plannerMessage" class="feature-status"></span><button class="btn btn--primary btn--sm" type="button" data-action="planner-save">' + esc(tx("savePlan")) + "</button></div></section>",
      moodboard: '<section class="feature-view" aria-labelledby="featureTitle">' + header(tx("moodboard"), tx("moodboard"), tx("moodSub"), '<button class="btn btn--primary btn--sm" type="button" data-action="board-new">＋ ' + esc(tx("newBoard")) + "</button>") + '<div class="moodboard-toolbar"><label>' + esc(tx("chooseBoard")) + '<select id="boardSelect"><option value="">' + esc(tx("noBoards")) + '</option></select></label><label>' + esc(tx("boardName")) + '<input id="boardTitle" maxlength="100" value=""></label><button class="btn btn--ghost btn--sm" type="button" data-action="board-save">' + esc(tx("save")) + '</button></div><div class="moodboard-tools"><label>' + esc(tx("chooseImage")) + '<select id="boardImage">' + YS.gallery.map((item) => '<option value="' + item.id + '">' + esc(YS.loc("gallery", item).title) + "</option>").join("") + '</select></label><button type="button" class="btn btn--ghost btn--sm" data-action="board-image">＋ ' + esc(tx("addImage")) + '</button><label>' + esc(tx("addColor")) + '<select id="boardColor">' + YS.palettes.map((palette, index) => '<option value="' + index + '">' + esc(palette.name) + "</option>").join("") + '</select></label><button type="button" class="btn btn--ghost btn--sm" data-action="board-color">＋ ' + esc(tx("addColor")) + '</button><label class="moodboard-note-field"><span>' + esc(tx("addNote")) + '</span><input id="boardNote" maxlength="180" placeholder="' + esc(tx("notePlaceholder")) + '"></label><button type="button" class="btn btn--ghost btn--sm" data-action="board-note">＋ ' + esc(tx("addNote")) + '</button></div><div class="moodboard-canvas" id="moodboardCanvas"><p class="feature-empty">' + esc(tx("emptyBoard")) + '</p></div><p class="feature-status" id="boardMessage"></p></section>',
      budget: '<section class="feature-view" aria-labelledby="featureTitle">' + header(tx("budget"), tx("budget"), tx("budgetSub"), '<button class="btn btn--ghost btn--sm" type="button" data-action="budget-new">＋ ' + esc(tx("newBudget")) + "</button>") + '<div class="budget-toolbar"><label>' + esc(tx("savedPlans")) + '<select id="budgetSelect"><option value="">' + esc(tx("noBudgets")) + '</option></select></label><label>' + esc(tx("planName")) + '<input id="budgetTitle" maxlength="100" value=""></label><label>' + esc(tx("planned")) + '<input id="budgetPlanned" type="number" min="0" step="100000" value="0"></label><button type="button" class="btn btn--primary btn--sm" data-action="budget-save">' + esc(tx("saveBudget")) + '</button></div><div class="budget-summary"><article><span>' + esc(tx("planned")) + '</span><strong id="budgetPlannedText">' + UZS(0) + '</strong></article><article><span>' + esc(tx("total")) + '</span><strong id="budgetTotal">' + UZS(0) + '</strong></article><article><span>' + esc(tx("remaining")) + '</span><strong id="budgetRemaining">' + UZS(0) + '</strong></article></div><div class="budget-layout"><section class="budget-expenses"><h2>' + esc(tx("expenses")) + '</h2><form id="expenseForm" class="expense-form"><input name="name" maxlength="100" required placeholder="' + esc(tx("expenseName")) + '"><select name="category">' + expenseCategories.map((cat) => '<option value="' + cat + '">' + esc(label(cat)) + "</option>").join("") + '</select><input name="amount" type="number" min="1" step="1" required placeholder="' + esc(tx("amount")) + '"><button class="btn btn--primary btn--sm" type="submit">＋ ' + esc(tx("addExpense")) + '</button></form><div id="expenseRows"></div></section><section class="budget-breakdown"><h2>' + esc(tx("breakdown")) + '</h2><div class="budget-chart" id="budgetChart" role="img"></div><div class="budget-legend" id="budgetLegend"></div><p class="feature-empty" id="budgetEmpty">' + esc(tx("budgetEmpty")) + '</p></section></div><p class="feature-status" id="budgetMessage"></p></section>'
    };
    return views[name] || "";
  }

  function showFeatureError(view, error) {
    console.error("[features]", error);
    let message = $("#" + view + "Message");
    if (!message) {
      message = $(".feature-message");
      if (!message) { message = document.createElement("p"); message.className = "feature-message"; $(".feature-view")?.prepend(message); }
    }
    if (message) { message.textContent = tx("error"); message.hidden = false; }
  }
  async function rows(table, columns = "*") {
    const { data, error } = await supabase.from(table).select(columns).eq("user_id", userId);
    if (error) throw error;
    return data || [];
  }
  function featureNav(name) {
    document.querySelectorAll("#sideNav .side__link").forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === "#feature-" + name || link.getAttribute("href") === "app.html#feature-" + name));
  }
  function drawFurniture() {
    const query = furnitureFilter.query.toLowerCase();
    const list = (YS.furniture || []).filter((item) => (furnitureFilter.category === "all" || item.category === furnitureFilter.category) && (furnitureFilter.material === "all" || item.material === furnitureFilter.material) && (item.name + " " + item.material + " " + item.description).toLowerCase().includes(query));
    $("#furnitureGrid").innerHTML = list.map((item) => '<article class="feature-product"><button class="feature-product__image" type="button" data-furniture-detail="' + item.id + '">' + YS.img(item.image, item.name, 700) + '<span>' + esc(label(item.material)) + '</span></button><div class="feature-product__body"><p>' + esc(label(item.category)) + '</p><h2>' + esc(item.name) + '</h2><button class="feature-product__more" type="button" data-furniture-detail="' + item.id + '">' + esc(tx("details")) + ' <span aria-hidden="true">↗</span></button><button class="feature-favorite" type="button" data-favorite="' + item.id + '" aria-pressed="' + favorites.has(item.id) + '" aria-label="' + esc(tx(favorites.has(item.id) ? "unfavorite" : "favorite")) + '">' + (favorites.has(item.id) ? "★" : "☆") + "</button></div></article>").join("");
    $("#furnitureCount").textContent = numberFormat.format(list.length);
    $("#furnitureEmpty").hidden = list.length > 0;
  }
  async function loadFurniture() {
    try { favorites = new Set((await rows("furniture_favorites", "furniture_id")).map((item) => item.furniture_id)); drawFurniture(); }
    catch (error) { showFeatureError("furniture", error); }
  }
  async function toggleFurnitureFavorite(id) {
    const adding = !favorites.has(id);
    const result = adding ? await supabase.from("furniture_favorites").insert({ user_id: userId, furniture_id: id }) : await supabase.from("furniture_favorites").delete().eq("user_id", userId).eq("furniture_id", id);
    if (result.error) { toast(result.error.message); return; }
    if (adding) favorites.add(id); else favorites.delete(id);
    if (document.getElementById("furnitureGrid")) drawFurniture();
    if (document.getElementById("featureDialog")?.open) openFurniture(id);
  }
  function openFurniture(itemId) {
    const item = YS.furniture.find((entry) => entry.id === itemId);
    if (!item) return;
    const dialog = ensureDialog();
    dialog.innerHTML = '<button class="feature-dialog__close" type="button" data-dialog-close aria-label="' + esc(tx("close")) + '">×</button><div class="feature-dialog__image">' + YS.img(item.image, item.name, 1000) + '</div><div class="feature-dialog__content"><p class="dash-eyebrow">' + esc(label(item.category)) + '</p><h2>' + esc(item.name) + '</h2><p>' + esc(item.description) + '</p><h3>' + esc(tx("details")) + '</h3><ul>' + item.details.map((detail) => "<li>" + esc(detail) + "</li>").join("") + '</ul><h3>' + esc(tx("styles")) + '</h3><p>' + item.styles.map((style) => esc(style)).join(" · ") + '</p><button class="btn btn--primary btn--sm" type="button" data-favorite="' + item.id + '" aria-pressed="' + favorites.has(item.id) + '">' + esc(tx(favorites.has(item.id) ? "unfavorite" : "favorite")) + "</button></div>";
    dialog.showModal();
  }

  function ensureDialog() {
    let dialog = document.getElementById("featureDialog");
    if (!dialog) { dialog = document.createElement("dialog"); dialog.id = "featureDialog"; dialog.className = "feature-dialog"; document.body.appendChild(dialog); }
    return dialog;
  }
  function openPostDialog(post) {
    activePost = post || null;
    const dialog = ensureDialog();
    dialog.innerHTML = '<button class="feature-dialog__close" type="button" data-dialog-close aria-label="' + esc(tx("close")) + '">×</button><form id="communityPostForm" class="feature-form"><p class="dash-eyebrow">' + esc(tx("community")) + '</p><h2>' + esc(tx(post ? "postEdit" : "newPost")) + '</h2><label>' + esc(tx("image")) + '<input type="file" name="image" accept="image/jpeg,image/png,image/webp" ' + (post ? "" : "required") + '></label><label>' + esc(tx("description")) + '<textarea name="description" maxlength="1200" required>' + esc(post ? post.description : "") + '</textarea></label><p class="feature-status" id="postMessage"></p><div class="feature-form__actions"><button class="btn btn--ghost btn--sm" type="button" data-dialog-close>' + esc(tx("cancel")) + '</button><button class="btn btn--primary btn--sm" type="submit">' + esc(tx(post ? "save" : "publish")) + '</button></div></form>';
    dialog.showModal();
  }
  async function loadCommunity() {
    try {
      const { data: posts, error } = await supabase.from("community_posts").select("id,user_id,image_url,description,created_at,updated_at").order("created_at", { ascending: false }).limit(40);
      if (error) throw error;
      communityCache = posts || [];
      const ids = [...new Set(communityCache.map((post) => post.user_id))];
      const postIds = communityCache.map((post) => post.id);
      const [profilesResult, likesResult, savesResult, commentsResult] = await Promise.all([
        ids.length ? supabase.from("profiles").select("id,full_name,avatar_url").in("id", ids) : Promise.resolve({ data: [], error: null }),
        postIds.length ? supabase.from("community_likes").select("post_id,user_id").in("post_id", postIds) : Promise.resolve({ data: [], error: null }),
        supabase.from("community_saves").select("post_id").eq("user_id", userId),
        postIds.length ? supabase.from("community_comments").select("id,post_id,user_id,body,created_at").in("post_id", postIds).order("created_at", { ascending: true }) : Promise.resolve({ data: [], error: null })
      ]);
      const failed = [profilesResult, likesResult, savesResult, commentsResult].find((result) => result.error);
      if (failed) throw failed.error;
      const profiles = new Map((profilesResult.data || []).map((profile) => [profile.id, profile]));
      const likes = likesResult.data || [], saved = new Set((savesResult.data || []).map((item) => item.post_id)), comments = commentsResult.data || [];
      const commentIds = [...new Set(comments.map((comment) => comment.user_id))];
      const commentProfiles = commentIds.length ? await supabase.from("profiles").select("id,full_name,avatar_url").in("id", commentIds) : { data: [], error: null };
      if (commentProfiles.error) throw commentProfiles.error;
      (commentProfiles.data || []).forEach((profile) => profiles.set(profile.id, profile));
      const feed = $("#communityFeed");
      feed.innerHTML = communityCache.length ? communityCache.map((post) => {
        const author = profiles.get(post.user_id) || {}, postLikes = likes.filter((like) => like.post_id === post.id), postComments = comments.filter((comment) => comment.post_id === post.id);
        return '<article class="community-post" data-post="' + post.id + '"><header class="community-post__author"><a href="profile.html?user=' + post.user_id + '"><span class="community-avatar">' + esc((author.full_name || "?").slice(0, 1).toUpperCase()) + '</span><span><b>' + esc(author.full_name || "Your Style member") + '</b><small>' + esc(YS.fmtDate(post.created_at.slice(0, 10))) + '</small></span></a>' + (post.user_id === userId ? '<div class="community-post__owner"><button type="button" data-post-edit="' + post.id + '">' + esc(tx("edit")) + '</button><button type="button" data-post-delete="' + post.id + '">' + esc(tx("remove")) + "</button></div>" : "") + '</header><img class="community-post__photo" src="' + esc(post.image_url) + '" alt="Interior design shared by ' + esc(author.full_name || "member") + '" loading="lazy"><p class="community-post__description">' + esc(post.description) + '</p><div class="community-post__actions"><button type="button" data-post-like="' + post.id + '" aria-pressed="' + postLikes.some((like) => like.user_id === userId) + '">' + (postLikes.some((like) => like.user_id === userId) ? "♥" : "♡") + " " + esc(tx("like")) + " · " + postLikes.length + '</button><button type="button" data-post-save="' + post.id + '" aria-pressed="' + saved.has(post.id) + '">' + (saved.has(post.id) ? "★" : "☆") + " " + esc(tx("savePost")) + '</button></div><div class="community-comments">' + postComments.map((comment) => { const profile = profiles.get(comment.user_id) || {}; return '<div class="community-comment"><a href="profile.html?user=' + comment.user_id + '">' + esc(profile.full_name || "Member") + '</a><p>' + esc(comment.body) + '</p>' + (comment.user_id === userId ? '<button type="button" data-comment-delete="' + comment.id + '">×</button>' : "") + "</div>"; }).join("") + '<form class="community-comment-form" data-comment-form="' + post.id + '"><input name="body" maxlength="600" required placeholder="' + esc(tx("comment")) + '"><button type="submit" aria-label="' + esc(tx("send")) + '">↗</button></form></div></article>';
      }).join("") : '<div class="feature-empty"><span>◇</span><h2>' + esc(tx("postsEmpty")) + '</h2><p>' + esc(tx("beFirst")) + "</p></div>";
    } catch (error) { showFeatureError("community", error); }
  }
  async function saveCommunityPost(form) {
    const message = $("#postMessage", form), submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    try {
      const file = form.elements.image.files[0], description = form.elements.description.value.trim();
      let imageUrl = activePost ? activePost.image_url : "";
      if (file) {
        if (file.size > 5 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Choose a JPG, PNG or WebP image under 5 MB.");
        const path = userId + "/" + crypto.randomUUID() + "-" + file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const { error: uploadError } = await supabase.storage.from("community-images").upload(path, file, { contentType: file.type, cacheControl: "3600" });
        if (uploadError) throw uploadError;
        imageUrl = supabase.storage.from("community-images").getPublicUrl(path).data.publicUrl;
      }
      if (activePost) {
        const { error } = await supabase.from("community_posts").update({ description, image_url: imageUrl, updated_at: new Date().toISOString() }).eq("id", activePost.id).eq("user_id", userId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("community_posts").insert({ user_id: userId, description, image_url: imageUrl });
        if (error) throw error;
      }
      $("#featureDialog").close();
      await loadCommunity();
    } catch (error) { message.textContent = error.message || tx("error"); }
    finally { submit.disabled = false; }
  }

  function plannerPieceMarkup(item) {
    return '<button type="button" class="planner-piece planner-piece--' + esc(item.type) + '" data-planner-item="' + esc(item.id) + '" style="left:' + item.x + '%;top:' + item.y + '%" aria-label="' + esc(label(item.type)) + '"><span>' + esc(label(item.type)) + '</span><i data-planner-remove="' + esc(item.id) + '" aria-label="' + esc(tx("remove")) + '">×</i></button>';
  }
  function drawPlanner() {
    if (!planner) return;
    $("#plannerTitle").value = planner.title;
    $("#plannerRoom").value = planner.room_type;
    $("#plannerWidth").value = planner.width;
    $("#plannerDepth").value = planner.depth;
    const floor = $("#plannerFloor");
    floor.style.aspectRatio = planner.width + " / " + planner.depth;
    floor.innerHTML = planner.items.length ? planner.items.map(plannerPieceMarkup).join("") : '<p class="planner-floor__empty">' + esc(tx("emptyPlan")) + "</p>";
  }
  async function loadPlanner() {
    try {
      const plans = await rows("room_plans", "id,title,room_type,width,depth,items,updated_at");
      const selector = $("#plannerSaved");
      selector.innerHTML = '<option value="">' + esc(tx("select")) + "</option>" + plans.map((plan) => '<option value="' + plan.id + '">' + esc(plan.title) + "</option>").join("");
      if (!planner) planner = { id: null, title: "", room_type: "bedroom", width: 5, depth: 4, items: [] };
      drawPlanner();
    } catch (error) { showFeatureError("planner", error); }
  }
  async function savePlanner() {
    planner.title = $("#plannerTitle").value.trim() || tx("newPlan");
    planner.room_type = $("#plannerRoom").value;
    planner.width = Math.min(30, Math.max(1, Number($("#plannerWidth").value) || 1));
    planner.depth = Math.min(30, Math.max(1, Number($("#plannerDepth").value) || 1));
    const payload = { user_id: userId, title: planner.title, room_type: planner.room_type, width: planner.width, depth: planner.depth, items: planner.items, updated_at: new Date().toISOString() };
    try {
      const result = planner.id ? await supabase.from("room_plans").update(payload).eq("id", planner.id).eq("user_id", userId).select("id").single() : await supabase.from("room_plans").insert(payload).select("id").single();
      if (result.error) throw result.error;
      planner.id = result.data.id;
      $("#plannerMessage").textContent = tx("saved");
      await loadPlanner();
    } catch (error) { $("#plannerMessage").textContent = error.message || tx("error"); }
  }
  function placePlannerItem(clientX, clientY, id) {
    const floor = $("#plannerFloor"), item = planner.items.find((entry) => entry.id === id), rect = floor.getBoundingClientRect();
    if (!item) return;
    item.x = Math.round(Math.max(0, Math.min(88, ((clientX - rect.left) / rect.width) * 100)));
    item.y = Math.round(Math.max(0, Math.min(82, ((clientY - rect.top) / rect.height) * 100)));
    const node = floor.querySelector('[data-planner-item="' + id + '"]');
    if (node) { node.style.left = item.x + "%"; node.style.top = item.y + "%"; }
  }

  function drawMoodboard() {
    if (!moodboard) return;
    $("#boardTitle").value = moodboard.title;
    $("#moodboardCanvas").innerHTML = moodboard.elements.length ? moodboard.elements.map((element, index) => {
      const controls = '<div class="mood-element__tools"><button type="button" data-board-move="-1" data-index="' + index + '" aria-label="' + esc(tx("moveLeft")) + '">←</button><button type="button" data-board-move="1" data-index="' + index + '" aria-label="' + esc(tx("moveRight")) + '">→</button><button type="button" data-board-remove="' + index + '" aria-label="' + esc(tx("remove")) + '">×</button></div>';
      if (element.type === "image") {
        const image = YS.gallery.find((item) => item.id === element.value);
        return image ? '<article class="mood-element mood-element--image">' + controls + YS.img(image.px, YS.loc("gallery", image).title, 600) + '<p>' + esc(YS.loc("gallery", image).title) + "</p></article>" : "";
      }
      if (element.type === "color") {
        const palette = YS.palettes[Number(element.value)];
        return palette ? '<article class="mood-element mood-element--palette">' + controls + '<div class="mood-palette">' + palette.colors.map((color) => '<i style="--swatch:' + color + '"></i>').join("") + '</div><h3>' + esc(palette.name) + '</h3><p>' + esc(palette.note) + "</p></article>" : "";
      }
      return '<article class="mood-element mood-element--note">' + controls + '<p>' + esc(element.value) + "</p></article>";
    }).join("") : '<p class="feature-empty">' + esc(tx("emptyBoard")) + "</p>";
  }
  async function loadMoodboards(selectedId) {
    try {
      const boards = await rows("moodboards", "id,title,elements,updated_at");
      $("#boardSelect").innerHTML = boards.length ? boards.map((board) => '<option value="' + board.id + '">' + esc(board.title) + "</option>").join("") : '<option value="">' + esc(tx("noBoards")) + "</option>";
      const selected = boards.find((board) => board.id === selectedId) || boards[0];
      moodboard = selected ? { ...selected, elements: Array.isArray(selected.elements) ? selected.elements : [] } : null;
      $("#boardSelect").value = selected ? selected.id : "";
      $("#boardTitle").value = selected ? selected.title : "";
      $("#moodboardCanvas").innerHTML = selected ? "" : '<p class="feature-empty">' + esc(tx("emptyBoard")) + "</p>";
      if (selected) drawMoodboard();
    } catch (error) { showFeatureError("moodboard", error); }
  }
  async function saveMoodboard() {
    if (!moodboard) return;
    moodboard.title = $("#boardTitle").value.trim() || tx("moodboard");
    const payload = { user_id: userId, title: moodboard.title, elements: moodboard.elements, updated_at: new Date().toISOString() };
    try {
      const result = await supabase.from("moodboards").update(payload).eq("id", moodboard.id).eq("user_id", userId).select("id").single();
      if (result.error) throw result.error;
      $("#boardMessage").textContent = tx("saved");
      await loadMoodboards(moodboard.id);
    } catch (error) { $("#boardMessage").textContent = error.message || tx("error"); }
  }
  async function mutateMoodboard(mutator) { if (!moodboard) { await createMoodboard(); } if (!moodboard) return; mutator(); drawMoodboard(); await saveMoodboard(); }
  async function createMoodboard() {
    try {
      const existing = await rows("moodboards", "id");
      const title = tx("moodboard") + " " + (existing.length + 1);
      const { data, error } = await supabase.from("moodboards").insert({ user_id: userId, title, elements: [] }).select("id,title,elements,updated_at").single();
      if (error) throw error;
      moodboard = data;
      await loadMoodboards(data.id);
    } catch (error) { const status = $("#boardMessage"); if (status) status.textContent = error.message || tx("error"); }
  }

  function expenseTotals(renderRows = true) {
      const planned = Math.max(0, Number($("#budgetPlanned").value) || 0);
      const expenses = budget?.expenses || [];
      const total = expenses.reduce((sum, item) => sum + Math.max(0, Number(item.amount) || 0), 0);
      $("#budgetPlannedText").textContent = UZS(planned);
      $("#budgetTotal").textContent = UZS(total);
      $("#budgetRemaining").textContent = UZS(planned - total);
      $("#budgetRemaining").classList.toggle("is-over", total > planned);
    const sums = Object.fromEntries(expenseCategories.map((category) => [category, expenses.filter((item) => item.category === category).reduce((sum, item) => sum + Number(item.amount || 0), 0)]));
    const colors = { furniture: "#d8a878", lighting: "#e4c995", materials: "#8e7358", decorations: "#a8876e", labor: "#6e7771" };
    let cursor = 0;
    const segments = expenseCategories.filter((category) => sums[category] > 0).map((category) => {
      const from = cursor, to = cursor + total ? sums[category] / total * 100 : 0;
      cursor += to;
      return colors[category] + " " + from + "% " + cursor + "%";
    });
    $("#budgetChart").style.background = segments.length ? "conic-gradient(" + segments.join(",") + ")" : "conic-gradient(#342a22 0 100%)";
    $("#budgetChart").setAttribute("aria-label", tx("total") + ": " + UZS(total));
    $("#budgetLegend").innerHTML = expenseCategories.filter((category) => sums[category] > 0).map((category) => '<p><i style="--legend:' + colors[category] + '"></i><span>' + esc(label(category)) + '</span><b>' + UZS(sums[category]) + "</b></p>").join("");
    $("#budgetEmpty").hidden = total > 0;
      if (renderRows) $("#expenseRows").innerHTML = expenses.map((item, index) => '<div class="expense-row" data-expense-index="' + index + '"><input aria-label="' + esc(tx("expenseName")) + '" data-expense-field="name" value="' + esc(item.name) + '"><select aria-label="' + esc(tx("expenseCategory")) + '" data-expense-field="category">' + expenseCategories.map((category) => '<option value="' + category + '" ' + (item.category === category ? "selected" : "") + '>' + esc(label(category)) + '</option>').join("") + '</select><input aria-label="' + esc(tx("amount")) + '" type="number" min="0" step="1" data-expense-field="amount" value="' + Number(item.amount || 0) + '"><button type="button" data-expense-remove="' + index + '" aria-label="' + esc(tx("remove")) + '">×</button></div>').join("");
  }
  async function loadBudgets(selectedId) {
    try {
      const budgets = await rows("budget_plans", "id,title,planned_budget,expenses,updated_at");
      $("#budgetSelect").innerHTML = budgets.length ? budgets.map((item) => '<option value="' + item.id + '">' + esc(item.title) + "</option>").join("") : '<option value="">' + esc(tx("noBudgets")) + "</option>";
      const selected = budgets.find((item) => item.id === selectedId) || budgets[0];
      budget = selected ? { ...selected, expenses: Array.isArray(selected.expenses) ? selected.expenses : [] } : null;
      $("#budgetSelect").value = selected ? selected.id : "";
      $("#budgetTitle").value = selected ? selected.title : "";
      $("#budgetPlanned").value = selected ? selected.planned_budget : 0;
      if (!budget) budget = { id: null, title: tx("budget"), planned_budget: 0, expenses: [] };
      expenseTotals();
    } catch (error) { showFeatureError("budget", error); }
  }
  async function saveBudget() {
    budget.title = $("#budgetTitle").value.trim() || tx("budget");
    budget.planned_budget = Math.max(0, Math.round(Number($("#budgetPlanned").value) || 0));
    const payload = { user_id: userId, title: budget.title, currency: "UZS", planned_budget: budget.planned_budget, expenses: budget.expenses, updated_at: new Date().toISOString() };
    try {
      const result = budget.id ? await supabase.from("budget_plans").update(payload).eq("id", budget.id).eq("user_id", userId).select("id").single() : await supabase.from("budget_plans").insert(payload).select("id").single();
      if (result.error) throw result.error;
      budget.id = result.data.id;
      $("#budgetMessage").textContent = tx("saved");
      await loadBudgets(budget.id);
    } catch (error) { $("#budgetMessage").textContent = error.message || tx("error"); }
  }

  async function renderRoute() {
    const route = featureRoutes[location.hash.slice(1)];
    if (!route) {
      root.hidden = true;
      body.removeAttribute("data-feature-view");
      document.querySelectorAll("#sideNav .side__link").forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === "app.html"));
      return;
    }
    if (!userId) return;
    body.dataset.featureView = route;
    root.hidden = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.scrollTo(0, 0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    root.innerHTML = '<div class="feature-loading" role="status">' + esc(tx("loading")) + "</div>";
    featureNav(route);
    root.innerHTML = featureTemplate(route);
    if (route === "furniture") await loadFurniture();
    if (route === "community") await loadCommunity();
    if (route === "planner") { planner = null; await loadPlanner(); }
    if (route === "moodboard") { moodboard = null; await loadMoodboards(); }
    if (route === "budget") { budget = null; await loadBudgets(); }
    if (window.i18n) window.i18n.apply();
  }

  root.addEventListener("input", (event) => {
    if (event.target.id === "furnitureSearch") { furnitureFilter.query = event.target.value; drawFurniture(); }
    if (event.target.id === "budgetPlanned") expenseTotals();
    const expense = event.target.closest("[data-expense-index]");
    if (expense && budget) { const item = budget.expenses[Number(expense.dataset.expenseIndex)]; item[event.target.dataset.expenseField] = event.target.dataset.expenseField === "amount" ? Number(event.target.value) || 0 : event.target.value; expenseTotals(false); }
  });
  root.addEventListener("click", async (event) => {
    if (event.target.closest('[data-action="new-post"]')) openPostDialog();
    const category = event.target.closest("[data-filter-category]");
    if (category) { furnitureFilter.category = category.dataset.filterCategory; root.innerHTML = featureTemplate("furniture"); await loadFurniture(); }
    const material = event.target.closest("[data-filter-material]");
    if (material) { furnitureFilter.material = material.dataset.filterMaterial; root.innerHTML = featureTemplate("furniture"); await loadFurniture(); }
    const product = event.target.closest("[data-furniture-detail]");
    if (product) openFurniture(product.dataset.furnitureDetail);
    const favorite = event.target.closest("[data-favorite]");
    if (favorite) await toggleFurnitureFavorite(favorite.dataset.favorite);
    if (event.target.closest('[data-action="planner-new"]')) { planner = { id: null, title: tx("newPlan"), room_type: "bedroom", width: 5, depth: 4, items: [] }; drawPlanner(); }
    if (event.target.closest('[data-action="planner-add"]')) { planner.items.push({ id: crypto.randomUUID(), type: $("#plannerPiece").value, x: 8 + Math.random() * 65, y: 8 + Math.random() * 65 }); drawPlanner(); }
    if (event.target.closest("[data-planner-remove]")) { planner.items = planner.items.filter((item) => item.id !== event.target.closest("[data-planner-remove]").dataset.plannerRemove); drawPlanner(); }
    if (event.target.closest('[data-action="planner-save"]')) await savePlanner();
    if (event.target.closest('[data-action="board-new"]')) await createMoodboard();
    if (event.target.closest('[data-action="board-image"]')) await mutateMoodboard(() => moodboard.elements.push({ type: "image", value: $("#boardImage").value }));
    if (event.target.closest('[data-action="board-color"]')) await mutateMoodboard(() => moodboard.elements.push({ type: "color", value: $("#boardColor").value }));
    if (event.target.closest('[data-action="board-note"]')) { const note = $("#boardNote").value.trim(); if (note) { await mutateMoodboard(() => moodboard.elements.push({ type: "note", value: note })); $("#boardNote").value = ""; } }
    const move = event.target.closest("[data-board-move]");
    if (move && moodboard) await mutateMoodboard(() => { const index = Number(move.dataset.index), target = Math.max(0, Math.min(moodboard.elements.length - 1, index + Number(move.dataset.boardMove))); [moodboard.elements[index], moodboard.elements[target]] = [moodboard.elements[target], moodboard.elements[index]]; });
    const removeElement = event.target.closest("[data-board-remove]");
    if (removeElement && moodboard) await mutateMoodboard(() => moodboard.elements.splice(Number(removeElement.dataset.boardRemove), 1));
    if (event.target.closest('[data-action="board-save"]')) await saveMoodboard();
    if (event.target.closest('[data-action="budget-new"]')) { budget = { id: null, title: tx("budget"), planned_budget: 0, expenses: [] }; $("#budgetSelect").value = ""; $("#budgetTitle").value = budget.title; $("#budgetPlanned").value = 0; expenseTotals(); }
    if (event.target.closest('[data-action="budget-save"]')) await saveBudget();
    const removeExpense = event.target.closest("[data-expense-remove]");
    if (removeExpense && budget) { budget.expenses.splice(Number(removeExpense.dataset.expenseRemove), 1); expenseTotals(); }
    const like = event.target.closest("[data-post-like]");
    if (like) {
      const postId = like.dataset.postLike, liked = like.getAttribute("aria-pressed") === "true";
      const result = liked ? await supabase.from("community_likes").delete().eq("post_id", postId).eq("user_id", userId) : await supabase.from("community_likes").insert({ post_id: postId, user_id: userId });
      if (result.error) toast(result.error.message); else await loadCommunity();
    }
    const savePost = event.target.closest("[data-post-save]");
    if (savePost) {
      const postId = savePost.dataset.postSave, saved = savePost.getAttribute("aria-pressed") === "true";
      const result = saved ? await supabase.from("community_saves").delete().eq("post_id", postId).eq("user_id", userId) : await supabase.from("community_saves").insert({ post_id: postId, user_id: userId });
      if (result.error) toast(result.error.message); else await loadCommunity();
    }
    const edit = event.target.closest("[data-post-edit]");
    if (edit) openPostDialog(communityCache.find((post) => post.id === edit.dataset.postEdit));
    const remove = event.target.closest("[data-post-delete]");
    if (remove && confirm(tx("confirmDelete"))) {
      const post = communityCache.find((item) => item.id === remove.dataset.postDelete);
      const result = await supabase.from("community_posts").delete().eq("id", remove.dataset.postDelete).eq("user_id", userId);
      if (result.error) toast(result.error.message); else { if (post?.image_url) { const path = post.image_url.split("/community-images/")[1]; if (path?.startsWith(userId + "/")) await supabase.storage.from("community-images").remove([path]); } await loadCommunity(); }
    }
    const deleteComment = event.target.closest("[data-comment-delete]");
    if (deleteComment) { const result = await supabase.from("community_comments").delete().eq("id", deleteComment.dataset.commentDelete).eq("user_id", userId); if (result.error) toast(result.error.message); else await loadCommunity(); }
  });

  root.addEventListener("change", async (event) => {
    const expense = event.target.closest("[data-expense-index]");
    if (expense && budget) { const item = budget.expenses[Number(expense.dataset.expenseIndex)]; item[event.target.dataset.expenseField] = event.target.value; expenseTotals(false); }
    if (event.target.id === "plannerSaved" && event.target.value) {
      const { data, error } = await supabase.from("room_plans").select("id,title,room_type,width,depth,items").eq("id", event.target.value).eq("user_id", userId).single();
      if (error) showFeatureError("planner", error); else { planner = { ...data, items: Array.isArray(data.items) ? data.items : [] }; drawPlanner(); }
    }
    if (event.target.id === "boardSelect" && event.target.value) await loadMoodboards(event.target.value);
    if (event.target.id === "budgetSelect" && event.target.value) await loadBudgets(event.target.value);
    if (["plannerRoom", "plannerWidth", "plannerDepth"].includes(event.target.id) && planner) {
      planner.room_type = $("#plannerRoom").value; planner.width = Number($("#plannerWidth").value) || 1; planner.depth = Number($("#plannerDepth").value) || 1; drawPlanner();
    }
  });
  root.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (event.target.id === "expenseForm" && budget) {
      const form = event.target, name = form.elements.name.value.trim(), amount = Math.round(Number(form.elements.amount.value));
      if (!name || !Number.isFinite(amount) || amount <= 0) return;
      budget.expenses.push({ name, category: form.elements.category.value, amount });
      form.reset(); expenseTotals();
    }
    const commentForm = event.target.closest("[data-comment-form]");
    if (commentForm) {
      const bodyText = commentForm.elements.body.value.trim();
      if (!bodyText) return;
      const { error } = await supabase.from("community_comments").insert({ post_id: commentForm.dataset.commentForm, user_id: userId, body: bodyText });
      if (error) toast(error.message); else await loadCommunity();
    }
  });
  document.body.addEventListener("submit", async (event) => {
    if (event.target.id === "communityPostForm") { event.preventDefault(); await saveCommunityPost(event.target); }
  });
  document.body.addEventListener("click", (event) => { if (event.target.closest("[data-dialog-close]")) event.target.closest("dialog")?.close(); });
  document.body.addEventListener("click", async (event) => {
    if (event.target.closest("[data-dialog-close]")) event.target.closest("dialog")?.close();
    const favorite = event.target.closest("[data-favorite]");
    if (favorite && !root.contains(favorite)) await toggleFurnitureFavorite(favorite.dataset.favorite);
  });

  let dragging = null;
  root.addEventListener("pointerdown", (event) => {
    const item = event.target.closest("[data-planner-item]");
    if (!item || event.target.closest("[data-planner-remove]")) return;
    dragging = item.dataset.plannerItem;
    item.setPointerCapture(event.pointerId);
  });
  root.addEventListener("pointermove", (event) => { if (dragging) placePlannerItem(event.clientX, event.clientY, dragging); });
  root.addEventListener("pointerup", () => { if (dragging) { dragging = null; } });

  window.addEventListener("hashchange", renderRoute);
  document.addEventListener("langchange", () => { if (featureRoutes[location.hash.slice(1)]) renderRoute(); });
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error || !data.session) return;
    userId = data.session.user.id;
    await renderRoute();
  } catch (error) {
    console.error("[features]", error);
  }
})();
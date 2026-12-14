/* auth.js — ro'yxatdan o'tish, kirish va profil mantiqi.
   Qaysi sahifada ekanini <body data-page="login|register|profile"> dan biladi. */
import { supabase } from "./supabase.js";

const $ = (s) => document.querySelector(s);
const t = (k) => window.i18n.t(k);
const page = document.body.dataset.page;
const msg = $("#authMsg");

/* ---------- Yordamchi funksiyalar ---------- */
function show(key, isError) {
  msg.dataset.key = key || "";
  msg.textContent = key ? t(key) : "";
  msg.classList.toggle("is-error", !!isError);
  if (isError) { msg.classList.remove("shake"); void msg.offsetWidth; msg.classList.add("shake"); }
}
// Til almashganda xabar ham yangi tilga o'tsin
document.addEventListener("langchange", () => { if (msg && msg.dataset.key) msg.textContent = t(msg.dataset.key); });

function busy(btn, on) { btn.classList.toggle("is-loading", on); btn.disabled = on; }
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

// Supabase xatolarini tushunarli kalitga aylantiramiz. Haqiqiy xato konsolda qoladi.
function errorKey(err) {
  const m = (err && err.message ? err.message : "").toLowerCase();
  console.error("[auth]", err);
  if (m.includes("invalid login")) return "auth.err.invalid";
  if (m.includes("already registered") || m.includes("already been registered")) return "auth.err.exists";
  if (m.includes("email not confirmed")) return "auth.err.confirm";
  if (m.includes("rate limit") || m.includes("too many")) return "auth.err.rate";
  if (m.includes("password")) return "auth.err.password";
  return "auth.err.generic";
}

/* ---------- Sahifalar ---------- */
async function initLogin() {
  const { data } = await supabase.auth.getSession();
  if (data.session) { location.replace("app.html"); return; }

  $("#authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#email").value.trim(), password = $("#password").value;
    if (!email || !password) return show("auth.err.fields", true);
    if (!validEmail(email)) return show("auth.err.email", true);
    const btn = $("#submitBtn"); busy(btn, true); show("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    busy(btn, false);
    if (error) return show(errorKey(error), true);
    location.href = "app.html";
  });
}

async function initRegister() {
  const { data } = await supabase.auth.getSession();
  if (data.session) { location.replace("app.html"); return; }

  $("#authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#fullName").value.trim(), email = $("#email").value.trim(), password = $("#password").value;
    if (!name || !email || !password) return show("auth.err.fields", true);
    if (!validEmail(email)) return show("auth.err.email", true);
    if (password.length < 8) return show("auth.err.password", true);
    const btn = $("#submitBtn"); busy(btn, true); show("");
    const { data: res, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
    busy(btn, false);
    if (error) return show(errorKey(error), true);
    // Agar email allaqachon bor bo'lsa, Supabase xavfsizlik uchun xato bermay, bo'sh "identities" qaytaradi
    if (res.user && res.user.identities && res.user.identities.length === 0) return show("auth.err.exists", true);
    if (res.session) { location.href = "app.html"; return; }   // email tasdiqlash o'chiq bo'lsa
    $("#authForm").reset();
    show("auth.checkEmail");                                          // email tasdiqlash yoqiq bo'lsa
  });
}

async function initProfile() {
  const { data } = await supabase.auth.getSession();
  if (!data.session) { location.replace("login.html"); return; }
  const user = data.session.user;

  const requestedUser = new URLSearchParams(location.search).get("user");
  if (requestedUser && requestedUser !== user.id) {
    const { data: publicProfile, error } = await supabase.from("profiles").select("id, full_name, avatar_url, created_at").eq("id", requestedUser).maybeSingle();
    if (error || !publicProfile) {
      $(".auth-card .sub").textContent = t("auth.err.profile");
      $("#profileBox").hidden = false;
      $("#profileEmailRow").hidden = true;
      $("#authForm").hidden = true;
      $("#logoutBtn").hidden = true;
      return;
    }
    $(".auth-card .sub").textContent = publicProfile.full_name || "Your Style member";
    $("#profileEmailRow").hidden = true;
    $("#pRole").parentElement.hidden = true;
    $("#authForm").hidden = true;
    $("#logoutBtn").hidden = true;
    $("#profileBox").hidden = false;
    return;
  }

  $("#pEmail").textContent = user.email;
  const { data: profile, error } = await supabase.from("profiles").select("full_name, created_at").eq("id", user.id).single();
  if (error) { console.error("[profile]", error); show("auth.err.profile", true); }
  else {
    $("#fullName").value = profile.full_name || "";
    $("#pSince").textContent = profile.created_at ? new Date(profile.created_at).toLocaleDateString(window.i18n.current()) : "";
  }
  // Rolni faqat o'zimiznikini funksiya orqali olamiz (boshqalar roliga kira olmaydi)
  const { data: role } = await supabase.rpc("my_role");
  $("#pRole").textContent = role || "user";
  if (role === "admin") $("#adminLink").hidden = false;
  $("#profileBox").hidden = false;
  // Mening ishlarim soni
  const count = async (table, el) => { const { count: n, error: e } = await supabase.from(table).select("id", { count: "exact", head: true }).eq("user_id", user.id); $(el).textContent = e ? "–" : String(n ?? 0); };
  count("community_posts", "#sPosts"); count("room_plans", "#sPlans"); count("moodboards", "#sMoods"); count("budget_plans", "#sBudgets");

  $("#authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#fullName").value.trim();
    if (!name) return show("auth.err.fields", true);
    const btn = $("#submitBtn"); busy(btn, true); show("");
    const { error: upErr } = await supabase.from("profiles").update({ full_name: name.slice(0, 100) }).eq("id", user.id);
    busy(btn, false);
    if (upErr) { console.error("[profile]", upErr); return show("auth.err.generic", true); }
    show("auth.profile.saved");
  });

  $("#logoutBtn").addEventListener("click", async () => {
    await supabase.auth.signOut();
    try { sessionStorage.removeItem("ys-workspace"); } catch (e) {}
    location.href = "index.html";
  });
}

/* ---------- Til tugmalari ---------- */
document.querySelectorAll(".lang-mini [data-lang]").forEach((b) => b.addEventListener("click", () => window.i18n.setLang(b.dataset.lang)));

({ login: initLogin, register: initRegister, profile: initProfile }[page] || (() => {}))();

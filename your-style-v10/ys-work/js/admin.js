/* admin.js — admin panel. MUHIM: haqiqiy himoya Supabase'da (supabase/admin.sql: is_admin() + RLS).
   Bu yerdagi tekshiruv faqat qulaylik uchun — admin bo'lmaganlar baribir ma'lumot ololmaydi. */
import { supabase } from "./supabase.js";

const $ = (s) => document.querySelector(s), t = (k) => window.i18n.t(k), esc = (s) => window.YS.esc(s);
let users = [], posts = [], comments = [], me = null, tab = "users";
const nameOf = (id) => { const u = users.find((x) => x.id === id); return u ? (u.full_name || u.email || id.slice(0, 8)) : id.slice(0, 8); };
const fmtDate = (d) => { try { return new Date(d).toLocaleDateString(window.i18n.current()); } catch (e) { return ""; } };
const safeUrl = (u) => /^https?:\/\//i.test(u || "") ? u : "";
function msg(text, err) { const el = $("#admMsg"); el.textContent = text || ""; el.classList.toggle("is-error", !!err); }

async function loadStats() {
  const { data, error } = await supabase.rpc("admin_stats"); if (error) throw error;
  const items = [["users", "adm.sUsers"], ["banned", "adm.sBanned"], ["posts", "adm.sPosts"], ["comments", "adm.sComments"], ["plans", "adm.sPlans"], ["moodboards", "adm.sMoods"], ["budgets", "adm.sBudgets"]];
  $("#admStats").innerHTML = items.map(([k, key]) => '<div class="adm-stat"><strong>' + Number(data[k] || 0) + "</strong><span>" + esc(t(key)) + "</span></div>").join("");
}
async function loadUsers() { const { data, error } = await supabase.rpc("admin_users"); if (error) throw error; users = data || []; }
async function loadPosts() { const { data, error } = await supabase.from("community_posts").select("id,user_id,image_url,description,created_at").order("created_at", { ascending: false }).limit(60); if (error) throw error; posts = data || []; }
async function loadComments() { const { data, error } = await supabase.from("community_comments").select("id,user_id,body,created_at").order("created_at", { ascending: false }).limit(60); if (error) throw error; comments = data || []; }

function drawUsers() {
  const q = $("#admSearch").value.trim().toLowerCase();
  const list = users.filter((u) => !q || (u.full_name || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q));
  $("#admUsers").innerHTML = list.length ? list.map((u) => {
    const isMe = u.id === me, isAdm = u.role === "admin";
    const act = isMe || isAdm ? "" : '<button type="button" class="adm-btn ' + (u.is_banned ? "" : "adm-btn--danger") + '" data-ban="' + esc(u.id) + '" data-to="' + (u.is_banned ? "0" : "1") + '">' + esc(t(u.is_banned ? "adm.unban" : "adm.ban")) + "</button>";
    return "<tr><td>" + esc(u.full_name || "—") + "<small>" + esc(u.email || "") + '</small></td><td><span class="adm-badge' + (isAdm ? " adm-badge--admin" : "") + '">' + esc(u.role) + "</span></td><td>" + esc(fmtDate(u.created_at)) + "</td><td>" +
      (u.is_banned ? '<span class="adm-badge adm-badge--ban">' + esc(t("adm.banned")) + "</span>" : esc(t("adm.active"))) + "</td><td>" + act + "</td></tr>";
  }).join("") : '<tr><td colspan="5" class="adm-empty">' + esc(t("adm.none")) + "</td></tr>";
}
function drawPosts() {
  $("#admPosts").innerHTML = posts.length ? posts.map((p) => '<div class="adm-item"><img src="' + esc(safeUrl(p.image_url)) + '" alt="" loading="lazy"><div><p>' + esc(p.description) + "</p><small>" + esc(nameOf(p.user_id)) + " · " + esc(fmtDate(p.created_at)) +
    '</small></div><button type="button" class="adm-btn adm-btn--danger" data-delpost="' + esc(p.id) + '">' + esc(t("adm.delete")) + "</button></div>").join("") : '<p class="adm-empty">' + esc(t("adm.none")) + "</p>";
}
function drawComments() {
  $("#admComments").innerHTML = comments.length ? comments.map((c) => '<div class="adm-item adm-item--text"><div><p>' + esc(c.body) + "</p><small>" + esc(nameOf(c.user_id)) + " · " + esc(fmtDate(c.created_at)) +
    '</small></div><button type="button" class="adm-btn adm-btn--danger" data-delcom="' + esc(c.id) + '">' + esc(t("adm.delete")) + "</button></div>").join("") : '<p class="adm-empty">' + esc(t("adm.none")) + "</p>";
}
const drawAll = () => { drawUsers(); drawPosts(); drawComments(); };

function showTab(name) {
  tab = name;
  document.querySelectorAll(".adm-tabs [data-tab]").forEach((b) => b.classList.toggle("is-active", b.dataset.tab === name));
  ["users", "posts", "comments"].forEach((n) => { $("#pane" + n[0].toUpperCase() + n.slice(1)).hidden = n !== name; });
  msg("");
}
async function act(fn) { msg(""); try { await fn(); } catch (e) { console.error("[admin]", e); msg(t("adm.err"), true); } }

document.addEventListener("click", (e) => {
  const tb = e.target.closest(".adm-tabs [data-tab]"); if (tb) return showTab(tb.dataset.tab);
  const ban = e.target.closest("[data-ban]");
  if (ban) return act(async () => {
    const to = ban.dataset.to === "1"; if (!confirm(t(to ? "adm.confirmBan" : "adm.confirmUnban"))) return;
    const { error } = await supabase.rpc("admin_set_ban", { p_user: ban.dataset.ban, p_banned: to }); if (error) throw error;
    await Promise.all([loadUsers(), loadStats()]); drawUsers(); msg(t("adm.done"));
  });
  const dp = e.target.closest("[data-delpost]");
  if (dp) return act(async () => {
    if (!confirm(t("adm.confirmDel"))) return;
    const post = posts.find((p) => p.id === dp.dataset.delpost);
    const { data, error } = await supabase.from("community_posts").delete().eq("id", dp.dataset.delpost).select("id"); if (error) throw error;
    if (!data || !data.length) throw new Error("not deleted");
    const m = post && /\/community-images\/(.+?)(?:\?|$)/.exec(post.image_url || "");
    if (m) await supabase.storage.from("community-images").remove([decodeURIComponent(m[1])]);
    await Promise.all([loadPosts(), loadComments(), loadStats()]); drawPosts(); drawComments(); msg(t("adm.done"));
  });
  const dc = e.target.closest("[data-delcom]");
  if (dc) return act(async () => {
    if (!confirm(t("adm.confirmDel"))) return;
    const { data, error } = await supabase.from("community_comments").delete().eq("id", dc.dataset.delcom).select("id"); if (error) throw error;
    if (!data || !data.length) throw new Error("not deleted");
    await Promise.all([loadComments(), loadStats()]); drawComments(); msg(t("adm.done"));
  });
});
$("#admSearch").addEventListener("input", drawUsers);
document.addEventListener("langchange", async () => { try { await loadStats(); } catch (e) { /* e'tiborsiz */ } drawAll(); });

try {
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error("no-session");
  me = data.session.user.id;
  const { data: ok, error } = await supabase.rpc("is_admin");
  if (error || ok !== true) { location.replace("app.html"); throw new Error("not-admin"); }
  await Promise.all([loadStats(), loadUsers(), loadPosts(), loadComments()]);
  $("#admWait").hidden = true; $("#admRoot").hidden = false; drawAll();
} catch (err) {
  if (err.message === "no-session") location.replace("login.html");
  else if (err.message !== "not-admin") { $("#admWait").innerHTML = '<p class="adm-msg is-error">' + esc(t("adm.errSetup")) + "</p>"; }
}
